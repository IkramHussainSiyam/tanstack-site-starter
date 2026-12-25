import site from "#/utils/site";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const disallow = (site.disallowPaths ?? []).map((path) => `Disallow: ${path}\n`).join("");
        const robots = `User-agent: *
Allow: /
${disallow}
Sitemap: ${new URL("/sitemap.xml", site.url).href}
`;

        return new Response(robots, {
          headers: {
            "Content-Type": "text/plain",
          },
        });
      },
    },
  },
});
