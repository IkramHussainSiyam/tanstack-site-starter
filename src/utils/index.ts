import type { Ease, Space, TextStyle } from "#/types";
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
    // "0px" and not "0", because calc() needs a unit
    return "0px";
  } else if (space === "inherit") {
    return "inherit";
  } else {
    return `var(--sp-${space})`;
  }
}

/** Turns an `ease` prop into the matching token from base.css. */
export function easeValue(ease?: Ease) {
  if (!ease) return;
  return ease === "linear" ? "linear" : `var(--${ease})`;
}

/** Turns a `duration` prop in milliseconds into a CSS time. */
export function durationValue(duration?: number) {
  if (duration === undefined) return;
  return `${duration}ms`;
}

export function textStyleClass(ts: TextStyle) {
  switch (ts) {
    case "inherit":
      return "";
    case "display":
      return "text-style-display";
    case "h1":
      return "text-style-h1";
    case "h2":
      return "text-style-h2";
    case "h3":
      return "text-style-h3";
    case "h4":
      return "text-style-h4";
    case "h5":
      return "text-style-h5";
    case "h6":
      return "text-style-h6";
    case "lg":
      return "text-style-lg";
    case "md":
      return "text-style-md";
    case "sm":
      return "text-style-sm";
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
