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

## Components

- **Named exports only.** No `export default` and no dot notation (`Layout.Column`) in `src/components`.
- **Parts live in the parent's file** and start with its name: `Layout` and `LayoutColumn`, `Button` and `ButtonIcon`.
- **Component files export only components and types.** Put shared constants and helper functions in `src/utils`, or hot reload falls back to a full page reload.
- **Polymorphic components set a default tag** (`<Tag extends ElementType = "div">`) unless `as` is required. Without it, TypeScript stops checking props.
- **Gaps are always two props,** `rowGap` and `colGap`, which set `--_row-gap` and `--_col-gap`.
