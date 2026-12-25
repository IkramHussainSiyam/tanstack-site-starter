import { cloudflare } from "@cloudflare/vite-plugin";
import contentCollections from "@content-collections/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";
import tanstackConfig from "./src/tanstack.config.ts";
import { inlineGlobalCss, responsiveImages } from "./src/vite.plugins.ts";

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools({ injectSource: { enabled: false } }),
    contentCollections(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart(tanstackConfig),
    react(),
    inlineGlobalCss(),
    responsiveImages(),
    imagetools(),
  ],
});

export default config;
