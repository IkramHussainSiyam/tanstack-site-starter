import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ComponentPropsWithRef, ElementType } from "react";
import { Image, type ImageProps } from "../media/Image";
import { type HeadingProps, type HeadingTag } from "../typography/Heading";

/**
 * @props `variant`, `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Avatar>
 *   <AvatarImage>...</AvatarImage>
 *   <AvatarContent>
 *     <AvatarTitle>...</AvatarTitle>
 *     <AvatarDescription>...</AvatarDescription>
 *   </AvatarContent>
 * </Avatar>
 */
export function Avatar<Tag extends ElementType = "div">({
  variant,
  as,
  render = true,

  className,
  children,
  ...rest
}: AvatarProps<Tag>) {
  const As = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("avatar-component", className)} data-variant={variant} {...rest}>
      {children}
    </As>
  );
}

css`
  @layer components {
    .avatar-component {
      --_col-gap: var(--sp-3);

      display: flex;
      align-items: end;
      column-gap: var(--_col-gap);

      .avatar-image {
        --_radius: var(--radius-sm);
        flex: 1;
        max-inline-size: 6rem;
        aspect-ratio: var(--ratio-1x1);
        border-radius: var(--_radius);
      }

      .avatar-content {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;

        margin-block-end: 0.25rem;
        inline-size: 100%;
        max-inline-size: 24ch;

        .avatar-title {
          font-weight: var(--fw-primary-semibold);
          line-height: 100%;
        }
        .avatar-description {
          font-size: var(--ts-sm-fs);
          line-height: 100%;
          color: var(--text-2);
        }
      }

      &[data-variant="small"],
      &[data-variant="small-center"] {
        .avatar-image {
          max-inline-size: 4.5rem;
          --_radius: 0.75rem;
        }

        .avatar-title {
          font-size: var(--ts-sm-fs);
        }
      }

      &[data-variant="small-center"] {
        align-items: center;

        .avatar-content {
          margin-block-end: 0;
          margin-block-start: 0.25rem;
        }
      }
    }
  }
`;

export type AvatarProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    variant?: "default" | "small" | "small-center";
    render?: boolean;
  }
>;

export function AvatarImage({ className, ...rest }: ImageProps) {
  return <Image className={clsx("avatar-image", className)} {...rest} />;
}

export function AvatarContent({ className, ...rest }: ComponentPropsWithRef<"hgroup">) {
  return <hgroup className={clsx("avatar-content", className)} {...rest} />;
}

export function AvatarTitle<Tag extends HeadingTag>({
  as,
  className,
  ...rest
}: Omit<HeadingProps<Tag>, "textStyle" | "maxWidth" | "margin" | "highlightBold">) {
  const As: ElementType = as;

  return <As className={clsx("avatar-title", className)} {...rest} />;
}

export function AvatarDescription({ className, ...rest }: ComponentPropsWithRef<"p">) {
  return <p className={clsx("avatar-description", className)} {...rest} />;
}
