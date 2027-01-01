import { Container } from "#/components/structure/Container";
import { ContentWrap } from "#/components/structure/ContentWrap";
import { HStack } from "#/components/structure/HStack";
import { Layout, LayoutColumn } from "#/components/structure/Layout";
import { Section } from "#/components/structure/Section";
import { Eyebrow } from "#/components/typography/Eyebrow";
import { Heading } from "#/components/typography/Heading";
import { Text } from "#/components/typography/Text";
import { Alert, AlertDescription, AlertTitle } from "#/components/ui/Alert";
import { Button } from "#/components/ui/Button";
import {
  Form,
  FormCheckbox,
  FormFieldset,
  FormInput,
  FormRadio,
  FormSelect,
  FormTextarea,
} from "#/components/ui/Form";
import site from "#/utils/site";
import { type SubmitEvent, useState } from "react";

/**
 * The contact page: intro text on the left, a form on the right. The form posts to Formspree
 * (`site.contactFormAction`). Without JavaScript it is a normal form post; with JavaScript it
 * sends in the background and shows a success or error message.
 */
export function SectionContact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });

    try {
      // `Accept: application/json` makes Formspree answer with JSON instead of a redirect
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }

      const data = (await response.json().catch(() => null)) as FormspreeError | null;
      const message = data?.errors?.map((error) => error.message).join(" ");
      setStatus({ state: "error", message: message || "Please try again in a moment." });
    } catch {
      setStatus({ state: "error", message: "Check your connection and try again." });
    }
  }

  return (
    <Section>
      <Container variant="main">
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <ContentWrap>
              <Eyebrow>Contact</Eyebrow>
              <Heading as="h1" textStyle="h1">
                Let's talk
              </Heading>
              <Text as="p" textStyle="md" maxWidth="40ch">
                Tell us a little about your project and we'll reply within two working days.
              </Text>

              <HStack variant="button-wrap" margin="2">
                <Button href="mailto:hello@example.com" variant="link">
                  hello@example.com
                </Button>
              </HStack>
            </ContentWrap>
          </LayoutColumn>

          <LayoutColumn>
            <Alert variant="success" render={status.state === "sent"}>
              <AlertTitle as="h2">Message sent</AlertTitle>
              <AlertDescription>Thanks! We'll get back to you soon.</AlertDescription>
            </Alert>

            <Form
              action={site.contactFormAction}
              method="POST"
              onSubmit={handleSubmit}
              render={status.state !== "sent"}>
              <FormInput label="Name" name="Name" autoComplete="name" required />
              <FormInput label="Email" name="Email" type="email" autoComplete="email" required />

              <FormSelect label="Topic" name="Topic" defaultValue="" required>
                <option value="">Choose one</option>
                <option value="New website">New website</option>
                <option value="Redesign">Redesign</option>
                <option value="Something else">Something else</option>
              </FormSelect>

              <FormFieldset variant="choices" label="Budget" colGap="5">
                <FormRadio label="Under $2k" name="Budget" value="Under $2k" defaultChecked />
                <FormRadio label="$2k – $5k" name="Budget" value="$2k – $5k" />
                <FormRadio label="$5k+" name="Budget" value="$5k+" />
              </FormFieldset>

              <FormTextarea label="Message" name="Message" rows={5} required />

              <FormCheckbox
                label="I agree that you can store my details to reply to me."
                name="Consent"
                value="Yes"
                required
              />

              {/* Formspree's spam trap: people never see or fill it, bots usually do */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden />

              <Alert variant="error" render={status.state === "error"}>
                <AlertTitle as="h2">Your message wasn't sent</AlertTitle>
                <AlertDescription>{status.state === "error" && status.message}</AlertDescription>
              </Alert>

              <HStack variant="button-wrap" margin="none">
                <Button
                  as="button"
                  type="submit"
                  variant="primary"
                  disabled={status.state === "sending"}>
                  {status.state === "sending" ? "Sending…" : "Send message"}
                </Button>
              </HStack>
            </Form>
          </LayoutColumn>
        </Layout>
      </Container>
    </Section>
  );
}

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

type FormspreeError = { errors?: { message: string }[] };
