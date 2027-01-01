// Turns a blog's `cover.src` file name into an optimised image (the same pipeline as `?responsive`).
// Call it in route loaders, not in server functions: loaders also run in the client build, so the
// image files are emitted with the client assets.

import fallbackCover from "#/assets/images/tss-starter-image.jpg?responsive";
import type { ResponsiveImage } from "#/vite.plugins";

// Lazy: each cover is its own small chunk, loaded only by pages that show it
const covers = import.meta.glob<ResponsiveImage>(
  "/src/assets/images/blogs/*.{jpg,jpeg,png,webp,avif}",
  { query: "?responsive", import: "default" },
);

/** The cover from src/assets/images/blogs/, or the starter image while the file is missing. */
export async function blogCover(file?: string): Promise<ResponsiveImage> {
  const load = file ? covers[`/src/assets/images/blogs/${file}`] : undefined;

  if (!load) {
    if (file && import.meta.env.DEV) {
      console.warn(`[blog] src/assets/images/blogs/${file} is missing, showing the starter image.`);
    }
    return fallbackCover;
  }

  return load();
}
