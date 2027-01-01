import type { PolymorphicProps, ScreenSizes, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * A grid. Set `colCount` per screen size, or let it fit as many `colsWidth` columns as there is room for.
 *
 * @props `variant`, `colsWidth`, `maxCols`, `colCount`, `rowGap`, `colGap`, `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Grid variant="autofill"  colsWidth="24rem" maxCols={3}>...</Grid>
 * <Grid variant="autofit"  colsWidth="24rem" maxCols={3}>...</Grid>
 * <Grid variant="columns"  colCount={{ base: 2, lg: 1 }}>...</Grid>
 */
export function Grid<Tag extends ElementType = "div">({
  variant,
  colsWidth,
  maxCols,
  colCount,
  rowGap,
  colGap,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: GridProps<Tag>) {
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("grid", className)}
      data-variant={variant}
      style={styles(
        {
          "--_cols-width": colsWidth,
          "--_max-cols": maxCols,

          "--_cols-base": colCount?.base,
          "--_cols-lg": colCount?.lg,
          "--_cols-md": colCount?.md,
          "--_cols-sm": colCount?.sm,

          "--_row-gap": spaceValue(rowGap),
          "--_col-gap": spaceValue(colGap),
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type GridProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    render?: boolean;
    rowGap?: Space;
    colGap?: Space;
  } & (ColumnsProps | AutoFitFillProps)
>;

type AutoFitFillProps = {
  variant: "autofit" | "autofill";
  colsWidth: string;
  maxCols: number;
  colCount?: never;
};

type ColumnsProps = {
  variant: "columns";
  colsWidth?: never;
  maxCols?: never;
  colCount: ScreenSizes<number> & { base: number };
};

css`
  @layer compositions {
    .grid {
      --_row-gap: var(--site-gutter);
      --_col-gap: var(--site-gutter);

      display: grid;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);
      inline-size: 100%;

      &[data-variant="columns"] {
        --_cols-lg: var(--_cols-base);
        --_cols-md: var(--_cols-lg);
        --_cols-sm: var(--_cols-md);

        --_cols: var(--_cols-base);

        grid-template-columns: repeat(var(--_cols), minmax(0, 1fr));

        @media (width <= bkp(lg)) {
          --_cols: var(--_cols-lg);
        }
        @media (width <= bkp(md)) {
          --_cols: var(--_cols-md);
        }
        @media (width <= bkp(sm)) {
          --_cols: var(--_cols-sm);
        }
      }

      &[data-variant="autofit"],
      &[data-variant="autofill"] {
        --_col-size: max(
          var(--_cols-width),
          calc((100% - (var(--_max-cols) - 1) * var(--_col-gap)) / var(--_max-cols))
        );

        grid-template-columns: repeat(
          var(--_repeat-mode),
          minmax(min(var(--_col-size), 100%), 1fr)
        );
      }

      &[data-variant="autofit"] {
        --_repeat-mode: auto-fit;
      }

      &[data-variant="autofill"] {
        --_repeat-mode: auto-fill;
      }
    }
  }
`;
