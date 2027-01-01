---
name: add-pages-cms
description: Add Pages CMS (pagescms.org, a free Git-based CMS) on top of the Content Collections setup in a TanStack Start site from this starter, so a client can edit text, links, images, show/hide toggles, section variants, blog posts and redirects through simple forms, while developer-only content stays hidden. Use this whenever someone asks to add a CMS, make content client-editable, give the client an admin or editing panel, set up Pages CMS or a .pages.yml, or connect content files to an editor for a client, even if they don't name Pages CMS. Not for visual page builders, Sanity, Tina or Keystatic: this team chose Pages CMS deliberately.
---

# Add Pages CMS to a TanStack Start site

This skill adds a client editing layer to a site that already reads its content with
Content Collections. Pages CMS is a hosted app (app.pagescms.org). It reads `.pages.yml` from
the repo, shows forms, and commits each save to GitHub. Cloudflare then rebuilds the site. No
CMS code runs in the site: the setup is the config file, CMS-safe schemas, an uploads folder,
and a few helpers.

## Philosophy: why it's built this way

Clients rarely edit their own sites, even with a polished visual builder; they email the agency.
So the CMS exists to make small changes cheap, for the client or for a non-developer on the
team, not to hand over the design. That gives three rules for every decision:

1. **Fields, not layouts.** Clients edit text, links, images, show/hide switches, variant
   dropdowns, repeatable items, SEO fields and redirects. Layout, new section types, styles and
   anything with logic stay with developers.
2. **The build is the safety net.** Every editable field has a Zod schema with limits (lengths,
   enums, existing image files). A bad edit fails the Cloudflare build, so the live site keeps
   the last good version. That's why schemas are strict on structure but tolerant of blank
   optional fields.
3. **Developer-only content stays invisible.** Anything not listed in `.pages.yml` doesn't
   exist for the client. Keep developer-only content in separate files under
   `content/internal/`, never as hidden fields inside a client file.

Scope: this team adds a CMS only when a client asks, and mostly for small sites. Large sites
(20–100+ pages) usually go on a monthly content-update subscription instead. If you're asked to
make a big site fully editable, say that the setup and upkeep cost grows with every editable
page, and suggest limiting it to what the client really changes (often blog, a few key pages,
contact details and redirects). The developer decides.

## Step 0: Inspect the repo and agree the scope

Read these before changing anything:

- `content-collections.ts`, `content/`: which collections and singletons exist.
- `src/content/`: is there a `schema.ts` (helpers like `optional`, `list`, `image`), an
  `images.ts` (`withImages`) and a `content.functions.ts` (server functions)?
- `src/vite.plugins.ts`: is there `responsiveImages()`? Is there a `src/redirects/` module
  (`redirects()` in `vite.config.ts`)?
- `vite.config.ts`, `tsconfig.json` (the `content-collections` path alias), `.gitignore`
  (`.content-collections`).
- How routes read content (loaders calling server functions).

Then agree with the developer, briefly, which pages, collections and settings the client may
edit, and which content stays internal. Don't guess this: it's the main decision of the job.

If any baseline piece is missing (Content Collections not installed, no helpers, no
`withImages`), copy it from `references/code.md`, which holds the exact working versions.
Packages: `@content-collections/core @content-collections/vite @content-collections/markdown zod yaml`
as dev dependencies.

## Step 1: Uploads folder and image fields

Client uploads must go through the same image optimisation as developer images, so they're
committed into the source tree, not `public/`:

- Uploads folder: `src/assets/uploads/` (`UPLOADS_DIR` in `schema.ts`).
- Content files store `/uploads/<file>` (`UPLOADS_URL`), matching `media.output` in `.pages.yml`.
- The `image()` helper strips the prefix, **fails the build if the file is missing**, and
  marks the value as a `ContentImage`.
- Route loaders call `withImages(data)`, which swaps each `ContentImage` for a
  `ResponsiveImage` (srcset, size, blur placeholder) through a lazy
  `import.meta.glob(..., { query: "?responsive" })`.

Call `withImages()` in the **loader**, never inside a server function. Loaders are also in the
client build, so Vite emits the optimised files with the client assets. Resolving images only on
the server can leave the image URLs pointing at files the client build never wrote.

Move any image that becomes client-editable into `src/assets/uploads/`, and update its path in
content. Developer-owned images stay in `src/assets/images/` with `?responsive` imports.

## Step 2: Make the schemas CMS-safe

Edit `content-collections.ts` for every client-editable collection or singleton:

- Every field that won't be `required` in `.pages.yml` is wrapped in `optional(...)`, and every
  list in `list(...)`. Pages CMS saves a cleared field as `""`, `null` or an object of empty
  values. Plain `.optional()` rejects those and breaks the build after a normal edit.
- Booleans that may be blank: `z.boolean().nullish().transform(Boolean)`, or
  `z.boolean().default(true)` for show/hide switches.
- Add limits that protect the design: `.max()` on headings and text, `z.enum()` for variants.
- Images: `imageWithAlt()` (alt text is part of the field, not optional decoration).
- Links: `link()`, rendered with `<ContentLink>`. It uses `<Link>` for internal paths and
  `<a>` for `https:`, `mailto:` and `tel:`.
- One file per editable page: `defineSingleton({ name, filePath: "content/pages/<page>.yaml", parser: "yaml", schema })`.
  Generated export names: singletons are singularised (`settings` → `setting`, so prefer names
  like `siteInfo`); collections become `all` + plural (`blogs` → `allBlogs`, `legal` → `allLegals`).
  Check `.content-collections/generated/index.d.ts` after a build.

Developer-only collections live under `content/internal/` and need none of this. They're never
listed in `.pages.yml`.

## Step 3: Read content through server functions

Routes don't import `content-collections` directly. That would put every page's content into the
client JavaScript. Instead they call a server function from `src/content/content.functions.ts`:

```tsx
export const Route = createFileRoute("/")({
  loader: async () => withImages(await getHomePage()),
  head: ({ loaderData }) => seo({ path: "/", title: loaderData?.seo.title }),
  component: Home,
});
```

Prerendering bakes the data into the HTML. Client-side navigation calls the function on the
Cloudflare Worker. Use `.validator()` (not `.inputValidator()`) for slugs in this TanStack
version, filter out drafts, leave Markdown bodies out of list results, and `throw notFound()`
for unknown slugs.

Route files must export only `Route`. Put helpers (date formatting and so on) in `src/utils/`,
or route code-splitting breaks.

## Step 4: Write `.pages.yml`

Start from `assets/pages.yml`. It's the full working config: media, `settings.content.merge`,
reusable `link`/`image`/`seo` components, a singleton page, a blog collection, site info, and
redirects. Replace its content entries with the site's own, field by field from the Zod schemas,
using the mapping table in `references/pages-yml.md`. Things that matter:

- `media: { input: src/assets/uploads, output: /uploads }`. Must match `schema.ts`.
- `settings: { content: { merge: true } }`. Without it, Pages CMS **drops** any key not
  described in `.pages.yml` when a client saves.
- Collections: `filename: "{primary}.md"` so the file name is the URL slug, and
  `view: { primary, fields, default: { sort: date, order: desc } }`.
- The Markdown body is a field named exactly `body` with `type: rich-text`.
- Mirror Zod limits as `options: { maxlength }` and `required: true`, so the form catches
  mistakes before the build does.
- Write labels and `description`s for a non-technical client ("Old URL", "Show this section",
  "What the image shows, for screen readers").
- Never list anything from `content/internal/`.

## Step 5: Redirects (optional)

The starter already has redirects: `src/redirects/` (schema, matcher, Vite plugin), registered as
`redirects()` in `vite.config.ts`, with the rules in `src/content/redirects.yaml`. Don't rebuild
it; read the `redirects` skill. The file is an object, `redirects: [{ from, to,
status }]`, so in `.pages.yml` it's `type: file` with one `redirects` field of `type: object` and
`list: true` (see `assets/pages.yml`). The status is a select with string values `"301"`/`"302"`;
the schema coerces them. Redirects work in `pnpm dev` (middleware), `pnpm preview` and production
(Cloudflare `_redirects`). If the repo has no `src/redirects/`, copy it from the starter rather
than writing a new one.

## Step 6: Verify

Run all of these; report anything that fails, with its output.

1. `pnpm build`: prerender lists every editable page, and collection items are crawled.
2. `pnpm exec tsc --noEmit` and `pnpm lint`. If `<Link to>` is flagged by
   `jsx-a11y/anchor-is-valid`, add the rule option from `references/code.md`.
3. **Invalid content fails the build**: temporarily point an image at a missing file and set a
   variant to an invalid value. Expect exit code 1 with readable messages. Restore the files.
4. **Blank content passes**: temporarily clear optional fields the way Pages CMS would
   (`text: null`, `button: { label: "", href: "" }`, `cover: { src: "", alt: "" }`,
   `draft:` empty). Expect a clean build. Restore the files.
5. **Content isn't in the client bundle**: grep `dist/client/assets/*.js` for a sentence from the
   content; expect no match.
6. `pnpm preview`: pages render, drafts return 404, a redirect returns its status and
   `location`, and client-side navigation works (network shows `/_serverFn/...` requests).
7. Parse `.pages.yml` (for example with `node -e` and the `yaml` package) to catch YAML errors.

Use a scratch directory for backups of files you change temporarily, and stop any preview
server you started.

## Step 7: Document and hand over

Add a **Client editing** section to the `content` skill (`.claude/skills/content/SKILL.md`): the folder map (client vs developer-only),
how to add a client-editable collection (schema → server function → loader → `.pages.yml`), how
to add an internal collection (same, skip `.pages.yml`), the Zod ↔ `.pages.yml` table, images,
redirects, and how to connect Pages CMS.

The developer connects it; you can't, because it needs their GitHub account:

1. Push the repo to GitHub.
2. Sign in at app.pagescms.org with GitHub, open the repo; it reads `.pages.yml`.
3. Invite the client by email under **Collaborators**. They don't need a GitHub account, and
   it's free.
4. Test a save. It should create a commit and trigger a Cloudflare build.

The free plan is enough: roles, cloud storage and optimised previews are paid extras this setup
doesn't need. Pages CMS is MIT-licensed and can be self-hosted on Cloudflare Workers if the
hosted app ever stops being suitable.
