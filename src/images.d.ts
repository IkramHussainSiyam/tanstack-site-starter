// Types for `?responsive` image imports (see responsiveImages() in vite.plugins.ts).
// `responsive` must come first (`?responsive`) or last (`?w=400;800&responsive`)
// for these patterns to match.

declare module "*?responsive" {
  import type { ResponsiveImage } from "../vite.plugins";

  const image: ResponsiveImage;
  export default image;
}

declare module "*&responsive" {
  import type { ResponsiveImage } from "../vite.plugins";

  const image: ResponsiveImage;
  export default image;
}
