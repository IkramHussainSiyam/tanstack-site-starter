// vite-plugin-inline-global-css.ts
//
// Write plain global CSS next to your component, SFC-style:
//
//   css`
//     .card { padding: 1rem; background: url(./bg.svg); }
//   `;
//
//   export function Card() { return <div className="card" />; }
//
// Each top-level css`...` block is extracted into a real CSS module that goes
// through Vite's normal CSS pipeline (PostCSS, url()/@import resolution,
// minification, code-splitting, HMR). The block is removed from the JS.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

export interface InlineGlobalCssOptions {
  /** Files to scan. Default: .jsx / .tsx */
  include?: RegExp;
}

// Virtual CSS modules sit next to their source file (Button.tsx.inline-0-1a2b3c4d.css),
// so relative url() and @import resolve the same way they would in a real .css file.
// The content hash changes the module id whenever the CSS changes; that is what
// makes HMR swap the style (Vite prunes the old <style> on its own).
const VIRTUAL_RE = /^(.+\.[cm]?[jt]sx?)\.inline-(\d+)-[0-9a-f]{8}\.css$/;

// A css`...` block at the start of a line, optionally bound to a variable:
//   css`...`;    const x = css`...`;    export const x = css`...`;
// The body allows escaped characters (\`) but stops at the first bare backtick.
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
      // Template-literal escapes \` and \$ become plain characters. Everything else stays
      // raw, so CSS escapes such as content: "\201C" survive untouched.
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
