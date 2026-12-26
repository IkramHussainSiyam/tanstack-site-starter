import Container from "#/components/structure/Container";
import ContentWrap from "#/components/structure/ContentWrap";
import Grid from "#/components/structure/Grid";
import HStack from "#/components/structure/HStack";
import Section from "#/components/structure/Section";
import Eyebrow from "#/components/typography/Eyebrow";
import Heading from "#/components/typography/Heading";
import Text from "#/components/typography/Text";
import { ButtonLink } from "#/components/ui/Button";
import { getHomePageContent } from "#/content/content.functions";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  loader: () => getHomePageContent(),
  head: ({ match }) => seo(match, { title: "Build Fast Marketing Websites" }),
  component: Home,
});

function Home() {
  const homePageContent = Route.useLoaderData();

  return (
    <Section>
      <Container type="main">
        <ContentWrap alignment={{ md: "center" }}>
          <Eyebrow>{homePageContent.eyebrow}</Eyebrow>
          <Heading as="h1" textStyle="display" maxWidth="16ch">
            {homePageContent.title}
          </Heading>
          <Text as="p" textStyle="md" maxWidth="60ch">
            {homePageContent.description}
          </Text>

          <HStack variant="button-wrap">
            <ButtonLink to="/about" variant="primary">
              Learn More
            </ButtonLink>
            <ButtonLink to="/blogs" variant="secondary">
              Explore My Articles
            </ButtonLink>
          </HStack>
        </ContentWrap>

        <Grid variant="autofill" colsWidth="24rem" maxCols={3}>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
        </Grid>
      </Container>
    </Section>
  );
}

css`
  @layer components {
    .test_div {
      inline-size: 100%;
      block-size: 5rem;
      background-color: var(--clr-brand);
    }
  }
`;
