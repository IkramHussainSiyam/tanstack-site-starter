# Design System Checklist

40 days, at about 1–2 hours a day. Five days a week, that is roughly 8 weeks.

- A "day" is one work session. Skip days whenever you like, and split a day if it runs long.
- The number after each title (§4) is the section to read in `Design System Plan.md`.
- Finish the "Done when" line before moving on. Commit at the end of each day.

| Phase                    | Days  |
| ------------------------ | ----- |
| 1. Foundation            | 1–9   |
| 2. Structure             | 10–16 |
| 3. Trial homepage        | 17–20 |
| 4. Content components    | 21–27 |
| 5. Interactive and forms | 28–37 |
| 6. Finish                | 38–40 |

## ✅ Day 0

- [x] CSS layer order in `_style.css`
- [x] `fluid()` and `bkp()` in `postcss.config.js`
- [x] `--site-viewport-min`, `--site-viewport-max` and `--site-fluid`
- [x] `css` blocks inside components
- [x] `Image` component (needs `ratio` and `fit`, day 22)

---

## ✅ Phase 1: Foundation

### ✅ Day 1: Reset (#1)

- [x] Bring over the full `reset.css` from the Lumos Astro project
- [x] Check that `h5` is included (it is missing today)
- [x] Remove `padding: 5rem` from `body`

**Done when:** the home page shows plain, unstyled content with no space around it.

### ✅ Day 2: Fonts (#4)

- [x] Convert the fonts to WOFF2, or use variable fonts
- [x] Update `@font-face` in `base.css`
- [x] Preload only the one or two files used at the top of the page, in `fonts/index.ts`
- [x] Delete the old TTF files

**Done when:** the Network tab shows one or two font preloads instead of eight.

### ✅ Day 3: Tokens, layout and spacing (§2, §5)

- [x] Create `styles/tokens.css` and import it in the `base` layer
- [x] Move `--site-viewport-min`, `--site-viewport-max` and `--site-fluid` into it
- [x] Site: `--site-margin`, `--site-gutter`, `--site-width`
- [x] Max width: main, article, full
- [x] Space 1–10, using `fluid()`
- [x] Section space: small, medium, large, header

**Done when:** a test box with `padding: var(--sp-6)` changes size as you resize the window.

### ✅ Day 4: Tokens, everything else (§2)

- [x] Font families, weights, line heights, letter spacing
- [x] Border widths and radius
- [x] Focus, header heights, z-index, ratios
- [x] Motion: hover and open, duration and ease

**Done when:** every row of the plan's token table exists in `tokens.css`.

### ✅ Day 5: Colors and light theme (§3)

- [x] Raw colors, named as in Figma
- [x] Shared `:root, [data-theme]` block for derived colors
- [x] Light theme
- [x] Mix from `var(--text-1)`, never `currentcolor`

**Done when:** the page uses `--bg-1` and `--text-1`, with no raw colors outside `themes.css`.

### ✅ Day 6: Dark and brand themes (§3)

- [x] Dark theme, with `color-scheme: dark`
- [x] Brand theme
- [x] Check contrast in all three: 4.5:1 for text, 3:1 for large headings, borders and focus

**Done when:** three boxes, one per theme, each show the right background, text and border.

### ✅ Day 7: Text styles (§4)

- [x] Create `styles/text.css` in the `compositions` layer
- [x] Tokens and class for display and h1–h6
- [x] Tokens and class for text large, main, small and eyebrow
- [x] Each class stores its bottom margin as `--_margin`

**Done when:** every text style looks right on phone and desktop, and at 200% zoom.

### ✅ Day 8: Base styles and utilities (§7, §10)

- [x] `body` styles, `:focus-visible`, `::selection`
- [x] Reduced motion rule
- [x] Create `styles/utils.css` with only the plan's "Include" list

**Done when:** pressing Tab shows a clear focus outline in all three themes.

### ✅ Day 9: Style guide page and token check (§11)

- [ ] Create the `/style-guide` page
- [ ] Show the tokens, themes and text styles on it
- [ ] Set it to `noindex` and keep it out of the sitemap
- [ ] Add the token check to `pnpm lint` (a good one to hand to Claude)

**Done when:** a misspelled `var(--spce-1)` makes `pnpm lint` fail.

---

## ✅ Phase 2: Structure

Add each component to `/style-guide` on the day you build it.

### ✅ Day 10: Section (§8)

- [x] Allow `--_*` variables in React's `style` type, once for the whole project
- [x] `theme`, `spaceTop`, `spaceBottom` props
- [x] Declare every local variable's default in the `.section` class

**Done when:** a dark section with `spaceBottom="none"` works between two light ones.

### ✅ Day 11: Container and PageLayout (§8, §9)

- [x] Container, with main, article and full widths
- [x] PageLayout, with `<main id="main">` and simple placeholders for Header and Footer

**Done when:** the first Tab press on a page shows the skip link, and it works.

### ✅ Day 12: Grid (§8)

- [x] Column props per breakpoint: base, lg, md, sm
- [x] `minWidth` option that wraps by itself
- [x] `gap` props

**Done when:** a grid inside another grid keeps its own column count.

### ✅ Day 13: Heading, Text, Eyebrow (§4)

- [x] Heading, with separate `tag` and `variant`
- [x] `maxWidth` prop, setting `--_mw`
- [x] Text and Eyebrow

**Done when:** `<Heading tag="h2" variant="h4">` renders an `h2` that looks like an `h4`.

### ✅ Day 14: ContentWrap and HStack (§8)

- [x] ContentWrap applies `--_margin-bottom`, except on the last child
- [x] `align` prop moves text and buttons together
- [x] HStack With 'button-wrap' variant

**Done when:** `align="center"` centers the eyebrow, heading, text and buttons at once.

### ✅ Day 15: Button (§8)

- [x] `to`, `href` and `<button>` outputs
- [x] Primary, secondary and link variants, using `data-variant`
- [x] Hover, focus and disabled states
- [x] SkipLink

**Done when:** a wrong path in `to` shows a TypeScript error.

---

## Phase 3: Content and forms components

### ✅ Day 21: Other Typography & RichText (§8)

- [x] List, ListItem, ListIcon / Icon
- [x] ArticleHeadings, paragraphs, links, lists
  - [x] Quotes, images, code, tables
  - [x] Use it on the blog post page

**Done when:** a long Markdown post reads well on a phone, and wide tables scroll.

### Day 22: Icon, Image and Overlay

- [x] Icon, hidden from screen readers unless it has a label
- [x] `ratio` and `fit` props on Image
- [ ] Overlay

**Done when:** white text over a bright photo is easy to read.

### Day 23: Video

- [ ] Poster image, and loads only when needed
- [ ] Pause button for autoplaying background video
- [ ] No autoplay under reduced motion

**Done when:** a page with a video loads no video file until it is needed.

### Day 24: Card and CTA section

- [ ] Card variants, with `data-variant`
- [ ] Clickable card: one real link stretched over the card
- [ ] Container query with its own value, such as `width <= 22rem`
- [ ] CTA, the example closed section

**Done when:** three cards with three different themes sit correctly in one Grid.

### Day 25: Header, desktop

- [ ] Logo, links and button
- [ ] Current page marked with `aria-current`
- [ ] Sticky, using `--header-height-total`

### Day 26: Header, mobile menu

- [ ] Opens, closes, and closes with Escape
- [ ] Closes after going to another page
- [ ] Page behind it does not scroll

**Done when:** you can use the whole menu with only the keyboard.

### Day 27: Footer

- [ ] Columns, legal links, social icons
- [ ] Replace the placeholders in PageLayout

**Done when:** the trial homepage uses the real Header and Footer.

### Day 34: Field and Input

- [ ] Field connects the label, hint and error to its input
- [ ] Input, with focus, error and disabled states

### Day 35: Textarea and Select

- [ ] Textarea
- [ ] Select, using the native element

### Day 36: Checkbox and Radio

- [ ] Checkbox
- [ ] Radio group with `<fieldset>` and `<legend>`

**Done when:** clicking any label selects its input.

### Day 37: Form

- [ ] Sending, success and error states
- [ ] Spam protection
- [ ] A working contact form on the trial site

**Done when:** a failed submit explains the problem and keeps what the visitor typed.

### Day 16: Review

- [ ] Look at everything review thoroughly with AI assistant
- [ ] Test phone width, keyboard and 200% zoom
- [ ] Fix what you find

**Done when:** you would be happy to use these on a client site.

---

## Phase 4: Trial homepage

The most important phase. It shows what is wrong before you build more on top.

### Day 17: Setup and hero (§12)

- [ ] Pick a real Figma homepage
- [ ] Set the tokens to match it, following the new client checklist
- [ ] Build the hero

### Day 18: First half of the page

- [ ] Build the next two or three sections
- [ ] Write down every moment that feels awkward

### Day 19: Second half of the page

- [ ] Build the remaining sections
- [ ] Keep adding to your notes

### Day 20: Fix the system

- [ ] Fix the awkward parts in the components, not on the page
- [ ] Update the plan if a decision changed

**Done when:** the homepage matches Figma and has no CSS in the page file.

---

## Phase 5: Interactive components

For each one: native HTML first, then React. Load the JavaScript only when needed.

### Day 28: Accordion

- [ ] Built on `<details name="...">`
- [ ] Smooth open and close

**Done when:** it still opens with JavaScript turned off.

### Day 29: Dialog

- [ ] Built on `<dialog>`
- [ ] Closes with Escape, the close button and a click outside

**Done when:** focus returns to the button that opened it.

### Day 30: Tabs, behavior

- [ ] React state and the correct ARIA roles
- [ ] Arrow keys, Home and End

### Day 31: Tabs, design

- [ ] Styles and variants
- [ ] Phone layout

**Done when:** all tab content is in the page's HTML, so Google can read it.

### Day 32: Slider, CSS

- [ ] Scroll snap
- [ ] Slides per view, set with local variables

### Day 33: Slider, controls

- [ ] Arrows and dots
- [ ] Arrows disabled at each end

**Done when:** it still swipes with JavaScript turned off.

---

## Phase 6: Finish

### Day 38: Full check

- [ ] Every component in all three themes on `/style-guide`
- [ ] Keyboard, 200% zoom, reduced motion
- [ ] Chrome, Safari, Firefox and a real phone
- [ ] Lighthouse mobile, on `pnpm build` then `pnpm preview`

### Day 39: Documentation (§11)

- [ ] Short design system rules in `AGENTS.md`
- [ ] Remove the Tailwind section and old `src/routes` paths from the README
- [ ] Add how to use the design system to the README

### Day 40: Clean up

- [ ] Remove the trial client's content and set neutral token values
- [ ] Run `pnpm lint`, `pnpm check` and `pnpm build`
- [ ] Follow the new client checklist from the start, as if it were a new project

**Done when:** the starter is ready for the next client site.
