import site from "#/utils/site";

const DEFAULT_OG_IMAGE = "/og-image.jpg";

type ArticleOptions = {
  type: "article";
  /** ISO date, for example `2026-12-25`. */
  publishedTime?: string;
  /** ISO date, for example `2026-12-25`. */
  modifiedTime?: string;
  /** Name of the author. */
  author?: string;
};

type WebsiteOptions = {
  type?: "website";
  publishedTime?: never;
  modifiedTime?: never;
  author?: never;
};

type SeoOptions = (ArticleOptions | WebsiteOptions) & {
  title?: string;
  description?: string;
  /** Relative or absolute path of a social image, ideally 1200x630. */
  image?: string;
  imageAlt?: string;
  /** Keep this page out of search results and out of sitemap.xml. */
  noindex?: boolean;
  /** A schema.org object, rendered as JSON-LD. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

/** The part of a route's `match` that seo() needs. */
type PageMatch = { pathname: string; fullPath: string };

/** Index routes (`/blogs/`) are served with an ending slash, all other pages without one. */
function getPageUrl({ pathname, fullPath }: PageMatch) {
  const path = pathname.replace(/\/+$/, "");
  return new URL(fullPath.endsWith("/") ? `${path}/` : path, site.url).href;
}

/**
 * All SEO tags for a page. The page URL comes from the route's `match`.
 *
 * @example
 * head: ({ match }) => seo(match, { title: "About" })
 */
export function seo(
  match: PageMatch,
  {
    title,
    description = site.description,
    image = DEFAULT_OG_IMAGE,
    imageAlt = site.name,
    type = "website",
    noindex = false,
    publishedTime,
    modifiedTime,
    author,
    jsonLd,
  }: SeoOptions = {},
) {
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  const url = getPageUrl(match);
  const imageUrl = new URL(image, site.url).href;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, nofollow" : "max-image-preview:large" },
      ...(author ? [{ name: "author", content: author }] : []),

      // Open Graph
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: site.lang },
      { property: "og:title", content: title ?? site.name },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      // Only the default image is known to be this size
      ...(image === DEFAULT_OG_IMAGE
        ? [
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),

      // Twitter / X (title, description and image fall back to the og: tags)
      { name: "twitter:card", content: "summary_large_image" },
      ...(site.twitterHandle ? [{ name: "twitter:site", content: site.twitterHandle }] : []),
      { name: "twitter:image:alt", content: imageAlt },

      // Article tags
      ...(publishedTime ? [{ property: "article:published_time", content: publishedTime }] : []),
      ...(modifiedTime ? [{ property: "article:modified_time", content: modifiedTime }] : []),

      // JSON-LD (supports single object or array of schemas)
      ...(jsonLd
        ? [
            {
              "script:ld+json": Array.isArray(jsonLd)
                ? jsonLd.map((item) => ({
                    "@context": "https://schema.org",
                    ...item,
                  }))
                : {
                    "@context": "https://schema.org",
                    ...jsonLd,
                  },
            },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
