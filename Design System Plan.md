# Design System Plan

A design system for building client **marketing websites** with this starter. It is not for dashboards or apps.

Based on Lumos (Webflow and Astro), adapted to React and TanStack Start.

**The goal:** set up a new client site by changing token values to match Figma, then build pages mostly from existing components.

## Principles

1. **Tokens hold every design decision.** Components never contain a raw color, font size or spacing value.
2. **The parent owns the spacing.** A component has no outer margin of its own.
3. **Use the platform first.** Native HTML and CSS, then React. No vanilla JS scripts that change elements React renders.
4. **Add things when a project needs them.** A component joins the starter once two client sites have needed it.
5. **Accessible by default.** Contrast, focus, keyboard and reduced motion are part of "done".

## 1. CSS structure

### Layers

The order is already set in `src/styles/_style.css`:

```css
@layer reset, base, compositions, components, utils;
```

A later layer always wins, whatever the selector. Every rule must be inside a layer, because unlayered CSS beats all of them.

| Layer          | What goes in it                                    | Where it lives                                              |
| -------------- | -------------------------------------------------- | ----------------------------------------------------------- |
| `reset`        | Browser reset                                      | `styles/reset.css`                                          |
| `base`         | Fonts, tokens, themes, `body`, focus, selection    | `styles/base.css`, `styles/tokens.css`, `styles/themes.css` |
| `compositions` | Section, Container, Grid, ContentWrap, text styles | Component file, or `styles/text.css`                        |
| `components`   | Button, Card, Accordion and the rest               | The component's own `css` block                             |
| `utils`        | One-off overrides                                  | `styles/utils.css`                                          |

### Breakpoints

Three widths, used through the `bkp()` function: `@media (width <= bkp(md))`.

| Name | Value  | Pixels |
| ---- | ------ | ------ |
| sm   | `30em` | 480    |
| md   | `48em` | 768    |
| lg   | `64em` | 1024   |

CSS variables don't work inside media queries, so the values live in `postcss.config.js`. A misspelled name fails the build. `bkp()` is for screen breakpoints only. Container queries use their own value, chosen for that component: `@container (width <= 22rem)`.

Reach for a breakpoint last. Fluid tokens handle size, and auto-fit grids handle columns. Use a container query when a component must adapt to its slot, such as a card.

## 2. Tokens

### Two levels

1. **Raw values**: `--clr-brand`, `--clr-dark-300`. Named to match Figma. Only `themes.css` uses them.
2. **Meaning**: `--bg-1`, `--text-1`, `--btn-1-bg`. Components use only these.

### Token list

| Group        | Tokens                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| Site         | `--site-viewport-min`, `--site-viewport-max`, `--site-fluid`, `--site-margin`, `--site-gutter`, `--site-width` |
| Max width    | `--max-w-main`, `--max-w-article`, `--max-w-full`                                                              |
| Font family  | `--ff-body`, `--ff-heading`                                                                                    |
| Font weight  | `--fw-regular`, `--fw-medium`, `--fw-semibold`, `--fw-bold`                                                    |
| Line height  | `--lh-sm`, `--lh-md`, `--lh-lg`, `--lh-xl`                                                                     |
| Letter space | `--ls-tight`, `--ls-normal`, `--ls-loose`                                                                      |
| Space        | `--sp-1` to `--sp-10`                                                                                          |
| Section      | `--sp-section-small`, `-medium`, `-large`, `-header`                                                           |
| Border       | `--border-w-1`, `--border-w-2`                                                                                 |
| Radius       | `--radius-small`, `--radius-md`, `--radius-large`, `--radius-round`                                            |
| Focus        | `--focus-w`, `--focus-offset`, `--focus-style`                                                                 |
| Header       | `--nav-height`, `--banner-height`, `--header-height-total`                                                     |
| Z-index      | `--z-below`, `--z-raised`, `--z-sticky`, `--z-overlay`, `--z-dropdown`, `--z-toast`                            |
| Ratio        | `--ratio-16x9`, `--ratio-3x2`, `--ratio-1x1`, `--ratio-4x5`                                                    |
| Motion       | `--hover-duration`, `--hover-ease`, `--open-duration`, `--open-ease`                                           |

Notes:

- **Font weights** are one set. Split them by family only if a project needs it.
- **Z-index** tokens are named by purpose, not number. Native dialogs and popovers sit above everything already, so they need none.
- **Shadows** are left out. Add `--shadow-*` if the Figma file has them.
- **Component-only variables** start with `--_`, such as `--_row-gap`.

### Fluid values

```css
:root {
  --site-viewport-min: 20;
  --site-viewport-max: 85;
  /* 0 at the smallest screen, 1rem at the largest */
  --site-fluid: calc(
    (100vw - var(--site-viewport-min) * 1rem) /
      (var(--site-viewport-max) - var(--site-viewport-min))
  );

  /* fluid(max, min) */
  --h1-fs: fluid(5rem, 3rem);
}
```

- `fluid()` is our own function in `postcss.config.js`. It builds `clamp(3rem, 3rem + 2 * var(--site-fluid), 5rem)`, so the screen range is set in CSS only.
- `fluid()` and `bkp()` work in CSS only, not in `style={{ }}` or props.
- Not `progress()` yet: it only reached all major browsers in September 2026. In an older browser the whole font size is dropped, so headings shrink to body size. Revisit in 2028.
- Large fluid ranges can stop text from growing when a visitor zooms. Test headings at 200% zoom.

## 3. Colors and themes

Three themes: `light`, `dark`, `brand`. They are set with one attribute, on a section, a card or the whole page:

```html
<section data-theme="dark"></section>
```

Themes are chosen by the designer per section. This is not a visitor light/dark switch.

### Theme tokens

| Group      | Tokens                                                         |
| ---------- | -------------------------------------------------------------- |
| Background | `--bg-1`, `--bg-2`, `--bg-3`, `--bg-skeleton`                  |
| Text       | `--text-1`, `--text-2`, `--text-highlight`                     |
| Border     | `--border-c-1`                                                 |
| Selection  | `--selection-bg`, `--selection-text`                           |
| Button 1–2 | `--btn-1-bg`, `-text`, `-border`, each with a `-hover` version |
| Link       | `--link-text`, `--link-border`, each with a `-hover` version   |
| Header     | `--header-bg`                                                  |
| Form state | `--destructive`, `--success`                                   |

### Write derived colors once

Most theme colors come from a few others. Put those in one shared block, so each theme sets only what is different:

```css
:root,
[data-theme] {
  --text-2: color-mix(in oklab, var(--text-1) 66%, transparent);
  --border-c-1: color-mix(in oklab, var(--text-1) 20%, transparent);
  --btn-1-border: var(--btn-1-bg);

  background-color: var(--bg-1);
  color: var(--text-1);
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg-1: var(--clr-dark-300);
  --text-1: var(--clr-white-100);
  --btn-1-bg: var(--clr-brand);
}
```

- The `[data-theme]` selector is required. Without it, a dark section keeps the light theme's derived colors.
- Mix from `var(--text-1)`, never `currentcolor`. With `currentcolor`, secondary text inside secondary text fades twice.

### Contrast

In every theme, body text needs at least 4.5:1 against its background. Large headings, button borders and focus outlines need 3:1. Check `--text-2`, `--text-highlight` and button hover states first, as these fail most often.

## 4. Typography

### Text styles

`display`, `h1`–`h6`, `text-large`, `text-main`, `text-small`, `eyebrow`.

Each sets: family, weight, size, line height, letter spacing, transform, wrap and bottom margin. Each has one class: `.text-style-h1`, `.text-style-main`.

### Rules

- **Level and look are separate.** `<Heading tag="h2" variant="h4">` keeps the document outline right while matching the design.
- **Bottom margin is only a suggestion.** The text style stores it as `--_margin-bottom`. Only `ContentWrap` and `RichText` apply it, and they remove it from the last child.
- **Limit line length** with `ch`, using the `maxWidth` prop.

### Fonts

- Use WOFF2, and a variable font where one exists.
- Preload only the one or two files visible at the top of the page.
- Add a font in `src/fonts.config.ts`, then use the same name in `--ff-body` or `--ff-heading`.
- Limit the width of big headings with `em`, not `ch`. `ch` depends on the font, so lines can break differently until it loads.

## 5. Spacing

- **Inside components and between items:** `--sp-1` to `--sp-10`.
- **Top and bottom of sections:** `--sp-section-*`. This is usually the only part to change to match Figma.
- **Gaps** are props on layout components (`rowGap="6"`), not a separate token collection.

## 6. Class naming

| Type        | Pattern                    | Example                               |
| ----------- | -------------------------- | ------------------------------------- |
| Composition | Plain name                 | `.section`, `.container`, `.grid`     |
| Block       | Component name, then child | `.card`, `.card-title`                |
| Exception   | Data attribute             | `data-variant="cover"`, `data-theme`  |
| Utility     | Property and value         | `.text-align-center`, `.radius-small` |

- **Variants use data attributes only.** No `is-*` classes, so there is one way to do it.
- **For open, selected or disabled states, style the real attribute:** `[open]`, `[aria-selected="true"]`, `:disabled`.
- **Name children by role:** `.card-list`, not `.card-grid`.
- **From outside, a component accepts only utility classes.** If it needs a new look, add a variant.

### Values that change per instance

| Need                             | Use            | Example                                        |
| -------------------------------- | -------------- | ---------------------------------------------- |
| A free value                     | Local variable | Heading max width, section space, grid columns |
| A named look, several properties | Data attribute | `data-theme`, `data-variant`                   |
| A fixed one-off                  | Utility class  | `.sr-only`, `.text-align-center`               |

Pages set local variables through props: `<Heading maxWidth="18ch">` becomes `--_mw: 18ch`.

Always declare the default in the component's own class. CSS variables inherit, so without it a nested element picks up its parent's value:

```css
.heading {
  --_mw: none;
  max-width: var(--_mw);
}
```

Don't use `attr()` for this yet. Its support for all properties is still limited.

## 7. Utilities

Keep a small set, for changing one instance. If an element needs three or more, make a variant.

**Include:** text color, text styles, text align, background, radius, max width, hide/show by breakpoint, `sr-only`, `margin-trim`, line clamp, object fit.

**Leave out:** numbered padding, margin and gap classes. Layout props and component CSS cover these.

Avoid short names like `pb-4`. Most people and AI tools read it as padding-bottom, but in logical naming it means top and bottom.

## 8. Components

Two kinds:

- **Open:** takes `children`. Section, Container, Grid, ContentWrap.
- **Closed:** takes content props and keeps the same structure everywhere. Card, CTA section.

### Rules for every component

- One file, holding its markup, types and `css` block.
- Named exports only. Parts live in the same file and start with its name: `Layout`, `LayoutColumn`. No dot notation.
- Accepts `className` and the element's normal HTML props.
- Variant-only props are typed so a wrong combination is an error.
- To hide something, use React: `{showCta && <Cta />}`. No `render` prop is needed.
- A closed component skips the wrapper of any optional content that is missing.
- Static by default. Interactive components load their JavaScript when needed, using Start's deferred hydration.

### Version 1

| Group       | Components                                                  |
| ----------- | ----------------------------------------------------------- |
| Layout      | PageLayout, SkipLink, Header, Footer                        |
| Structure   | Section, Container, Grid, ContentWrap, ButtonWrap           |
| Typography  | Heading, Text, Eyebrow, RichText                            |
| Media       | Image (done, needs `ratio` and `fit`), Icon, Video, Overlay |
| UI          | Button                                                      |
| Cards       | Card, with variants                                         |
| Interactive | Accordion, Dialog, Tabs, Slider                             |
| Form        | Form, Field, Input, Textarea, Select, Checkbox, Radio       |
| Sections    | One example: CTA                                            |

### Notes on specific components

- **Section** takes `theme`, `spaceTop`, `spaceBottom`. Two neighbors with the same background get double spacing, so set one side to `none`.
- **ContentWrap** holds eyebrow, heading, text and buttons. Its `align` prop centers all of them together.
- **Grid** takes `columns` and `minWidth`, and wraps by itself.
- **Button** has one look with three outputs: `to` for a type-safe internal link, `href` for an external link, otherwise a `<button>`.
- **RichText** styles HTML from Content Collections: headings, lists, quotes, images, code and tables. It replaces separate List, Table and Article components.
- **Card**, when clickable, has one real link on the title that stretches over the card. Never wrap the whole card in a link.
- **Accordion** uses `<details name="...">`. **Dialog** uses `<dialog>`.
- **Slider** starts with CSS scroll snap. JavaScript only adds the arrows and dots.
- **Tabs** use React state and support arrow keys.
- **Field** connects the label, hint and error message to its input.

### Added when a project needs it

Badge, Avatar, Alert, Breadcrumb, Separator, Marquee, Dropdown, Iframe, Range.

## 9. Page structure

```tsx
<PageLayout>          // SkipLink, Header, <main id="main">, Footer
  <Section theme="dark" spaceTop="header">
    <Container>
      <ContentWrap align="center">
        <Eyebrow>…</Eyebrow>
        <Heading tag="h1" variant="display">…</Heading>
        <Text variant="large">…</Text>
        <ButtonWrap>
          <Button to="/contact">…</Button>
        </ButtonWrap>
      </ContentWrap>
    </Container>
  </Section>
</PageLayout>
```

- One `h1` per page.
- Pages contain no CSS. They only arrange components.
- Landing pages without a header or footer get their own layout.

## 10. Motion

- Use the motion tokens for every transition.
- Put hover styles inside `@media (hover: hover)`.
- Turn off movement under `prefers-reduced-motion: reduce`.
- Content must be visible without JavaScript. Never start text hidden and wait for a script to show it.

## 11. Keeping it consistent

- **Style guide page** at `/style-guide`: every token, text style, component and variant in all three themes. Excluded from the sitemap and set to `noindex`.
- **Token check** added to `pnpm lint`: fails if CSS uses a variable that is never defined.
- **Rules in `AGENTS.md`**: a short version of this plan, so AI tools follow the system.
- **Video recording** is optional, once the system has been used on a real site.

## 12. New client site checklist

1. Add the fonts and set `--ff-body` and `--ff-heading`.
2. Set `--site-viewport-max`, `--site-margin` and `--site-gutter` from Figma.
3. Replace the raw colors, then map them in each theme.
4. Set sizes and weights for each text style.
5. Set the section spacing, radius and nav height.
6. Open `/style-guide` and check contrast, phone width and 200% zoom.
7. Start building pages.

## 13. Build order

1. **Foundation:** reset, tokens, themes, text styles, fonts, token check.
2. **Structure:** PageLayout, Section, Container, Grid, ContentWrap, Heading, Text, Eyebrow, Button, and the style guide page.
3. **Trial:** build one real homepage from Figma. Fix whatever feels awkward before continuing.
4. **Content:** RichText, Card, Icon, Video, Overlay, Header, Footer.
5. **Interactive and forms.**
6. **Document:** `AGENTS.md` rules, README.
