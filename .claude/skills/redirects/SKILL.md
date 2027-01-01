---
name: redirects
description: Add or change URL redirects in this TanStack site starter through src/content/redirects.yaml, which the build turns into Cloudflare's _redirects file. Use it whenever a page moves or is renamed, an old site's URLs must keep working after a migration, someone asks for a 301 or 302, or a link returns 404 after a change.
---

# Redirects

All redirects are in `src/content/redirects.yaml`:

```yaml
redirects:
  - from: /old-page
    to: /new-page
    status: 301 # 301 permanent (default), 302 temporary. Also 303, 307, 308

  - from: /blog
    to: /blogs

  - from: /blog/*
    to: /blogs/:splat

  - from: /team/:name
    to: /people/:name
```

- `from` starts with `/`. `*` matches the rest of the path (use it in `to` as `:splat`). `:name` matches one segment.
- `to` is a path or a full `https://` URL. The query string is kept.
- The first match wins and matching is case-sensitive. `/blog/*` doesn't match `/blog`, so add both.
- Put plain rules first and rules with `*` or `:name` last.
- Try a new rule as `302` first. Browsers remember a `301` for a long time.

`pnpm dev` applies the rules too, so test them there. The build writes them to
`dist/client/_redirects`, which Cloudflare serves before the site runs.

- A broken rule (duplicate, loop, bad path) stops the build. A chain or an unreachable rule prints a warning.
- Don't create `public/_redirects`. The build stops if both exist.
- When a page moves, also update the links to it in the site: redirects are for visitors and search engines coming from outside.
