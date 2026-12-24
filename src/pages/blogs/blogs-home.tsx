import { getBlogList } from "#/content/content.functions";
import { seo } from "#/utils/seo";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/")({
  loader: () => getBlogList(),
  head: () => seo({ path: "/blogs", title: "Blogs" }),
  component: RouteComponent,
});

function RouteComponent() {
  const blogs = Route.useLoaderData();

  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.slug}>
            <Link to="/blogs/$blogSlug" params={{ blogSlug: blog.slug }}>
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
