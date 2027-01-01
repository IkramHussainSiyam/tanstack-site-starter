import type { PolymorphicProps } from "#/types";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * A small label for tags, categories or status. Use `BadgeLink` when it links to a page.
 *
 * @props `variant`, `as`, `render`
 */
export function Badge<Tag extends BadgeTag = "p">({
  variant,
  as,
  render = true,

  className,
  children,
  ...props
}: BadgeProps<Tag>) {
  const As = (as ?? "p") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("badge-component", className)} data-variant={variant} {...props}>
      {children}
    </As>
  );
}

export type BadgeProps<Tag extends BadgeTag = "p"> = PolymorphicProps<
  Tag,
  {
    variant: "primary" | "secondary";
    render?: boolean;
  }
>;

type BadgeTag = "p" | "li" | "a" | "span" | "div";

/** `Badge` as an `<a>`, so `createLink` has a real link to render. */
function BadgeAnchor({ children, ...props }: BadgeProps<"a">) {
  return (
    <Badge {...props} as="a">
      {children}
    </Badge>
  );
}

/**
 * A `Badge` that links to a page on this site. `to` and `params` are type-checked.
 *
 * @props `variant`, `render`, and all `Link` props
 */
export const BadgeLink = createLink(BadgeAnchor);

css`
  @layer components {
    .badge-component {
      display: inline-block;

      padding-block: 0.375rem;
      padding-inline: 0.75rem;

      font-size: 0.875rem;
      line-height: 100%;

      border-radius: var(--radius-round);

      &[data-variant="primary"] {
        background-color: var(--clr-brand);
        color: var(--text-1);
      }
      &[data-variant="secondary"] {
        background-color: var(--text-1);
        color: var(--bg-1);
      }
    }
  }
`;
