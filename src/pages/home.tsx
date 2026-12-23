import coupleHorizontal from "#/assets/images/couple-horizontal.png?responsive";
import coupleVertical from "#/assets/images/couple-vertical.jpg?responsive";
import Card from "#/components/Card";
import Image from "#/components/Image";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Home" }],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg" data-test="test-1" data-test-2="test-2">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
      <Card />
      <Image src={coupleHorizontal} alt="A couple, landscape photo" />
      <Image src={coupleVertical} alt="A couple, portrait photo" />
    </div>
  );
}
