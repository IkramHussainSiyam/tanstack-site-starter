type Site = {
  name: string
  url: string
  description: string
  /** Match with root html tag. @example 'en_US' */
  lang: string
  /** Your twitter handle. @example '@johndoe' */
  twitterHandle?: string
  /**
   * Paths crawlers shouldn't touch at all (API endpoints, internal auth callbacks)
   *
   * @example `['/api/', '/auth/callback']`
   */
  disallowPaths?: string[]
  /**
   * Pages you want omitted from sitemap.xml (match with `noindex: true` in seo())
   *
   * @example `['/login', '/signup', '/thank-you']`
   */
  noIndexPaths?: string[]
}

const site: Site = {
  name: 'TanStack Site Starter',
  url: 'https://example.com',
  description:
    'A fast, type-safe website starter built with TanStack Start and Cloudflare.',
  lang: 'en_US',
}

export default site
