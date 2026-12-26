import type { PolymorphicProps, Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `margin`, `as`, `render`
 */
export default function Eyebrow<TTag extends EyebrowTag>({
  margin,
  as,
  render = true,

  className,
  style,
  children,
  ...rest
}: PolymorphicProps<TTag, Props>) {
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
      {...rest}>
      {children}
    </As>
  );
}

css`
  @layer compositions {
    .eyebrow {
      --_margin: var(--text-md-margin);
      text-transform: uppercase;
      letter-spacing: var(--ls-loose);
      margin-block-end: var(--_margin);
    }
  }
`;

type Props = {
  margin?: Space;
  render?: boolean;
};

export type EyebrowTag = "p" | "span" | "div";
