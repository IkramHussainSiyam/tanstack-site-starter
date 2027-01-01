import { styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * A dark layer over an image or video, so text on top stays readable. Put it inside an element
 * with `position: relative`, after the media. Screen readers skip it.
 *
 * @props `variant`, `strength`, `render`
 */
export function Overlay({
  variant = "solid",
  strength,
  render = true,

  className,
  style,
  ...props
}: OverlayProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("overlay-component", className)}
      data-variant={variant}
      style={styles({ "--_strength": strength !== undefined && `${strength}%` }, style)}
      aria-hidden="true"
      {...props}
    />
  );
}

export type OverlayProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
  /** `solid` darkens evenly, `gradient` darkens toward the bottom. Default: `solid` */
  variant?: "solid" | "gradient";
  /** How dark, in percent, 0 to 100. Default: 30 for `solid`, 60 for `gradient` */
  strength?: number;
  render?: boolean;
};

css`
  @layer components {
    .overlay-component {
      --_strength: 30%;

      position: absolute;
      inset: 0;

      pointer-events: none;
      -webkit-user-select: none;
      user-select: none;

      &[data-variant="solid"] {
        background-color: color-mix(in srgb, black var(--_strength), transparent);
      }

      &[data-variant="gradient"] {
        --_strength: 60%;

        background-image: linear-gradient(
          transparent,
          color-mix(in srgb, black var(--_strength), transparent) 85%
        );
      }
    }
  }
`;
