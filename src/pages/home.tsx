import coupleHorizontal from "#/assets/images/couple-horizontal.png?responsive";
import coupleVertical from "#/assets/images/couple-vertical.jpg?responsive";
import Card from "#/components/Card";
import Image from "#/components/Image";
import { getHomePageContent } from "#/content/content.functions";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  loader: () => getHomePageContent(),
  head: () => ({
    meta: [{ title: "Home" }],
  }),
  component: Home,
});

function Home() {
  const homePageContent = Route.useLoaderData();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">{homePageContent.title}</h1>
      <p className="mt-4 text-lg" data-test="test-1" data-test-2="test-2">
        {homePageContent.description}
      </p>
      <Card />
      <Image src={coupleHorizontal} alt="A couple, landscape photo" />
      <Image src={coupleVertical} alt="A couple, portrait photo" />
    </div>
  );
}
