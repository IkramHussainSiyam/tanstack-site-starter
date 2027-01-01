import { Link, type LinkProps } from "@tanstack/react-router";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { BiChevronRight } from "react-icons/bi";
import { Icon } from "./Icon";

/**
 * The path from the home page to the current page. A `<nav>` with an ordered list, so screen
 * readers announce it as "Breadcrumb" and say how many levels there are.
 *
 * @props `label`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Breadcrumb>
 *   <BreadcrumbItem to="/">Home</BreadcrumbItem>
 *   <BreadcrumbItem to="/blogs">Blog</BreadcrumbItem>
 *   <BreadcrumbItem current>Prerender every page</BreadcrumbItem>
 * </Breadcrumb>
 */
export function Breadcrumb({
  label = "Breadcrumb",
  render = true,

  className,
  children,
  ...props
}: BreadcrumbProps) {
  if (!render) {
    return null;
  }

  return (
    <nav className={clsx("breadcrumb-component", className)} aria-label={label} {...props}>
      <ol className="breadcrumb-list">{children}</ol>
    </nav>
  );
}

export type BreadcrumbProps = ComponentPropsWithRef<"nav"> & {
  /** What screen readers call the navigation. Default: `Breadcrumb` */
  label?: string;
  render?: boolean;
};

/**
 * One step in the path. A link to `to`, or plain text with `current` for the page you're on.
 *
 * @props `to`, `current`, `render`
 */
export function BreadcrumbItem({
  to,
  current = false,
  render = true,

  className,
  children,
  ...props
}: BreadcrumbItemProps) {
  if (!render) {
    return null;
  }

  return (
    <li className={clsx("breadcrumb-item", className)} {...props}>
      {current ? (
        <span aria-current="page">{children}</span>
      ) : (
        <>
          <Link to={to}>{children}</Link>
          <Icon className="breadcrumb-icon">
            <BiChevronRight />
          </Icon>
        </>
      )}
    </li>
  );
}

export type BreadcrumbItemProps = ComponentPropsWithRef<"li"> & {
  /** The page this step links to. Leave it out on the `current` step. */
  to?: LinkProps["to"];
  /** The page you're on: shown as text, not a link. */
  current?: boolean;
  render?: boolean;
};

css`
  @layer components {
    .breadcrumb-component {
      --_row-gap: var(--sp-1);
      --_col-gap: var(--sp-1);

      color: var(--text-2);
    }

    .breadcrumb-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);
    }

    .breadcrumb-item {
      display: flex;
      align-items: center;
      column-gap: var(--_col-gap);

      a {
        text-decoration: none;

        @media (hover: hover) {
          &:hover {
            color: var(--text-1);
          }
        }
      }

      [aria-current="page"] {
        color: var(--text-1);
      }
    }
  }
`;
