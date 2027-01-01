# TanStack Site Starter

A starter for marketing websites on [TanStack Start](https://tanstack.com/start), hosted on Cloudflare Workers. Every page is prerendered to HTML at build time, interactive parts hydrate only when a visitor needs them, and images and fonts are optimized by the build.

It's built for teams that work with AI agents: the conventions are written down in [`AGENTS.md`](AGENTS.md) and checked by ESLint and Stylelint, so code from people and agents looks the same.

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # prerenders every page into dist/
pnpm preview  # serves the build locally
pnpm check    # TypeScript, ESLint, Stylelint and Prettier
pnpm format   # fixes what can be fixed automatically
```

Then set your site's name, URL, socials and contact form address in [`src/utils/site.ts`](src/utils/site.ts).

## Project layout

| Path                       | What lives there                                                           |
| -------------------------- | -------------------------------------------------------------------------- |
| `src/pages/`               | Routes (file-based). `home.tsx` and `*-home.tsx` are index pages           |
| `src/components/`          | The design system: `structure/`, `typography/`, `ui/`, `interactive/`, ... |
| `src/components/sections/` | Page sections built from the components                                    |
| `src/styles/base.css`      | Design tokens: colors, spacing, type, radii, easing, themes                |
| `src/content/`             | Markdown and YAML content, read through Content Collections                |
| `src/utils/`               | `site.ts` (site settings), `seo.ts`, and shared helpers                    |
| `src/assets/`              | Images, optimized at build time                                            |
| `src/redirects/`           | The redirects plugin                                                       |
| `src/tanstack.config.ts`   | Router, prerender and sitemap settings                                     |
| `eslint/starter-plugin.js` | The ESLint rules that check the component conventions                      |
| `.claude/skills/`          | Skills for agents, such as `add-pages-cms`                                 |

## Pages and routing

Routes are files in [`src/pages/`](src/pages/). `home.tsx` is `/`, and a file ending in `-home` is the index of its folder (`blogs/blogs-home.tsx` is `/blogs/`). `$blogSlug.tsx` is a dynamic segment. The route tree in `src/routeTree.gen.ts` is generated: don't edit it.

Link to pages with TanStack Router's `Link`, or with a component's `...Link` version (`ButtonLink`, `BadgeLink`), which takes `to` and checks it against your routes:

```tsx
<ButtonLink to="/blogs/$blogSlug" params={{ blogSlug: post.slug }}>
  Read more
</ButtonLink>
```

Every page is prerendered: the build starts at `/`, follows links, and writes each page to HTML, plus `sitemap.xml` and `robots.txt`. A page nothing links to isn't found, so link it from somewhere. To skip pages, add a `filter` to `prerender` in `src/tanstack.config.ts`.

## SEO

Each route sets its tags with `seo()` from [`src/utils/seo.ts`](src/utils/seo.ts): title, description, canonical URL, Open Graph and Twitter tags, and optional JSON-LD.

```tsx
export const Route = createFileRoute("/contact")({
  head: ({ match }) => seo(match, { title: "Contact", description: "Tell us about your project." }),
  component: Contact,
});
```

`noindex: true` keeps a page out of search results and out of the sitemap. Articles take `type: "article"` with `publishedTime`, `modifiedTime` and `author`.

## Components and styles

Components are plain React with their CSS in the same file, in a `css\`\``block at the bottom. The build pulls the CSS out into one stylesheet, so there's no CSS-in-JS at runtime. The cascade layers are`reset, base, compositions, components, utils`.

```tsx
<Section theme="dark">
  <Container variant="main">
    <Heading as="h2">Our work</Heading>
    <Grid variant="columns" colCount={{ base: 3, md: 1 }} rowGap="6" colGap="6">
      ...
    </Grid>
  </Container>
</Section>
```

- Only use the design tokens from [`src/styles/base.css`](src/styles/base.css): spacing (`--sp-*`), colors (`--text-*`, `--bg-*`), radii, easing. No hex colors and no `px`.
- Props that take space use the token names: `rowGap="6"` is `var(--sp-6)`.
- Sizes set per screen are desktop-first: `base` is the largest screen, and `lg`, `md` and `sm` override it as the screen gets smaller. `colCount={{ base: 3, md: 1 }}` is three columns, then one on tablets and phones.
- Every component takes `render={false}` to hide it, which is handy for content toggles.
- Open [`AGENTS.md`](AGENTS.md) before writing a component: it has the rules for files, props, docs and styles. `pnpm check` reports what doesn't follow them and how to fix it.

The home page shows the components in use ([`SectionShowcase.tsx`](src/components/sections/SectionShowcase.tsx)).

## Interactive components and hydration

`Accordion`, `Dialog`, `Dropdown`, `Tabs`, `Slider` and `MegaMenu` are built on native HTML (`<details>`, `<dialog>`, `popover`, `command` buttons), so most of them already work before React loads.

Wrap them in `<Hydrate>` to load their JavaScript only when it's needed:

```tsx
import { Hydrate } from "@tanstack/react-start";
import { interaction, visible } from "@tanstack/react-start/hydration";

<Hydrate when={visible()}>
  <Slider>...</Slider>
</Hydrate>

<Hydrate when={interaction({ events: ["pointerenter", "focusin"] })}>
  <Dialog>...</Dialog>
</Hydrate>
```

Use it for things below the fold or that wait for a click. Leave out anything that must work as soon as the page loads, such as the navigation.

## Content

Content is Markdown and YAML in [`src/content/`](src/content/), validated with Zod through [Content Collections](https://www.content-collections.dev/) (`content-collections.ts`). There are three collections: `home-page`, `blogs` and `redirects`. Pages read them inside server functions, so the content stays out of the client bundle:

```ts
import { allBlogs } from "#content-collections";
```

A new blog post is a new `.md` file in `src/content/blogs/`. A wrong or missing field fails the build with the file name.

To let a client edit content in a browser, an agent can run the `add-pages-cms` skill ([`.claude/skills/add-pages-cms`](.claude/skills/add-pages-cms)). It adds [Pages CMS](https://pagescms.org), a free Git-based CMS, on top of these collections.

## Contact form

[`SectionContact`](src/components/sections/SectionContact.tsx) posts to [Formspree](https://formspree.io). Create a form there and put its address in `contactFormAction` in `src/utils/site.ts`. Without JavaScript it's a normal form post. With JavaScript it sends in the background and shows a success or error message on the page.

## Images

Images are optimized at build time with [vite-imagetools](https://github.com/JonasKruckenberg/imagetools). You import an image with `?responsive` and render it with `<Image>`; the build does the rest:

- converts it to WebP (optionally AVIF) at several widths, never larger than the original
- writes a `srcset`, so each device downloads only the size it needs
- sets `width` and `height`, so the page does not shift while the image loads
- lazy-loads it, and shows a blurred placeholder if it takes longer than 200ms
- strips private metadata (EXIF, GPS) from the files

### Usage

Put source images in `src/assets/images/` (not in `public/`, which is never processed). Use the largest, best-quality original you have; the build makes the smaller versions.

```tsx
import hero from "#/assets/images/hero.jpg?responsive";
import { Image } from "#/components/media/Image";

<Image src={hero} alt="Two people walking on a beach at sunset" />;
```

`alt` is required. Describe what the image shows; use `alt=""` only for purely decorative images.

### Which props to use

| Image                                    | What to write                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------- |
| Main image at the top of the page (hero) | `priority`                                                                      |
| Full-width image further down            | nothing extra                                                                   |
| Image in a column, card or grid          | `sizes`, e.g. `sizes="(min-width: 48rem) 50vw, 100vw"`                          |
| Logo, icon or other transparent PNG      | `ratio="auto" radius="none"` (WebP keeps transparency; no placeholder is added) |

**`priority`**: use it on the one image that is visible as soon as the page opens, usually the largest image above the fold. It loads that image immediately at high priority and preloads it in `<head>`. Do not put it on every image: it switches off lazy loading.

**`sizes`**: tells the browser how wide the image is shown, before it has loaded the CSS. The default is `100vw` (full screen width). For any image narrower than the screen, set it, or the browser downloads a file much larger than needed. Read it as "from this screen width up, the image is this wide":

```tsx
// Half the screen from 48rem up, full width below
<Image src={photo} alt="..." sizes="(min-width: 48rem) 50vw, 100vw" />

// Never wider than 24rem
<Image src={avatar} alt="..." sizes="24rem" />
```

**`placeholder`**: what a slow image shows while it loads: `"color"` (default), `"blur"` or `"none"`.

### Shape and cropping

The image sits in a wrapper (a `<picture>`) that sets its shape:

| Prop       | What it does                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| `ratio`    | The shape: `"16x9"` (default), `"1x1"`, `"4x5"`, ... or `"auto"` for the image's own shape, without cropping |
| `fill`     | Covers the whole parent, for backgrounds and cards. The parent needs `position: relative`                    |
| `fit`      | `"cover"` crops (default), `"contain"` shows the whole image                                                 |
| `position` | The part to keep when cropped, in percent: `{ y: 0 }` keeps the top                                          |
| `radius`   | `"none"`, `"sm"`, `"md"` (default), `"lg"` or `"round"`                                                      |

`className` and `style` go to the wrapper. Any other `<img>` prop (`loading`, `onClick`, ...) goes to the `<img>`.

### Import options

Everything goes in the import path. Put `responsive` **last** when you add other options; the types only match `?responsive` or `...&responsive`.

| Import                                 | Result                                                          |
| -------------------------------------- | --------------------------------------------------------------- |
| `hero.jpg?responsive`                  | WebP at 640, 960, 1280 and 1920 px                              |
| `hero.jpg?format=avif;webp&responsive` | AVIF, with WebP for browsers without AVIF (renders `<picture>`) |
| `hero.jpg?w=400;800&responsive`        | Only these widths                                               |
| `hero.jpg?quality=60&responsive`       | Smaller files, lower quality (WebP default is 80)               |

Any [imagetools directive](https://github.com/JonasKruckenberg/imagetools/blob/main/docs/directives.md) works the same way and overrides the defaults.

**When to use AVIF**: AVIF files are about 20–30% smaller than WebP but take longer to build. Use it for large hero and full-width photos; WebP is enough for everything else.

### Changing the defaults

The project-wide defaults are set where the plugin is registered in `vite.config.ts`:

```ts
responsiveImages({
  widths: [640, 960, 1280, 1920], // widths generated for every image
  formats: ["webp"], // best first; the last one is the fallback
  placeholderWidth: 16, // larger = sharper, heavier placeholder
}),
```

### Good to know

- **Images that do not use `?responsive`** are copied to the build unchanged. That is what you want for CSS `background-image: url(...)` and for files that must keep their exact format.
- **In `pnpm dev`** each image is generated the first time it is requested, so images appear slowly the first time. Judge loading and the blur effect with `pnpm build && pnpm preview`.
- **Build cache**: processed images are cached in `node_modules/.cache/imagetools`, so only new or changed images slow the build. Delete that folder if output ever looks stale.
- **The placeholder** is a tiny inline image (about 0.5 KB) in the HTML. It is plain CSS on the wrapper, so it works before any JavaScript runs.
- **SVG** is not processed: import it normally and render it with a plain `<img>`, or inline. **Animated GIFs** should be imported without `?responsive`, which would turn them into a still image (better: convert them to a muted, looping `<video>`).

### Where the code lives

| File                             | What it does                                                            |
| -------------------------------- | ----------------------------------------------------------------------- |
| `src/vite.plugins.ts`            | `responsiveImages()`: the `?responsive` preset and the blur placeholder |
| `src/components/media/Image.tsx` | `<Image>` component                                                     |
| `src/images.d.ts`                | TypeScript types for `?responsive` imports                              |

## Fonts

You touch two files: `src/fonts.config.ts` for the font, and `src/styles/base.css` for its name. You never write `@font-face` or preload links. [fontless](https://github.com/made-in-common/fontaine/tree/main/packages/fontless) creates them, and resizes the fallback font so the layout does not move while fonts load.

### Add a local font

**1.** Put the `.woff2` files in `src/assets/fonts`.

**2.** Add them to `families` in `src/fonts.config.ts`, as weight and file name:

```ts
families: [
  // Variable font: one file, from the lightest to the boldest weight it has
  ...localFont("Satoshi", { "300 900": "Satoshi-Variable.woff2" }),

  // Or
  ...localFont("Inter", {
    "100 900": "Inter-Variable.woff2",
    "100 900 italic": "Inter-Variable-Italic.woff2",
  }),

  // Or separate files
  ...localFont("Satoshi", {
    400: "Satoshi-Regular.woff2",
    "400 italic": "Satoshi-Italic.woff2",
    700: "Satoshi-Bold.woff2",
  }),
];
```

**3.** Use the same name in `src/styles/base.css`:

```css
--ff-heading: "Satoshi", sans-serif;
--ff-body: "Satoshi", sans-serif;
```

- Use a variable font if the family has one. It is one download, and its fallback matches every weight.
- List only the weights the site uses, because every file except italics is preloaded.
- To replace a font file, give the new one a different name. Browsers keep the old one for a year.
- Only have `.ttf` or `.otf`? Convert it to `.woff2` first. It is much smaller.

### Add a Google font

**1.** Add it to `families` in `src/fonts.config.ts`. There is nothing to download yourself:

```ts
families: [{ name: "Manrope", provider: "google", global: true }];
```

**2.** Use the same name in `src/styles/base.css`:

```css
--ff-heading: "Manrope", sans-serif;
```

- You get weights 400 to 700. For others, change `weights` in `defaults`.

```ts
 defaults: {
    // For Google fonts. A range gives one variable font file with every weight in it
    weights: ["400 700"],
    styles: ["normal"],
    subsets: ["latin"],
    preload: true,

    // Resized to match the real font, so nothing moves when it loads.
    // Arial is on Mac, Windows and iPhone, Roboto is on Android.
    fallbacks: { "sans-serif": ["Arial", "Roboto"] },
    fallbackInstances: [{ weight: 500 }, { weight: 600 }, { weight: 700 }],
  },
```

- Only Latin letters are included. For languages such as Polish or Turkish, add `"latin-ext"` to `subsets`.
- The first build needs internet. After that the font comes from a cache.

### Remove a font

Delete it from `families`, then delete its files from `src/assets/fonts` if it was a local font.

### Good to know

- A wrong Google font name or a missing file stops the build.
- Limit the width of big headings with `em`, such as `maxWidth="10em"`, and not `ch`. `ch` depends on the font, so lines can break differently until it loads.

## Redirects

Redirects live in one file, [`src/content/redirects.yaml`](src/content/redirects.yaml):

```yaml
redirects:
  - from: /old-page
    to: /new-page
    status: 301 # 301 permanent (default), 302 temporary; also 303, 307, 308
```

- `from` is a path starting with `/`. `*` matches the rest of the path (put it in `to` as `:splat`); `:name` matches one segment (`/team/:name` → `/people/:name`).
- `to` is a path or a full `https://` URL. The query string is kept.
- The first matching rule wins, and matching is case-sensitive. `/blog/*` doesn't match `/blog`: add both. Put plain rules above `*` and `:name` rules.

How it works ([`src/redirects/`](src/redirects/), registered as `redirects()` in `vite.config.ts`):

| File        | Job                                                                                     |
| ----------- | --------------------------------------------------------------------------------------- |
| `schema.ts` | Zod schema for the file                                                                 |
| `rules.ts`  | Matcher (same behaviour as Cloudflare) and checks: duplicates, loops, chains, limits    |
| `plugin.ts` | `pnpm dev`: middleware answers redirects. `pnpm build`: writes `dist/client/_redirects` |

An invalid file or a broken rule fails the build; a chain or an unreachable rule prints a warning. Cloudflare serves `_redirects` before the Worker runs. Don't also add `public/_redirects`: the build stops if both exist.

**Content Collections** (optional): `content-collections.ts` registers the same file as the `redirects` singleton, so pages can read it with `import { redirect } from "#content-collections"` (inside a server function, like the other content). Remove the singleton and nothing else changes.

**Pages CMS** (optional): add the `redirects` entry from `.claude/skills/add-pages-cms/assets/pages.yml` to `.pages.yml`. The client then edits Old URL / New URL / Type in a form, and the next deploy applies it.

## Linting and formatting

`pnpm check` runs everything, and agents run it before they finish (see `AGENTS.md`):

| Tool       | Checks                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------ |
| TypeScript | Types, in strict mode                                                                            |
| ESLint     | Code, accessibility, and the component conventions (`eslint/starter-plugin.js`)                  |
| Stylelint  | CSS in `.css` files and in `css\`\`` blocks, and the order of properties (`stylelint.config.js`) |
| Prettier   | Formatting                                                                                       |

`pnpm format` sorts CSS properties, formats files and fixes what ESLint can. In VS Code, install the recommended extensions and they do the same on save.

## Deploy to Cloudflare Workers

This project uses the Cloudflare Vite plugin (configured in `vite.config.ts`) and `wrangler.jsonc`:

1. Install Wrangler: `npm install -g wrangler`
2. Authenticate: `wrangler login`
3. Deploy: `npx wrangler deploy`

For production env vars, run `wrangler secret put MY_VAR` for each secret listed in `.env.example`. Public (non-secret) vars go in `wrangler.jsonc` under `vars`.

KV, D1, R2, and Durable Object bindings are configured in `wrangler.jsonc` — see https://developers.cloudflare.com/workers/wrangler/configuration/.

## Learn more

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router)
- [Content Collections](https://www.content-collections.dev/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
