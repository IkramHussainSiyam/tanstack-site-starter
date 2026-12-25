import { defineCollection, defineConfig, defineSingleton } from "@content-collections/core";
import { compileMarkdown } from "@content-collections/markdown";
import z from "zod";

export const homePageSingleton = defineSingleton({
  name: "home-page",
  filePath: "src/content/home-page.md",
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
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
    const html = await compileMarkdown(ctx, doc);

    return {
      ...doc,
      slug: doc._meta.path,
      html,
    };
  },
});

export default defineConfig({
  content: [homePageSingleton, blogsCollection],
});
