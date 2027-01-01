import { Image } from "#/components/media/Image";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Section } from "#/components/structure/Section";
import { Article } from "#/components/typography/Article";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { getSingleBlog } from "#/content/content.functions";
import { blogCover } from "#/content/images";
import { formatDate } from "#/utils";
import { seo } from "#/utils/seo";

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/$blogSlug")({
  loader: async ({ params: { blogSlug: slug } }) => {
    const blog = await getSingleBlog({ data: { slug } });
    return { ...blog, coverImage: await blogCover(blog.cover?.src) };
  },
  head: ({ match, loaderData: blog }) =>
    seo(match, {
      title: blog?.title,
      description: blog?.description,
      image: blog?.coverImage.src,
      imageAlt: blog?.cover?.alt,
      type: "article",
      author: blog?.author,
      publishedTime: blog?.date,
    }),
  component: RouteComponent,
});

function RouteComponent() {
  const singleBlog = Route.useLoaderData();

  return (
    <>
      <Section>
        <Container variant="main" rowGap="10">
          <ContentWrap alignment={{ base: "center" }}>
            <Eyebrow>
              <time dateTime={singleBlog.date}>{formatDate(singleBlog.date)}</time> ·{" "}
              {singleBlog.readingTime} min read
            </Eyebrow>
            <Heading as="h1" textStyle="h1" maxWidth="16ch">
              {singleBlog.title}
            </Heading>
            <Text as="p" textStyle="md" maxWidth="65ch">
              {singleBlog.description}
            </Text>
            <Text as="p" textStyle="sm" className="text-color-2">
              By {singleBlog.author}
            </Text>
          </ContentWrap>

          <Image
            src={singleBlog.coverImage}
            alt={singleBlog.cover?.alt ?? ""}
            ratio="2x1"
            radius="lg"
            priority
          />
        </Container>
      </Section>

      <Section spaceTop="sitemargin">
        <Container variant="article">
          <Article as="article" dangerouslySetInnerHTML={{ __html: singleBlog.html }} />
        </Container>
      </Section>
    </>
  );
}
