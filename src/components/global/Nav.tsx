import { Link } from "@tanstack/react-router";
import { useId, useRef } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { Container } from "../structure/Container";
import { HStack } from "../structure/HStack";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Logo } from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact", to: "/contact" },
] as const;

/**
 * Three columns: logo, links, actions. On small screens the links move into a menu.
 * The menu is a native popover, so the browser handles opening, Escape and outside clicks.
 *
 * @props `render`
 */
export function Nav({ render = true }: NavProps) {
  const menuId = useId();
  const menuRef = useRef<HTMLElement>(null);

  if (!render) {
    return null;
  }

  return (
    <header className="nav-component">
      <Container variant="main" className="nav-container">
        <Link to="/" className="nav-logo" aria-label="Home">
          <Logo />
        </Link>

        <nav ref={menuRef} id={menuId} className="nav-menu" aria-label="Main" popover="auto">
          <ul className="nav-list">
            {links.map(({ label, to }) => (
              <li key={to}>
                {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                <Link
                  to={to}
                  className="nav-link"
                  activeOptions={{ exact: to === "/" }}
                  onClick={() => menuRef.current?.hidePopover()}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <HStack variant="button-wrap" margin="none" className="nav-actions">
          <ButtonLink to="/contact" variant="secondary">
            Get in Touch
          </ButtonLink>

          <button type="button" className="nav-toggle" aria-label="Menu" popoverTarget={menuId}>
            <Icon size={1.5} className="nav-toggle-open">
              <IoMenu />
            </Icon>
            <Icon size={1.5} className="nav-toggle-close">
              <IoClose />
            </Icon>
          </button>
        </HStack>
      </Container>
    </header>
  );
}

export type NavProps = {
  render?: boolean;
};

css`
  @layer components {
    .nav-component {
      position: sticky;
      inset-block-start: 0;
      z-index: var(--z-sticky);

      display: flex;
      align-items: center;

      block-size: var(--nav-height);

      border-block-end: var(--border-w-1) solid var(--border-c-1);
      background-color: var(--nav-bg);
      color: var(--text-1);
      backdrop-filter: blur(0.75rem);
    }

    .nav-container {
      display: grid;
      /* Equal side columns keep the links in the exact center */
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      column-gap: var(--sp-5);

      @media (width <= bkp(md)) {
        /* minmax(0, ...) lets the logo shrink on very small phones */
        grid-template-columns: minmax(0, 1fr) auto;
      }
    }

    .nav-logo {
      justify-self: start;
      max-inline-size: 100%;
    }

    .nav-menu {
      background-color: var(--nav-bg);
      color: inherit;

      @media (width > bkp(md)) {
        position: static;
        display: block;

        /* If the window grows while the menu is open, the popover keeps floating. This centers it */
        &:popover-open {
          position: fixed;
          inset: 0 0 auto;

          align-content: center;

          inline-size: fit-content;
          block-size: var(--nav-height);
          margin-inline: auto;
        }
      }

      @media (width <= bkp(md)) {
        position: fixed;
        inset: var(--nav-height) 0 auto;

        inline-size: 100%;
        max-block-size: calc(100dvh - var(--nav-height));
        padding-block: var(--sp-3);
        padding-inline: var(--site-margin);
        overflow-y: auto;

        border-block-end: var(--border-w-1) solid var(--border-c-1);
        background-color: var(--nav-bg);

        &:popover-open {
          transition: opacity 200ms ease;

          @starting-style {
            opacity: 0;
          }
        }
      }
    }

    .nav-list {
      display: flex;
      align-items: center;
      column-gap: var(--sp-7);

      @media (width <= bkp(md)) {
        flex-direction: column;
        align-items: stretch;
      }
    }

    .nav-link {
      display: block;

      padding-block: var(--sp-1);

      font-weight: var(--fw-medium);
      text-decoration: underline transparent;
      text-decoration-thickness: var(--border-w-2);
      text-underline-offset: 0.375em;

      transition: text-decoration-color 200ms ease;

      @media (hover: hover) {
        &:hover {
          text-decoration-color: var(--border-c-1);
        }
      }

      &[aria-current="page"] {
        text-decoration-color: currentcolor;
      }

      @media (width <= bkp(md)) {
        padding-block: var(--sp-2);
        font-size: var(--h6-fs);
      }
    }

    .nav-actions {
      flex-wrap: nowrap;
      grid-column: -2;
      justify-self: end;
      white-space: nowrap;
    }

    .nav-toggle {
      display: none;
      place-items: center;

      inline-size: 2.75rem;
      block-size: 2.75rem;
      /* Lines the icon up with the edge of the page */
      margin-inline-end: -0.625rem;

      @media (width <= bkp(md)) {
        display: grid;
      }
    }

    .nav-toggle-close,
    .nav-component:has(.nav-menu:popover-open) .nav-toggle-open {
      display: none;
    }

    .nav-component:has(.nav-menu:popover-open) .nav-toggle-close {
      display: flex;
    }

    /* The page behind the open menu does not scroll */
    @media (width <= bkp(md)) {
      :root:has(.nav-menu:popover-open) {
        overflow: hidden;
      }
    }
  }
`;
