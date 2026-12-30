import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ElementType } from "react";
import { Image, type ImageProps } from "../media/Image";
import { Heading, type HeadingProps } from "../typography/Heading";
import { Text, type TextProps } from "../typography/Text";
import { Icon, type IconProps } from "../ui/Icon";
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
  ...rest
}: CardProps<Tag>) {
  const As: ElementType = as ?? "article";

  if (!render) {
    return null;
  }

  return (
    <As className={clsx("card-component", className)} data-variant={variant} {...rest}>
      {children}
    </As>
  );
}

css`
  @layer components {
    .card-component {
      --_alignment: start;

      display: flex;
      flex-direction: column;
      justify-content: space-between;
      row-gap: var(--sp-4);

      align-items: var(--_alignment);
      text-align: var(--_alignment);

      padding: var(--sp-1);
      background-color: var(--bg-1);
      color: var(--text-1);
      border-radius: var(--radius-lg);
      border: var(--border-w-1) solid var(--border-c-1);

      position: relative;

      .card-image {
        border-radius: inherit;
      }

      > :not(.card-image) {
        padding-inline: var(--sp-2);
        padding-block-end: var(--sp-2);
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

export function CardIcon({ withWrap, className, ...rest }: IconProps & { withWrap?: boolean }) {
  if (withWrap) {
    return (
      <div className="card-icon-wrap">
        <Icon as="span" className={clsx("card-icon", className)} {...rest} />
      </div>
    );
  }

  return <Icon className={clsx("card-icon", className)} {...rest} />;
}
export function CardImage({ className, ...rest }: ImageProps) {
  return <Image className={clsx("card-image", className)} {...rest} />;
}

export function CardContent({ as, className, ...rest }: ContentWrapProps) {
  return <ContentWrap as={as} className={clsx("card-content", className)} {...rest} />;
}

export function CardTitle({ as, className, ...rest }: HeadingProps) {
  return <Heading as={as} className={clsx("card-title", className)} {...rest} />;
}

export function CardDescription({ className, ...rest }: Omit<TextProps, "as">) {
  return <Text as={"p"} className={clsx("card-description", className)} {...rest} />;
}

export function CardText({ as, className, ...rest }: TextProps) {
  return <Text as={as} {...rest} />;
}

export function CardActions({ as, className, ...rest }: HStackProps) {
  return <HStack as={as} className={clsx("card-actions", className)} {...rest} />;
}
