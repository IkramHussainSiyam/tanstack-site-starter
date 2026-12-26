import type { PolymorphicProps } from "#/types";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import type { ElementType } from "react";
import Icon, { type IconProps } from "./Icon";

/**
 * For extranal links, buttons and form submission
 * @props `variant`, `as`, `render`
 */
export function Button<TTag extends ButtonTag = "a">({
  variant,
  as,
  render = true,

  className,
  children,
  ...rest
}: PolymorphicProps<TTag, Props>) {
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

/**
 * For internal page links
 * @props `variant`, `as`, `render`
 */
export const ButtonLink = createLink(Button);

/**
 * @props `size`, `ratio`, `render`,
 */
Button.Icon = function ButtonIcon({ children, ...props }: IconProps) {
  return <Icon {...props}>{children || <ChevronRight />}</Icon>;
};

css`
  @layer components {
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      column-gap: var(--sp-1);

      font-size: var(--text-md-fs);
      line-height: var(--lh-sm);
      text-box: var(--text-trim);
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
        --_col-gap: var(--sp-1);

        background-color: transparent;
        color: var(--link-text);
        border-color: var(--link-border);

        padding-inline: 0;
        padding-block-start: 0;
        padding-block-end: 0.5rem;

        border-radius: 0;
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

type Props = {
  variant: "primary" | "secondary" | "link";
  render?: boolean;
};

export type ButtonTag = "a" | "button";
