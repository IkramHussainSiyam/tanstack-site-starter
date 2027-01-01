import type { GeneralSpace, PolymorphicProps } from "#/types";
import { styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * Hidden from screen readers. For an icon-only button or link, add `aria-label` to that button or link.
 *
 * @props `size`, `ratio`, `render`
 */
export function Icon<Tag extends IconTag = "div">({
  size,
  ratio,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: IconProps<Tag>) {
  const As = (as ?? "div") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("icon", className)}
      aria-hidden="true"
      style={styles(
        {
          "--_size": size && (typeof size === "number" ? `${size}rem` : `var(--sp-${size})`),
          "--_ratio": ratio === "auto" ? "auto" : undefined,
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type IconProps<Tag extends IconTag = "div"> = PolymorphicProps<
  Tag,
  {
    /**
     * Space `1 - 10` or any `number` (rem)
     * @example
     * size='4' | size={2} // 2rem
     */
    size?: GeneralSpace | number;
    ratio?: "auto" | "square";
    render?: boolean;
  }
>;

export type IconTag = "div" | "span";

css`
  @layer compositions {
    .icon {
      --_size: 1rem;
      --_ratio: var(--ratio-1x1);

      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;

      inline-size: var(--_size);
      aspect-ratio: var(--_ratio);

      color: currentColor;
    }
  }
`;
