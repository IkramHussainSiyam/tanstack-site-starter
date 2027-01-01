import type { FontlessOptions } from "fontless";

/**
 * All fonts of the site. To change one, edit `families` here and `--ff-*` in base.css.
 * The names must be the same in both places. The full guide is in .claude/skills/fonts/SKILL.md.
 *
 * @example
 * // --- Local font, files in src/assets/fonts ---
 * ...localFont("Satoshi", { "300 900": "Satoshi-Variable.woff2" }),
 * ...localFont("Satoshi", { 400: "Satoshi-Regular.woff2", 700: "Satoshi-Bold.woff2" }),
 *
 * // --- Google font ---
 * { name: "Manrope", provider: "google", global: true },
 */
const fontsConfig: FontlessOptions = {
  families: [
    ...localFont("InterTight", {
      "100 900": "InterTight-VariableFont_wght.woff2",
      "100 900 italic": "InterTight-Italic-VariableFont_wght.woff2",
    }),
    ...localFont("Manrope", { "200 800": "Manrope-VariableFont_wght.woff2" }),
  ],

  defaults: {
    fallbacks: {
      "sans-serif": ["Arial", "Roboto"],
      serif: ["Georgia", "Times New Roman"],
      monospace: ["ui-monospace", "Menlo", "Monaco", "Consolas"],
    },
    fallbackInstances: [{ weight: 500 }, { weight: 600 }, { weight: 700 }],
  },

  processCSSVariables: "ff",
  throwOnError: true,
};

/**
 * Every file listed is preloaded, except italics, so list only the weights the site uses.
 *
 * @param files Weight and file name. For italic: `"400 italic"`.
 */
export function localFont(name: string, files: Record<string, string>): FontFamily[] {
  const distanceFrom400 = (key: string) => Math.abs(parseInt(key) - 400);

  return Object.entries(files)
    .sort(
      ([a], [b]) =>
        Number(b.includes("italic")) - Number(a.includes("italic")) ||
        distanceFrom400(b) - distanceFrom400(a),
    )
    .map(([key, file]) => ({
      name,
      src: new URL(`./assets/fonts/${file}`, import.meta.url).href,
      weight: key.replace("italic", "").trim(),
      style: key.includes("italic") ? "italic" : "normal",
      global: true,
      preload: (_family, font) => font.style !== "italic",
    }));
}

type FontFamily = NonNullable<FontlessOptions["families"]>[number];

export default fontsConfig;
