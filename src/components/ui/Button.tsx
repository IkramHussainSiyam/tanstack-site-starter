import type { PolymorphicProps } from "#/types";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";
import type { ElementType } from "react";
import { LuArrowUpRight } from "react-icons/lu";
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
  ...props
}: ButtonProps<Tag>) {
  const As = (as ?? "a") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("button-component", className)} data-variant={variant} {...props}>
      {children}
    </As>
  );
}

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
 * @props all `Icon` props except `children`
 */
export function ButtonIcon(props: ButtonIconProps) {
  return (
    <Icon as="span" {...props}>
      <LuArrowUpRight />
    </Icon>
  );
}

export type ButtonIconProps = Omit<IconProps, "children">;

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

css`
  @layer components {
    .button-component {
      position: relative;

      display: inline-flex;
      align-items: start;
      justify-content: center;
      column-gap: 0.35rem;

      padding-block: 1rem;
      padding-inline: 1.75rem;

      font-size: var(--text-md-fs);
      line-height: var(--lh-sm);
      text-align: center;
      text-decoration: none;

      border: var(--border-w-1) solid transparent;
      border-radius: var(--radius-round);

      transition: 200ms ease;
      transition-property: background-color, color, border-color;

      cursor: pointer;

      &[data-variant="primary"] {
        border-color: var(--btn-1-border);
        background-color: var(--btn-1-bg);
        color: var(--btn-1-text);

        @media (hover: hover) {
          &:hover {
            border-color: var(--btn-1-border-hover);
            background-color: var(--btn-1-bg-hover);
            color: var(--btn-1-text-hover);
          }
        }
      }

      &[data-variant="secondary"] {
        border-color: var(--btn-2-border);
        background-color: var(--btn-2-bg);
        color: var(--btn-2-text);

        @media (hover: hover) {
          &:hover {
            border-color: var(--btn-2-border-hover);
            background-color: var(--btn-2-bg-hover);
            color: var(--btn-2-text-hover);
          }
        }
      }

      &[data-variant="link"] {
        padding-block-start: 0rem;
        padding-block-end: 0.25rem;
        padding-inline: 0rem;

        border-color: var(--link-border);
        border-block-start: none;
        border-inline: none;
        border-radius: 0rem;
        background-color: transparent;
        color: var(--link-text);

        @media (hover: hover) {
          &:hover {
            border-color: var(--link-border-hover);
            color: var(--link-text-hover);
          }
        }
      }
    }
  }
`;
