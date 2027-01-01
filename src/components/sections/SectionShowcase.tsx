import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/interactive/Accordion";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "#/components/interactive/Dialog";
import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { Grid } from "#/components/structure/Grid";
import { HStack } from "#/components/structure/HStack";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { Button } from "#/components/ui/Button";
import { Form, FormInput } from "#/components/ui/Form";
import { type SubmitEvent, useState } from "react";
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

        {/* Dialog */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Dialog
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A native dialog. The first closes on Escape or an outside click, the second is
              controlled and closes when its form is sent, the third is a locked confirmation.
            </Text>
          </LayoutColumn>

          <LayoutColumn>
            <HStack variant="button-wrap" margin="none">
              <Dialog>
                <DialogTrigger variant="primary">Basic dialog</DialogTrigger>
                <DialogContent closeOnOutsideClick>
                  <DialogTitle>Native and light</DialogTitle>
                  <DialogDescription>
                    The browser traps focus, closes on Escape and puts focus back on the button.
                    This one also closes when you click outside.
                  </DialogDescription>
                  <HStack variant="button-wrap" margin="none">
                    <DialogClose variant="primary">Got it</DialogClose>
                  </HStack>
                </DialogContent>
              </Dialog>

              <NewsletterDialog />

              <Dialog>
                <DialogTrigger variant="secondary">Alert dialog</DialogTrigger>
                <DialogContent alert size="sm" animation="fade">
                  <DialogTitle>Delete this project?</DialogTitle>
                  <DialogDescription>
                    Escape and outside clicks do nothing here: pick one of the buttons.
                  </DialogDescription>
                  <HStack variant="button-wrap" margin="none">
                    <DialogClose variant="secondary">Cancel</DialogClose>
                    <DialogClose variant="primary">Delete</DialogClose>
                  </HStack>
                </DialogContent>
              </Dialog>
            </HStack>
          </LayoutColumn>
        </Layout>
      </Container>
    </Section>
  );
}

/** Controlled: the form decides when the dialog closes. */
function NewsletterDialog() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmail(String(new FormData(event.currentTarget).get("email")));
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="secondary">
        {email ? `Subscribed: ${email}` : "Controlled dialog"}
      </DialogTrigger>
      <DialogContent animation="slide-up" duration={400} ease="expo-out">
        <DialogTitle>Join the newsletter</DialogTitle>
        <DialogDescription>It closes itself after you send the form.</DialogDescription>
        <Form onSubmit={handleSubmit}>
          <FormInput label="Email" name="email" type="email" autoComplete="email" required />
          <HStack variant="button-wrap" margin="none">
            <Button as="button" type="submit" variant="primary">
              Subscribe
            </Button>
          </HStack>
        </Form>
      </DialogContent>
    </Dialog>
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
