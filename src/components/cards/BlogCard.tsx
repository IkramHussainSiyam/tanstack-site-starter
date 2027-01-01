import { formatDate } from "#/utils";
import type { ResponsiveImage } from "#/vite.plugins";
import { Link } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardImage,
  CardText,
  CardTitle,
} from "../structure/Card";
import { HStack } from "../structure/HStack";
import { Badge } from "../ui/Badge";

/**
 * A post in the blog list. The whole card is clickable: the title's link stretches over it,
 * so screen readers hear one link, not one per part.
 *
 * @props `slug`, `title`, `description`, `date`, `readingTime`, `tags`, `cover`, `coverAlt`, `render`
 */
export function BlogCard({
  slug,
  title,
  description,
  date,
  readingTime,
  tags,
  cover,
  coverAlt,
  render = true,
}: BlogCardProps) {
  if (!render) {
    return null;
  }

  return (
    <Card className="blog-card-component">
      <CardImage
        src={cover}
        alt={coverAlt}
        ratio="3x2"
        sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
      />

      <CardContent>
        <CardText as="p" textStyle="sm" margin="2" maxWidth="none" className="text-color-2">
          <time dateTime={date}>{formatDate(date)}</time> · {readingTime} min read
        </CardText>

        <CardTitle as="h2" textStyle="h5" maxWidth="none" margin="2">
          <Link
            to="/blogs/$blogSlug"
            params={{ blogSlug: slug }}
            className="blog-card-link line-clamp-1">
            {title}
          </Link>
        </CardTitle>

        <CardDescription
          textStyle="md"
          maxWidth="none"
          margin="none"
          className="text-color-2 line-clamp-2">
          {description}
        </CardDescription>
      </CardContent>

      {tags.length > 0 && (
        <HStack as="ul" variant="button-wrap" margin="auto" aria-label="Tags">
          {tags.map((tag) => (
            <Badge key={tag} as="li" variant="secondary">
              {tag}
            </Badge>
          ))}
        </HStack>
      )}
    </Card>
  );
}

export type BlogCardProps = {
  slug: string;
  title: string;
  description: string;
  /** `YYYY-MM-DD` */
  date: string;
  /** Minutes */
  readingTime: number;
  tags: string[];
  cover: ResponsiveImage;
  coverAlt: string;
  render?: boolean;
};

css`
  @layer components {
    .blog-card-component {
      justify-content: flex-start;
      transition: border-color 200ms ease;

      .image {
        transition: scale 400ms var(--power2-out);
      }

      @media (hover: hover) {
        &:hover {
          .image {
            scale: 1.1;
          }
        }
      }
    }

    .blog-card-link {
      /* The link covers the whole card */
      &::after {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        content: "";
      }

      &:focus-visible {
        outline: none;
      }
    }

    .blog-card-component:has(.blog-card-link:focus-visible) {
      outline: var(--focus-width) var(--focus-style) var(--text-1);
      outline-offset: calc(var(--focus-offset) * 1.75);
    }
  }
`;
