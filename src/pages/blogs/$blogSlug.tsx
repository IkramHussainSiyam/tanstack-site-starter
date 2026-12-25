import { getSingleBlog } from "#/content/content.functions";
import { seo } from "#/utils/seo";

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/$blogSlug")({
  loader: ({ params: { blogSlug: slug } }) => getSingleBlog({ data: { slug } }),
  head: ({ match, loaderData: blog }) =>
    seo(match, {
      title: blog?.title,
      description: blog?.description,
      type: "article",
      author: blog?.author,
    }),
  component: RouteComponent,
});

function RouteComponent() {
  const singleBlog = Route.useLoaderData();

  return (
    <main>
      <h1>{singleBlog.title}</h1>
      <p>{singleBlog.description}</p>
      <p>Author: {singleBlog.author}</p>

      <hr style={{ marginBlock: "2rem" }} />

      <article dangerouslySetInnerHTML={{ __html: singleBlog.html }}></article>
    </main>
  );
}
