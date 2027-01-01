import coupleImage from "#/assets/images/couple-vertical.jpg?responsive";
import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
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
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownItemLink,
  DropdownTrigger,
} from "#/components/interactive/Dropdown";
import {
  Slider,
  SliderDots,
  SliderNext,
  SliderPrev,
  SliderSlide,
  SliderTrack,
} from "#/components/interactive/Slider";
import { Tabs, TabsList, TabsPanel, TabsTrigger } from "#/components/interactive/Tabs";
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
import { Button } from "#/components/ui/Button";
import { Form, FormInput } from "#/components/ui/Form";
import Separator from "#/components/ui/Separator";
import { Hydrate } from "@tanstack/react-start";
import { interaction, visible } from "@tanstack/react-start/hydration";
import { type SubmitEvent, useState } from "react";
import { LuPlus } from "react-icons/lu";

/**
 * One block per interactive component. Add the next one below the last.
 *
 * Each demo sits in a <Hydrate> boundary. The page arrives as HTML, and React hydrates a boundary
 * only when its `when` is met: `visible()` when it nears the screen, `interaction()` on first
 * hover or focus, `idle()` when the browser is free, `media("(width <= 48rem)")` on a screen
 * size. The JSX inside each boundary is split into its own small chunk.
 */
export function SectionShowcase() {
  return (
    <Section spaceTop="sitemargin">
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
            {/* The controlled dialog needs React running before its first open */}
            <Hydrate when={visible()}>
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
            </Hydrate>
          </LayoutColumn>
        </Layout>

        {/* Tabs */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Tabs
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              Panels slide in from the side you're moving to. The second uses pills and only fades.
            </Text>
          </LayoutColumn>

          {/* Tabs need React to switch, so hydrate when they scroll into view */}
          <Hydrate when={visible()}>
            <Grid variant="columns" colCount={{ base: 1 }} rowGap="10">
              <Tabs defaultValue={steps[0].value}>
                <TabsList aria-label="Process">
                  {steps.map((step) => (
                    <TabsTrigger key={step.value} value={step.value}>
                      {step.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {steps.map((step) => (
                  <TabsPanel key={step.value} value={step.value}>
                    <Text as="p" textStyle="md" margin="none">
                      {step.text}
                    </Text>
                  </TabsPanel>
                ))}
              </Tabs>

              <Tabs defaultValue={steps[1].value} variant="pills" animation="fade" duration={250}>
                <TabsList aria-label="Process, pills">
                  {steps.map((step) => (
                    <TabsTrigger key={step.value} value={step.value}>
                      {step.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {steps.map((step) => (
                  <TabsPanel key={step.value} value={step.value}>
                    <Text as="p" textStyle="md" margin="none">
                      {step.text}
                    </Text>
                  </TabsPanel>
                ))}
              </Tabs>
            </Grid>
          </Hydrate>
        </Layout>

        {/* Dropdown */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Dropdown
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A native popover placed with CSS anchor positioning. The first opens on click, the
              second on hover, the third above its button.
            </Text>
          </LayoutColumn>

          <LayoutColumn>
            {/* Click menus open natively before hydration. The first hover only loads the code, */}
            {/* so the hover menu opens from the second hover on. Use visible() if that matters. */}
            <Hydrate when={interaction({ events: ["pointerenter", "focusin"] })}>
              <HStack variant="button-wrap" margin="none">
                <Dropdown>
                  <DropdownTrigger variant="primary">Pages</DropdownTrigger>
                  <DropdownContent>
                    <DropdownItemLink to="/">Home</DropdownItemLink>
                    <DropdownItemLink to="/blogs">Blogs</DropdownItemLink>
                    <DropdownItemLink to="/contact">Contact</DropdownItemLink>
                    <Separator variant="sm" direction="x" />
                    <DropdownItem href="https://tanstack.com/start" target="_blank">
                      TanStack Start
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>

                <Dropdown openOn="hover" align="center" animation="slide">
                  <DropdownTrigger variant="secondary">Hover me</DropdownTrigger>
                  <DropdownContent>
                    <DropdownItem as="button" type="button">
                      First action
                    </DropdownItem>
                    <DropdownItem as="button" type="button">
                      Second action
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>

                <Dropdown side="top" align="end" animation="fade">
                  <DropdownTrigger variant="secondary">Opens above</DropdownTrigger>
                  <DropdownContent>
                    <DropdownItem as="button" type="button">
                      Edit
                    </DropdownItem>
                    <DropdownItem as="button" type="button">
                      Duplicate
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>
              </HStack>
            </Hydrate>
          </LayoutColumn>
        </Layout>

        {/* Slider */}
        <ContentWrap>
          <Heading as="h3" textStyle="h4">
            Slider
          </Heading>
          <Text as="p" textStyle="md" maxWidth="60ch">
            Swipe on a phone; use the arrows, the dots or the arrow keys on a computer. The first
            shows 3.5 slides, fewer on smaller screens. The second fades and plays by itself.
          </Text>
        </ContentWrap>

        {/* Swiping works before hydration (native scroll); the arrows and dots need React */}
        <Hydrate when={visible({ rootMargin: "200px" })}>
          <Slider
            aria-label="Example slides"
            slidesPerView={{ base: 3.5, lg: 2.5, md: 1.5, sm: 1.2 }}>
            <SliderTrack>
              {Array.from({ length: 8 }, (_, i) => (
                <SliderSlide key={i} className="showcase-slide">
                  <Text as="p" textStyle="h2" margin="none">
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                  <Text as="p" textStyle="md" margin="none">
                    Slide {i + 1}
                  </Text>
                </SliderSlide>
              ))}
            </SliderTrack>
            <HStack
              variant="base"
              style={{ justifyContent: "space-between", alignItems: "center" }}>
              <SliderDots />
              <HStack variant="base" colGap="2">
                <SliderPrev />
                <SliderNext />
              </HStack>
            </HStack>
          </Slider>
        </Hydrate>

        {/* Autoplay needs React, so it starts once the slider is near the screen */}
        <Hydrate when={visible({ rootMargin: "200px" })}>
          <Slider
            aria-label="Photos"
            effect="fade"
            autoplay={4000}
            duration={800}
            ease="sine-in-out">
            <SliderTrack>
              {photos.map((photo) => (
                <SliderSlide key={photo.alt}>
                  <Image src={photo.src} alt={photo.alt} ratio="16x9" fit="cover" radius="sm" />
                </SliderSlide>
              ))}
            </SliderTrack>
            <HStack variant="base" style={{ justifyContent: "center", alignItems: "center" }}>
              <SliderPrev />
              <SliderDots />
              <SliderNext />
            </HStack>
          </Slider>
        </Hydrate>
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

const steps = [
  {
    value: "design",
    label: "Design",
    text: "We start with the content and a few sketches, then design the pages in the browser.",
  },
  {
    value: "build",
    label: "Build",
    text: "Each page is prerendered at build time, so it loads fast and works before JavaScript.",
  },
  {
    value: "launch",
    label: "Launch",
    text: "It goes live on Cloudflare, with redirects, a sitemap and SEO tags ready from day one.",
  },
];

const photos = [
  { src: tssStarterImage, alt: "TanStack Site Starter preview" },
  { src: coupleImage, alt: "A couple standing together" },
];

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

css`
  @layer components {
    .showcase-slide {
      display: grid;
      align-content: space-between;

      aspect-ratio: 4 / 5;
      padding: var(--sp-5);

      border-radius: var(--radius-sm);
      background-color: var(--bg-2);
    }
  }
`;
