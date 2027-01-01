---
name: fonts
description: Add, change or remove fonts in this TanStack site starter - local font files and Google Fonts through src/fonts.config.ts and the --ff-* tokens in base.css. Use it whenever someone asks to change the typeface, use a brand font, add a Google font, add a font weight or italics, or when text flashes, shifts or shows a fallback font while loading.
---

# Fonts

You edit two files: `src/fonts.config.ts` for the font files, and `src/styles/base.css` for the
name. Never write `@font-face` or preload links: the build creates them, and resizes the fallback
font so the layout doesn't move while the real font loads.

## Add a local font

1. Put the `.woff2` files in `src/assets/fonts/`. Convert `.ttf` or `.otf` to `.woff2` first.
2. Add them to `families` in `src/fonts.config.ts`, as weight and file name:

```ts
families: [
  // A variable font: one file, with its weight range
  ...localFont("Satoshi", { "300 900": "Satoshi-Variable.woff2" }),

  // With italics
  ...localFont("Inter", {
    "100 900": "Inter-Variable.woff2",
    "100 900 italic": "Inter-Variable-Italic.woff2",
  }),

  // Separate files per weight
  ...localFont("Satoshi", {
    400: "Satoshi-Regular.woff2",
    700: "Satoshi-Bold.woff2",
  }),
],
```

3. Use the same name in `src/styles/base.css`:

```css
--ff-heading: "Satoshi", sans-serif;
--ff-body: "Satoshi", sans-serif;
```

- Use a variable font when the family has one.
- List only the weights the site uses: every file except italics is preloaded.
- To replace a file, give the new one a different name. Browsers cache fonts for a year.

## Add a Google font

1. Add it to `families`. There's nothing to download:

```ts
families: [{ name: "Manrope", provider: "google", global: true }],
```

2. Use the same name in `--ff-heading` or `--ff-body` in `src/styles/base.css`.

- The default weights are 400 to 700. For others, set `weights` in `defaults`, for example `weights: ["300 800"]`.
- Only Latin letters are included. For languages such as Polish or Turkish, add `subsets: ["latin", "latin-ext"]` to `defaults`.
- The first build needs internet. After that the font is cached.

## Remove a font

Delete it from `families`, then its files from `src/assets/fonts/`.

## Good to know

- A wrong Google font name or a missing file stops the build.
- The weights themselves are tokens: `--fw-regular`, `--fw-medium`, `--fw-semibold`, `--fw-bold`. The text styles (`--h1-fw` and so on) use them.
- Set the width of big headings in `em` (`maxWidth="10em"`), not `ch`: `ch` depends on the font, so lines break differently until it loads.
