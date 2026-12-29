import site from "#/utils/site";
import { Container } from "../structure/Container";
import { Grid } from "../structure/Grid";
import { Heading } from "../typography/Heading";
import { Text } from "../typography/Text";
import { Button, ButtonLink } from "../ui/Button";

/** `to` is for pages on this site, `href` for other sites. */
const columns = [
  {
    title: "Pages",
    links: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Blogs", to: "/blogs" },
    ],
  },
  {
    title: "TanStack",
    links: [
      { label: "Start", href: "https://tanstack.com/start" },
      { label: "Router", href: "https://tanstack.com/router" },
      { label: "Query", href: "https://tanstack.com/query" },
    ],
  },
  {
    title: "Built With",
    links: [
      { label: "Content Collections", href: "https://www.content-collections.dev" },
      { label: "Vite Image Tools", href: "https://github.com/JonasKruckenberg/imagetools" },
      { label: "Fontless", href: "https://www.npmjs.com/package/fontless" },
      { label: "Cloudflare Workers", href: "https://workers.cloudflare.com" },
    ],
  },
  {
    title: "Social",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/IkramHussainSiyam",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/IkramHussainSiyam",
      },
      {
        label: "X / Twitter",
        href: "https://x.com/IkramHussain30",
      },
    ],
  },
] as const;

/** The big word at the bottom. For a longer name use a smaller `fontSize`, for a shorter one a bigger. */
const wordmark = { text: "TanStack", fontSize: 220 };

export function Footer() {
  return (
    <footer className="footer-component">
      <Container variant="main" rowGap="8">
        <Grid
          as="nav"
          variant="columns"
          colCount={{ base: 4, md: 2 }}
          rowGap="8"
          aria-label="Footer">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <Heading as="h2" textStyle="h5" margin="3">
                {title}
              </Heading>

              <Grid as="ul" variant="columns" colCount={{ base: 1 }} rowGap="1">
                {links.map((link) => (
                  <li key={link.label}>
                    {"to" in link ? (
                      <ButtonLink variant="link" to={link.to}>
                        {link.label}
                      </ButtonLink>
                    ) : (
                      <Button as="a" variant="link" href={link.href} target="_blank">
                        {link.label}
                      </Button>
                    )}
                  </li>
                ))}
              </Grid>
            </div>
          ))}
        </Grid>

        <div className="footer-bottom">
          {/* The page is made at build time, so in January the browser's year can differ from the HTML */}
          <Text
            as="p"
            textStyle="sm"
            margin="none"
            className="footer-copyright"
            suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </Text>
          <Text as="p" textStyle="sm" margin="none">
            <a href="https://x.com/IkramHussain30" className="footer-link">
              Made by Ikram Hussain Siyam
            </a>
          </Text>
        </div>

        <svg className="footer-wordmark" viewBox="0 0 1000 170" aria-hidden="true">
          <text
            x="0"
            y="165"
            textLength="995"
            lengthAdjust="spacingAndGlyphs"
            fontSize={wordmark.fontSize}>
            {wordmark.text}
          </text>
        </svg>
      </Container>
    </footer>
  );
}

css`
  @layer components {
    .footer-component {
      display: flex;
      flex-direction: column;
      row-gap: var(--sp-10);
      padding-block-start: var(--sp-sec-md);
      background-color: var(--bg-1);
      color: var(--text-1);
    }

    .footer-link {
      display: inline-block;
      text-decoration: underline transparent;
      text-underline-offset: 0.25em;
      transition: text-decoration-color 200ms ease;

      @media (hover: hover) {
        &:hover {
          text-decoration-color: currentcolor;
        }
      }
    }

    .footer-bottom {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      row-gap: var(--sp-1);
      column-gap: var(--sp-5);
      padding-block-start: var(--sp-3);
      border-block-start: var(--border-w-1) solid var(--border-c-1);
    }

    .footer-copyright {
      color: var(--text-2);
    }

    .footer-wordmark {
      block-size: auto;
      fill: var(--text-2);
      font-family: var(--ff-body);
      font-weight: var(--fw-bold);
      letter-spacing: var(--ls-tight);
      mask-image: linear-gradient(rgb(0 0 0 / 55%), rgb(0 0 0 / 10%));
      pointer-events: none;
      -webkit-user-select: none;
      user-select: none;
    }
  }
`;
