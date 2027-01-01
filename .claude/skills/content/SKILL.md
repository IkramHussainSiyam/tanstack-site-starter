---
name: content
description: Content in this TanStack site starter - Markdown and YAML files in src/content read through Content Collections with Zod schemas, blog posts, page text singletons, and the server functions that load them into pages. Use it whenever someone asks to add or edit a blog post, add a field to content, move hard-coded page text into a content file, add a new collection (projects, team, testimonials, services), or load content into a page.
---

# Content

Content lives in `src/content/` as Markdown (with a YAML header) or YAML. Each file or folder is
registered in `content-collections.ts` with a Zod schema. A missing or wrong field fails the
build and names the file.

| Name        | File                         | Kind                                      |
| ----------- | ---------------------------- | ----------------------------------------- |
| `home-page` | `src/content/home-page.md`   | Singleton: one file, the text of one page |
| `blogs`     | `src/content/blogs/*.md`     | Collection: one file per post             |
| `redirects` | `src/content/redirects.yaml` | Singleton, see the `redirects` skill      |

## Add a blog post

Create `src/content/blogs/<slug>.md`. The file name is the URL: `/blogs/<slug>`.

```md
---
title: Prerendering Every Page # up to 80 characters
description: How the build finds... # up to 160 characters
author: Ikram
date: 2026-11-17 # YYYY-MM-DD, newest shows first
tags: [TanStack Start, Performance] # up to 3
cover: # optional
  src: prerender-every-page.jpg # a file in src/assets/images/blogs/
  alt: Rows of printed pages coming off a printing press
---

The post, in Markdown. Tables, task lists and footnotes work.
```

Without a cover file, the starter image shows and the dev server prints a warning.

## Load content into a page

Content is read in server functions in `src/content/content.functions.ts`, so it stays out of
the browser's JavaScript. A route calls them in its `loader`:

```ts
// src/content/content.functions.ts
import { allBlogs, homePage } from "#content-collections";
import { createServerFn } from "@tanstack/react-start";

export const getHomePageContent = createServerFn().handler(() => homePage);
```

```tsx
// src/pages/home.tsx
export const Route = createFileRoute("/")({
  loader: () => getHomePageContent(),
  component: Home,
});

function Home() {
  const content = Route.useLoaderData();
  return <SectionHomeHero {...content} />;
}
```

- Import from `#content-collections` only in server functions.
- Sections take content as props. They don't import content themselves.
- Images named in content (such as blog covers) are turned into `<Image>` sources in the route's loader, with `blogCover()` from `src/content/images.ts`.

## Add a field

1. Add it to the schema in `content-collections.ts`. Use `.optional()` or `.default()` when older files don't have it.
2. Add it to the files.
3. Use it. Types update by themselves.

Markdown in a short field: `z.string().transform((v) => marked.parseInline(v, { async: false }))`,
then render it with `dangerouslySetInnerHTML` (see `description` in `home-page`).

## Add a collection or a page's text

- **One page's text** (about page, services page): a singleton, like `homePageSingleton`, with a `.md` file.
- **A list** (projects, team, testimonials): a collection, like `blogsCollection`, with a folder.

Register it in `defineConfig({ content: [...] })`, add a server function, and load it in the route.

## Client editing

To let a client edit this content in a browser, read the `add-pages-cms` skill.
