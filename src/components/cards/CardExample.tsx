import type { LinkProps } from "@tanstack/react-router";
import {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardImage,
  CardTitle,
} from "../structure/Card";
import { HStack } from "../structure/HStack";
import type { HeadingTag } from "../typography/Heading";
import { Badge } from "../ui/Badge";
import { ButtonIcon, ButtonLink } from "../ui/Button";
import type { ImageProps } from "../ui/Image";

/**
 * An example of a finished card built from the `Card` parts: image, tags, title, text and a link.
 * Copy it as a starting point for your own cards.
 *
 * @props `imageProps`, `tags`, `title`, `description`, `buttonText`, `buttonLink`, `render`
 */
export function CardExample({
  imageProps,
  tags,
  title,
  titleTag = "h2",
  description,
  buttonText,
  buttonLink,
  render = true,
}: CardExampleProps) {
  if (!render) {
    return null;
  }

  return (
    <Card>
      <CardImage {...imageProps} />
      <HStack as="ul">
        {tags.map((tag) => (
          <Badge key={tag} as="li" variant="primary">
            {tag}
          </Badge>
        ))}
      </HStack>

      <CardContent>
        <CardTitle as={titleTag} textStyle="h4" maxWidth="none" margin="1">
          {title}
        </CardTitle>
        <CardDescription className="text-color-2" textStyle="md" maxWidth="none" margin="none">
          {description}
        </CardDescription>
      </CardContent>

      <CardActions variant="button-wrap">
        <ButtonLink to={buttonLink} variant="link">
          {buttonText} <ButtonIcon />
        </ButtonLink>
      </CardActions>
    </Card>
  );
}

export type CardExampleProps = {
  imageProps: ImageProps;
  tags: string[];
  title: string;
  titleTag?: HeadingTag;
  description: string;
  buttonText: string;
  buttonLink: LinkProps["to"];
  render?: boolean;
};
