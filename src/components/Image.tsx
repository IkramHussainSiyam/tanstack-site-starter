import type { ComponentProps } from "react";
import { preload } from "react-dom";
import type { ResponsiveImage } from "../vite.plugins";

const MIME: Record<string, string> = {
  avif: "image/avif",
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
};

const mimeOf = (format: string) => MIME[format] ?? `image/${format}`;

type ImageProps = Omit<ComponentProps<"img">, "src" | "srcSet" | "width" | "height" | "alt"> & {
  /** An image imported with `?responsive`. */
  src: ResponsiveImage;
  /** Required. Use alt="" only for purely decorative images. */
  alt: string;
  /**
   * The width the image is shown at, so the browser downloads the right file.
   * Default: 100vw (full width). Set it for anything narrower, e.g. "(min-width: 48rem) 50vw, 100vw".
   */
  sizes?: string;
  /** Load now, at high priority, and preload it in <head>. Use for the main above-the-fold image only. */
  priority?: boolean;
  /** Show the blurred preview while loading. Default: true */
  placeholder?: boolean;
};

export default function Image({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  placeholder = true,
  loading,
  decoding,
  fetchPriority,
  className,
  style,
  ...rest
}: ImageProps) {
  const best = src.sources.at(0);
  const own = src.sources.at(-1);
  const extra = src.sources.slice(0, -1);

  if (priority) {
    // Preload the best format; with `type`, browsers that cannot decode it skip the preload.
    preload(src.src, {
      as: "image",
      fetchPriority: "high",
      imageSrcSet: best?.srcset,
      imageSizes: best ? sizes : undefined,
      type: best && extra.length > 0 ? mimeOf(best.format) : undefined,
    });
  }

  const img = (
    <img
      className={className ? `image ${className}` : "image"}
      src={src.src}
      alt={alt}
      srcSet={own?.srcset}
      sizes={own ? sizes : undefined}
      width={src.width}
      height={src.height}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding={decoding ?? (priority ? "auto" : "async")}
      fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
      style={
        placeholder && src.placeholder ? { backgroundImage: src.placeholder, ...style } : style
      }
      {...rest}
    />
  );

  if (extra.length === 0) return img;

  return (
    <picture className="image-picture">
      {extra.map(({ format, srcset }) => (
        <source key={format} type={mimeOf(format)} srcSet={srcset} sizes={sizes} />
      ))}
      {img}
    </picture>
  );
}

css`
  @layer components {
    .image-picture {
      display: contents;
    }

    .image {
      /* width/height attributes reserve the space (no layout shift); this keeps the ratio when scaled */
      max-inline-size: 100%;
      block-size: auto;

      /* The blurred placeholder sits behind the image and is covered once it paints. It follows
         object-fit / object-position, so it lines up with cropped images too. */
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }
  }
`;
