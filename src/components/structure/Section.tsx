import type { SectionSpace, Space, Theme } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";

/**
 * A page section with vertical spacing and a color theme. `backgroundSlot` puts an image or video behind it.
 *
 * @props `theme`, `spaceTop`, `spaceBottom`, `backgroundSlot`, `rowGap`, `render`
 */
export function Section({
  theme,
  spaceTop,
  spaceBottom,
  backgroundSlot,
  rowGap,
  render = true,

  className,
  style,
  children,
  ...props
}: SectionProps) {
  if (!render) {
    return null;
  }

  return (
    <section
      className={clsx("section", className)}
      data-theme={theme}
      style={styles(
        {
          "--_space-top": spaceTop && (spaceTop === "none" ? "0" : `var(--sp-sec-${spaceTop})`),
          "--_space-bottom":
            spaceBottom && (spaceBottom === "none" ? "0" : `var(--sp-sec-${spaceBottom})`),
          "--_row-gap": spaceValue(rowGap),
        },
        style,
      )}
      {...props}>
      {backgroundSlot && <div className="background-slot">{backgroundSlot}</div>}

      {children}
    </section>
  );
}

export type SectionProps = ComponentPropsWithRef<"section"> & {
  theme?: Theme;
  spaceTop?: SectionSpace;
  spaceBottom?: SectionSpace;
  backgroundSlot?: ReactNode;
  rowGap?: Space;
  render?: boolean;
};

css`
  @layer compositions {
    .section {
      --_space-top: var(--sp-sec-md);
      --_space-bottom: var(--sp-sec-md);
      --_row-gap: var(--sp-10);

      position: relative;
      isolation: isolate;

      display: flex;
      flex-direction: column;
      justify-content: center;
      row-gap: var(--_row-gap);

      padding-block-start: var(--_space-top);
      padding-block-end: var(--_space-bottom);

      background-color: var(--bg-1);
      color: var(--text-1);
    }
  }

  /* In components, so these rules win over the ones of the image or video inside */
  @layer components {
    .background-slot {
      position: absolute;
      inset: 0%;
      z-index: var(--z-below);

      pointer-events: none;
      -webkit-user-select: none;
      user-select: none;
    }

    .background-slot > *,
    .background-slot :is(img, video) {
      position: absolute;
      inset: 0%;

      inline-size: 100%;
      block-size: 100%;

      border-radius: 0;
      object-fit: cover;
    }
  }
`;
