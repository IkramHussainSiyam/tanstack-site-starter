---
title: Type-Safe Markdown With Content Collections
description: Write posts in Markdown, check them with Zod, and read them in routes with full types. A wrong date fails the build, not the page.
author: Ikram
date: 2026-12-16
tags: [Content, TypeScript]
cover:
  src: type-safe-markdown-with-content-collections.jpg
  alt: Neatly labelled folders standing in a row on a shelf
---

Content in Markdown files is easy to write and easy to review in a pull request. What it usually lacks is checking: a typo in the front matter shows up as a broken page after deploy.

Content Collections fixes that.

## A collection is a schema

```ts
export const blogsCollection = defineCollection({
  name: "blogs",
  directory: "src/content/blogs",
  include: "*.md",
  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(160),
    date: z.iso.date(),
    tags: z.array(z.string()).max(3).default([]),
  }),
});
```

Every file in the folder is checked against the schema when you run `pnpm dev` or `pnpm build`. A title that's too long or a date like `next friday` stops the build, with the file name and the field.

## Transform adds what you don't want to write

The `transform` step runs after the check. This starter uses it to:

- turn the Markdown into HTML, with tables and task lists
- use the file name as the URL slug
- work out the reading time from the word count

## Read it through a server function

Routes never import the content directly. They call a server function:

```ts
export const getBlogList = createServerFn().handler(() =>
  allBlogs.map(({ html, content, ...blog }) => blog),
);
```

So the list page gets titles and dates, but not the full text of every post. The content stays out of the client bundle.

## When a client wants to edit

The same files can be edited in a form with Pages CMS. It's a Git-based CMS, so the schema still checks every save when the site builds.
