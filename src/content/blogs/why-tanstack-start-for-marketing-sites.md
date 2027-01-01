---
title: Why We Build Marketing Sites With TanStack Start
description: Type-safe routes, plain React, and pages that ship as HTML. Why a framework made for apps works well for fast marketing sites too.
author: Ikram
date: 2026-11-03
tags: [TanStack Start, Architecture]
cover:
  src: why-tanstack-start-for-marketing-sites.jpg
  alt: A tidy desk with a laptop showing code next to a notebook
---

Most marketing sites don't need much: fast pages, good SEO, a few forms and some content a client can change. So why use TanStack Start, a framework that can also build full apps?

Because the same stack covers both. The team that builds the client's dashboard can build their marketing site, with the same components and the same habits.

## What we get

- **Type-safe routing.** Every `<Link to="...">` is checked. Rename a page and the build shows every broken link.
- **Plain React.** No new template language. Components from the app work on the site.
- **Server functions.** Content is read on the server with `createServerFn`, so Markdown never ends up in the client bundle.
- **Prerendering.** Every page is built to HTML at build time, so the site is as fast as a static one.

## What we leave out

A site isn't an app, so this starter says no to a lot:

1. No client-side data fetching for content. Loaders call server functions at build time.
2. No component library. The components are small and built on native HTML: `<details>`, `<dialog>`, popovers.
3. No CSS framework. Plain CSS with design tokens and cascade layers.

## Is it worth it?

For a one-page site, probably not. For a site with a blog, a few forms and a team that already writes React, yes. You build pages the way you already build apps, and the visitor still gets static HTML.

> Measure before you switch. Build the same page in both frameworks and compare the numbers, not the opinions online.
