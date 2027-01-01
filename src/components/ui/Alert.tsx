import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { Heading, type HeadingProps } from "../typography/Heading";
import { Text, type TextProps } from "../typography/Text";

/**
 * A message box: neutral, or colored by status. Colors come from the `--success`, `--destructive`,
 * `--warning` and `--info` tokens, so they follow the theme.
 *
 * Screen readers announce `error` and `warning` right away (`role="alert"`), and `success` and
 * `info` when the screen reader is free (`role="status"`). Only an alert that appears after the
 * page loaded is announced. Pass `role` to change it.
 *
 * @props `variant`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Alert variant="success">
 *   <AlertTitle as="h2">...</AlertTitle>
 *   <AlertDescription>...</AlertDescription>
 * </Alert>
 */
export function Alert({
  variant = "default",
  render = true,

  className,
  children,
  ...props
}: AlertProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("alert-component", className)}
      data-variant={variant}
      role={ALERT_ROLES[variant]}
      {...props}>
      {children}
    </div>
  );
}

export type AlertProps = ComponentPropsWithRef<"div"> & {
  /** `default` (neutral), `success`, `error`, `warning` or `info`. */
  variant?: "default" | "success" | "error" | "warning" | "info";
  render?: boolean;
};

const ALERT_ROLES = {
  default: undefined,
  success: "status",
  info: "status",
  error: "alert",
  warning: "alert",
} as const;

/**
 * The bold first line. `as` sets the heading level.
 *
 * @props all `Heading` props
 */
export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <Heading
      textStyle="lg"
      maxWidth="none"
      margin="none"
      className={clsx("alert-title", className)}
      {...props}
    />
  );
}

export type AlertTitleProps = HeadingProps;

/**
 * The text under the title.
 *
 * @props all `Text` props except `as`
 */
export function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <Text
      as="p"
      textStyle="md"
      maxWidth="none"
      margin="none"
      className={clsx("alert-description", className)}
      {...props}
    />
  );
}

export type AlertDescriptionProps = Omit<TextProps, "as">;

css`
  @layer components {
    .alert-component {
      --_row-gap: var(--sp-4);
      --_tone: var(--text-1);

      display: grid;
      row-gap: var(--_row-gap);

      inline-size: 100%;
      max-inline-size: 65ch;
      padding: var(--sp-5);

      border-radius: var(--radius-sm);
      background-color: var(--bg-2);

      &[data-variant="success"] {
        --_tone: var(--success);
      }
      &[data-variant="error"] {
        --_tone: var(--destructive);
      }
      &[data-variant="warning"] {
        --_tone: var(--warning);
      }
      &[data-variant="info"] {
        --_tone: var(--info);
      }

      &:not([data-variant="default"]) {
        background-color: color-mix(in srgb, var(--_tone) 10%, var(--bg-1));
      }
    }

    .alert-title {
      font-weight: var(--fw-medium);
      line-height: 100%;
      text-box: trim-both cap alphabetic;
      color: var(--_tone);
    }

    .alert-description {
      font-size: var(--text-sm-fs);
      text-box: trim-both cap alphabetic;
      color: color-mix(in srgb, var(--_tone) 85%, transparent);

      .alert-component[data-variant="default"] & {
        color: var(--text-2);
      }
    }
  }
`;
