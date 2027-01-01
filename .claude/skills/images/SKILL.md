---
name: images
description: Add images to this TanStack site starter - where to put the files, the ?responsive import, the <Image> component and its props (priority, sizes, ratio, fill, fit, radius), background images, social images, logos, SVGs and blog covers. Use it whenever a page or component needs a photo, hero image, background, card image, avatar, logo or icon file, or when images load slowly, look blurry, shift the layout or are too big.
---

# Images

Images are resized and compressed at build time. Import them with `?responsive` and render them
with `<Image>`. The build writes WebP files at several widths, a `srcset`, `width` and `height`,
lazy loading and a placeholder.

## Add an image

1. Put the original in `src/assets/images/`, at the best quality you have. Not in `public/`: files there are never processed.
2. Import it and render it:

```tsx
import hero from "#/assets/images/hero.jpg?responsive";
import { Image } from "#/components/ui/Image";

<Image src={hero} alt="Two people walking on a beach at sunset" priority />;
```

`alt` is required. Describe what the image shows. Use `alt=""` only for decorative images.

## Which props

| Image                                 | Props                                                                       |
| ------------------------------------- | --------------------------------------------------------------------------- |
| The main image at the top of the page | `priority` (only one per page)                                              |
| Full-width image further down         | nothing                                                                     |
| In a column, card or grid             | `sizes="(min-width: 48rem) 50vw, 100vw"` (how wide it's shown)              |
| Fixed small size (avatar, logo)       | `sizes="4rem"`                                                              |
| Logo or transparent PNG               | `ratio="auto" radius="none"`                                                |
| Background of a section               | `fill`, inside `Section`'s `backgroundSlot`, with `Overlay` for text on top |

Shape and crop:

- `ratio`: `"16x9"` (default), `"2_39x1"`, `"2x1"`, `"3x2"`, `"5x4"`, `"1x1"`, `"4x5"`, `"2x3"`, or `"auto"` for the image's own shape.
- `fill`: covers the parent, which needs `position: relative`.
- `fit`: `"cover"` (default, crops) or `"contain"`.
- `position={{ y: 0 }}`: the part to keep when cropping, in percent.
- `radius`: `"none"`, `"sm"`, `"md"` (default), `"lg"`, `"round"`.
- `placeholder`: `"color"` (default), `"blur"` or `"none"`.

Background example:

```tsx
<Section
  theme="dark"
  backgroundSlot={
    <>
      <Image src={photo} alt="" fill />
      <Overlay variant="gradient" />
    </>
  }>
  ...
</Section>
```

## Import options

Options go in the import path, with `responsive` last:

| Import                                 | Result                                           |
| -------------------------------------- | ------------------------------------------------ |
| `hero.jpg?responsive`                  | WebP at 640, 960, 1280 and 1920 px               |
| `hero.jpg?format=avif;webp&responsive` | AVIF with a WebP fallback. For large hero photos |
| `hero.jpg?w=400;800&responsive`        | Only these widths                                |
| `hero.jpg?quality=60&responsive`       | Smaller files                                    |

The project defaults are in `responsiveImages()` in `src/vite.plugins.ts`.

## Other files

- **SVG** (icons, logos): import it without `?responsive` and use a plain `<img>`, or inline it as a component. Icons come from `react-icons` inside `<Icon>`.
- **Social images** (`og:image`): put them in `public/` and pass the path to `seo({ image })`.
- **Blog covers**: put them in `src/assets/images/blogs/` and set `cover.src` in the post. See the `content` skill.
- **Animated GIFs**: use a muted, looping `<video>` instead.
- **Images in CSS** (`background-image: url(...)`): use `Image` with `fill` instead, so they're optimized.

## Good to know

- In `pnpm dev` each image is made the first time it's requested, so it loads slowly once. Judge loading with `pnpm build && pnpm preview`.
- Processed images are cached in `node_modules/.cache/imagetools`. Delete the folder if an image looks stale.
