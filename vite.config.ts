import { cloudflare } from "@cloudflare/vite-plugin";
import contentCollections from "@content-collections/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fontless } from "fontless";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";
import fontsConfig from "./src/fonts.config.ts";
import { redirects } from "./src/redirects/plugin.ts";
import tanstackConfig from "./src/tanstack.config.ts";
import { inlineGlobalCss, responsiveImages } from "./src/vite.plugins.ts";

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools({ injectSource: { enabled: false } }),
    contentCollections(),
    redirects(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart(tanstackConfig),
    react(),
    inlineGlobalCss(),
    responsiveImages(),
    imagetools(),
    fontless(fontsConfig),
  ],
});

export default config;
