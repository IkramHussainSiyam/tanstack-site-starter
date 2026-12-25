import type { Space } from "#/types";
import type { CSSProperties } from "react";

/** Converts text to a URL-friendly slug. */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function spaceValue(space?: Space) {
  if (!space) return;

  if (space === "none") {
    return "0";
  } else if (space === "inherit") {
    return "inherit";
  } else {
    return `var(--sp-${space})`;
  }
}

type Skipped = false | null | undefined;

type StyleMap = { [K in keyof CSSProperties]: CSSProperties[K] | Skipped } & {
  [cssVar: `--${string}`]: string | number | Skipped;
};

/**
 * Like `clsx`, but for the `style` prop. Accepts CSS properties and `--vars`.
 *
 * @example
 * style={styles({ "--_mw": maxWidth }, fullHeight && { "--_height": "100svh" }, style)}
 */
export function styles(
  ...inputs: Array<StyleMap | CSSProperties | Skipped | 0 | "">
): CSSProperties | undefined {
  const result: Record<string, unknown> = {};

  for (const input of inputs) {
    if (!input) continue;
    for (const [key, value] of Object.entries(input)) {
      // 0 is a real value, so only skip these
      if (value === undefined || value === null || value === false || value === "") continue;
      result[key] = value;
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
}
