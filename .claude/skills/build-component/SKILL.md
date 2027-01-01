---
name: build-component
description: Create or change a component in src/components of this TanStack site starter - file layout, props, the render prop, JSDoc, the css block, class names, data attributes, private --_ variables and ...Link versions, so it passes the project's ESLint and Stylelint rules on the first try. Use it whenever a new component, card, section or component part is needed, when an existing component gets a new prop or variant, or when `pnpm check` reports a component convention error.
---

# Build a component

First check [the component list](../design-system/references/components.md). Most of the time
the answer is to compose existing components in a section, not to write a new one.

| Need                                                 | Where                                     |
| ---------------------------------------------------- | ----------------------------------------- |
| A part of a page, built from existing components     | `src/components/sections/SectionName.tsx` |
| A ready-made card used in several places             | `src/components/cards/`                   |
| A new building block (layout, text, UI, interactive) | the matching folder                       |

## Template

```tsx
import type { Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { Heading, type HeadingProps } from "../typography/Heading";

/**
 * A quote from a client, with their name below. Use it on landing and service pages.
 *
 * @props `variant`, `rowGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Quote>
 *   <blockquote>...</blockquote>
 *   <QuoteAuthor as="h3">...</QuoteAuthor>
 * </Quote>
 */
export function Quote({
  variant = "plain",
  rowGap,
  render = true,

  className,
  style,
  ...props
}: QuoteProps) {
  if (!render) {
    return null;
  }

  return (
    <figure
      className={clsx("quote-component", className)}
      data-variant={variant}
      style={styles({ "--_row-gap": spaceValue(rowGap) }, style)}
      {...props}
    />
  );
}

export type QuoteProps = ComponentPropsWithRef<"figure"> & {
  /** `plain` has no background, `boxed` sits in a tinted box. Default: `plain` */
  variant?: "plain" | "boxed";
  rowGap?: Space;
  render?: boolean;
};

/**
 * The quote's name line. It passes its props to `Heading`, so it gets `render` from there.
 *
 * @props all `Heading` props
 */
export function QuoteAuthor({ className, ...props }: QuoteAuthorProps) {
  return <Heading textStyle="h6" className={clsx("quote-author", className)} {...props} />;
}

export type QuoteAuthorProps = HeadingProps;

css`
  @layer components {
    .quote-component {
      --_row-gap: var(--sp-3);

      display: grid;
      row-gap: var(--_row-gap);

      &[data-variant="boxed"] {
        padding: var(--sp-6);
        border-radius: var(--radius-md);
        background-color: var(--bg-2);
      }
    }
  }
`;
```

## Rules

ESLint and Stylelint check most of these, and their errors say how to fix them.

**Files**

- Named exports only, no `export default`. Every export starts with the file name: `Quote`, `QuoteAuthor`, `QuoteProps`.
- Parts live in the parent's file. No dot notation (`Quote.Author`).
- A component file exports only components and types. Constants and helpers go in `src/utils`, or hot reload breaks.
- Order: imports, then each component followed by its own types, then one `css` block at the very bottom.
- Imports inside `src/components` are relative (`../ui/Button`). Everywhere else use `#/`.

**Props**

- Every component takes `render` (default `true`) and returns `null` when it's `false`, after any hooks. A part that spreads its props into another component (`QuoteAuthor` into `Heading`) gets it from there. Sections are exempt.
- Props types are named `<Component>Props` and exported. Comment any prop whose meaning isn't obvious.
- Destructure in this order: own props, `render = true`, an empty line, then `className`, `style`, `children` and `...props`.
- Polymorphic components (`as`) set a default tag: `<Tag extends ElementType = "div">`.
- Variants are optional with a sensible default. No `variant` with one value.
- Spacing is `rowGap` and `colGap` (`Space` tokens), never a single `gap`.
- A component that renders an `<a>` takes `href`, and gets a `createLink()` version named `...Link` for pages on this site (see `BadgeLink` in `src/components/ui/Badge.tsx`).

**Docs**

- Every exported component has a JSDoc: one or two sentences on what it is and when to use it, then `@props` with its own props. Compound components add an `// --- Anatomy ---` example.
- Then run `pnpm docs:components`, which updates the component list that agents read.

**Styles**

- Layout and text primitives (`structure/`, `typography/`, `Image`, `Icon`) use `@layer compositions` and a plain class (`.grid`). Everything else uses `@layer components`, `.<name>-component` on the root and `.<name>-<part>` on parts.
- State and variants are data attributes (`data-variant`, `data-open`), not extra classes.
- Private custom properties start with `--_`, sit at the top of the root rule, and are set from props with `styles()`.
- Tokens only: no hex colors, no `px` (see the `design-system` skill). Logical properties: `inline-size`, `margin-block-start`, not `width` or `margin-top`.
- Property order is set by Stylelint. `pnpm format` sorts it.

## Interactive components

Use native HTML first (`<details>`, `<dialog>`, `popover`, `command` buttons), so the component works before React loads. Read the `interactive` skill.

## Check

`pnpm check` passes, and the component is used somewhere you can see it: a page, or the showcase in `src/components/sections/SectionShowcase*.tsx`.
