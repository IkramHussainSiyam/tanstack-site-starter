import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ComponentPropsWithRef, ElementType } from "react";
import { Image, type ImageProps } from "../media/Image";
import type { HeadingTag } from "../typography/Heading";

/**
 * A person: photo, name and a short description side by side. For testimonials, authors and team
 * members.
 *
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
  const As: ElementType = as ?? "div";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("avatar-component", className)} data-variant={variant} {...props}>
      {children}
    </As>
  );
}

export type AvatarProps<Tag extends ElementType = "div"> = PolymorphicProps<
  Tag,
  {
    variant?: "default" | "small" | "small-center";
    render?: boolean;
  }
>;

/**
 * The photo, square with rounded corners.
 *
 * @props all `Image` props
 */
export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return <Image className={clsx("avatar-image", className)} {...props} />;
}

export type AvatarImageProps = ImageProps;

/**
 * Groups the name and the description next to the photo (an `<hgroup>`).
 *
 * @props `render`
 */
export function AvatarContent({ render = true, className, ...props }: AvatarContentProps) {
  if (!render) {
    return null;
  }

  return <hgroup className={clsx("avatar-content", className)} {...props} />;
}

export type AvatarContentProps = ComponentPropsWithRef<"hgroup"> & {
  render?: boolean;
};

/**
 * The person's name. `as` sets the heading level.
 *
 * @props `as`, `render`
 */
export function AvatarTitle({ as: As, render = true, className, ...props }: AvatarTitleProps) {
  if (!render) {
    return null;
  }

  return <As className={clsx("avatar-title", className)} {...props} />;
}

export type AvatarTitleProps = ComponentPropsWithRef<"h2"> & {
  as: HeadingTag;
  render?: boolean;
};

/**
 * A short line under the name, for example the person's role.
 *
 * @props `render`
 */
export function AvatarDescription({ render = true, className, ...props }: AvatarDescriptionProps) {
  if (!render) {
    return null;
  }

  return <p className={clsx("avatar-description", className)} {...props} />;
}

export type AvatarDescriptionProps = ComponentPropsWithRef<"p"> & {
  render?: boolean;
};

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
        row-gap: var(--sp-1);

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
          --_radius: var(--radius-sm);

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
