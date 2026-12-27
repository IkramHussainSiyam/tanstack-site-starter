import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Section } from "#/components/structure/Section";
import { Article } from "#/components/typography/Article";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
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
    <>
      <Section>
        <Container variant="main">
          <ContentWrap alignment={{ base: "center" }}>
            <Eyebrow>Author: {singleBlog.author}</Eyebrow>
            <Heading as="h1" textStyle="h1" maxWidth="16ch">
              {singleBlog.title}
            </Heading>
            <Text as="p" textStyle="md" maxWidth="65ch">
              {singleBlog.description}
            </Text>
          </ContentWrap>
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
