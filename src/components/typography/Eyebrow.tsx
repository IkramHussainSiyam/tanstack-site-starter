import type { PolymorphicProps, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * The small label above a heading.
 *
 * @props `margin`, `as`, `render`
 */
export function Eyebrow<Tag extends EyebrowTag = "p">({
  margin,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: EyebrowProps<Tag>) {
  const As = (as ?? "p") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("eyebrow", className)}
      style={styles(
        {
          "--_margin": spaceValue(margin),
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type EyebrowProps<Tag extends EyebrowTag = "p"> = PolymorphicProps<
  Tag,
  {
    margin?: Space;
    render?: boolean;
  }
>;

export type EyebrowTag = "p" | "span" | "div";

css`
  @layer compositions {
    .eyebrow {
      --_margin: var(--text-md-margin);

      margin-block-end: var(--_margin);
      letter-spacing: var(--ls-loose);
      text-transform: uppercase;
    }
  }
`;
