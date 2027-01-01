import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ElementType } from "react";
import { Image, type ImageProps } from "../media/Image";
import { Heading, type HeadingProps } from "../typography/Heading";
import { Text, type TextProps, type TextTag } from "../typography/Text";
import { Icon, type IconProps, type IconTag } from "../ui/Icon";
import { ContentWrap, type ContentWrapProps } from "./ContentWrap";
import { HStack, type HStackProps } from "./HStack";

/**
 * A bordered box for one item: a post, a service, a person. Build it from the parts below,
 * in any order. An `<article>` by default.
 *
 * @props `as`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Card>
 *   <CardImage>...</CardImage>
 *   // or <CardIcon withWrap>...</CardIcon>
 *   <CardContent>
 *     <CardText as="span">...</CardText>
 *     <CardTitle>...</CardTitle>
 *     <CardDescription>...</CardDescription>
 *   </CardContent>
 *   <CardActions>
 *     <ButtonLink to="/about">...</ButtonLink>
 *     <ButtonLink to="/learn">...</ButtonLink>
 *   </CardActions>
 * </Card>
 */
export function Card<Tag extends ElementType = "article">({
  as,
  render = true,

  className,
  children,
  ...props
}: CardProps<Tag>) {
  const As: ElementType = as ?? "article";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("card-component", className)} {...props}>
      {children}
    </As>
  );
}

export type CardProps<Tag extends ElementType = "article"> = PolymorphicProps<
  Tag,
  {
    render?: boolean;
  }
>;

/**
 * An icon at the top of the card. `withWrap` puts it in a padded box.
 *
 * @props `withWrap`, and all `Icon` props
 */
export function CardIcon({ withWrap, render = true, className, ...props }: CardIconProps) {
  if (!render) {
    return null;
  }

  if (withWrap) {
    return (
      <div className="card-icon-wrap">
        <Icon as="span" className={clsx("card-icon", className)} {...props} />
      </div>
    );
  }

  return <Icon className={clsx("card-icon", className)} {...props} />;
}

export type CardIconProps = IconProps<IconTag> & {
  /** Puts the icon in a padded box. */
  withWrap?: boolean;
};

/**
 * The card's image, with the card's rounded corners.
 *
 * @props all `Image` props
 */
export function CardImage({ className, ...props }: CardImageProps) {
  return <Image className={clsx("card-image", className)} {...props} />;
}

export type CardImageProps = ImageProps;

/**
 * Wraps the text of the card: `CardText`, `CardTitle` and `CardDescription`.
 *
 * @props all `ContentWrap` props
 */
export function CardContent<Tag extends ElementType = "div">(props: CardContentProps<Tag>) {
  // Polymorphic props can't be destructured without TypeScript losing the tag's props
  return <ContentWrap {...props} className={clsx("card-content", props.className)} />;
}

export type CardContentProps<Tag extends ElementType = "div"> = ContentWrapProps<Tag>;

/**
 * The card's heading. `as` sets the level.
 *
 * @props all `Heading` props
 */
export function CardTitle({ className, ...props }: CardTitleProps) {
  return <Heading className={clsx("card-title", className)} {...props} />;
}

export type CardTitleProps = HeadingProps;

/**
 * The paragraph under the title.
 *
 * @props all `Text` props except `as`
 */
export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <Text as="p" className={clsx("card-description", className)} {...props} />;
}

export type CardDescriptionProps = Omit<TextProps, "as">;

/**
 * Small text, for example a date or a category above the title.
 *
 * @props all `Text` props
 */
export function CardText<Tag extends TextTag = "p">(props: CardTextProps<Tag>) {
  // Polymorphic props can't be destructured without TypeScript losing the tag's props
  return <Text {...props} className={clsx("card-text", props.className)} />;
}

export type CardTextProps<Tag extends TextTag = "p"> = TextProps<Tag>;

/**
 * The buttons or links at the bottom of the card.
 *
 * @props all `HStack` props
 */
export function CardActions<Tag extends ElementType = "div">(props: CardActionsProps<Tag>) {
  // Polymorphic props can't be destructured without TypeScript losing the tag's props
  return <HStack {...props} className={clsx("card-actions", props.className)} />;
}

export type CardActionsProps<Tag extends ElementType = "div"> = HStackProps<Tag>;

css`
  @layer components {
    .card-component {
      --_alignment: start;

      position: relative;

      display: flex;
      flex-direction: column;
      align-items: var(--_alignment);
      justify-content: space-between;
      row-gap: var(--sp-4);

      padding: var(--sp-1);

      text-align: var(--_alignment);

      border: var(--border-w-1) solid var(--border-c-1);
      border-radius: var(--radius-lg);
      background-color: var(--bg-1);
      color: var(--text-1);

      .card-image {
        border-radius: inherit;
      }

      > :not(.card-image) {
        padding-block-end: var(--sp-2);
        padding-inline: var(--sp-2);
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
