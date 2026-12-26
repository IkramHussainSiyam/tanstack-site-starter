import type { GeneralSpace } from "#/types";
import { styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

/**
 * Hidden from screen readers. For an icon-only button or link, add `aria-label` to that button or link.
 *
 * @props `size`, `ratio`, `render`
 */
export function Icon({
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
    <span
      className={clsx("icon", className)}
      aria-hidden="true"
      style={styles(
        {
          "--_size": size && (typeof size === "number" ? `${size}rem` : `var(--sp-${size})`),
          "--_ratio": ratio === "auto" ? "auto" : undefined,
        },
        style,
      )}
      {...rest}>
      {children}
    </span>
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

export type IconProps = ComponentPropsWithRef<"span"> & {
  /**
   * Space `1 - 10` or any `number` (rem)
   * @example
   * size='4' | size={2} // 2rem
   */
  size?: GeneralSpace | number;
  ratio?: "auto" | "square";
  render?: boolean;
};
