import { Footer } from "#/components/global/Footer";
import { Nav } from "#/components/global/Nav";
import { SkipLink } from "#/components/global/SkipLink";
import site from "#/utils/site";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { globalFontFaces, preloads } from "fontless/runtime";
import appCss from "../styles/_style.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
    ],
    links: [
      // favicons
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      {
        rel: "icon",
        href: "/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        href: "/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
      // iOS webclip
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      // css
      {
        rel: "stylesheet",
        href: appCss,
      },
      // fonts
      ...preloads.map(({ crossorigin, ...link }) => ({ ...link, crossOrigin: crossorigin })),
    ],
    styles: [{ children: globalFontFaces }],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.lang.replace("_", "-")}>
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="page-layout">
          <SkipLink />
          <Nav />
          <main className="page-main" id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>

        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
