import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * Scrolls sideways on narrow screens instead of overflowing the page.
 * @props `render`
 */
export function Table({ render = true, className, ...props }: TableProps) {
  if (!render) {
    return null;
  }

  return (
    <div className="table-component">
      <table className={clsx("table", className)} {...props} />
    </div>
  );
}

export type TableProps = ComponentPropsWithRef<"table"> & {
  render?: boolean;
};

export function TableHeader({ className, ...props }: ComponentPropsWithRef<"thead">) {
  return <thead className={clsx("table-header", className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentPropsWithRef<"tbody">) {
  return <tbody className={clsx("table-body", className)} {...props} />;
}

export function TableFooter({ className, ...props }: ComponentPropsWithRef<"tfoot">) {
  return <tfoot className={clsx("table-footer", className)} {...props} />;
}

export function TableRow({ className, ...props }: ComponentPropsWithRef<"tr">) {
  return <tr className={clsx("table-row", className)} {...props} />;
}

/**
 * A header cell (`th`). Defaults to `scope="col"`; use `scope="row"` for a row header.
 * @props `align`
 */
export function TableHead({ align, scope = "col", className, ...props }: TableHeadProps) {
  return (
    <th className={clsx("table-head", className)} data-align={align} scope={scope} {...props} />
  );
}

export type TableHeadProps = Omit<ComponentPropsWithRef<"th">, "align"> & {
  align?: TableAlign;
};

/**
 * @props `align`
 */
export function TableCell({ align, className, ...props }: TableCellProps) {
  return <td className={clsx("table-cell", className)} data-align={align} {...props} />;
}

export type TableCellProps = Omit<ComponentPropsWithRef<"td">, "align"> & {
  align?: TableAlign;
};

/** Shown below the table. */
export function TableCaption({ className, ...props }: ComponentPropsWithRef<"caption">) {
  return <caption className={clsx("table-caption", className)} {...props} />;
}

export type TableAlign = "start" | "center" | "end";

css`
  @layer components {
    .table-component {
      inline-size: 100%;
      overflow-x: auto;

      .table {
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
