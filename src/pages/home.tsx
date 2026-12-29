import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
import CardExample from "#/components/cards/CardExample";
import { Image } from "#/components/media/Image";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Grid } from "#/components/structure/Grid";
import { HStack } from "#/components/structure/HStack";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { ButtonIcon, ButtonLink } from "#/components/ui/Button";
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
    <>
      <Section>
        <Container variant="main">
          <Layout variant="apart">
            <LayoutColumn>
              <ContentWrap>
                <Eyebrow>{homePageContent.eyebrow}</Eyebrow>
                <Heading as="h1" textStyle="h1" maxWidth="10em">
                  {homePageContent.title}
                </Heading>
              </ContentWrap>
            </LayoutColumn>

            <LayoutColumn>
              <Text
                as="p"
                textStyle="md"
                maxWidth="45ch"
                dangerouslySetInnerHTML={{ __html: homePageContent.description }}
              />

              <HStack variant="button-wrap" margin="2">
                <ButtonLink to="/blogs" variant="primary">
                  Explore Articles <ButtonIcon />
                </ButtonLink>
              </HStack>
            </LayoutColumn>
          </Layout>

          <Image src={tssStarterImage} alt="TanStack Site Starter Hero Image" priority />

          <Grid variant="autofill" colsWidth="24rem" maxCols={3}>
            <CardExample
              title="Card Title 1"
              description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
              imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
              buttonText="Leran More"
              buttonLink="/blogs"
            />
            <CardExample
              title="Card Title 2"
              description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
              imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
              buttonText="Leran More"
              buttonLink="/blogs"
            />
            <CardExample
              title="Card Title 2"
              description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
              imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
              buttonText="Leran More"
              buttonLink="/blogs"
            />
          </Grid>
        </Container>
      </Section>
    </>
  );
}
