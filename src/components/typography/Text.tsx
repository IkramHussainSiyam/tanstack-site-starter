import type { PolymorphicProps, Space, TextStyle } from "#/types";
import { spaceValue, styles, textStyleClass } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * Body text. `textStyle` sets the size; `highlightBold` colors `<strong>` text with `--text-highlight`.
 *
 * @props `as`, `textStyle`, `maxWidth`, `margin`, `highlightBold`, `render`
 */
export function Text<Tag extends TextTag = "p">({
  as,
  textStyle = "md",
  maxWidth = "65ch",
  margin,
  highlightBold,
  render = true,

  className,
  style,
  children,
  ...props
}: TextProps<Tag>) {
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
      {...props}>
      {children}
    </As>
  );
}

export type TextTag = "p" | "span" | "label" | "legend" | "div";

export type TextProps<Tag extends TextTag = "p"> = PolymorphicProps<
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
