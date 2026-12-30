import { defineCollection, defineConfig, defineSingleton } from "@content-collections/core";
import { compileMarkdown } from "@content-collections/markdown";
import { marked } from "marked";
import remarkGfm from "remark-gfm";
import z from "zod";
import { redirectsFileSchema } from "./src/redirects/schema.ts";

export const homePageSingleton = defineSingleton({
  name: "home-page",
  filePath: "src/content/home-page.md",
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string().transform((v) => marked.parseInline(v, { async: false })),
  }),
});

export const blogsCollection = defineCollection({
  name: "blogs",
  directory: "src/content/blogs",
  include: "*.md",

  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(160),
    author: z.string(),
  }),

  transform: async (doc, ctx) => {
    const html = await compileMarkdown(ctx, doc, {
      // GitHub Markdown: tables, task lists, strikethrough, footnotes and plain links
      remarkPlugins: [remarkGfm],
    });

    return {
      ...doc,
      slug: doc._meta.path,
      html,
    };
  },
});

export const redirectsSingleton = defineSingleton({
  name: "redirects",
  filePath: "src/content/redirects.yaml",
  parser: "yaml",
  schema: redirectsFileSchema,
});

export default defineConfig({
  content: [homePageSingleton, blogsCollection, redirectsSingleton],
});
