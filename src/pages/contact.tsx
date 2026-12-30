import { SectionContact } from "#/components/sections/SectionContact";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: ({ match }) => seo(match, { title: "Contact", description: "Tell us about your project." }),
  component: Contact,
});

function Contact() {
  return <SectionContact />;
}
