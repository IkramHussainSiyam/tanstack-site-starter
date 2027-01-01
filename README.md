Welcome to your new TanStack Start app!

# Getting Started

To run this application:

```bash
pnpm install
pnpm dev
```

# Building For Production

To build this application for production:

```bash
pnpm build
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

### Removing Tailwind CSS

If you prefer not to use Tailwind CSS:

1. Remove the demo pages in `src/routes/demo/`
2. Replace the Tailwind import in `src/styles.css` with your own styles
3. Remove `tailwindcss()` from the plugins array in `vite.config.ts`
4. Remove `@tailwindcss/vite` and `tailwindcss` from `package.json`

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

## Linting & Formatting

This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
pnpm lint
pnpm format
pnpm check
```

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

## Deploy to Cloudflare Workers

This project uses the Cloudflare Vite plugin (configured in `vite.config.ts`) and `wrangler.jsonc`:

1. Install Wrangler: `npm install -g wrangler`
2. Authenticate: `wrangler login`
3. Deploy: `npx wrangler deploy`

For production env vars, run `wrangler secret put MY_VAR` for each secret listed in `.env.example`. Public (non-secret) vars go in `wrangler.jsonc` under `vars`.

KV, D1, R2, and Durable Object bindings are configured in `wrangler.jsonc` — see https://developers.cloudflare.com/workers/wrangler/configuration/.

## Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routing. Routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from "@tanstack/react-router";
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you render `{children}` in the `shellComponent`.

Here is an example layout that includes a header:

```tsx
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "My App" },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  ),
});
```

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).

## Server Functions

TanStack Start provides server functions that allow you to write server-side code that seamlessly integrates with your client components.

```tsx
import { createServerFn } from "@tanstack/react-start";

const getServerTime = createServerFn({
  method: "GET",
}).handler(async () => {
  return new Date().toISOString();
});

// Use in a component
function MyComponent() {
  const [time, setTime] = useState("");

  useEffect(() => {
    getServerTime().then(setTime);
  }, []);

  return <div>Server time: {time}</div>;
}
```

## API Routes

You can create API routes by using the `server` property in your route definitions:

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";

export const Route = createFileRoute("/api/hello")({
  server: {
    handlers: {
      GET: () => json({ message: "Hello, World!" }),
    },
  },
});
```

## Data Fetching

There are multiple ways to fetch data in your application. You can use TanStack Query to fetch data from a server. But you can also use the `loader` functionality built into TanStack Router to load the data for a route before it's rendered.

For example:

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/people")({
  loader: async () => {
    const response = await fetch("https://swapi.dev/api/people");
    return response.json();
  },
  component: PeopleComponent,
});

function PeopleComponent() {
  const data = Route.useLoaderData();
  return (
    <ul>
      {data.results.map((person) => (
        <li key={person.name}>{person.name}</li>
      ))}
    </ul>
  );
}
```

Loaders simplify your data fetching logic dramatically. Check out more information in the [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters).

# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).

For TanStack Start specific documentation, visit [TanStack Start](https://tanstack.com/start).
