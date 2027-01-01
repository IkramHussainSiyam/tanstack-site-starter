import { BlogCard } from "#/components/cards/BlogCard";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Grid } from "#/components/structure/Grid";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { getBlogList } from "#/content/content.functions";
import { blogCover } from "#/content/images";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/")({
  // Covers are resolved here, not in the server function, so they're built with the client assets
  loader: async () => {
    const blogs = await getBlogList();
    return Promise.all(
      blogs.map(async (blog) => ({ ...blog, coverImage: await blogCover(blog.cover?.src) })),
    );
  },
  head: ({ match }) =>
    seo(match, {
      title: "Blog",
      description: "Notes on building fast marketing sites with TanStack Start.",
    }),
  component: BlogsPage,
});

function BlogsPage() {
  const blogs = Route.useLoaderData();

  return (
    <Section>
      <Container variant="main" rowGap="10">
        <ContentWrap>
          <Eyebrow>Blog</Eyebrow>
          <Heading as="h1" textStyle="h1" maxWidth="14ch">
            Notes from building fast sites
          </Heading>
          <Text as="p" textStyle="lg" maxWidth="50ch" className="text-color-2">
            How this starter works, and why: prerendering, images, content, and components that lean
            on the browser.
          </Text>
        </ContentWrap>

        {blogs.length > 0 ? (
          <Grid as="ul" variant="autofill" colsWidth="20rem" maxCols={3} rowGap="8">
            {blogs.map((blog) => (
              <li key={blog.slug}>
                <BlogCard
                  slug={blog.slug}
                  title={blog.title}
                  description={blog.description}
                  date={blog.date}
                  readingTime={blog.readingTime}
                  tags={blog.tags}
                  cover={blog.coverImage}
                  coverAlt={blog.cover?.alt ?? ""}
                />
              </li>
            ))}
          </Grid>
        ) : (
          <Text as="p" textStyle="md">
            No posts yet.
          </Text>
        )}
      </Container>
    </Section>
  );
}
