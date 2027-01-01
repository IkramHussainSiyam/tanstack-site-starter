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

## ✅ First of all

- [x] CSS layer order in `_style.css`
- [x] `fluid()` and `bkp()` in `postcss.config.js`
- [x] `--site-viewport-min`, `--site-viewport-max` and `--site-fluid`
- [x] `css` blocks inside components
- [x] `Image` component (needs `ratio` and `fit`, day 22)

---

## ✅ Foundation

### ✅ Reset (#1)

- [x] Bring over the full `reset.css` from the Lumos Astro project
- [x] Check that `h5` is included (it is missing today)
- [x] Remove `padding: 5rem` from `body`

**Done when:** the home page shows plain, unstyled content with no space around it.

### ✅ Fonts (#4)

- [x] Convert the fonts to WOFF2, or use variable fonts
- [x] Update `@font-face` in `base.css`
- [x] Preload only the one or two files used at the top of the page, in `fonts/index.ts`
- [x] Delete the old TTF files

**Done when:** the Network tab shows one or two font preloads instead of eight.

### ✅ Tokens, layout and spacing (§2, §5)

- [x] Create `styles/tokens.css` and import it in the `base` layer
- [x] Move `--site-viewport-min`, `--site-viewport-max` and `--site-fluid` into it
- [x] Site: `--site-margin`, `--site-gutter`, `--site-width`
- [x] Max width: main, article, full
- [x] Space 1–10, using `fluid()`
- [x] Section space: small, medium, large, header

**Done when:** a test box with `padding: var(--sp-6)` changes size as you resize the window.

### ✅ Tokens, everything else (§2)

- [x] Font families, weights, line heights, letter spacing
- [x] Border widths and radius
- [x] Focus, header heights, z-index, ratios
- [x] Motion: hover and open, duration and ease

**Done when:** every row of the plan's token table exists in `tokens.css`.

### ✅ Colors and light theme (§3)

- [x] Raw colors, named as in Figma
- [x] Shared `:root, [data-theme]` block for derived colors
- [x] Light theme
- [x] Mix from `var(--text-1)`, never `currentcolor`

**Done when:** the page uses `--bg-1` and `--text-1`, with no raw colors outside `themes.css`.

### ✅ Dark and brand themes (§3)

- [x] Dark theme, with `color-scheme: dark`
- [x] Brand theme
- [x] Check contrast in all three: 4.5:1 for text, 3:1 for large headings, borders and focus

**Done when:** three boxes, one per theme, each show the right background, text and border.

### ✅ Text styles (§4)

- [x] Create `styles/text.css` in the `compositions` layer
- [x] Tokens and class for display and h1–h6
- [x] Tokens and class for text large, main, small and eyebrow
- [x] Each class stores its bottom margin as `--_margin`

**Done when:** every text style looks right on phone and desktop, and at 200% zoom.

### ✅ Base styles and utilities (§7, §10)

- [x] `body` styles, `:focus-visible`, `::selection`
- [x] Reduced motion rule
- [x] Create `styles/utils.css` with only the plan's "Include" list

**Done when:** pressing Tab shows a clear focus outline in all three themes.

### ✅ Style guide page and token check (§11)

- [ ] Create the `/style-guide` page
- [ ] Show the tokens, themes and text styles on it
- [ ] Set it to `noindex` and keep it out of the sitemap
- [ ] Add the token check to `pnpm lint` (a good one to hand to Claude)

**Done when:** a misspelled `var(--spce-1)` makes `pnpm lint` fail.

---

## ✅ Structure

Add each component to `/style-guide` on the day you build it.

### ✅: Section (§8)

- [x] Allow `--_*` variables in React's `style` type, once for the whole project
- [x] `theme`, `spaceTop`, `spaceBottom` props
- [x] Declare every local variable's default in the `.section` class

**Done when:** a dark section with `spaceBottom="none"` works between two light ones.

### ✅: Container and PageLayout (§8, §9)

- [x] Container, with main, article and full widths
- [x] PageLayout, with `<main id="main">` and simple placeholders for Header and Footer

**Done when:** the first Tab press on a page shows the skip link, and it works.

### ✅: Grid (§8)

- [x] Column props per breakpoint: base, lg, md, sm
- [x] `minWidth` option that wraps by itself
- [x] `gap` props

**Done when:** a grid inside another grid keeps its own column count.

### ✅: Heading, Text, Eyebrow (§4)

- [x] Heading, with separate `tag` and `variant`
- [x] `maxWidth` prop, setting `--_mw`
- [x] Text and Eyebrow

**Done when:** `<Heading tag="h2" variant="h4">` renders an `h2` that looks like an `h4`.

### ✅: ContentWrap and HStack (§8)

- [x] ContentWrap applies `--_margin-bottom`, except on the last child
- [x] `align` prop moves text and buttons together
- [x] HStack With 'button-wrap' variant

**Done when:** `align="center"` centers the eyebrow, heading, text and buttons at once.

### ✅: Button (§8)

- [x] `to`, `href` and `<button>` outputs
- [x] Primary, secondary and link variants, using `data-variant`
- [x] Hover, focus and disabled states
- [x] SkipLink

**Done when:** a wrong path in `to` shows a TypeScript error.

---

## ✅ Content and forms components

### ✅: Other Typography & RichText (§8)

- [x] List, ListItem, ListIcon / Icon
- [x] ArticleHeadings, paragraphs, links, lists
  - [x] Quotes, images, code, tables
  - [x] Use it on the blog post page

**Done when:** a long Markdown post reads well on a phone, and wide tables scroll.

### ✅ Icon and Image

- [x] Icon, hidden from screen readers unless it has a label
- [x] `ratio` and `fit` props on Image

**Done when:** white text over a bright photo is easy to read.

### ✅ Field and Input

- [x] Field connects the label, hint and error to its input
- [x] Input, with focus, error and disabled states

### ✅ Textarea and Select

- [x] Textarea
- [x] Select, using the native element

### ✅ Checkbox and Radio

- [x] Checkbox
- [x] Radio group with `<fieldset>` and `<legend>`

**Done when:** clicking any label selects its input.

### ✅ Form

- [x] Sending, success and error states
- [x] Spam protection
- [x] A working contact form on the trial site

**Done when:** a failed submit explains the problem and keeps what the visitor typed.

### ✅ Header and Footer, desktop and mobile

- [x] Logo, links and button
- [x] Current page marked with `aria-current`
- [x] Sticky, using `--header-height-total`
- [x] Opens, closes, and closes with Escape
- [x] Closes after going to another page
- [x] Page behind it does not scroll
- [x] Columns, legal links, social icons
- [x] Replace the placeholders in PageLayout

**Done when:** you can use the whole menu with only the keyboard and the trial homepage uses the real Header and Footer.

### ✅ Card, Exmaple Card and Example section

> Cards live in src/components/cards
> Sections live in src/components/sections

- [x] Card variants, with `data-variant`
- [x] Clickable card: one real link stretched over the card
- [x] Container query with its own value, such as `width <= 22rem`
- [x] CTA, the example closed section

**Done when:** three cards with three different themes sit correctly in one Grid.

### ✅ UI Compnents, redirects and formspree

- [x] Badge
- [x] Avatar
- [x] Alert
- [x] Breadcrumb
- [x] Breadcrumb Item
- [x] Separator
- [x] Overlay
- [x] Table
  - [x] TableHead
  - [x] TableBody
  - [x] TableFooter
  - [x] TableRow
  - [x] TableHead
  - [x] TableCell
  - [x] TableCaption

- [x] redirects
- [x] formspree test

**Done when:** a page with a video loads no video file until it is needed.

---

## ✅ Interactive components

For each one: native HTML first, then React. Load the JavaScript only when needed.
Make a sections in home page to showcase made components

- [x] Accordion (I already made an example one to practice it but you can ignore it if it's not good and make good one)
  - Built on `<details>`
  - Smooth open and close height animation using grid trick
  - Other needed features
- [x] Dialog (native <dialog> apis)
  - Closes on esc, outside click if i enable it or stays locked in, alert or normal dialog
  - controlled state where needed, by default normal state, meaning if i use normally i can if i wanna controll state like close on form submission or other condition i can
  - Smooth scale reveal animation
  - ... Other needed features
- [x] Tabs
  - ... All needed features
  - Smooth slide fade out / in animation
- [x] Slider
  - ... All needed features
  - Drag or swip in mobile
  - In pc only click on navigation or arrow keys or tab whatever you see fit for a site slider
  - Good primitives to control slider per view, e.g. `slidePerView={{ base: 3.5, lg: 2.5, sm: 1.2 }}` or whatever you see fit
  - Two built-in smooth animation, slide effect and fade effect
- [x] Dropdown
  - ... All needed features
  - Open on click or hover i can choose with prop
  - Smooth animation

Rules:

- Use `TanStack React Hotkeys` for keyboard features
  - Only add neccessary keyboard features, not everything like arrow key nav in accordion and tabs, etc. Just escape key, for only slider arrow keys nav
- Try to use native apis and keep it simple, since these components are for sites, functions are very basic unlike for apps
- For animations use mostly css where you can and gimme cools primitives i can use to customize animations, else use gsap and same primitives philosophy
- Use compositible structure like: <Dialog> <DialogTrigger>, etc
- Must be responsive

---

## ✅ Initial Finalization

### ✅ Full check

- [x] Check if all okk nothing missing
- [x] Check if existing things need improvements, improve
- [x] Look at everything review thoroughly with AI assistant
- [x] Linting formating conventions
- [x] CSS linting / formating
- [x] Fix what you find

### Documentation & Scaffolding (§11)

- All Docs by default for agents in AGENTS.md or Skills, and since it's on markdown, humans also understands, since were gonna build with Ai assistant this starter is designed for that but also humans can do that if they want

- Docs covers everything
  - Main modules & architectures like: image & font loading, content-collection, static rendering, etc.
  - Design system: tokens, components, patterns, etc.

- (Optional) If possible make scaffolder e.g. `pnpm create tanstack-site-starter`

- Clean up & Publish
  - Run `pnpm lint`, `pnpm check` and `pnpm build`
  - Follow the new client checklist from the start, as if it were a new project

**Done when:** the starter is ready for the next client site.

## Trial Website Project

Make a 20 Page site with all you made

> First Make: https://adhdsync-template.design.webflow.com/?legacyEditorMigrated=true
> Then add more pages & collections: https://rosora-temp.design.webflow.com/?legacyEditorMigrated=true

### Setup and hero (§12)

- [ ] Pick a real Figma homepage
- [ ] Set the tokens to match it, following the new client checklist
- [ ] Build the hero

### First half of the page

- [ ] Build the next two or three sections
- [ ] Write down every moment that feels awkward

### Second half of the page

- [ ] Build the remaining sections
- [ ] Keep adding to your notes

### Fix the system

- [ ] Lighthouse mobile, on `pnpm build` then `pnpm preview`
- [ ] Keyboard, 200% zoom, reduced motion
- [ ] Chrome, Safari, Firefox and a real phone
- [ ] Fix the awkward parts in the components, not on the page
- [ ] Update the plan if a decision changed

**Done when:** the homepage matches Figma and has no CSS in the page file.
