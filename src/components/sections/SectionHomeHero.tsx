import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { HStack } from "#/components/structure/HStack";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { ButtonIcon, ButtonLink } from "#/components/ui/Button";
import { Image } from "#/components/ui/Image";

/**
 * The home page's first section: eyebrow, headline, intro text, a button and the hero image.
 * The text comes from `src/content/home-page.md`.
 *
 * @props `eyebrow`, `title`, `description`
 */
export function SectionHomeHero({ eyebrow, title, description }: SectionHomeHeroProps) {
  return (
    <Section spaceBottom="sitemargin">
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

        <Image
          src={tssStarterImage}
          alt="TanStack Site Starter: build fast marketing websites with TanStack Start"
          priority
        />
      </Container>
    </Section>
  );
}

export type SectionHomeHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};
