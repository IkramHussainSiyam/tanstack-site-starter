# Reference code

Copy these files when the repo does not already have them. They are the exact versions from the
setup this skill describes; adapt names and paths only if the repo differs.

## Contents

1. `src/content/schema.ts`: schema helpers (CMS-safe optional fields, images, links, dates, redirects)
2. `src/content/images.ts`: `withImages()`, turns content image paths into optimised images
3. `src/content/content.functions.ts`: server functions that routes read content through
4. `src/components/ContentLink.tsx`: renders a link whose URL comes from content
5. `src/vite.plugins.ts` (redirects part): `content/redirects.yaml` → Cloudflare `_redirects`
6. Example route loaders

## 1. src/content/schema.ts

```ts
// Schema helpers shared by content-collections.ts and the redirects plugin.
// Runs in Node at build time only: keep it free of Vite and browser code.

import { existsSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

/** Where Pages CMS saves uploads (`media.input` in .pages.yml). */
export const UPLOADS_DIR = "src/assets/uploads";
/** The path Pages CMS writes into content files (`media.output` in .pages.yml). */
export const UPLOADS_URL = "/uploads";

/**
 * An image from `src/assets/uploads`, still unresolved. Content files hold a path like
 * `/uploads/team.jpg`; `withImages()` in images.ts turns it into a `ResponsiveImage`.
 */
export type ContentImage = { readonly __image: string };

const isBlank = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (typeof value === "object" && !Array.isArray(value) && Object.values(value).every(isBlank));

/**
 * An optional field. Form editors save a cleared field as "", null or an object of empty
 * values; all of those count as "not set" (undefined) instead of failing the build.
 */
export const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (isBlank(value) ? undefined : value), schema.optional());

/** A list that may be missing or null in the file. Always an array in the output. */
export const list = <T extends z.ZodType>(item: T) =>
  z
    .array(item)
    .nullish()
    .transform((items) => items ?? []);

/** An image path written by Pages CMS. Fails the build if the file is missing. */
export const image = () =>
  z
    .string()
    .transform((value) => value.replace(new RegExp(`^${UPLOADS_URL}/`), "").replace(/^\/+/, ""))
    .refine((file) => existsSync(path.resolve(UPLOADS_DIR, file)), {
      error: (issue) => `Image not found: ${String(issue.input)} (looked in ${UPLOADS_DIR})`,
    })
    .transform((file): ContentImage => ({ __image: file }));

/** An image with its alt text. Use alt "" only for decorative images. */
export const imageWithAlt = () => z.object({ src: image(), alt: z.string() });

/** A button or text link. Internal paths start with "/". */
export const link = () => z.object({ label: z.string().min(1), href: z.string().min(1) });

/** A calendar date ("2026-12-23"). YAML may parse it as a Date, so both are accepted. */
export const date = () =>
  z.union([z.string(), z.date()]).transform((value, ctx) => {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      ctx.addIssue({ code: "custom", message: `Invalid date: ${String(value)}` });
      return z.NEVER;
    }
    return parsed.toISOString().slice(0, 10);
  });

/** SEO fields every editable page has. */
export const pageSeo = () =>
  z.object({
    title: optional(z.string().max(60)),
    description: optional(z.string().max(160)),
  });

/** One line of Cloudflare's `_redirects` file. */
export const redirectSchema = z.object({
  from: z.string().startsWith("/", "`from` must start with /"),
  to: z.string().regex(/^(\/|https?:\/\/)/, "`to` must start with / or http(s)://"),
  status: z.coerce
    .number()
    .refine((s) => [301, 302, 307, 308].includes(s), "status must be 301, 302, 307 or 308")
    .default(301),
});

export const redirectsSchema = z
  .array(redirectSchema)
  .nullable()
  .transform((items) => items ?? []);
```

## 2. src/content/images.ts

Depends on the starter's `responsiveImages()` Vite plugin (`?responsive` imports) and the
`ResponsiveImage` type exported from `src/vite.plugins.ts`.

```ts
// Turns content image paths into optimised `ResponsiveImage`s (same pipeline as `?responsive`).
// Call it in route loaders, not inside server functions: loaders run in the client build too,
// so the optimised files are emitted with the client assets.

import type { ResponsiveImage } from "#/vite.plugins";
import type { ContentImage } from "./schema";

// Lazy: each image is its own small chunk, loaded only when a page uses it.
const uploads = import.meta.glob<ResponsiveImage>(
  "/src/assets/uploads/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { query: "?responsive", import: "default" },
);

/** `T` with every `ContentImage` replaced by a `ResponsiveImage`. */
export type WithImages<T> = T extends ContentImage
  ? ResponsiveImage
  : T extends ReadonlyArray<infer U>
    ? Array<WithImages<U>>
    : T extends object
      ? { [K in keyof T]: WithImages<T[K]> }
      : T;

const isContentImage = (value: unknown): value is ContentImage =>
  typeof value === "object" && value !== null && "__image" in value;

/** Resolve every image in a piece of content, at any depth. */
export async function withImages<T>(data: T): Promise<WithImages<T>> {
  return (await resolve(data)) as WithImages<T>;
}

async function resolve(value: unknown): Promise<unknown> {
  if (isContentImage(value)) {
    const key = `/src/assets/uploads/${value.__image}`;
    if (!Object.hasOwn(uploads, key)) {
      throw new Error(`Image not found in src/assets/uploads: ${value.__image}`);
    }
    return uploads[key]();
  }
  if (Array.isArray(value)) return Promise.all(value.map(resolve));
  if (typeof value === "object" && value !== null) {
    const entries = await Promise.all(
      Object.entries(value).map(async ([key, child]) => [key, await resolve(child)] as const),
    );
    return Object.fromEntries(entries);
  }
  return value;
}
```

## 3. src/content/content.functions.ts

Rewrite the exports for the site's own collections; keep the pattern (one server function per
read, drafts filtered, bodies stripped from list results, `notFound()` for unknown slugs).

```ts
// Server functions that read content. Content stays in the server bundle: pages get it from
// the prerendered HTML on first load, and from the Worker on client-side navigation.
// Resolve images in the route loader with withImages() (see images.ts).

import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { allBlogs, allLegals, home, siteInfo } from "content-collections";

const bySlug = (slug: unknown) => {
  if (typeof slug !== "string") throw new Error("slug must be a string");
  return slug;
};

export const getSiteInfo = createServerFn().handler(() => siteInfo);

export const getHomePage = createServerFn().handler(() => home);

/** Published posts, newest first, without their body. */
export const getBlogList = createServerFn().handler(() =>
  allBlogs
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ slug, title, description, date, cover }) => ({
      slug,
      title,
      description,
      date,
      cover,
    })),
);

/** One published post. Drafts are treated as missing. */
export const getBlog = createServerFn()
  .validator(bySlug)
  .handler(({ data: slug }) => {
    const post = allBlogs.find((p) => p.slug === slug && !p.draft);
    if (!post) throw notFound();
    const { content: _markdown, _meta, ...rest } = post;
    return rest;
  });

/** A developer-only legal page from content/internal/legal. */
export const getLegalPage = createServerFn()
  .validator(bySlug)
  .handler(({ data: slug }) => {
    const page = allLegals.find((p) => p.slug === slug);
    if (!page) throw notFound();
    const { content: _markdown, _meta, ...rest } = page;
    return rest;
  });
```

## 4. src/components/ContentLink.tsx

```tsx
import { Link } from "@tanstack/react-router";

type ContentLinkProps = {
  label: string;
  /** From a content file: internal ("/blogs") or external ("https://…", "mailto:…", "tel:…"). */
  href: string;
  className?: string;
};

/** A link whose URL comes from content, so it is only known at runtime. */
export function ContentLink({ label, href, className }: ContentLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}
```

ESLint (jsx-a11y) must be told that `<Link to>` is a valid href, or every `Link` is flagged. In
`eslint.config.js` rules:

```js
// TanStack's <Link> takes `to`, not `href`.
"jsx-a11y/anchor-is-valid": ["error", { components: ["Link"], specialLink: ["to"] }],
```

## 5. Redirects plugin (append to src/vite.plugins.ts)

Needs these imports at the top of `src/vite.plugins.ts` (plus `yaml` and `zod` as dev deps):

```ts
import { existsSync, readFileSync } from "node:fs";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { redirectsSchema } from "./content/schema.ts";
```

```ts
// -----------------------------
//  Redirects (content/redirects.yaml -> Cloudflare _redirects)
// -----------------------------

export interface CloudflareRedirectsOptions {
  /** The YAML list of redirects, editable in Pages CMS. Default: content/redirects.yaml */
  file?: string;
}

/**
 * Validates the redirects file and writes Cloudflare's `_redirects` into the client build.
 * Applies in `vite preview` and production, not in `vite dev`.
 */
export function cloudflareRedirects({
  file = "content/redirects.yaml",
}: CloudflareRedirectsOptions = {}): Plugin {
  return {
    name: "vite-plugin-cloudflare-redirects",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",

    generateBundle() {
      const filePath = path.resolve(file);
      if (!existsSync(filePath)) return;
      this.addWatchFile(filePath);

      const result = redirectsSchema.safeParse(parseYaml(readFileSync(filePath, "utf8")));
      if (!result.success) {
        this.error(`${file} is invalid:\n${z.prettifyError(result.error)}`);
      }

      const lines = result.data.map(({ from, to, status }) => `${from} ${to} ${status}`);
      this.emitFile({ type: "asset", fileName: "_redirects", source: `${lines.join("\n")}\n` });
    },
  };
}
```

Register it last in `vite.config.ts`: `cloudflareRedirects()`. Start `content/redirects.yaml`
with one harmless entry or `[]`.

## 6. Example route loaders

Single page with images (`src/pages/home.tsx`):

```tsx
import { ContentLink } from "#/components/ContentLink";
import { Image } from "#/components/media/Image";
import { getHomePage } from "#/content/content.functions";
import { withImages } from "#/content/images";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

// Content: content/pages/home.yaml (editable in Pages CMS)
export const Route = createFileRoute("/")({
  loader: async () => withImages(await getHomePage()),
  head: ({ loaderData }) =>
    seo({ path: "/", title: loaderData?.seo.title, description: loaderData?.seo.description }),
  component: Home,
});
```

Collection item (`src/pages/blogs/$blogSlug.tsx`):

```tsx
import { Image } from "#/components/media/Image";
import { getBlog } from "#/content/content.functions";
import { withImages } from "#/content/images";
import { formatDate } from "#/utils/date";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

// Content: content/blogs/<blogSlug>.md (editable in Pages CMS)
export const Route = createFileRoute("/blogs/$blogSlug")({
  loader: async ({ params }) => withImages(await getBlog({ data: params.blogSlug })),
  head: ({ loaderData, params }) =>
    seo({
      path: `/blogs/${params.blogSlug}`,
      title: loaderData?.title,
      description: loaderData?.description,
      image: loaderData?.cover?.src.src,
      imageAlt: loaderData?.cover?.alt,
      type: "article",
      publishedTime: loaderData?.date,
    }),
  component: BlogPost,
});
```

Markdown bodies are compiled at build time (`compileMarkdown` in the collection's `transform`)
and rendered with `<div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />`.
Raw HTML in Markdown is stripped by default, which is what you want for client-written content.
