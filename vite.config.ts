import site from "#/utils/site";
import { inlineGlobalCss, responsiveImages } from "#/vite.plugins";
import { cloudflare } from "@cloudflare/vite-plugin";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools({ injectSource: { enabled: false } }),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      router: {
        indexToken: /^(home|.*-home)$/,
        routeToken: "layout",
        routesDirectory: "pages",
      },
      prerender: {
        enabled: true,
        // Disable if you need pages to be at `/page.html` instead of `/page/index.html`
        autoSubfolderIndex: false,
        // If disabled, only the root path or the paths defined in the pages config will be prerendered
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        failOnError: true,
        // Filter function takes the page object and returns whether it should prerender
        // filter: ({ path }) => !path.startsWith('/do-not-render-me'),
      },
      sitemap: {
        enabled: true,
        host: site.url,
      },
    }),
    react(),
    inlineGlobalCss(),
    responsiveImages(),
    imagetools(),
  ],
});

export default config;
