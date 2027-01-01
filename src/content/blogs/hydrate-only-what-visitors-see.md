---
title: Hydrate Only What the Visitor Sees
description: TanStack Start's Hydrate component delays React until a part of the page is needed. Here's how we use it for sliders, tabs and menus.
author: Ikram
date: 2026-12-01
tags: [React, Performance]
cover:
  src: hydrate-only-what-visitors-see.jpg
  alt: A single plant sprouting in a row of empty pots
---

A prerendered page arrives as HTML. Then React hydrates it: it runs every component again in the browser to attach event handlers. On a long page, most of that work is for things far below the fold.

TanStack Start's `<Hydrate>` component lets you wait.

## The idea

```tsx
import { Hydrate } from "@tanstack/react-start";
import { visible } from "@tanstack/react-start/hydration";

<Hydrate when={visible({ rootMargin: "200px" })}>
  <Slider>...</Slider>
</Hydrate>;
```

The slider's HTML is on the page from the start. React hydrates it only when it's about to scroll into view. The JSX inside the boundary is also split into its own small file, which loads at that moment.

## Pick the right moment

- `visible()` for things below the fold: sliders, tabs.
- `interaction()` for menus: hydrate on the first hover or focus.
- `idle()` for things that can wait until the browser is free.
- `media("(width <= 48rem)")` for parts that only need JavaScript on phones.
- `never()` for parts that work without JavaScript at all.

## Native HTML makes this easier

The less a component needs React, the later it can hydrate. Our accordion is built on `<details>`, so it gets `never()`: it opens and closes with no JavaScript. Dialogs and click menus use the `command` attribute, so their buttons work before hydration too.

## One catch

A hover menu with `interaction()` hydrates on the first hover, so that first hover only loads the code. If that matters, use `visible()` instead.

Start by wrapping what's below the fold, then check the Network tab: nothing from those boundaries should load until you scroll.
