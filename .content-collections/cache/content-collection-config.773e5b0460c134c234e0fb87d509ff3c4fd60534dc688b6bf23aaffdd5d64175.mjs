// content-collections.ts
import { defineCollection, defineConfig, defineSingleton } from "@content-collections/core";
import { compileMarkdown } from "@content-collections/markdown";
import z from "zod";
var homePageSingleton = defineSingleton({
  name: "home-page",
  filePath: "src/content/home-page.md",
  schema: z.object({
    title: z.string(),
    description: z.string()
  })
});
var blogsCollection = defineCollection({
  name: "blogs",
  directory: "src/content/blogs",
  include: "*.md",
  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(160),
    author: z.string()
  }),
  transform: async (doc, ctx) => {
    const html = await compileMarkdown(ctx, doc);
    return {
      ...doc,
      slug: doc._meta.path,
      html
    };
  }
});
var content_collections_default = defineConfig({
  content: [homePageSingleton, blogsCollection]
});
export {
  blogsCollection,
  content_collections_default as default,
  homePageSingleton
};
