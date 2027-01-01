import type { PolymorphicProps, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * Centers content and limits its width: `main` for pages, `article` for reading, `full` for edge to edge.
 *
 * @props `variant`, `rowGap`, `as`, `render`
 */
export function Container<Tag extends ElementType = "div">({
  variant,
  rowGap,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: ContainerProps<Tag>) {
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("container", className)}
      data-variant={variant}
      style={styles(
        {
          "--_row-gap": spaceValue(rowGap),
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type ContainerProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    variant: "main" | "article" | "full";
    rowGap?: Space;
    render?: boolean;
  }
>;

css`
  @layer compositions {
    .container {
      --_row-gap: var(--sp-10);

      position: relative;

      display: flex;
      flex-direction: column;
      justify-content: center;
      row-gap: var(--_row-gap);

      inline-size: var(--site-width);
      max-inline-size: var(--mw-main);
      margin-inline: auto;

      &[data-variant="article"] {
        max-inline-size: var(--mw-article);
      }

      &[data-variant="full"] {
        max-inline-size: var(--mw-full);
      }
    }
  }
`;
