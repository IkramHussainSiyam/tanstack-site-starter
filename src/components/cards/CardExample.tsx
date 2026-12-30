import type { LinkProps } from "@tanstack/react-router";
import type { ImageProps } from "../media/Image";
import {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardImage,
  CardTitle,
} from "../structure/Card";
import { HStack } from "../structure/HStack";
import { Badge } from "../ui/Badge";
import { ButtonIcon, ButtonLink } from "../ui/Button";

/**
 * Hidden from screen readers. For an card-only button or link, add `aria-label` to that button or link.
 *
 * @props `variant`, `as`, `render`
 */
export default function CardExample({
  imageProps,
  tags,
  title,
  description,
  buttonText,
  buttonLink,
}: Props) {
  return (
    <Card>
      <CardImage {...imageProps} />
      <HStack as="ul" variant="base">
        {tags.map((tag) => (
          <Badge key={tag} as="li" variant="primary">
            {tag}
          </Badge>
        ))}
      </HStack>

      <CardContent>
        <CardTitle as="h2" textStyle="h4" maxWidth="none" margin="1">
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

type Props = {
  imageProps: ImageProps;
  tags: string[];
  title: string;
  description: string;
  buttonText: string;
  buttonLink: LinkProps["to"];
};
