---
title: Responsive Images Without an Image CDN
description: One import gives you AVIF and WebP in several sizes, a blurred placeholder and the right width and height. All at build time.
author: Ikram
date: 2026-12-09
tags: [Images, Performance]
cover:
  src: responsive-images-without-a-cdn.jpg
  alt: A camera lens lying on a wooden table in soft light
---

Images are usually the heaviest part of a page. An image CDN fixes that, but it's one more service to pay for and set up. For a site that's built ahead of time, the build can do the same work.

## One import

```tsx
import hero from "#/assets/images/hero.jpg?responsive";

<Image src={hero} alt="Our team at the office" priority />;
```

The `?responsive` query runs the image through vite-imagetools. You get back:

- the image in **AVIF and WebP**, in several widths
- a `srcset`, so phones download a small file and big screens a big one
- the **width and height**, so the page doesn't jump while it loads
- a tiny placeholder color that shows until the image arrives

## The Image component

`<Image>` takes that object and writes the `<picture>` for you. A few props cover most layouts:

| Prop       | What it does                                       |
| ---------- | -------------------------------------------------- |
| `ratio`    | Crops to a shape, like `16x9` or `4x5`             |
| `sizes`    | Tells the browser how wide the image will be shown |
| `priority` | Loads it right away, for the image at the top      |

## Images in content

Blog covers work the same way. The post says `cover: { src: my-post.jpg }`, and a small helper finds that file in `src/assets/images/blogs/` and runs it through the same pipeline. If the file is missing, the starter image shows instead, so the build never breaks over a photo.

## The cost

Builds get slower as you add images, because each one is encoded several times. The results are cached, so only new images take time.
