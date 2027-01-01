import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `variant` `direction` `render` `as`
 */
export default function Separator<Tag extends ElementType = "hr">({
  variant,
  direction,
  as,
  render = true,

  className,
  ...props
}: Props<Tag>) {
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

type Props<Tag extends ElementType = "hr"> = PolymorphicProps<
  Tag,
  {
    variant: "default" | "lg" | "sm";
    direction: "x" | "y";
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

      &[data-variant="default"] {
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
