import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/interactive/Accordion";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Grid } from "#/components/structure/Grid";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { LuPlus } from "react-icons/lu";

/** One block per interactive component. Add the next one below the last. */
export function SectionShowcase() {
  return (
    <Section>
      <Container variant="main" rowGap="10">
        <ContentWrap>
          <Eyebrow>Components</Eyebrow>
          <Heading as="h2" textStyle="h2">
            Interactive components
          </Heading>
          <Text as="p" textStyle="md" maxWidth="50ch">
            Native HTML first, with as little JavaScript as possible.
          </Text>
        </ContentWrap>

        {/* Accordion */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Accordion
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              Built on details and summary. The first one keeps one item open at a time; the second
              uses the boxed variant, a plus icon and a slower ease.
            </Text>
          </LayoutColumn>

          <Grid variant="columns" colCount={{ base: 1 }} rowGap="8">
            <Accordion exclusive>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} defaultOpen={index === 0}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <Text as="p" textStyle="md" margin="none">
                      {faq.answer}
                    </Text>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <Accordion variant="boxed" duration={500} ease="expo-out" iconTurn={45}>
              {faqs.map((faq) => (
                <AccordionItem key={faq.question}>
                  <AccordionTrigger icon={<LuPlus />}>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <Text as="p" textStyle="md" margin="none">
                      {faq.answer}
                    </Text>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Grid>
        </Layout>
      </Container>
    </Section>
  );
}

const faqs = [
  {
    question: "Does it work without JavaScript?",
    answer:
      "Yes. Opening, closing and the one-open-at-a-time mode are all done by the browser, so it works before the page hydrates.",
  },
  {
    question: "How is the height animated?",
    answer:
      "The content sits in a grid row that goes from 0fr to 1fr. The browser animates that, so nothing is measured in JavaScript.",
  },
  {
    question: "Can I change the speed?",
    answer:
      'Pass duration in milliseconds and an ease token, like ease="expo-out". Visitors who ask for reduced motion get no animation.',
  },
];
