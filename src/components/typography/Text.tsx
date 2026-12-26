import type { PolymorphicProps, Space, TextStyle } from "#/types";
import { spaceValue, styles, textStyleClass } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `as`, `textStyle`, `maxWidth`, `margin`, `highlightBold`, `render`
 */
export function Text<TTag extends TextTag>({
  as,
  textStyle,
  maxWidth,
  margin,
  highlightBold,
  render = true,

  className,
  style,
  children,
  ...rest
}: PolymorphicProps<TTag, Props, "required">) {
  const As = as as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("text", textStyleClass(textStyle), className)}
      data-highlight-bold={highlightBold ? "" : undefined}
      style={styles(
        {
          "--_mw": maxWidth,
          "--_margin": spaceValue(margin),
        },
        style,
      )}
      {...rest}>
      {children}
    </As>
  );
}

type Props = {
  textStyle: TextStyle;
  /** Any CSS length, for example `"15ch"`, or `"none"`. */
  maxWidth: string;

  margin?: Space;
  highlightBold?: boolean;
  render?: boolean;
};

export type TextTag = "p" | "span" | "div";
