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
  /**
   * Where the contact form sends its data. A Formspree form endpoint: create a form at
   * formspree.io and paste its URL here. Until then the form shows an error when sent.
   * @example 'https://formspree.io/f/abcdwxyz'
   */
  contactFormAction: string;
  /** Links in the footer's "Social" column. */
  socials: { label: string; href: string }[];
  /** The credit at the bottom right of the footer. Leave it out to hide it. */
  credit?: { label: string; href: string };
  /**
   * The big word at the bottom of the footer. It stretches to the full width, so a longer
   * word needs a smaller `fontSize` and a shorter one a bigger one.
   */
  wordmark: { text: string; fontSize: number };
};

const site: Site = {
  name: "TanStack Site Starter",
  url: "https://tanstack-site-starter.ikramhussainsiyam.workers.dev",
  description:
    "A TanStack Start starter for fast marketing websites, with prerendered pages, optimized images, Markdown content, built-in SEO and plain CSS design tokens.",
  lang: "en_US",
  contactFormAction: "https://formspree.io/f/YOUR_FORM_ID",
  socials: [
    { label: "GitHub", href: "https://github.com/IkramHussainSiyam" },
    { label: "Facebook", href: "https://www.facebook.com/IkramHussainSiyam" },
    { label: "X / Twitter", href: "https://x.com/IkramHussain30" },
  ],
  credit: { label: "Made by Ikram Hussain Siyam", href: "https://x.com/IkramHussain30" },
  wordmark: { text: "TanStack", fontSize: 220 },
};

export default site;
