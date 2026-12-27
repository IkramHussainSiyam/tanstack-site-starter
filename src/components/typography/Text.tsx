import type { PolymorphicProps, Space, TextStyle } from "#/types";
import { spaceValue, styles, textStyleClass } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `as`, `textStyle`, `maxWidth`, `margin`, `highlightBold`, `render`
 */
export function Text<TTag extends TextTag>({
  as,
  textStyle = "md",
  maxWidth = "65ch",
  margin,
  highlightBold,
  render = true,

  className,
  style,
  children,
  ...rest
}: PolymorphicProps<TTag, TextProps, "required">) {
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
          "--_mw": maxWidth !== "none" ? maxWidth : undefined,
          "--_margin": spaceValue(margin),
        },
        style,
      )}
      {...rest}>
      {children}
    </As>
  );
}

export type TextProps = {
  textStyle?: TextStyle;
  /** Any CSS length, for example `"15ch"`, or `"none"`. */
  maxWidth?: string;
  margin?: Space;
  highlightBold?: boolean;
  render?: boolean;
};

export type TextTag = "p" | "span" | "label" | "legend" | "div";
