import type { tanstackStart } from "@tanstack/react-start/plugin/vite";
import site from "./utils/site";

type TanStackConfig = NonNullable<Parameters<typeof tanstackStart>[0]>;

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
