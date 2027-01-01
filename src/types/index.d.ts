import type { ComponentPropsWithRef, ElementType } from "react";

export type Theme = "light" | "dark" | "brand";

export type Radius = "none" | "sm" | "md" | "lg" | "round";

export type SectionSpace = "none" | "sitemargin" | "sm" | "md" | "lg" | "header";
export type GeneralSpace = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";

export type Space = "none" | "inherit" | "auto" | GeneralSpace;

export type ScreenSizes<T> = {
  base?: T;
  lg?: T;
  md?: T;
  sm?: T;
};

export type TextStyle =
  "inherit" | "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "lg" | "md" | "sm";

/** The easing tokens in base.css (GSAP names), plus `linear`. */
export type Ease =
  | "linear"
  | `${"power1" | "power2" | "power3" | "power4" | "sine" | "expo" | "circ" | "back"}-${"in" | "out" | "in-out"}`;

export type Alignment = "inherit" | "start" | "center" | "end";

/**
 * Props for a component whose HTML tag can be changed with `as`.
 * `as` is optional. Pass "required" as the third argument to make it required.
 *
 * @example
 * PolymorphicProps<Tag, { theme?: Theme }>
 * PolymorphicProps<Tag, { theme?: Theme }, "required">
 */
export type PolymorphicProps<
  Tag extends ElementType,
  TOwnProps extends object = object,
  TAs extends "optional" | "required" = "optional",
> = TOwnProps &
  (TAs extends "required" ? { as: Tag } : { as?: Tag }) &
  Omit<ComponentPropsWithRef<Tag>, keyof TOwnProps | "as">;

// The Invoker Commands API: a button opens or closes a <dialog> or popover without JavaScript.
// React passes the attributes through, but its types don't list them yet.
declare module "react" {
  interface ButtonHTMLAttributes<T> {
    command?:
      | "show-modal"
      | "close"
      | "request-close"
      | "show-popover"
      | "hide-popover"
      | "toggle-popover"
      | `--${string}`;
    commandfor?: string;
  }
}
