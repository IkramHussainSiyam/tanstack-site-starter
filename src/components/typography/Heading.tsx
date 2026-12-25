import type { PolymorphicProps, Space, TextStyle } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

export default function Heading<TTag extends HeadingTag>({
  textStyle,
  maxWidth,
  margin,
  highlightBold,
  as,
  render = true,

  className,
  style,
  children,
  ...rest
}: PolymorphicProps<TTag, Props, "required">) {
  const As: ElementType = as;

  if (!render) {
    return null;
  }

  function textStyleClass(ts: TextStyle) {
    switch (ts) {
      case "inherit":
        return "";
      case "display":
        return "text-style-display";
      case "h1":
        return "text-style-h1";
      case "h2":
        return "text-style-h2";
      case "h3":
        return "text-style-h3";
      case "h4":
        return "text-style-h4";
      case "h5":
        return "text-style-h5";
      case "h6":
        return "text-style-h6";
      case "lg":
        return "text-style-lg";
      case "md":
        return "text-style-md";
      case "sm":
        return "text-style-sm";
      default:
        return undefined;
    }
  }

  return (
    <As
      className={clsx("heading", textStyleClass(textStyle), className)}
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
  maxWidth: string;
  margin?: Space;
  highlightBold?: boolean;
  render?: boolean;
};

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
