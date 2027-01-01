import { allBlogs, homePage } from "#content-collections";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import z from "zod";

export const getBlogList = createServerFn().handler(() =>
  allBlogs.map(({ html, ...blog }) => blog),
);

export const getSingleBlog = createServerFn()
  .validator(z.object({ slug: z.string() }))
  .handler(({ data: { slug } }) => {
    const singleBlog = allBlogs.find((blog) => blog.slug === slug);

    if (!singleBlog) {
      throw notFound();
    }

    return singleBlog;
  });

export const getHomePageContent = createServerFn().handler(() => homePage);
