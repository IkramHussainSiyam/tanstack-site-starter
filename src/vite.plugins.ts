import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { imagetools, type OutputFormat } from "vite-imagetools";

// -----------------------------
//  Same component file css
// -----------------------------

export interface InlineGlobalCssOptions {
  include?: RegExp;
}

const VIRTUAL_RE = /^(.+\.[cm]?[jt]sx?)\.inline-(\d+)-[0-9a-f]{8}\.css$/;

const BLOCK_RE =
  /^([ \t]*)((?:export[ \t]+)?(?:const|let|var)[ \t]+[\w$]+[ \t]*=[ \t]*)?css`((?:[^`\\]|\\[\s\S])*)`[ \t]*;?/gm;

interface CssBlock {
  start: number;
  end: number;
  indent: string;
  declaration: string | undefined;
  css: string;
}

function extractBlocks(code: string): CssBlock[] {
  const blocks: CssBlock[] = [];
  for (const m of code.matchAll(BLOCK_RE)) {
    blocks.push({
      start: m.index,
      end: m.index + m[0].length,
      indent: m[1],
      declaration: m[2],
      css: m[3].replace(/\\([`$])/g, "$1"),
    });
  }
  return blocks;
}

const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 8);
const lineOf = (code: string, offset: number) => code.slice(0, offset).split("\n").length;

export function inlineGlobalCss(options: InlineGlobalCssOptions = {}): Plugin {
  const include = options.include ?? /\.[jt]sx$/;

  return {
    name: "vite-plugin-inline-global-css",
    enforce: "pre",

    resolveId(source, importer) {
      if (!VIRTUAL_RE.test(source)) return null;
      if (importer && source.startsWith(".")) {
        return path.posix.join(path.posix.dirname(importer.split("?")[0]), source);
      }
      return source;
    },

    load(id) {
      const match = VIRTUAL_RE.exec(id.split("?")[0]);
      if (!match) return null;
      const [, file, index] = match;
      // Read the source from disk instead of caching it from transform(): this keeps the
      // plugin stateless, so dev, build, SSR and restarts all see the same, current CSS.
      const block = extractBlocks(readFileSync(file, "utf8"))[Number(index)];
      return block.css || "";
    },

    transform(code, id) {
      // Only plain source files: skip ?raw, ?url, our own CSS modules, etc.
      if (id.includes("?") || id.includes("\0") || id.includes("/node_modules/")) return null;
      if (!include.test(id) || !code.includes("css`")) return null;

      const blocks = extractBlocks(code);

      const total = code.match(/(?<![\w$.])css`/g)?.length ?? 0;
      if (total > blocks.length) {
        this.warn(
          `${id}: ${total - blocks.length} css\`...\` block(s) do not start a line, ` +
            `so they were left in the code and will throw "css is not defined" at runtime.`,
        );
      }
      if (blocks.length === 0) return null;

      const base = path.posix.basename(id);
      const imports: string[] = [];
      let out = "";
      let last = 0;

      blocks.forEach((block, i) => {
        const interpolation = /(?<!\\)\$\{/.exec(block.css);
        if (interpolation) {
          this.error(
            `${id}:${lineOf(code, block.start)}: interpolation (\${...}) is not supported in css\`...\`. ` +
              `Use CSS custom properties instead, e.g. style={{ "--size": size }} with width: var(--size).`,
          );
        }

        imports.push(`import ${JSON.stringify(`./${base}.inline-${i}-${hash(block.css)}.css`)};`);

        // Keep the line count the same, so error stack traces and breakpoints still line up
        // with the original source without having to generate a sourcemap.
        const removed = code.slice(block.start, block.end);
        const newlines = "\n".repeat(removed.split("\n").length - 1);
        const replacement = block.declaration
          ? `${block.indent}${block.declaration}undefined;`
          : "";

        out += code.slice(last, block.start) + replacement + newlines;
        last = block.end;
      });
      out += code.slice(last);

      // Imports are hoisted, so adding them at the end works the same as at the top and
      // shifts no line or column. Each component's CSS is loaded after the CSS of the
      // components it imports, so a parent's rules win over a child's when specificity is equal.
      return { code: `${out}\n${imports.join("\n")}\n`, map: null };
    },
  };
}

// -----------------------------
//  Responsive Image
// -----------------------------

export interface ResponsiveImage {
  src: string;
  width: number;
  height: number;
  sources: { format: string; srcset: string }[];
  placeholder?: string;
}

export interface ResponsiveImagesOptions {
  widths?: number[];
  formats?: string[];
  placeholderWidth?: number;
}

type ProcessedImage = Parameters<ReturnType<OutputFormat>>[0][number];

async function blurPlaceholder(image: ProcessedImage, width: number) {
  const { data, info } = await image.image
    .clone()
    .resize({ width })
    .webp({ quality: 40 })
    .toBuffer({ resolveWithObject: true });

  // The tiny WebP is stretched over the image and blurred by an SVG filter, so it
  // looks smooth at any size. feFuncA keeps the blurred edges opaque.
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${info.width} ${info.height}' preserveAspectRatio='none'>` +
    `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='1'/>` +
    `<feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter>` +
    `<image filter='url(#b)' width='100%' height='100%' preserveAspectRatio='none' href='data:image/webp;base64,${data.toString("base64")}'/>` +
    `</svg>`;
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
}

function responsiveFormat(placeholderWidth: number): OutputFormat {
  return () => async (images) => {
    // Group by format, keeping the order of the `format` directive (best first).
    const byFormat = new Map<string, ProcessedImage[]>();
    for (const image of images) {
      const format = String(image.transforms.format ?? image.sharpMetadata.format);
      byFormat.set(format, [...(byFormat.get(format) ?? []), image]);
    }

    const sources = [...byFormat].map(([format, list]) => ({
      format,
      srcset: [...list]
        .sort((a, b) => a.info.width - b.info.width)
        .map((i) => `${i.src} ${i.info.width}w`)
        .join(", "),
    }));

    const fallback = [...byFormat.values()].at(-1) ?? [];
    const largest = fallback.reduce((a, b) => (b.info.width > a.info.width ? b : a));
    const smallest = fallback.reduce((a, b) => (b.info.width < a.info.width ? b : a));

    const result: ResponsiveImage = {
      src: largest.src,
      width: largest.info.width,
      height: largest.info.height,
      sources,
      placeholder: smallest.sharpMetadata.hasAlpha
        ? undefined
        : await blurPlaceholder(smallest, placeholderWidth),
    };
    return result;
  };
}

export function responsiveImages({
  widths = [640, 960, 1280, 1920],
  formats = ["webp"],
  placeholderWidth = 10,
}: ResponsiveImagesOptions = {}): Plugin {
  return imagetools({
    extendOutputFormats: (builtins) => ({
      ...builtins,
      responsive: responsiveFormat(placeholderWidth),
    }),
    defaultDirectives: (url) => {
      if (!url.searchParams.has("responsive")) return new URLSearchParams();
      return new URLSearchParams({
        as: "responsive",
        format: formats.join(";"),
        w: widths.join(";"),
      });
    },
  });
}
