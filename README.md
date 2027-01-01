# TanStack Site Starter

A starter for marketing websites on [TanStack Start](https://tanstack.com/start), hosted on Cloudflare Workers.

- Every page is prerendered to HTML at build time, with a sitemap and SEO tags.
- Interactive parts use native HTML and hydrate only when a visitor needs them.
- Images are resized and compressed, and fonts are self-hosted, by the build.
- A design system in plain CSS: tokens, themes and components.
- Content in Markdown, with an optional client CMS ([Pages CMS](https://pagescms.org)).

## Quick start

```bash
pnpm install
pnpm dev      # http://localhost:4321
```

Then set your site's name, URL, socials and contact form in `src/utils/site.ts`.

| Command                | What it does                                                           |
| ---------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`             | Dev server                                                             |
| `pnpm build`           | Prerenders every page into `dist/`                                     |
| `pnpm preview`         | Serves the build locally                                               |
| `pnpm check`           | TypeScript, ESLint, Stylelint, Prettier, and the docs being up to date |
| `pnpm format`          | Fixes what can be fixed automatically                                  |
| `pnpm docs:components` | Rebuilds the component list for agents from the JSDoc                  |
| `pnpm deploy`          | Builds and deploys to Cloudflare Workers                               |

## Built to work with AI agents

This starter is documented for AI coding agents, and the docs are plain Markdown, so you can read them too:

- **[`AGENTS.md`](AGENTS.md)**: the overview, the rules that always apply, and a map of the project.
- **[`.claude/skills/`](.claude/skills/)**: one guide per task:

| Skill                                                        | Covers                                                                                                                     |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| [`design-system`](.claude/skills/design-system/SKILL.md)     | Tokens, themes, breakpoints, how pages are built, [every component](.claude/skills/design-system/references/components.md) |
| [`build-page`](.claude/skills/build-page/SKILL.md)           | Routes, SEO, navigation, prerendering, forms                                                                               |
| [`build-component`](.claude/skills/build-component/SKILL.md) | Component conventions and a template                                                                                       |
| [`interactive`](.claude/skills/interactive/SKILL.md)         | Accordion, Dialog, Dropdown, Tabs, Slider, MegaMenu, `<Hydrate>`                                                           |
| [`images`](.claude/skills/images/SKILL.md)                   | `?responsive` imports and `<Image>`                                                                                        |
| [`fonts`](.claude/skills/fonts/SKILL.md)                     | Local and Google fonts                                                                                                     |
| [`content`](.claude/skills/content/SKILL.md)                 | Markdown content, blog posts, collections                                                                                  |
| [`redirects`](.claude/skills/redirects/SKILL.md)             | `redirects.yaml`                                                                                                           |
| [`add-pages-cms`](.claude/skills/add-pages-cms/SKILL.md)     | Client editing with Pages CMS                                                                                              |

Want to know how something works? Ask your agent, read the skill, or read the code: every component and config file explains itself in its comments. TypeScript, ESLint and Stylelint enforce the conventions, and `pnpm check` tells you how to fix what doesn't follow them.

## Deploy

The site runs on Cloudflare Workers (`wrangler.jsonc`). Run `pnpm exec wrangler login` once, then `pnpm deploy`. You can also connect the GitHub repo in the Cloudflare dashboard to deploy on every push.

## Learn more

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router)
- [Content Collections](https://www.content-collections.dev/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
