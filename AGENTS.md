<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `pnpm exec intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `pnpm exec intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

## Before you finish

Run `pnpm check`. It runs TypeScript, ESLint, Stylelint and Prettier, and its errors say how to fix them. `pnpm format` fixes what can be fixed automatically.

## Components

Everything in `src/components` follows these rules. ESLint and Stylelint check most of them.

### Files

- **Named exports only.** No `export default` and no dot notation (`Layout.Column`).
- **Parts live in the parent's file** and start with its name: `Layout` and `LayoutColumn`, `Button` and `ButtonIcon`. Every export starts with the file name.
- **Component files export only components and types.** Put shared constants and helper functions in `src/utils`, or hot reload falls back to a full page reload.
- **Order in a file:** imports, then each component followed by its own types, then one `css` block at the very bottom. The markup reads first, each type sits right under the component that uses it, and the styles for the whole file come last:

  ```tsx
  /** JSDoc */
  export function Card() {}
  export type CardProps = {};

  /** JSDoc */
  export function CardTitle() {}
  export type CardTitleProps = {};

  css`...`;
  ```

- **Imports:** inside `src/components` use relative paths (`../ui/Button`). Everywhere else use the `#/` alias (`#/components/ui/Button`).

### Props

- **Every component takes `render`** (default `true`) and returns `null` when it is `false`. A part that passes its props to another component (`CardTitle` to `Heading`) gets it from there. Page sections in `sections/` are the exception.
- **Props types are named `<Component>Props` and exported.** Document any prop whose meaning isn't obvious with a `/** */` comment.
- **Destructure in this order:** the component's own props, `render = true`, an empty line, then `className`, `style`, `children` and `...props`. The rest is always called `props`.
- **Polymorphic components set a default tag** (`<Tag extends ElementType = "div">`) unless `as` is required. Without it, TypeScript stops checking props.
- **Variants are optional** when there is a sensible default. Don't add a `variant` with a single value.
- **Gaps are always two props,** `rowGap` and `colGap`, which set `--_row-gap` and `--_col-gap`. Never a single `gap`.
- **Links:** a component that renders an `<a>` takes `href`. Add a `createLink()` version named `...Link` for pages on this site (`Button` and `ButtonLink`).

### Docs

- **Every exported component has a JSDoc:** one or two sentences on what it is and when to use it, then `@props` with its own props in backticks, comma-separated. Compound components add an `@example` titled `// --- Anatomy ---`.

### Styles

- **Layers and class names:** layout and text primitives (`structure/`, `typography/`, `Image`, `Icon`) use `@layer compositions` and a plain class (`.grid`). Everything else uses `@layer components` and `.<name>-component` on the root (`.dialog-component`). Parts are `.<name>-<part>` (`.dialog-title`).
- **State and variants go in data attributes** (`data-variant`, `data-open`), not in extra classes.
- **Private custom properties start with `--_`**, are declared at the top of the root rule, and are set from props with `styles()`.
- **Only design tokens from `src/styles/base.css`:** no hex colors and no `px`. Use logical properties (`inline-size`, `margin-block`), not physical ones (`width`, `margin-top`).
- **Property order** is set by Stylelint (`stylelint.config.js`); `pnpm format` sorts it.
