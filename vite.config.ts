import site from '#/site'
import { cloudflare } from '@cloudflare/vite-plugin'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tanstackStart({
      router: {
        indexToken: /^(home|.*-home)$/,
        routeToken: 'layout',
        routesDirectory: 'pages',
      },
      prerender: {
        enabled: true,
        // Disable if you need pages to be at `/page.html` instead of `/page/index.html`
        autoSubfolderIndex: false,
        // If disabled, only the root path or the paths defined in the pages config will be prerendered
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        // Filter function takes the page object and returns whether it should prerender
        // filter: ({ path }) => !path.startsWith('/do-not-render-me'),
        failOnError: true,
      },
      sitemap: {
        enabled: true,
        host: site.url,
      },
    }),
    react(),
  ],
})

export default config
