import Container from "#/components/structure/Container";
import Grid from "#/components/structure/Grid";
import Section from "#/components/structure/Section";
import { seo } from "#/utils/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  // loader: () => getHomePageContent(),
  head: ({ match }) => seo(match, { title: "Build Fast Marketing Websites" }),
  component: Home,
});

function Home() {
  // const homePageContent = Route.useLoaderData();

  return (
    <Section>
      <Container>
        <Grid>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
          <div className="test_div"></div>
        </Grid>
        {/* <h1 className="text-style-display">Display Text Style</h1>
        <h1 className="text-style-h1">Heading Level 1</h1>
        <h2 className="text-style-h2">Heading Level 2</h2>
        <h3 className="text-style-h3">Heading Level 3</h3>
        <h4 className="text-style-h4">Heading Level 4</h4>
        <h5 className="text-style-h5">Heading Level 5</h5>
        <h6 className="text-style-h6">Heading Level 6</h6>
        <p className="text-style-lg">Body Text Large</p>
        <p className="text-style-md">Body Text Medium</p>
        <p className="text-style-sm">Body Text Small</p> */}
      </Container>
    </Section>
  );
}

css`
  .test_div {
    inline-size: 100%;
    block-size: 5rem;
    background-color: var(--clr-brand);
  }
`;
