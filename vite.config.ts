import tanstackConfig from "#/tanstack.config";
import { cloudflare } from "@cloudflare/vite-plugin";
import contentCollections from "@content-collections/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";
import { inlineGlobalCss, responsiveImages } from "./src/vite.plugins";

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
