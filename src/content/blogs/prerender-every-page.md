---
title: Prerendering Every Page, Including Ones You Forgot
description: How crawlLinks finds every page from your links, writes it to HTML at build time, and builds the sitemap for you.
author: Ikram
date: 2026-11-17
tags: [TanStack Start, Performance]
cover:
  src: prerender-every-page.jpg
  alt: Rows of printed pages coming off a printing press
---

A marketing site should be HTML before anyone asks for it. TanStack Start can do that with prerendering, and this starter turns it on for every page.

## The config

It all lives in `src/tanstack.config.ts`:

```ts
prerender: {
  enabled: true,
  autoStaticPathsDiscovery: true,
  crawlLinks: true,
},
sitemap: {
  enabled: true,
  host: site.url,
},
```

`crawlLinks` is the important part. The build starts at `/`, renders it, reads every link on the page, and renders those too. A blog post you link from the list page is found without any extra config.

## What you get after `pnpm build`

| File                       | What it is                                     |
| -------------------------- | ---------------------------------------------- |
| `dist/client/index.html`   | The home page, ready to serve                  |
| `dist/client/blogs/*.html` | One file per post                              |
| `dist/client/sitemap.xml`  | Every prerendered page, without `noindex` ones |

## Pages nobody links to

If a page isn't linked from anywhere, the crawler can't find it. Either link it (from the footer, for example) or add it to the prerender `pages` list yourself.

## Pages that shouldn't be prerendered

Some routes need a fresh answer on every request, like a search page. Exclude them with the `filter` option in the same file. They still work; Cloudflare runs them on request instead.

## Check it

After a build, open `dist/client` and look. If a page is missing there, a visitor will wait for it. If it's there, it's served as a plain file.
