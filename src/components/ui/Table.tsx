import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * A data table that scrolls sideways on narrow screens instead of overflowing the page.
 * Keyboard users can focus the scroll area and scroll it with the arrow keys.
 * `className` and `style` go on the `<table>`.
 *
 * @props `label`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Table label="Invoices">
 *   <TableCaption>...</TableCaption>
 *   <TableHeader>
 *     <TableRow>
 *       <TableHead>...</TableHead>
 *     </TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>...</TableCell>
 *     </TableRow>
 *   </TableBody>
 *   <TableFooter>...</TableFooter>
 * </Table>
 */
export function Table({ label, render = true, className, ...props }: TableProps) {
  if (!render) {
    return null;
  }

  return (
    // A scrollable area must be reachable by keyboard, so it can be scrolled without a mouse
    <div
      className="table-component"
      tabIndex={0}
      role={label ? "region" : undefined}
      aria-label={label}>
      <table className={clsx("table-element", className)} {...props} />
    </div>
  );
}

export type TableProps = ComponentPropsWithRef<"table"> & {
  /** Names the scroll area for screen readers, for example `Invoices`. */
  label?: string;
  render?: boolean;
};

/**
 * The header rows (`thead`).
 *
 * @props `render`, and all `thead` props
 */
export function TableHeader({ render = true, className, ...props }: TableHeaderProps) {
  if (!render) return null;
  return <thead className={clsx("table-header", className)} {...props} />;
}

export type TableHeaderProps = ComponentPropsWithRef<"thead"> & { render?: boolean };

/**
 * The body rows (`tbody`).
 *
 * @props `render`, and all `tbody` props
 */
export function TableBody({ render = true, className, ...props }: TableBodyProps) {
  if (!render) return null;
  return <tbody className={clsx("table-body", className)} {...props} />;
}

export type TableBodyProps = ComponentPropsWithRef<"tbody"> & { render?: boolean };

/**
 * The totals rows (`tfoot`), with a line above them.
 *
 * @props `render`, and all `tfoot` props
 */
export function TableFooter({ render = true, className, ...props }: TableFooterProps) {
  if (!render) return null;
  return <tfoot className={clsx("table-footer", className)} {...props} />;
}

export type TableFooterProps = ComponentPropsWithRef<"tfoot"> & { render?: boolean };

/**
 * A row (`tr`).
 *
 * @props `render`, and all `tr` props
 */
export function TableRow({ render = true, className, ...props }: TableRowProps) {
  if (!render) return null;
  return <tr className={clsx("table-row", className)} {...props} />;
}

export type TableRowProps = ComponentPropsWithRef<"tr"> & { render?: boolean };

/**
 * A header cell (`th`). Defaults to `scope="col"`; use `scope="row"` for a row header.
 *
 * @props `align`, `render`
 */
export function TableHead({
  align,
  scope = "col",
  render = true,

  className,
  ...props
}: TableHeadProps) {
  if (!render) return null;
  return (
    <th className={clsx("table-head", className)} data-align={align} scope={scope} {...props} />
  );
}

export type TableHeadProps = Omit<ComponentPropsWithRef<"th">, "align"> & {
  align?: TableAlign;
  render?: boolean;
};

export type TableAlign = "start" | "center" | "end";

/**
 * A data cell (`td`).
 *
 * @props `align`, `render`
 */
export function TableCell({ align, render = true, className, ...props }: TableCellProps) {
  if (!render) return null;
  return <td className={clsx("table-cell", className)} data-align={align} {...props} />;
}

export type TableCellProps = Omit<ComponentPropsWithRef<"td">, "align"> & {
  align?: TableAlign;
  render?: boolean;
};


/**
 * A short description, shown below the table.
 *
 * @props `render`, and all `caption` props
 */
export function TableCaption({ render = true, className, ...props }: TableCaptionProps) {
  if (!render) return null;
  return <caption className={clsx("table-caption", className)} {...props} />;
}

export type TableCaptionProps = ComponentPropsWithRef<"caption"> & { render?: boolean };

css`
  @layer components {
    .table-component {
      inline-size: 100%;
      overflow-x: auto;
      border-radius: var(--radius-sm);

      .table-element {
        inline-size: 100%;

        font-size: var(--text-sm-fs);
        font-variant-numeric: tabular-nums;
        line-height: 1.5;

        border-collapse: collapse;
      }

      .table-head,
      .table-cell {
        padding-block: 0.625em;
        padding-inline: 0.5em;

        text-align: start;
        vertical-align: middle;

        border-block-end: var(--border-w-1) solid var(--border-c-1);

        &[data-align="center"] {
          text-align: center;
        }
        &[data-align="end"] {
          text-align: end;
        }
      }

      .table-head {
        font-weight: var(--fw-medium);
        white-space: nowrap;
      }

      .table-body .table-row:last-child > * {
        border-block-end: 0;
      }

      .table-footer > .table-row > * {
        font-weight: var(--fw-medium);
        border-block-start: var(--border-w-1) solid var(--border-c-1);
        border-block-end: 0;
        background-color: color-mix(in srgb, var(--bg-2) 40%, transparent);
      }

      .table-caption {
        margin-block-start: 1em;
        font-size: var(--text-sm-fs);
        caption-side: bottom;
        color: var(--text-2);
      }
    }
  }
`;
