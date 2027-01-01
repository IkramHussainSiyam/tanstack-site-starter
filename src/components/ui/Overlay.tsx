import { styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * @props `variant` `strength` `render`
 */
export default function Overlay({
  variant = "default",
  strength,
  render = true,

  className,
  style,

  ...rest
}: Props) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("overlay-component", className)}
      data-variant={variant}
      style={styles({ "--_strength": strength! > 0 && `${strength}%` }, style)}
      aria-hidden="true"
      {...rest}
    />
  );
}

css`
  @layer components {
    .overlay-component {
      --_strength: 30%;
      position: absolute;
      inset: 0%;

      inline-size: 100%;
      block-size: 100%;

      pointer-events: none;
      -webkit-user-select: none;
      user-select: none;

      &[data-variant="default"] {
        background-color: color-mix(in srgb, black var(--_strength), transparent);
      }
      &[data-variant="gradient"] {
        background-image: linear-gradient(transparent, #0000009b 85%);
      }
    }
  }
`;

type Variant = "default" | "gradient";

type Props = Omit<ComponentPropsWithRef<"div">, "children"> & {
  variant: Variant;
  strength?: number;
  render?: boolean;
};
