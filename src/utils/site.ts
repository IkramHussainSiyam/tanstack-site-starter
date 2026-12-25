type Site = {
  name: string;
  url: string;
  description: string;
  /** Match with root html tag. @example 'en_US' */
  lang: string;
  /** Your twitter handle. @example '@johndoe' */
  twitterHandle?: string;
  /**
   * Paths crawlers should not open at all, added to robots.txt. Not for hiding pages from
   * search results: use `noindex: true` in seo() for that, and never both on the same page.
   *
   * @example ['/api/']
   */
  disallowPaths?: string[];
};

const site: Site = {
  name: "TanStack Site Starter",
  url: "https://tanstack-site-starter.ikramhussainsiyam.workers.dev",
  description:
    "A TanStack Start starter for fast marketing websites, with prerendered pages, optimized images, Markdown content, built-in SEO and plain CSS design tokens.",
  lang: "en_US",
};

export default site;
