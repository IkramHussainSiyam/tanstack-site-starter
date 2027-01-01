import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { Heading, type HeadingProps } from "../typography/Heading";
import { Text, type TextProps } from "../typography/Text";

/**
 * @props `variant` `render`
 *
 * @example
 * // --- Anatomy ---
 * <Alert>
 *   <AlertTitle>...</AlertTitle>
 *   <AlertDescription>...</AlertDescription>
 * </Alert>
 */
export function Alert({
  variant = "default",
  render = true,

  children,
  className,

  ...props
}: Props) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("alert-component", className)}
      data-variant={variant}
      role="alert"
      {...props}>
      {children}
    </div>
  );
}

type Props = ComponentPropsWithRef<"div"> & {
  variant?: "default" | "success" | "error" | "warning" | "info";
  render?: boolean;
};

export function AlertTitle(props: HeadingProps) {
  return (
    <Heading
      textStyle="lg"
      maxWidth="none"
      margin="none"
      {...props}
      className={clsx("alert-title", props.className)}
    />
  );
}

export function AlertDescription(props: Omit<TextProps, "as">) {
  return (
    <Text
      as="p"
      textStyle="md"
      maxWidth="none"
      margin="none"
      {...props}
      className={clsx("alert-description", props.className)}
    />
  );
}

css`
  @layer components {
    .alert-component {
      --_row-gap: var(--sp-4);

      display: grid;
      row-gap: var(--_row-gap);

      inline-size: 100%;
      max-inline-size: 65ch;
      padding: var(--sp-5);

      border-radius: var(--radius-sm);
      background-color: var(--bg-2);

      .alert-title {
        font-weight: var(--fw-medium);
        line-height: 100%;
        text-box: trim-both cap alphabetic;
        color: var(--text-1);
      }

      .alert-description {
        font-size: var(--text-sm-fs);
        text-box: trim-both cap alphabetic;
        color: var(--text-2);
      }

      &[data-variant="success"] {
        background-color: color-mix(in srgb, #487d00 10%, white);

        .alert-title {
          color: #487d00;
        }
        .alert-description {
          color: color-mix(in srgb, #487d00 85%, transparent);
        }
      }

      &[data-variant="error"] {
        background-color: color-mix(in srgb, #c71d36 10%, white);

        .alert-title {
          color: #c71d36;
        }
        .alert-description {
          color: color-mix(in srgb, #c71d36 85%, transparent);
        }
      }

      &[data-variant="warning"] {
        background-color: color-mix(in srgb, #ba4c00 10%, white);

        .alert-title {
          color: #ba4c00;
        }
        .alert-description {
          color: color-mix(in srgb, #ba4c00 85%, transparent);
        }
      }

      &[data-variant="info"] {
        background-color: color-mix(in srgb, #0069a9 10%, white);

        .alert-title {
          color: #0069a9;
        }
        .alert-description {
          color: color-mix(in srgb, #0069a9 85%, transparent);
        }
      }
    }
  }
`;
