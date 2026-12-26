import type { GeneralSpace } from "#/types";
import { styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * @props `size`, `ratio`, `render`,
 */
export default function Icon({
  size,
  ratio,
  render = true,

  className,
  style,
  children,
  ...rest
}: IconProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("icon", className)}
      style={styles(
        {
          "--_size": size && (typeof size === "number" ? `${size}rem` : `var(--sp-${size})`),
          "--_ratio": ratio === "auto" ? "auto" : undefined,
        },
        style,
      )}
      {...rest}>
      {children}
    </div>
  );
}

css`
  @layer compositions {
    .icon {
      --_size: 1rem;
      --_ratio: var(--ratio-1x1);

      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;

      inline-size: var(--_size);
      aspect-ratio: var(--_ratio);
      color: currentColor;
    }
  }
`;

export type IconProps = ComponentPropsWithRef<"div"> & {
  /**
   * Space `1 - 10` or any `number` (rem)
   * @example
   * size='4' | size={2} // 2rem
   */
  size?: GeneralSpace | number;
  ratio?: "auto" | "square";
  render?: boolean;
};
