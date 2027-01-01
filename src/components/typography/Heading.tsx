import type { Space, TextStyle } from "#/types";
import { spaceValue, styles, textStyleClass } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * A heading. `as` sets the level for screen readers; `textStyle` sets how big it looks.
 *
 * @props `as`, `textStyle`, `maxWidth`, `margin`, `highlightBold`, `render`
 */
export function Heading({
  as: As,
  textStyle = "h2",
  maxWidth = "16ch",
  margin,
  highlightBold,
  render = true,

  className,
  style,
  children,
  ...props
}: HeadingProps) {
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
      {...props}>
      {children}
    </As>
  );
}

export type HeadingProps = ComponentPropsWithRef<"h2"> & {
  as: HeadingTag;
  textStyle?: TextStyle;
  /** Any CSS length, for example `"15ch", "10em"`, or `"none"`. */
  maxWidth?: string;
  margin?: Space;
  highlightBold?: boolean;
  render?: boolean;
};

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
