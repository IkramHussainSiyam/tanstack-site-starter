import { SectionHomeHero } from "#/components/sections/SectionHomeHero";
import { SectionShowcase } from "#/components/sections/SectionShowcase";
import { SectionShowcaseUi } from "#/components/sections/SectionShowcaseUi";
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
      <SectionHomeHero {...homePageContent} />
      <SectionShowcase />
      <SectionShowcaseUi />
    </>
  );
}
