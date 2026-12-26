import type { PolymorphicProps, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `variant`, `rowGap`, `colGap`, `margin`, `as`, `render`
 */
export default function HStack<TTag extends ElementType>({
  variant,
  rowGap,
  colGap,
  margin,
  as,
  render = true,

  className,
  style,
  children,
  ...rest
}: PolymorphicProps<TTag, Props>) {
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("h-stack", className)}
      data-variant={variant !== "default" ? variant : undefined}
      style={styles(
        {
          "--_row-gap": spaceValue(margin),
          "--_col-gap": spaceValue(margin),
          "--_margin": spaceValue(margin),
        },
        style,
      )}
      {...rest}>
      {children}
    </As>
  );
}

css`
  @layer compositions {
    .h-stack {
      --_row-gap: var(--sp-2);
      --_col-gap: var(--sp-2);
      --_alignment: inherit;

      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: var(--_alignment);

      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      &[data-variant="button-wrap"],
      &[data-variant="button-wrap-full-sm"] {
        --_col-gap: var(--sp-1);
        --_margin: var(--sp-4);
        margin-block-start: var(--_margin);
      }

      &[data-variant="button-wrap-full-sm"] {
        @media (width <= bkp(sm)) {
          inline-size: 100%;
          flex-direction: column;
          align-items: stretch;
        }
      }
    }
  }
`;

type Props = {
  variant: "default" | "button-wrap" | "button-wrap-full-sm";
  rowGap?: Space;
  colGap?: Space;
  margin?: Space;
  render?: boolean;
};
