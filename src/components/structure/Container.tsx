import type { GeneralSpace, PolymorphicProps } from "#/types";
import { styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

export default function Container<TTag extends ElementType = "div">({
  type,
  rowGap,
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
      className={clsx("container", className)}
      data-type={type}
      style={styles(
        {
          "--_row-gap":
            rowGap &&
            `${rowGap === "inherit" ? "inherit" : rowGap === "none" ? "0" : `var(--sp-${rowGap})`}`,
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
    .container {
      --_row-gap: var(--sp-10);

      display: flex;
      flex-direction: column;
      justify-content: center;
      row-gap: var(--_row-gap);

      inline-size: var(--site-width);
      max-inline-size: var(--mw-main);
      margin-inline: auto;

      position: relative;

      &[data-type="article"] {
        max-inline-size: var(--mw-article);
      }

      &[data-type="full"] {
        max-inline-size: var(--mw-full);
      }
    }
  }
`;

type Props = {
  type?: "article" | "full";
  rowGap?: "inherit" | "none" | GeneralSpace;
  render?: boolean;
};
