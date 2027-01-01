import type { PolymorphicProps, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * A row that wraps. `base` (the default) is a plain row. The `button-wrap` variants add a top margin above
 * a row of buttons, and `button-wrap-full-sm` stacks and stretches them on small screens.
 *
 * @props `variant`, `rowGap`, `colGap`, `margin`, `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <HStack variant="button-wrap">
 *   <ButtonLink>...</ButtonLink>
 *   <Button>...</Button>
 * </HStack>
 */
export function HStack<Tag extends ElementType = "div">({
  variant = "base",
  rowGap,
  colGap,
  margin,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: HStackProps<Tag>) {
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("h-stack", className)}
      data-variant={variant}
      style={styles(
        {
          "--_row-gap": spaceValue(rowGap),
          "--_col-gap": spaceValue(colGap),
          "--_margin": spaceValue(margin),
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type HStackProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    rowGap?: Space;
    colGap?: Space;
    render?: boolean;
  } & (ButtonWrapProps | DefaultVariantProps)
>;

type ButtonWrapProps = {
  variant: "button-wrap" | "button-wrap-full-sm";
  margin?: Space;
};

type DefaultVariantProps = {
  variant?: "base";
  margin?: never;
};

css`
  @layer compositions {
    .h-stack {
      --_row-gap: var(--sp-2);
      --_col-gap: var(--sp-1);
      --_margin: 0rem;

      display: flex;
      flex-wrap: wrap;
      align-items: center;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      margin-block-start: var(--_margin);

      &[data-variant="button-wrap"],
      &[data-variant="button-wrap-full-sm"] {
        --_margin: var(--sp-4);
      }

      &[data-variant="button-wrap-full-sm"] {
        @media (width <= bkp(sm)) {
          flex-direction: column;
          align-items: stretch;
          inline-size: 100%;
        }
      }
    }
  }
`;
