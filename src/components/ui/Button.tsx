import type { PolymorphicProps } from "#/types";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";

import type { ElementType } from "react";
import { GoChevronRight } from "react-icons/go";
import { Icon, type IconProps } from "./Icon";

/**
 * For external links, `mailto:`, `tel:`, and real buttons (forms, actions).
 * For pages on this site use `ButtonLink`.
 *
 * @props `variant`, `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Button as="a" href="..." variant="primary">
 *   Get Started <ButtonIcon />
 * </Button>
 *
 * <Button as="button" type="button" variant="primary">
 *   Get Started <ButtonIcon />
 * </Button>
 */
export function Button<Tag extends ButtonTag = "a">({
  variant,
  as,
  render = true,

  className,
  children,
  ...rest
}: ButtonProps<Tag>) {
  const As = (as ?? "a") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("button", className)} data-variant={variant} {...rest}>
      {children}
    </As>
  );
}

css`
  @layer components {
    .button {
      --_col-gap: var(--sp-1);

      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      column-gap: var(--_col-gap);

      font-size: var(--text-md-fs);
      line-height: var(--lh-sm);
      text-decoration: none;

      padding-block: 1rem;
      padding-inline: 1.75rem;

      border: 1px solid transparent;
      border-radius: var(--radius-round);
      position: relative;
      cursor: pointer;

      transition: 200ms ease;
      transition-property: background-color, color, border-color;

      &[data-variant="primary"] {
        background-color: var(--btn-1-bg);
        color: var(--btn-1-text);
        border-color: var(--btn-1-border);

        @media (hover: hover) {
          &:hover {
            background-color: var(--btn-1-bg-hover);
            color: var(--btn-1-text-hover);
            border-color: var(--btn-1-border-hover);
          }
        }
      }

      &[data-variant="secondary"] {
        background-color: var(--btn-2-bg);
        color: var(--btn-2-text);
        border-color: var(--btn-2-border);

        @media (hover: hover) {
          &:hover {
            background-color: var(--btn-2-bg-hover);
            color: var(--btn-2-text-hover);
            border-color: var(--btn-2-border-hover);
          }
        }
      }

      &[data-variant="link"] {
        background-color: transparent;
        color: var(--link-text);
        border-color: var(--link-border);

        padding-inline: 0rem;
        padding-block-start: 0rem;
        padding-block-end: 0.25rem;

        border-radius: 0rem;
        border-inline: none;
        border-block-start: none;

        @media (hover: hover) {
          &:hover {
            color: var(--link-text-hover);
            border-color: var(--link-border-hover);
          }
        }
      }
    }
  }
`;

export type ButtonProps<Tag extends ButtonTag = "a"> = PolymorphicProps<
  Tag,
  {
    variant: "primary" | "secondary" | "link";
    render?: boolean;
  }
>;

export type ButtonTag = "a" | "button";

// -----------------------------
//  Button Icon
// -----------------------------

/**
 * The arrow used in all buttons. Works in `Button` and `ButtonLink`.
 * For a different icon, use `Icon`.
 *
 * @props `size`, `ratio`, `render`
 */
export function ButtonIcon({ ...rest }: Omit<IconProps, "children">) {
  return (
    <Icon {...rest}>
      <GoChevronRight />
    </Icon>
  );
}

// -----------------------------
//  Button Link
// -----------------------------

/**
 * For pages on this site. `to` and `params` are type-checked.
 *
 * @props `variant`, `render`, and all `Link` props
 *
 * @example
 * // --- Anatomy ---
 * <ButtonLink to="/blogs" variant="primary">
 *   Get Started <ButtonIcon />
 * </ButtonLink>
 */
export const ButtonLink = createLink(Button);
