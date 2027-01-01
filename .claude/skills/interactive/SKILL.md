---
name: interactive
description: Interactive components (Accordion, Dialog, Dropdown, Tabs, Slider, MegaMenu) and deferred hydration with <Hydrate> in this TanStack site starter - which component to use, what works before JavaScript loads, and when to wrap a part of a page in <Hydrate when={visible()}> or interaction(). Use it for FAQs, modals, popups, menus, tabs, carousels, mega menus, anything that opens, closes or moves, any useState or event handler in a page, and whenever page speed or JavaScript size comes up.
---

# Interactive components and hydration

Pages arrive as finished HTML. React then "hydrates" them, which makes buttons and state work.
By default the whole page hydrates as soon as it loads. `<Hydrate>` delays that for one part of the
page until it's needed, so less JavaScript runs on load.

## Pick a component

All of them are in `src/components/interactive/`, each with an anatomy example in its JSDoc.

| Need                                 | Component   | Works before hydration                                                       |
| ------------------------------------ | ----------- | ---------------------------------------------------------------------------- |
| FAQ, open and close sections         | `Accordion` | Fully (`<details>`)                                                          |
| Modal, confirmation, form in a popup | `Dialog`    | Opening and closing (`command` buttons). Controlled dialogs need React       |
| Menu under a button                  | `Dropdown`  | Click menus. Hover menus need React                                          |
| Switch between panels                | `Tabs`      | No: tabs switch after hydration. The first panel shows before                |
| Carousel                             | `Slider`    | Swiping and scrolling (`slide` effect). Arrows, dots and autoplay need React |
| Navigation with big panels           | `MegaMenu`  | Clicking. Hover needs React                                                  |

Build new interactive parts the same way: a native element first (`<details>`, `<dialog>`,
`popover`, `command`), then React for the rest.

## When to use `<Hydrate>`

```tsx
import { Hydrate } from "@tanstack/react-start";
import { idle, interaction, media, visible } from "@tanstack/react-start/hydration";

// Hydrates when it scrolls near the screen
<Hydrate when={visible()}>
  <Slider>...</Slider>
</Hydrate>

// Hydrates on the first hover or focus
<Hydrate when={interaction({ events: ["pointerenter", "focusin"] })}>
  <Dropdown openOn="hover">...</Dropdown>
</Hydrate>
```

Also available: `idle()` when the browser is free, and `media("(width <= 48rem)")` for one screen size.

| Wrap it                                     | Don't wrap it                                     |
| ------------------------------------------- | ------------------------------------------------- |
| Sliders, tabs and forms below the fold      | The navigation and the mobile menu                |
| Dropdowns and dialogs that wait for a click | Anything that must work the moment the page opens |
| Heavy components (GSAP, big lists)          | Static content: it has no JavaScript to delay     |

- Each `<Hydrate>` becomes its own small JavaScript file. Wrap whole blocks, not every button.
- A component inside `<Hydrate>` shows its server HTML until the trigger. Make that HTML look right (first slide, first tab).
- A component with state that must be right before the first click, such as a controlled dialog, needs `visible()` rather than `interaction()`.

See `src/components/sections/SectionShowcase.tsx` for every component wrapped this way.

## Motion

Interactive components take `duration` (milliseconds) and `ease` (an easing token name, such as
`"expo-out"`). They turn off their animation for visitors who ask for reduced motion. Keep that
when adding motion: `@media (prefers-reduced-motion: reduce)`.

## Check

Test with the keyboard: Tab reaches every control, Enter and Space use it, Escape closes it,
and focus goes back to the trigger. Then check it on a phone-sized screen.
