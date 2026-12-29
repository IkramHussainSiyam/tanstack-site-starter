import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
import { Image } from "#/components/media/Image";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { HStack } from "#/components/structure/HStack";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { Button, ButtonIcon, ButtonLink } from "#/components/ui/Button";
import { Icon } from "#/components/ui/Icon";
import { getHomePageContent } from "#/content/content.functions";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";
import { VscTwitter } from "react-icons/vsc";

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
                <ButtonLink to="/blogs" variant="secondary">
                  Explore My Articles <ButtonIcon />
                </ButtonLink>
                <Button
                  as="a"
                  href="https://x.com/IkramHussain30"
                  target="_blank"
                  variant="primary">
                  My Twitter{" "}
                  <Icon>
                    <VscTwitter />
                  </Icon>
                </Button>
              </HStack>
            </LayoutColumn>
          </Layout>

          <Image src={tssStarterImage} alt="TanStack Site Starter Hero Image" priority />
        </Container>
      </Section>
    </>
  );
}
