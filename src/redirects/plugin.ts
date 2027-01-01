// Redirects from src/content/redirects.yaml.
//
// - `pnpm build`: validates the file and writes Cloudflare's `_redirects` into the client output,
//   so Cloudflare answers old URLs at the edge, before the Worker or React runs.
// - `pnpm dev`: Cloudflare isn't involved, so this plugin applies the same rules itself.
//
// The file is plain content: edit it by hand, or let a CMS edit it (see .claude/skills/redirects/SKILL.md).

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { checkRules, matchRedirect, toRedirectsFile } from "./rules.ts";
import { redirectsFileSchema, type Redirect } from "./schema.ts";

export interface RedirectsOptions {
  /** The redirects file, relative to the project root. Default: src/content/redirects.yaml */
  file?: string;
}

type LoadResult = { rules: Redirect[]; warnings: string[] } | { error: string };

/** Reads, validates and checks the file. A missing file means no redirects. */
function loadRedirects(filePath: string, label: string): LoadResult {
  if (!existsSync(filePath)) return { rules: [], warnings: [] };

  let data: unknown;
  try {
    data = parseYaml(readFileSync(filePath, "utf8"));
  } catch (error) {
    return { error: `${label} is not valid YAML:\n${(error as Error).message}` };
  }

  const parsed = redirectsFileSchema.safeParse(data);
  if (!parsed.success) {
    return { error: `${label} is invalid:\n${z.prettifyError(parsed.error)}` };
  }

  const { errors, warnings } = checkRules(parsed.data.redirects);
  if (errors.length > 0) {
    return { error: `${label} has problems:\n${errors.map((e) => `  ✖ ${e}`).join("\n")}` };
  }

  return { rules: parsed.data.redirects, warnings };
}

// Vite's own dev requests (modules, HMR, files) must never be redirected.
const DEV_INTERNAL = /^\/(@|__|node_modules\/|src\/)/;

export function redirects({ file = "src/content/redirects.yaml" }: RedirectsOptions = {}): Plugin {
  let config: ResolvedConfig;
  const filePath = () => path.resolve(config.root, file);

  return {
    name: "vite-plugin-redirects",

    configResolved(resolved) {
      config = resolved;
    },

    // -----------------------------
    //  Build
    // -----------------------------

    generateBundle() {
      // `_redirects` belongs with the static files Cloudflare serves (dist/client).
      if (this.environment.name !== "client") return;

      if (config.publicDir && existsSync(path.join(config.publicDir, "_redirects"))) {
        this.error(
          `Found both public/_redirects and ${file}. ` +
            `Keep redirects in ${file} only and delete public/_redirects.`,
        );
      }

      this.addWatchFile(filePath());
      const result = loadRedirects(filePath(), file);
      if ("error" in result) return this.error(result.error);

      for (const warning of result.warnings) this.warn(`${file}: ${warning}`);
      if (result.rules.length === 0) return;

      this.emitFile({
        type: "asset",
        fileName: "_redirects",
        source: toRedirectsFile(result.rules, file),
      });
    },

    // -----------------------------
    //  Dev
    // -----------------------------

    configureServer(server) {
      const { logger } = server.config;
      let rules: Redirect[] | null = null;

      // Read the file on first use, and again after every change to it.
      const getRules = () => {
        if (rules) return rules;
        const result = loadRedirects(filePath(), file);
        if ("error" in result) {
          logger.error(`[redirects] ${result.error}\nRedirects are off until it's fixed.`);
          rules = [];
        } else {
          for (const warning of result.warnings) logger.warn(`[redirects] ${file}: ${warning}`);
          rules = result.rules;
        }
        return rules;
      };

      server.watcher.add(filePath());
      server.watcher.on("all", (_event, changed) => {
        if (path.resolve(changed) === filePath()) rules = null;
      });

      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== "GET" && req.method !== "HEAD")) return next();
        if (DEV_INTERNAL.test(req.url)) return next();

        const match = matchRedirect(getRules(), req.url);
        if (!match) return next();

        logger.info(`[redirects] ${req.url} → ${match.location} (${match.status})`, {
          timestamp: true,
        });
        // no-store: browsers cache 301s hard, which would hide later edits to the file in dev.
        res.writeHead(match.status, { Location: match.location, "Cache-Control": "no-store" });
        res.end();
      });
    },
  };
}
