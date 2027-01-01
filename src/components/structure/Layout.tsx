import type { Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";

/**
 * Two columns, side by side or stacked. Always stacked on small screens.
 *
 * @props `variant`, `ratio`, `align`, `reverse`, `rowGap`, `colGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Layout variant="columns" ratio={[5, 7]}>
 *   <LayoutColumn>...</LayoutColumn>
 *   <LayoutColumn>...</LayoutColumn>
 * </Layout>
 */
export function Layout({
  variant,
  ratio,
  align,
  reverse,
  rowGap,
  colGap,
  render = true,

  className,
  style,
  children,
  ...props
}: LayoutProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("layout", className)}
      data-variant={variant}
      data-reverse={reverse ? "" : undefined}
      style={styles(
        {
          "--_col-1": ratio && `${ratio[0]}fr`,
          "--_col-2": ratio && `${ratio[1]}fr`,
          "--_align": align,
          "--_row-gap": spaceValue(rowGap),
          "--_col-gap": spaceValue(colGap),
        },
        style,
      )}
      {...props}>
      {children}
    </div>
  );
}

export type LayoutProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
  align?: "start" | "center" | "end" | "stretch";
  rowGap?: Space;
  colGap?: Space;
  render?: boolean;
  children: [ReactNode, ReactNode];
} & (ColumnsProps | OtherProps);

type ColumnsProps = {
  variant: "columns";
  /** Size of column one and two, for example `[5, 7]`. */
  ratio?: [number, number];
  /** Column one goes to the right. On small screens it stays on top. */
  reverse?: boolean;
};

type OtherProps = {
  variant: "stacked" | "apart";
  ratio?: never;
  reverse?: never;
};

/**
 * One of the two columns. Stacks its children and trims the outer margins of the first and last.
 *
 * @props `render`
 */
export function LayoutColumn({ render = true, className, ...props }: LayoutColumnProps) {
  if (!render) {
    return null;
  }

  return <div className={clsx("layout-column", className)} {...props} />;
}

export type LayoutColumnProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

css`
  @layer compositions {
    .layout {
      --_col-1: 1fr;
      --_col-2: 1fr;
      --_align: start;
      --_row-gap: var(--sp-8);
      --_col-gap: var(--sp-8);

      display: grid;
      grid-template-columns: minmax(0, 1fr);
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      inline-size: 100%;

      /* Stacked is the default. Columns are only added on wider screens. */
      @media (width > bkp(lg)) {
        &[data-variant="columns"] {
          grid-template-columns: minmax(0, var(--_col-1)) minmax(0, var(--_col-2));
          align-items: var(--_align);

          &[data-reverse] {
            grid-template-columns: minmax(0, var(--_col-2)) minmax(0, var(--_col-1));

            & > .layout-column:first-child {
              order: 1;
            }
          }
        }

        /* Heading on the left, button on the right */
        &[data-variant="apart"] {
          --_align: end;

          grid-template-columns: auto auto;
          align-items: var(--_align);
          justify-content: space-between;
        }
      }

      &[data-variant="apart"] {
        --_row-gap: var(--sp-6);
      }

      .layout-column {
        display: flex;
        flex-direction: column;

        > :first-child {
          margin-block-start: 0;
        }
        > :last-child {
          margin-block-end: 0;
        }
      }
    }
  }
`;
