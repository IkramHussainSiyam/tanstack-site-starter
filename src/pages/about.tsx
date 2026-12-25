import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: ({ match }) => seo(match, { title: "About" }),
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/about"!</div>;
}
