import site from "#/utils/site";

type SeoOptions = {
  title?: string;
  description?: string;
  /** Path of the page, for example `/about`. */
  path: string;
  /** Relative or absolute path of a social image, ideally 1200x630. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /** Prevent search engines from indexing this route. */
  noindex?: boolean;
  /** Article-specific metadata */
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  /** A schema.org object, rendered as JSON-LD. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function seo({
  title,
  description = site.description,
  path,
  image = "/og-image.jpg",
  imageAlt = site.name,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
  author,
  jsonLd,
}: SeoOptions) {
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  // Strip trailing slashes (except root '/') so canonical URLs stay consistent
  const cleanPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const url = new URL(cleanPath, site.url).href;
  const imageUrl = new URL(image, site.url).href;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),

      // Open Graph
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: site.lang },
      { property: "og:title", content: title ?? site.name },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },

      // Twitter / X
      { name: "twitter:card", content: "summary_large_image" },
      ...(site.twitterHandle ? [{ name: "twitter:site", content: site.twitterHandle }] : []),
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },

      // Article tags
      ...(type === "article" && publishedTime
        ? [{ property: "article:published_time", content: publishedTime }]
        : []),
      ...(type === "article" && modifiedTime
        ? [{ property: "article:modified_time", content: modifiedTime }]
        : []),
      ...(type === "article" && author ? [{ property: "article:author", content: author }] : []),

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
