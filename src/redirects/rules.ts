// Pure functions over a list of redirects: check them, write Cloudflare's `_redirects` file, and
// match a path the way Cloudflare does (used by `pnpm dev`, where Cloudflare isn't involved).
//
// Cloudflare behaviour, measured with `pnpm preview` (same engine as production):
// - Rules are tried top to bottom; the first match wins.
// - Matching is case-sensitive.
// - `*` matches anything, slashes included, and is used in `to` as `:splat`.
//   "/blog/*" matches "/blog/a" and "/blog/a/b", but NOT "/blog": add a rule for that too.
// - `:name` matches exactly one path segment ("/team/:name" matches "/team/anna" only).
// - The query string is kept: "/old?x=1" → "/new?x=1".
// - "/old/" is first redirected to "/old", so a trailing slash still reaches the rule.

import type { Redirect, RedirectStatus } from "./schema.ts";

/** Cloudflare's limits for `_redirects`. */
export const LIMITS = { static: 2000, dynamic: 100 } as const;

/** `:name` placeholders. Global, so only use it with `matchAll` and `replace`. */
const PLACEHOLDER = /:([A-Za-z]\w*)/g;

const hasPlaceholder = (value: string) => /:[A-Za-z]/.test(value);

/** A rule with `*` or `:name` in `from`. */
export const isDynamic = (from: string) => from.includes("*") || hasPlaceholder(from);

// -----------------------------
//  Matching
// -----------------------------

/** Turns a `from` pattern into a regular expression with named groups. */
function toRegExp(from: string) {
  const escaped = from.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const pattern = escaped.replace("*", "(?<splat>.*)").replace(PLACEHOLDER, "(?<$1>[^/]+)");
  return new RegExp(`^${pattern}$`);
}

/** Fills `:splat` and `:name` in `to` with the values captured from the path. */
function fill(to: string, groups: Record<string, string | undefined>) {
  return to.replace(PLACEHOLDER, (match, name: string) => groups[name] ?? match);
}

export type RedirectMatch = { location: string; status: RedirectStatus };

/**
 * The redirect for a URL path (with optional query string), or `null` if no rule matches.
 * Follows the Cloudflare behaviour described at the top of this file.
 */
export function matchRedirect(rules: Redirect[], url: string): RedirectMatch | null {
  const [rawPath, search = ""] = url.split(/\?(.*)/s, 2);
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;

  for (const rule of rules) {
    const match = toRegExp(rule.from).exec(path);
    if (!match) continue;

    const target = fill(rule.to, match.groups ?? {});
    const query = search ? `${target.includes("?") ? "&" : "?"}${search}` : "";
    return { location: target + query, status: rule.status };
  }
  return null;
}

// -----------------------------
//  Checks
// -----------------------------

export type RuleCheck = { errors: string[]; warnings: string[] };

/**
 * Problems the schema can't see, because they involve several rules or Cloudflare's limits.
 * Errors fail the build; warnings are printed.
 */
export function checkRules(rules: Redirect[]): RuleCheck {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();

  rules.forEach((rule, index) => {
    const label = `#${index + 1} (${rule.from} → ${rule.to})`;

    if (seen.has(rule.from)) {
      errors.push(`${label}: \`from\` is listed twice; only the first rule would ever run.`);
    }
    seen.add(rule.from);

    if (rule.from === rule.to) {
      errors.push(`${label}: redirects to itself, which loops forever.`);
    }

    if ((rule.from.match(/\*/g) ?? []).length > 1) {
      errors.push(`${label}: \`from\` may contain only one *.`);
    }

    const captured = new Set([...rule.from.matchAll(PLACEHOLDER)].map((m) => m[1]));
    if (rule.from.includes("*")) captured.add("splat");
    const targetPath = rule.to.replace(/^https?:\/\/[^/]+/, "");
    for (const [, name] of targetPath.matchAll(PLACEHOLDER)) {
      if (!captured.has(name)) {
        errors.push(
          name === "splat"
            ? `${label}: \`to\` uses :splat, but \`from\` has no *.`
            : `${label}: \`to\` uses :${name}, but \`from\` has no :${name}.`,
        );
      }
    }

    // An earlier dynamic rule that already matches this path means this rule never runs.
    if (!isDynamic(rule.from)) {
      const earlier = rules
        .slice(0, index)
        .find((r) => isDynamic(r.from) && matchRedirect([r], rule.from));
      if (earlier) {
        warnings.push(`${label}: never used, because "${earlier.from}" above already matches it.`);
      } else if (rules.slice(0, index).some((r) => isDynamic(r.from))) {
        // Cloudflare's own tip: plain rules are faster when they come before * and :name rules.
        warnings.push(`${label}: move it above the rules with * or :name; it's faster there.`);
      }
    }

    // Chains: the target is itself redirected. Each hop is slower and weakens SEO.
    // Only for plain internal targets: ":splat" or ":name" in `to` isn't a real path yet.
    const isPlainPath = rule.to.startsWith("/") && !hasPlaceholder(rule.to);
    const next = isPlainPath && rule.to !== rule.from ? matchRedirect(rules, rule.to) : null;
    if (next) {
      warnings.push(
        `${label}: "${rule.to}" is redirected again to "${next.location}". ` +
          `Point this rule straight to the final URL.`,
      );
    }
  });

  const dynamicCount = rules.filter((r) => isDynamic(r.from)).length;
  const staticCount = rules.length - dynamicCount;
  if (staticCount > LIMITS.static) {
    errors.push(
      `${staticCount} plain redirects; Cloudflare allows ${LIMITS.static}. ` +
        `Use Cloudflare Bulk Redirects for more.`,
    );
  }
  if (dynamicCount > LIMITS.dynamic) {
    errors.push(`${dynamicCount} redirects with * or :name; Cloudflare allows ${LIMITS.dynamic}.`);
  }

  return { errors, warnings };
}

// -----------------------------
//  Output
// -----------------------------

/** Cloudflare's `_redirects` format: one `from to status` line per rule. */
export function toRedirectsFile(rules: Redirect[], source: string) {
  const header = `# Generated from ${source} at build time. Edit that file, not this one.`;
  const lines = rules.map(({ from, to, status }) => `${from} ${to} ${status}`);
  return `${[header, ...lines].join("\n")}\n`;
}
