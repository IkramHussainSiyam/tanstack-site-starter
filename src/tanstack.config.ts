import type { tanstackStart } from "@tanstack/react-start/plugin/vite";
import site from "./utils/site.ts";

type TanStackConfig = NonNullable<Parameters<typeof tanstackStart>[0]>;

/** Reads the tags seo() wrote, to leave out noindex pages and second addresses like `/blogs` for `/blogs/`. */
function belongsInSitemap(path: string, html: string) {
  if (html.includes('<meta name="robots" content="noindex')) return false;

  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  return !canonical || canonical === new URL(path, site.url).href;
}

const tanstackConfig = {
  router: {
    indexToken: /^(home|.*-home)$/,
    routeToken: "layout",
    routesDirectory: "pages",
  },
  prerender: {
    enabled: true,
    autoSubfolderIndex: false,
    autoStaticPathsDiscovery: true,
    crawlLinks: true,
    onSuccess: ({ page, html }) =>
      belongsInSitemap(page.path, html)
        ? undefined
        : { ...page, sitemap: { ...page.sitemap, exclude: true } },
    // filter: ({ path }) => !isExcluded(path),
  },
  sitemap: {
    enabled: true,
    host: site.url,
  },
} satisfies TanStackConfig;

export default tanstackConfig;

// exclude pages that you don't want to pre-render
// const excludedRoutes = ["/login", "/register", "/admin/*"];

// function isExcluded(path: string) {
//   return excludedRoutes.some((pattern) =>
//     pattern.endsWith("/*")
//       ? path === pattern.slice(0, -2) || path.startsWith(pattern.slice(0, -1))
//       : path === pattern,
//   );
// }
