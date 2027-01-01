import { Link, type LinkProps } from "@tanstack/react-router";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { BiChevronRight } from "react-icons/bi";
import { Icon } from "./Icon";

/**
 * @props `render`
 */
export function Breadcrumb({
  render = true,

  children,
  className,

  ...props
}: Props) {
  if (!render) {
    return null;
  }

  return (
    <ul className={clsx("breadcrumb-component", className)} {...props}>
      {children}
    </ul>
  );
}

type Props = ComponentPropsWithRef<"ul"> & {
  render?: boolean;
};

/**
 * @props `link` `isCurrent` `render`
 */
export function BreadcrumbItem({
  link,
  isCurrent = false,
  render = true,

  className,
  children,

  ...props
}: BreadcrumbItemProps) {
  if (!render) {
    return null;
  }

  return (
    <li
      className={clsx("breadcrumb-item", className)}
      data-current={isCurrent ? "" : undefined}
      {...props}>
      {isCurrent ? children : <Link to={link}>{children}</Link>}

      {!isCurrent && (
        <Icon className="breadcrumb-icon">
          <BiChevronRight />
        </Icon>
      )}
    </li>
  );
}

type BreadcrumbItemProps = ComponentPropsWithRef<"li"> & {
  link?: LinkProps["to"];
  isCurrent?: boolean;
  render?: boolean;
};

css`
  @layer components {
    .breadcrumb-component {
      --_row-gap: var(--sp-1);
      --_col-gap: var(--sp-1);

      display: flex;
      align-content: center;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      width: fit-content;

      color: var(--text-2);

      .breadcrumb-item {
        display: flex;
        align-content: center;
        column-gap: inherit;
        text-box: var(--text-trim);

        a {
          text-decoration: none;
        }

        &[data-current] {
          color: var(--text-1);
        }
      }

      /* .breadcrumb-icon {
    } */
    }
  }
`;
