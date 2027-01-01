import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ComponentPropsWithRef, ElementType } from "react";
import { Image, type ImageProps } from "../media/Image";
import type { HeadingTag } from "../typography/Heading";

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
  ...props
}: AvatarProps<Tag>) {
  const As = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("avatar-component", className)} data-variant={variant} {...props}>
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

        inline-size: 100%;
        max-inline-size: 24ch;
        margin-block-end: 0.25rem;

        .avatar-title {
          font-weight: var(--fw-semibold);
          line-height: 100%;
        }
        .avatar-description {
          font-size: var(--text-sm-fs);
          line-height: 100%;
          color: var(--text-2);
        }
      }

      &[data-variant="small"],
      &[data-variant="small-center"] {
        .avatar-image {
          --_radius: 0.75rem;
          max-inline-size: 4.5rem;
        }

        .avatar-title {
          font-size: var(--text-sm-fs);
        }
      }

      &[data-variant="small-center"] {
        align-items: center;

        .avatar-content {
          margin-block-start: 0.25rem;
          margin-block-end: 0;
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

export function AvatarImage(props: ImageProps) {
  return <Image {...props} className={clsx("avatar-image", props.className)} />;
}

export function AvatarContent(props: ComponentPropsWithRef<"hgroup">) {
  return <hgroup {...props} className={clsx("avatar-content", props.className)} />;
}

export function AvatarTitle({
  as: As,
  className,
  ...props
}: ComponentPropsWithRef<"h2"> & { as: HeadingTag }) {
  return <As className={clsx("avatar-title", className)} {...props} />;
}

export function AvatarDescription(props: ComponentPropsWithRef<"p">) {
  return <p {...props} className={clsx("avatar-description", props.className)} />;
}
