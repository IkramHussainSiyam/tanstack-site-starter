// The shape of src/content/redirects.yaml.
//
// Used in two places: the Vite plugin (plugin.ts), which turns the file into Cloudflare's
// `_redirects`, and content-collections.ts, which validates it with the rest of the content.
// Runs in Node at build time only: keep it free of browser code.

import { z } from "zod";

/** Status codes Cloudflare's `_redirects` accepts. */
export const REDIRECT_STATUSES = [301, 302, 303, 307, 308] as const;

export const redirectSchema = z.object({
  /**
   * The old path. Starts with "/", no query string. May contain one `*` (anything, including
   * slashes) and `:name` placeholders (exactly one path segment).
   */
  from: z
    .string()
    .trim()
    .regex(/^\/[^\s?#]*$/, "`from` must start with / and contain no spaces, ? or #"),

  /** The new path ("/about") or a full URL ("https://…"). May use `:splat` and `:name`. */
  to: z
    .string()
    .trim()
    .regex(/^(\/|https?:\/\/)\S*$/, "`to` must start with / or http(s):// and contain no spaces"),

  /**
   * 301 = moved permanently (search engines move the ranking), 302 = temporary.
   */
  status: z.coerce
    .number()
    .pipe(z.literal(REDIRECT_STATUSES, { error: "status must be 301, 302, 303, 307 or 308" }))
    .default(301),
});

/** The whole file: `redirects:` holding a list. An empty file or list means no redirects. */
export const redirectsFileSchema = z
  .object({ redirects: z.array(redirectSchema).nullish() })
  .nullish()
  .transform((file) => ({ redirects: file?.redirects ?? [] }));

export type Redirect = z.output<typeof redirectSchema>;
export type RedirectStatus = Redirect["status"];
