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

# TanStack Site Starter

A starter for marketing websites on TanStack Start, hosted on Cloudflare Workers. Every page is
prerendered to HTML at build time, interactive parts hydrate only when needed, and images and
fonts are optimized by the build. It's made to be built with AI agents: these docs are for you.

## Rules that always apply

- **Build from the design system.** Use the components in `src/components` and the tokens in `src/styles/base.css` before writing new CSS. Read the `design-system` skill before any visual work.
- **Tokens only.** No hex colors, no `px`, no made-up spacing. Use logical properties (`inline-size`, `margin-block`).
- **Pages stay static.** Content is read in server functions, interactive parts are native HTML first, and `<Hydrate>` delays JavaScript that isn't needed on load.
- **Accessible by default.** One `h1` per page, headings in order, `alt` on every image, every control usable with the keyboard.
- **Follow the component conventions.** They're in the `build-component` skill, and ESLint reports what doesn't follow them.
- **Don't edit generated files:** `src/routeTree.gen.ts`, `.content-collections/`, `.claude/skills/design-system/references/components.md`.

## Skills

Read the matching skill before you start. Each is in `.claude/skills/<name>/SKILL.md`.

| When you…                                                     | Read              |
| ------------------------------------------------------------- | ----------------- |
| Build or restyle anything visual, or write CSS                | `design-system`   |
| Add or change a page, its SEO, or navigation links            | `build-page`      |
| Create or change a component                                  | `build-component` |
| Add something that opens, closes or moves, or use `<Hydrate>` | `interactive`     |
| Add images, backgrounds, logos or social images               | `images`          |
| Change or add fonts                                           | `fonts`           |
| Add blog posts, content fields or collections                 | `content`         |
| Move a page or add redirects                                  | `redirects`       |
| Make content editable by a client                             | `add-pages-cms`   |

For TanStack Router and Start themselves (loaders, server functions, links), use the Intent
skills above.

## Project map

| Path                     | What's there                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `src/pages/`             | Routes. `home.tsx` is `/`, `*-home.tsx` is a folder's index, `$name` is dynamic                         |
| `src/components/`        | The design system: `structure/`, `typography/`, `ui/`, `interactive/`, `global/`, `cards/`, `sections/` |
| `src/styles/`            | `base.css` (tokens and themes), `compositions.css`, `utils.css` (utility classes), `reset.css`          |
| `src/content/`           | Markdown and YAML content, and the server functions that read it                                        |
| `src/assets/`            | Images and fonts, processed by the build                                                                |
| `src/utils/`             | `site.ts` (site name, URL, socials, contact form), `seo.ts`, helpers                                    |
| `content-collections.ts` | Content schemas                                                                                         |
| `src/fonts.config.ts`    | Fonts                                                                                                   |
| `src/tanstack.config.ts` | Router, prerender and sitemap settings                                                                  |

## Before you finish

Run `pnpm check`. It runs TypeScript, ESLint, Stylelint and Prettier, and checks that the component
list is up to date. Its errors say how to fix them. `pnpm format` fixes what it can, including the
component list.
