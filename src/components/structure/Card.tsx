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
 * Hidden from screen readers. For an card-only button or link, add `aria-label` to that button or link.
 *
 * @props `variant`, `as`, `render`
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
  variant,
  as,
  render = true,

  className,
  style,
  children,
  ...props
}: CardProps<Tag>) {
  const As: ElementType = as ?? "article";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("card-component", className)} data-variant={variant} {...props}>
      {children}
    </As>
  );
}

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

type CardProps<Tag extends ElementType = "article"> = PolymorphicProps<
  Tag,
  {
    variant?: "base";
    render?: boolean;
  }
>;

export function CardIcon({
  withWrap,
  className,
  ...props
}: IconProps<IconTag> & { withWrap?: boolean }) {
  if (withWrap) {
    return (
      <div className="card-icon-wrap">
        <Icon as="span" className={clsx("card-icon", className)} {...props} />
      </div>
    );
  }

  return <Icon className={clsx("card-icon", className)} {...props} />;
}

export function CardImage(props: ImageProps) {
  return <Image {...props} className={clsx("card-image", props.className)} />;
}

export function CardContent<Tag extends ElementType = "div">(props: ContentWrapProps<Tag>) {
  return <ContentWrap {...props} className={clsx("card-content", props.className)} />;
}

export function CardTitle(props: HeadingProps) {
  return <Heading {...props} className={clsx("card-title", props.className)} />;
}

export function CardDescription(props: Omit<TextProps, "as">) {
  return <Text as="p" {...props} className={clsx("card-description", props.className)} />;
}

export function CardText<Tag extends TextTag = "p">(props: TextProps<Tag>) {
  return <Text {...props} className={clsx("card-text", props.className)} />;
}

export function CardActions<Tag extends ElementType = "div">(props: HStackProps<Tag>) {
  return <HStack {...props} className={clsx("card-actions", props.className)} />;
}
