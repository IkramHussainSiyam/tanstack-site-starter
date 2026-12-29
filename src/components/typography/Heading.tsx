import type { PolymorphicProps, Space, TextStyle } from "#/types";
import { spaceValue, styles, textStyleClass } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `as`, `textStyle`, `maxWidth`, `margin`, `highlightBold`, `render`
 */
export function Heading<Tag extends HeadingTag = "h2">({
  as,
  textStyle = "h2",
  maxWidth = "16ch",
  margin,
  highlightBold,
  render = true,

  className,
  style,
  children,
  ...rest
}: HeadingProps<Tag>) {
  const As: ElementType = as;

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("heading", textStyleClass(textStyle), className)}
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

export type HeadingProps<Tag extends HeadingTag = "h2"> = PolymorphicProps<
  Tag,
  {
    textStyle?: TextStyle;
    /** Any CSS length, for example `"15ch"`, or `"none"`. */
    maxWidth?: string;
    margin?: Space;
    highlightBold?: boolean;
    render?: boolean;
  },
  "required"
>;

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
