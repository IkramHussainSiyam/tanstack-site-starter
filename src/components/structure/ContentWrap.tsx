import type { Alignment, PolymorphicProps, ScreenSizes } from "#/types";
import { styles } from "#/utils";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * Lines up a block of text and buttons: start, center or end, set per screen size.
 *
 * @props `alignment`, `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <ContentWrap>
 *   <Heading>...</Heading>
 *   <Text>...</Text>
 * </ContentWrap>
 */
export function ContentWrap<Tag extends ElementType = "div">({
  alignment,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: ContentWrapProps<Tag>) {
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("content-wrap", className)}
      style={styles(
        {
          "--_alignment-base": alignment?.base,
          "--_alignment-lg": alignment?.lg,
          "--_alignment-md": alignment?.md,
          "--_alignment-sm": alignment?.sm,
        },
        style,
      )}
      {...props}>
      {children}
    </As>
  );
}

export type ContentWrapProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    alignment?: ScreenSizes<Alignment>;
    render?: boolean;
  }
>;

css`
  @layer compositions {
    .content-wrap {
      --_alignment-base: start;
      --_alignment-lg: var(--_alignment-base);
      --_alignment-md: var(--_alignment-lg);
      --_alignment-sm: var(--_alignment-md);
      --_alignment: var(--_alignment-base);

      display: flex;
      flex-direction: column;
      align-items: var(--_alignment);
      text-align: var(--_alignment);

      @media (width <= bkp(lg)) {
        --_alignment: var(--_alignment-lg);
      }
      @media (width <= bkp(md)) {
        --_alignment: var(--_alignment-md);
      }
      @media (width <= bkp(sm)) {
        --_alignment: var(--_alignment-sm);
      }

      > :first-child {
        margin-block-start: 0;
      }
      > :last-child {
        margin-block-end: 0;
      }
    }
  }
`;
