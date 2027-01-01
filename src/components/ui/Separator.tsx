import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * A thin line between blocks of content, horizontal (`x`) or vertical (`y`), with space around it.
 * An `<hr>` by default, so screen readers announce a break. Use `as="div"` for a purely visual line.
 *
 * @props `variant`, `direction`, `as`, `render`
 */
export function Separator<Tag extends ElementType = "hr">({
  variant = "md",
  direction = "x",
  as,
  render = true,

  className,
  ...props
}: SeparatorProps<Tag>) {
  const As: ElementType = as ?? "hr";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("separator-component", className)}
      data-variant={variant}
      data-direction={direction}
      {...props}
    />
  );
}

export type SeparatorProps<Tag extends ElementType = "hr"> = PolymorphicProps<
  Tag,
  {
    /** The space around the line. Default: `md` */
    variant?: "sm" | "md" | "lg";
    /** `x` is a horizontal line, `y` a vertical one. Default: `x` */
    direction?: "x" | "y";
    render?: boolean;
  }
>;

css`
  @layer components {
    .separator-component {
      background-color: var(--border-c-1);

      &[data-direction="x"] {
        inline-size: 100%;
        block-size: var(--border-w-1);
        margin-block: var(--_space-around);
      }

      &[data-direction="y"] {
        inline-size: var(--border-w-1);
        block-size: 1.5rem;
        margin-inline: var(--_space-around);
      }

      &[data-variant="md"] {
        --_space-around: var(--sp-5);
      }

      &[data-variant="lg"] {
        --_space-around: var(--sp-8);
      }

      &[data-variant="sm"] {
        --_space-around: var(--sp-3);
      }

      *:has(+ &) {
        margin-block-end: 0;
      }
      & + * {
        margin-block-start: 0;
      }
    }
  }
`;
