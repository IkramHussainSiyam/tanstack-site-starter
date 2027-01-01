# .pages.yml syntax notes

Checked against the official docs (pagescms.org/docs/configuration) in December 2026, Pages CMS 3.x.
If something here fails, the docs win: Pages CMS ships often.

## Contents

- Media
- Content entries (file, collection)
- Fields
- Reusable components
- Settings
- Zod ↔ Pages CMS mapping

## Media

```yaml
media:
  input: src/assets/uploads # repo folder uploads are committed to (no leading/trailing /)
  output: /uploads # prefix written into content files
  extensions: [jpg, jpeg, png, webp, avif]
  rename: safe # false | true/safe | random
```

Uploading `team.jpg` commits `src/assets/uploads/team.jpg` and stores `/uploads/team.jpg` in the
field. Always give `output` a leading slash; the docs don't say what happens without one.
Several libraries are possible as a list with a `name` each, and fields pick one with
`options: { media: <name> }`. One library is enough for this setup.

## Content entries

`content:` is a list. Each entry has `name` (unique), `label`, `type` and `path`.

**`type: file`**: one file, for a singleton page or settings. `path` is the full file path.
`list: true` means the whole file is a top-level array (used for `redirects.yaml`).

**`type: collection`**: a folder of files that share fields.

- `filename`: default `{year}-{month}-{day}-{primary}.md`. Use `"{primary}.md"` so the file name
  is the URL slug. Tokens: `{primary}`, `{slug}`, `{fields.<name>}`, `{year}` `{month}` `{day}` …
- `format`: inferred from the extension (`.md` → `yaml-frontmatter`, `.yaml` → `yaml`,
  `.json` → `json`). Set it explicitly for a YAML collection: `format: yaml`.
- `view`: `primary`, `fields` (list columns), `default: { sort: date, order: desc }`.
- `exclude: [README.md]`, `subfolders: false` are available.

In front-matter formats, a field named exactly `body` is the Markdown below the front matter.
Use `type: rich-text` (Markdown by default).

## Fields

Common keys: `name`, `label`, `type` (or `component`), `description` (inline Markdown),
`required: true`, `default`, `hidden`, `readonly`, `list`, `pattern`, `options`.

| type        | notes                                                                                   |
| ----------- | --------------------------------------------------------------------------------------- |
| `string`    | `options: { minlength, maxlength }`                                                     |
| `text`      | multi-line; same length options                                                         |
| `rich-text` | Markdown by default (`options: { format: html }` for HTML)                              |
| `boolean`   | stored `true`/`false`                                                                   |
| `number`    |                                                                                         |
| `date`      | stored `yyyy-MM-dd`; `options: { time: true }` adds a time                              |
| `select`    | `options: { values: [a, b] }` or `values: [{ value: a, label: A }]`; values are strings |
| `image`     | stored as a path string; `options: { multiple: true }` stores a list                    |
| `object`    | nested `fields: [...]`; stored as a mapping                                             |
| `reference` | links to another collection's entry (not used in this setup)                            |

- `pattern` is a field-level key, not under `options`:
  `pattern: { regex: "^/", message: "Start with /" }`.
- Lists of anything: `list: true`, or
  `list: { min, max, collapsible: { collapsed: true, summary: "{fields.title}" } }`.
- A non-required object can be saved with empty values. That's why the Zod side wraps it in
  `optional()`.

## Reusable components

```yaml
components:
  link:
    type: object
    fields:
      - { name: label, label: Text, type: string, required: true }
      - { name: href, label: URL, type: string, required: true }

# used as:
- { name: button, label: Button, component: link }
```

The referencing field may override keys like `label` and `required`.

## Settings

```yaml
settings:
  content:
    merge: true # keep keys not described by fields on save (default false = drop them)
```

Other settings: `commit.identity: app | user` (whose name is on commits),
`commit.allowCustomMessage`, `config: false` (hides the in-app config editor).

## Zod ↔ Pages CMS mapping

| Zod (content-collections.ts)     | .pages.yml                                                                 |
| -------------------------------- | -------------------------------------------------------------------------- |
| `z.string().min(1).max(80)`      | `type: string`, `required: true`, `options: { maxlength: 80 }`             |
| `optional(z.string().max(240))`  | `type: text` (or string) without `required`, `options: { maxlength: 240 }` |
| `z.boolean().default(true)`      | `type: boolean`, `default: true`                                           |
| `z.enum(["light", "dark"])`      | `type: select`, `options: { values: [...] }`                               |
| `z.coerce.number()` for a select | `type: select` with string values `"301"`                                  |
| `imageWithAlt()`                 | `component: image`, `required: true`                                       |
| `optional(imageWithAlt())`       | `component: image`                                                         |
| `link()` / `optional(link())`    | `component: link` with / without `required`                                |
| `list(z.object({...}))`          | `type: object`, `list: ...`, `fields: [...]`                               |
| `date()`                         | `type: date`                                                               |
| Markdown `content: z.string()`   | `{ name: body, type: rich-text }`                                          |
| `pageSeo()`                      | `component: seo`                                                           |
