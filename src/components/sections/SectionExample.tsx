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

export default function SectionExample({ eyebrow, title, description }: Props) {
  return (
    <Section>
      <Container variant="main">
        <Layout variant="apart">
          <LayoutColumn>
            <ContentWrap>
              <Eyebrow>{eyebrow}</Eyebrow>
              <Heading as="h1" textStyle="h1" maxWidth="10em">
                {title}
              </Heading>
            </ContentWrap>
          </LayoutColumn>

          <LayoutColumn>
            <Text
              as="p"
              textStyle="md"
              maxWidth="45ch"
              dangerouslySetInnerHTML={{ __html: description }}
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
            imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
            tags={["HTML", "CSS"]}
            title="Card Title 1"
            description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
            buttonText="Leran More"
            buttonLink="/blogs"
          />
          <CardExample
            imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
            tags={["JavaScript", "TypeScript"]}
            title="Card Title 2"
            description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
            buttonText="Leran More"
            buttonLink="/blogs"
          />
          <CardExample
            imageProps={{ src: tssStarterImage, alt: "TanStack Site Starter Hero Image" }}
            tags={["TanStack", "Cloudflare"]}
            title="Card Title 2"
            description="Cillum et culpa minim ad est deserunt velit adipisicing mollit mollit in esse laborum minim pariatur"
            buttonText="Leran More"
            buttonLink="/blogs"
          />
        </Grid>
      </Container>
    </Section>
  );
}

type Props = {
  eyebrow: string;
  title: string;
  description: string;
};
