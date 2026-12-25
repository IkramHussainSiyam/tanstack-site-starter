import type { ComponentPropsWithRef, ElementType } from "react";

export type Theme = "light" | "dark" | "brand";

export type SectionSpace = "none" | "sitemargin" | "sm" | "md" | "lg" | "header";
export type GeneralSpace = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";

export type Gap = "none" | "inherit" | GeneralSpace;

export type ScreenSizes<T> = {
  base?: T;
  lg?: T;
  md?: T;
  sm?: T;
};

/**
 * Props for a component whose HTML tag can be changed with `as`.
 * `as` is optional. Pass "required" as the third argument to make it required.
 *
 * @example
 * PolymorphicProps<Tag, { theme?: Theme }>
 * PolymorphicProps<Tag, { theme?: Theme }, "required">
 */
export type PolymorphicProps<
  TTag extends ElementType,
  TOwnProps extends object = object,
  TAs extends "optional" | "required" = "optional",
> = TOwnProps &
  (TAs extends "required" ? { as: TTag } : { as?: TTag }) &
  Omit<ComponentPropsWithRef<TTag>, keyof TOwnProps | "as">;
