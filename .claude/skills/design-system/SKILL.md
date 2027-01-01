---
name: design-system
description: The design system of this TanStack site starter - tokens (spacing, colors, type, radii, easing), themes, breakpoints, the components in src/components and how pages are put together from them. Read it before building or restyling anything visual in this project - a page, a section, a card, a layout, spacing or colors - and before writing any CSS, so the result uses the existing components and tokens instead of new styles.
---

# Design system

Build with what exists, in this order:

1. **A component** from `src/components` ([list of all of them](references/components.md)).
2. **Component props**: `variant`, `textStyle`, `rowGap`, `theme` and so on.
3. **A utility class** from `src/styles/utils.css` (`text-color-2`, `mbs-4`, `radius-md`).
4. **New CSS** in a component's `css` block, with tokens only. This is the last resort.

## How a page is built

```tsx
<Section theme="dark" spaceTop="lg">
  {/* Section: space above and below, color theme, background */}
  {/* Container: the width, main | article | full */}
  <Container variant="main" rowGap="10">
    {/* ContentWrap: a text block with its alignment */}
    <ContentWrap alignment={{ base: "center" }}>
      <Eyebrow>Our work</Eyebrow>
      <Heading as="h2" textStyle="h2">
        Projects
      </Heading>
      <Text as="p" textStyle="lg">
        ...
      </Text>
    </ContentWrap>

    {/* Grid, Layout or HStack: the items */}
    <Grid variant="columns" colCount={{ base: 3, md: 1 }} rowGap="6" colGap="6">
      <Card>...</Card>
    </Grid>
  </Container>
</Section>
```

- **Section** is the outer block of every part of a page. It sets space above and below (`spaceTop`, `spaceBottom`: `none`, `sitemargin`, `sm`, `md`, `lg`, `header`) and the color `theme`.
- **Container** sets the width. `main` is the site width, `article` is for reading, `full` is edge to edge.
- **Layout** makes two columns (`columns` with a `ratio` like `[5, 7]`, `apart`, `stacked`). **Grid** makes many. **HStack** is a row that wraps (tags, buttons).
- **ContentWrap** groups a text block and sets its alignment.
- **Heading**: `as` is the level for screen readers and `textStyle` is the look. Use one `h1` per page and don't skip levels.
- Rows of buttons go in `<HStack variant="button-wrap">`.
- Repeated page parts become a section component in `src/components/sections/` (see `SectionHomeHero.tsx`).

## Tokens

All tokens are in `src/styles/base.css`. Use them as `var(--name)`: no hex colors, no `px`, no made-up values.

| Group             | Tokens                                                                               | Notes                                                                     |
| ----------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Spacing           | `--sp-1` … `--sp-10`                                                                 | Fluid: they shrink on small screens. Props take the number: `rowGap="6"`  |
| Section spacing   | `--sp-sec-sm`, `-md`, `-lg`, `-header`, `-sitemargin`                                | Through `Section`'s `spaceTop` and `spaceBottom`                          |
| Colors            | `--bg-1` `--bg-2` `--bg-3`, `--text-1` `--text-2` `--text-highlight`, `--border-c-1` | Change with the theme. Never use the raw `--clr-*` swatches in components |
| Status            | `--success` `--warning` `--info` `--destructive`                                     | For alerts and form errors                                                |
| Buttons and links | `--btn-1-*`, `--btn-2-*`, `--link-*`                                                 | Used by `Button`                                                          |
| Type              | `--ff-heading` `--ff-body`, `--fw-*`, `--lh-*`, `--ls-*`                             | Sizes come as text styles, below                                          |
| Text styles       | `display`, `h1`–`h6`, `lg`, `md`, `sm`                                               | `textStyle` prop, or the `.text-style-*` classes                          |
| Borders           | `--border-w-1` `--border-w-2`, `--radius-sm` `-md` `-lg` `-round`                    |                                                                           |
| Width             | `--mw-main` `--mw-article`                                                           | Through `Container`                                                       |
| Layers            | `--z-below` … `--z-top`                                                              | `sticky`, `overlay`, `modal`, `dropdown`, `toast`                         |
| Ratios            | `--ratio-16x9`, `-1x1`, `-4x5`, …                                                    | Through `Image`'s `ratio`                                                 |
| Easing            | `--power1-out` … `--back-in-out`                                                     | Components take the name: `ease="expo-out"`                               |

**Themes:** `light` (default), `dark` and `brand`. Set one with `<Section theme="dark">` or `data-theme` on any element. The color tokens switch inside it, so components work on every theme without changes.

**Sizes in CSS:**

- `fluid(max, min)` in `rem` scales a value with the screen, for example `fluid(3rem, 2rem)`.
- `rem` for fixed sizes, `em` for widths of headings (`maxWidth="10em"`), `ch` for widths of body text.

## Responsive

Breakpoints are desktop-first: `lg` 64em, `md` 48em, `sm` 30em.

- **In props:** `base` is the largest screen, and `lg`, `md` and `sm` override it as the screen gets smaller. `colCount={{ base: 3, md: 1 }}` is three columns, then one.
- **In CSS:** `@media (width <= bkp(md)) { ... }`.

Layouts and grids already stack on small screens. Check a page at 360px wide before finishing.

## Show, hide and variants

- `render={false}` hides any component (except sections). Use it for content toggles, such as `render={content.showBanner}`.
- `.hide-lg`, `.hide-md` and `.hide-sm` hide an element from that screen size down. `.show-*` brings it back.
- Variants are data attributes (`data-variant`), styled in the component's own CSS.

## Adding or changing a component

Read the `build-component` skill. After changing a component's JSDoc, run `pnpm docs:components` to update [the component list](references/components.md).
