---
title: Interactive Components Built on Native HTML
description: Accordions, dialogs and menus that lean on details, dialog and popover. Less JavaScript, fewer bugs, and they work before React loads.
author: Ikram
date: 2026-12-28
tags: [Components, Accessibility]
cover:
  src: interactive-components-on-native-html.jpg
  alt: Wooden building blocks stacked into a simple tower
---

Component libraries for apps do a lot: focus traps, keyboard maps, positioning engines. A marketing site needs a fraction of that, and the browser now does most of it for free.

## What the browser gives you

| Component | Built on                  | The browser handles                                            |
| --------- | ------------------------- | -------------------------------------------------------------- |
| Accordion | `<details>` + `<summary>` | Opening, closing, one-open-at-a-time with `name`, find-in-page |
| Dialog    | `<dialog>`                | Focus trap, Escape, backdrop, focus back to the button         |
| Dropdown  | `popover`                 | Escape, outside clicks, closing other menus                    |

## Buttons without JavaScript

The `command` attribute connects a button to a dialog or popover:

```html
<button command="show-modal" commandfor="newsletter">Subscribe</button>
<dialog id="newsletter">...</dialog>
```

That button works before React has loaded. React only adds what HTML can't: controlled state, like closing the dialog after a form is sent.

## Animation in CSS

Opening and closing animate with CSS alone:

- `@starting-style` gives an element a state to animate _from_ when it appears.
- `transition-behavior: allow-discrete` keeps a closing dialog on screen until its animation ends.
- The accordion's height uses the grid trick: a row that goes from `0fr` to `1fr`.

Every component takes `duration` and `ease` props, and visitors who ask for reduced motion get no animation.

## Where JavaScript still helps

The slider uses GSAP to glide between slides with a custom ease, and TanStack Hotkeys for the arrow keys. GSAP loads only on the first click, so a visitor who never touches the slider never downloads it.

Start with the element the browser already has. Add JavaScript only for the part it can't do.
