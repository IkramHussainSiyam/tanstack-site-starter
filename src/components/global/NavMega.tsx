import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { CardExample } from "../cards/CardExample";
import { Container } from "../structure/Container";
import { HStack } from "../structure/HStack";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Logo } from "./Logo";
import {
  MegaMenu,
  MegaMenuAnchor,
  MegaMenuFeature,
  MegaMenuGroup,
  MegaMenuGroupAnchor,
  MegaMenuGroupLink,
  MegaMenuGroups,
  MegaMenuItem,
  MegaMenuLink,
  MegaMenuPanel,
  MegaMenuTrigger,
} from "./MegaMenu";

// Dummy menu for the showcase. `href: "#"` links go nowhere
const services = [
  { title: "Design", links: ["Brand identity", "Web design", "Design systems", "UX audits"] },
  { title: "Development", links: ["Marketing sites", "Web apps", "E-commerce", "CMS setup"] },
  { title: "Growth", links: ["SEO", "Content strategy", "Analytics", "Conversion testing"] },
  { title: "Support", links: ["Hosting", "Maintenance", "Training"] },
];

const industries = [
  { title: "Health", links: ["Clinics", "Pharmacies", "Wellness"] },
  { title: "Property", links: ["Estate agents", "Developers", "Lettings"] },
  { title: "Hospitality", links: ["Restaurants", "Hotels", "Events"] },
];

/**
 * A second nav that shows `MegaMenu`: logo, a row of links and panel triggers, actions.
 * Below `lg` the row moves into a drawer, and panels slide in over it.
 *
 * @props `render`
 */
export function NavMega({ render = true }: NavMegaProps) {
  const drawerId = useId();

  if (!render) {
    return null;
  }

  return (
    <header className="nav-mega-component">
      <Container variant="main" className="nav-mega-container">
        <Link to="/" className="nav-mega-logo" aria-label="Home">
          <Logo />
        </Link>

        <nav id={drawerId} className="nav-mega-drawer" aria-label="Main" popover="auto">
          <MegaMenu>
            <MegaMenuItem>
              <MegaMenuLink to="/" activeOptions={{ exact: true }}>
                Home
              </MegaMenuLink>
            </MegaMenuItem>

            <MegaMenuItem>
              <MegaMenuTrigger>Services</MegaMenuTrigger>
              <MegaMenuPanel title="Services">
                <MegaMenuGroups>
                  {services.map((group) => (
                    <MegaMenuGroup key={group.title} title={group.title}>
                      {group.links.map((link) => (
                        <MegaMenuGroupAnchor key={link} href="#">
                          {link}
                        </MegaMenuGroupAnchor>
                      ))}
                    </MegaMenuGroup>
                  ))}
                </MegaMenuGroups>

                <MegaMenuFeature>
                  <CardExample
                    imageProps={{ src: tssStarterImage, alt: "", ratio: "16x9" }}
                    tags={["New"]}
                    title="See all services"
                    titleTag="h3"
                    description="Every service side by side, with prices and timelines."
                    buttonText="Get in touch"
                    buttonLink="/contact"
                  />
                </MegaMenuFeature>
              </MegaMenuPanel>
            </MegaMenuItem>

            <MegaMenuItem>
              <MegaMenuTrigger>Industries</MegaMenuTrigger>
              <MegaMenuPanel title="Industries">
                <MegaMenuGroups>
                  {industries.map((group) => (
                    <MegaMenuGroup key={group.title} title={group.title}>
                      {group.links.map((link) => (
                        <MegaMenuGroupAnchor key={link} href="#">
                          {link}
                        </MegaMenuGroupAnchor>
                      ))}
                    </MegaMenuGroup>
                  ))}
                  <MegaMenuGroup title="From the blog">
                    <MegaMenuGroupLink to="/blogs">All posts</MegaMenuGroupLink>
                    <MegaMenuGroupLink to="/contact">Contact us</MegaMenuGroupLink>
                  </MegaMenuGroup>
                </MegaMenuGroups>
              </MegaMenuPanel>
            </MegaMenuItem>

            <MegaMenuItem>
              <MegaMenuLink to="/blogs">Blogs</MegaMenuLink>
            </MegaMenuItem>

            <MegaMenuItem>
              <MegaMenuAnchor href="#">About</MegaMenuAnchor>
            </MegaMenuItem>
          </MegaMenu>
        </nav>

        <HStack variant="button-wrap" margin="none" className="nav-mega-actions">
          <ButtonLink to="/contact" variant="secondary">
            Get in Touch
          </ButtonLink>

          <button
            type="button"
            className="nav-mega-toggle"
            aria-label="Menu"
            popoverTarget={drawerId}>
            <Icon size={1.5} className="nav-mega-toggle-open">
              <IoMenu />
            </Icon>
            <Icon size={1.5} className="nav-mega-toggle-close">
              <IoClose />
            </Icon>
          </button>
        </HStack>
      </Container>
    </header>
  );
}

export type NavMegaProps = {
  render?: boolean;
};

css`
  @layer components {
    .nav-mega-component {
      position: sticky;
      inset-block-start: 0;
      z-index: var(--z-sticky);

      display: flex;
      align-items: center;

      block-size: var(--nav-height);

      border-block-end: var(--border-w-1) solid var(--border-c-1);
      background-color: var(--nav-bg);
      color: var(--text-1);
    }

    .nav-mega-container {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      column-gap: var(--sp-8);

      @media (width <= bkp(lg)) {
        grid-template-columns: minmax(0, 1fr) auto;
      }
    }

    .nav-mega-logo {
      justify-self: start;
      max-inline-size: 100%;
    }

    .nav-mega-drawer {
      background-color: var(--nav-bg);
      color: inherit;

      /* Desktop: not a drawer, just the row */
      @media (width > bkp(lg)) {
        position: static;
        inset: auto;

        display: block;

        margin: 0;
        padding: 0;
        overflow: visible;

        border: 0;
      }

      /* Mobile: a full-height drawer under the header */
      @media (width <= bkp(lg)) {
        position: fixed;
        inset: var(--nav-height) 0 0;

        inline-size: 100%;
        block-size: auto;
        max-block-size: none;
        margin: 0;
        padding-block: var(--sp-3);
        padding-inline: var(--site-margin);
        overflow-x: hidden;
        overflow-y: auto;

        border: 0;

        &:popover-open {
          transition: opacity 200ms ease;

          @starting-style {
            opacity: 0;
          }
        }
      }
    }

    .nav-mega-actions {
      flex-wrap: nowrap;
      grid-column: -2;
      justify-self: end;
      white-space: nowrap;
    }

    .nav-mega-toggle {
      display: none;
      place-items: center;

      inline-size: 2.75rem;
      block-size: 2.75rem;
      margin-inline-end: -0.625rem;

      @media (width <= bkp(lg)) {
        display: grid;
      }
    }

    .nav-mega-toggle-close,
    .nav-mega-component:has(.nav-mega-drawer:popover-open) .nav-mega-toggle-open {
      display: none;
    }

    .nav-mega-component:has(.nav-mega-drawer:popover-open) .nav-mega-toggle-close {
      display: flex;
    }

    /* The page behind the open drawer does not scroll */
    @media (width <= bkp(lg)) {
      :root:has(.nav-mega-drawer:popover-open) {
        overflow: hidden;
      }
    }
  }
`;
