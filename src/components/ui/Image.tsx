import type { Radius } from "#/types";
import { styles } from "#/utils";
import type { ResponsiveImage } from "#/vite.plugins";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import { preload } from "react-dom";

const MIME: Record<string, string> = {
  avif: "image/avif",
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
};

const mimeOf = (format: string) => MIME[format] ?? `image/${format}`;

/**
 * The `<picture>` is the wrapper: it controls the shape, and the image fills it.
 * `className` and `style` go to the wrapper, all other props go to the `<img>`.
 *
 * @props `src`, `alt`, `ratio`, `fill`, `fit`, `position`, `radius`, `sizes`, `priority`, `placeholder`, `render`
 *
 * @example
 * import photo from "#/assets/images/photo.jpg?responsive";
 *
 * <Image src={photo} alt="..." ratio="4x5" sizes="(min-width: 48rem) 50vw, 100vw" />
 */
export function Image({
  src,
  alt,
  ratio,
  fill,
  fit,
  position,
  radius,
  sizes = "100vw",
  priority = false,
  placeholder = "color",
  render = true,

  loading,
  decoding,
  fetchPriority,

  className,
  style,
  ...props
}: ImageProps) {
  if (!render) {
    return null;
  }

  const best = src.sources.at(0);
  const own = src.sources.at(-1);
  const extra = src.sources.slice(0, -1);

  const showPlaceholder = placeholder !== "none" && !!src.placeholder && fit !== "contain";

  if (priority) {
    preload(src.src, {
      as: "image",
      fetchPriority: "high",
      imageSrcSet: best?.srcset,
      imageSizes: best ? sizes : undefined,
      type: best && extra.length > 0 ? mimeOf(best.format) : undefined,
    });
  }

  return (
    <picture
      className={clsx("image-wrap", className)}
      data-ratio={ratio === "auto" ? "auto" : undefined}
      data-fill={fill ? "" : undefined}
      data-placeholder={showPlaceholder ? "" : undefined}
      style={styles(
        {
          "--_ratio": ratio && ratio !== "auto" && `var(--ratio-${ratio})`,
          "--_fit": fit,
          "--_pos-x": position?.x !== undefined && `${position.x}%`,
          "--_pos-y": position?.y !== undefined && `${position.y}%`,
          "--_radius": radius && (radius === "none" ? "0rem" : `var(--radius-${radius})`),
          "--_placeholder": showPlaceholder && placeholder === "blur" && src.placeholder,
        },
        style,
      )}>
      {extra.map(({ format, srcset }) => (
        <source key={format} type={mimeOf(format)} srcSet={srcset} sizes={sizes} />
      ))}
      <img
        className="image"
        src={src.src}
        alt={alt}
        srcSet={own?.srcset}
        sizes={own ? sizes : undefined}
        width={src.width}
        height={src.height}
        loading={loading ?? (priority ? "eager" : "lazy")}
        decoding={decoding ?? (priority ? "auto" : "async")}
        fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
        {...props}
      />
    </picture>
  );
}

export type ImageProps = Omit<
  ComponentPropsWithRef<"img">,
  "src" | "srcSet" | "width" | "height" | "alt" | "placeholder"
> & {
  /** An image imported with `?responsive`. */
  src: ResponsiveImage;
  /** Required. Use alt="" only for purely decorative images. */
  alt: string;

  /** `cover` crops the image to fill the shape, `contain` shows all of it. Default: `cover` */
  fit?: "cover" | "contain";
  /** The part to keep in view when cropped, in percent. `{ y: 0 }` keeps the top. Default: 50, 50 */
  position?: { x?: number; y?: number };
  /** Default: `md`, or `none` with `fill` */
  radius?: Radius;

  /**
   * The width the image is shown at, so the browser downloads the right file.
   * Default: `100vw (full width)`. Set it for anything narrower,
   *
   * @example
   *
   * "(min-width: 48rem) 50vw, 100vw".
   */
  sizes?: string;
  /** Load now, at high priority, and preload it in <head>. Use for the main above-the-fold image only. */
  priority?: boolean;
  /** Shown only while a slow image loads: a blurred preview, a plain color, or nothing. Default: `blur` */
  placeholder?: "color" | "blur" | "none";
  render?: boolean;
} & (RatioProps | FillProps);

type RatioProps = {
  /** The shape. `auto` keeps the image's own shape. Default: `16x9` */
  ratio?: "auto" | "2_39x1" | "2x1" | "16x9" | "3x2" | "5x4" | "1x1" | "4x5" | "2x3";
  fill?: false;
};

type FillProps = {
  /** Cover the whole parent, which needs `position: relative`. For backgrounds and cards. */
  fill: true;
  ratio?: never;
};

css`
  @layer compositions {
    .image-wrap {
      --_ratio: var(--ratio-16x9);
      --_fit: cover;
      --_pos-x: 50%;
      --_pos-y: 50%;
      --_radius: var(--radius-md);
      --_placeholder: none;

      position: relative;

      display: block;

      inline-size: 100%;
      aspect-ratio: var(--_ratio);
      overflow: clip;

      border-radius: var(--_radius);

      &[data-placeholder]::before {
        position: absolute;
        inset: 0;

        background: var(--bg-skeleton) var(--_placeholder) var(--_pos-x) var(--_pos-y) / cover
          no-repeat;

        animation:
          image-placeholder 200ms ease 200ms both,
          image-placeholder-pulse 1s ease-in-out 400ms 20 alternate;

        content: "";

        @media (prefers-reduced-motion: reduce) {
          animation: image-placeholder 200ms ease 200ms both;
        }
      }

      &[data-ratio="auto"] {
        aspect-ratio: auto;

        > .image {
          position: relative;
          block-size: auto;
        }
      }

      &[data-fill] {
        --_radius: 0rem;

        position: absolute;
        inset: 0;
        block-size: 100%;
        aspect-ratio: auto;
      }
    }

    .image {
      position: absolute;
      inset: 0;

      inline-size: 100%;
      block-size: 100%;

      object-fit: var(--_fit);
      object-position: var(--_pos-x) var(--_pos-y);
    }

    @keyframes image-placeholder {
      from {
        opacity: 0;
      }
    }

    @keyframes image-placeholder-pulse {
      to {
        opacity: 0.4;
      }
    }
  }
`;
