import type { Ease, ScreenSizes, Space } from "#/types";
import { durationValue, easeValue, spaceValue, styles } from "#/utils";
import { useHotkey } from "@tanstack/react-hotkeys";
import clsx from "clsx";
import type { ComponentPropsWithRef, PointerEvent, ReactNode, RefObject } from "react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { Icon } from "../ui/Icon";

/**
 * Two effects:
 * - `slide` is native scroll snapping. Phones swipe it with normal scrolling, and it works
 *   before React loads. Arrows, dots and arrow keys glide to the next stop with GSAP, which
 *   loads on the first click and follows `duration` and `ease`.
 * - `fade` stacks the slides and crossfades them with CSS. Phones swipe left or right.
 *
 * Arrow keys work while focus is inside the slider. Visitors who ask for reduced motion get
 * instant moves and no autoplay.
 *
 * @props `effect`, `slidesPerView`, `loop`, `autoplay`, `duration`, `ease`, `rowGap`, `colGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Slider aria-label="Projects" slidesPerView={{ base: 3.5, lg: 2.5, sm: 1.2 }}>
 *   <SliderTrack>
 *     <SliderSlide>...</SliderSlide>
 *   </SliderTrack>
 *   <HStack>
 *     <SliderPrev />
 *     <SliderDots />
 *     <SliderNext />
 *   </HStack>
 * </Slider>
 */
export function Slider({
  effect = "slide",
  slidesPerView,
  loop = false,
  autoplay,
  duration = 600,
  ease = "power3-out",
  rowGap,
  colGap,
  render = true,

  className,
  style,
  children,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: SliderProps) {
  const trackId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState<number[]>([0]);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const count = stops.length;
  const wraps = loop || Boolean(autoplay);
  const canPrev = wraps || index > 0;
  const canNext = wraps || index < count - 1;

  // Where the slider can stop. Slide: one scroll position per slide, never past the end.
  // Fade: one per slide.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function measure() {
      if (!track) return;
      const slides = Array.from(track.children) as HTMLElement[];

      if (effect === "fade") {
        setStops(slides.map((_, i) => i));
      } else {
        const max = track.scrollWidth - track.clientWidth;
        const first = slides[0]?.offsetLeft ?? 0;
        const positions = slides.map((slide) => Math.min(slide.offsetLeft - first, max));
        setStops(positions.filter((p, i) => i === 0 || p - positions[i - 1] > 1));
      }
      setReady(true);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [effect, children]);

  // Slide: the active stop follows the scroll position, however it was scrolled
  useEffect(() => {
    const track = trackRef.current;
    if (!track || effect !== "slide") return;

    function handleScroll() {
      if (!track) return;
      const nearest = stops.reduce(
        (best, stop, i) =>
          Math.abs(stop - track.scrollLeft) < Math.abs(stops[best] - track.scrollLeft) ? i : best,
        0,
      );
      setIndex(nearest);
    }

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, [effect, stops]);

  // Marks the active slide, for styles and for the fade effect
  useEffect(() => {
    const slides = Array.from(trackRef.current?.children ?? []) as HTMLElement[];
    slides.forEach((slide, i) => {
      const active = effect === "fade" ? i === index : slides.length > 0 && i === slideAt(index);
      slide.toggleAttribute("data-active", active);
      if (effect === "fade") slide.inert = !active;
    });

    function slideAt(stop: number) {
      // With several slides per view, the active stop is the slide lined up at the start
      return Math.min(stop, slides.length - 1);
    }
  }, [effect, index, stops]);

  function goTo(target: number) {
    const next = wraps ? (target + count) % count : Math.max(0, Math.min(target, count - 1));

    if (effect === "fade") {
      setIndex(next);
      return;
    }

    const track = trackRef.current;
    if (!track) return;
    void scrollTrack(track, stops[next] ?? 0, duration, ease);
  }

  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  // Arrow keys, only while focus is inside this slider
  useHotkey("ArrowLeft", prev, { target: rootRef });
  useHotkey("ArrowRight", next, { target: rootRef });

  // Autoplay pauses while the pointer or focus is inside
  useEffect(() => {
    if (!autoplay || paused || count < 2 || prefersReducedMotion()) return;
    const timer = setInterval(() => goTo(index + 1), autoplay);
    return () => clearInterval(timer);
  });

  if (!render) {
    return null;
  }

  return (
    <SliderContext
      value={{ trackId, trackRef, effect, index, count, canPrev, canNext, goTo, prev, next }}>
      <section
        ref={rootRef}
        aria-roledescription="carousel"
        className={clsx("slider-component", className)}
        data-effect={effect}
        data-ready={ready ? "" : undefined}
        style={styles(
          {
            "--_spv-base": slidesPerView?.base,
            "--_spv-lg": slidesPerView?.lg,
            "--_spv-md": slidesPerView?.md,
            "--_spv-sm": slidesPerView?.sm,
            "--_duration": durationValue(duration),
            "--_ease": easeValue(ease),
            "--_row-gap": spaceValue(rowGap),
            "--_col-gap": spaceValue(colGap),
          },
          style,
        )}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          setPaused(true);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          setPaused(false);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          setPaused(true);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
        {...props}>
        {children}
      </section>
    </SliderContext>
  );
}

export type SliderProps = ComponentPropsWithRef<"section"> & {
  /** `slide` (default) scrolls and snaps; `fade` crossfades stacked slides. */
  effect?: "slide" | "fade";
  /** Slides visible at once, per screen size. Fractions show part of the next one. Slide only. */
  slidesPerView?: ScreenSizes<number>;
  /** After the last slide comes the first, and the other way round. */
  loop?: boolean;
  /** Milliseconds between slides. Loops, and pauses while the pointer or focus is inside. */
  autoplay?: number;
  /** How long a move takes, in milliseconds. Default: 600 */
  duration?: number;
  /** An easing token from base.css. Default: `power3-out` */
  ease?: Ease;
  /** Space between the track and the controls. */
  rowGap?: Space;
  /** Space between slides. */
  colGap?: Space;
  render?: boolean;
  children: ReactNode;
};

const SliderContext = createContext<SliderContextValue | null>(null);

type SliderContextValue = {
  trackId: string;
  trackRef: RefObject<HTMLDivElement | null>;
  effect: "slide" | "fade";
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  goTo: (index: number) => void;
  prev: () => void;
  next: () => void;
};

function useSlider() {
  const context = useContext(SliderContext);
  if (!context) throw new Error("Slider parts must be inside <Slider>.");
  return context;
}

// -----------------------------
//  Slider Track and Slider Slide
// -----------------------------

/**
 * Holds the slides. Keyboard users can focus it and scroll it with the arrow keys.
 *
 * @props `render`
 */
export function SliderTrack({
  render = true,

  className,
  onPointerDown,
  onPointerUp,
  ...props
}: SliderTrackProps) {
  const { trackId, trackRef, effect, prev, next } = useSlider();
  const startX = useRef<number | null>(null);

  // Fade has nothing to scroll, so a touch swipe moves it instead
  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event);
    if (effect === "fade" && event.pointerType !== "mouse") startX.current = event.clientX;
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    onPointerUp?.(event);
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) < 40) return;
    if (distance < 0) next();
    else prev();
  }

  if (!render) {
    return null;
  }

  return (
    <div
      ref={trackRef}
      id={trackId}
      // A scrollable area must be reachable with Tab, so keyboard users can scroll it
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className={clsx("slider-track", className)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => (startX.current = null)}
      {...props}
    />
  );
}

export type SliderTrackProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

/**
 * One slide. Put anything inside.
 *
 * @props `render`
 */
export function SliderSlide({
  render = true,

  className,
  ...props
}: SliderSlideProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={clsx("slider-slide", className)}
      {...props}
    />
  );
}

export type SliderSlideProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

// -----------------------------
//  Slider Prev, Slider Next and Slider Dots
// -----------------------------

/**
 * Round arrow button. `children` replace the icon. Disabled at the start, unless `loop`.
 *
 * @props `render`
 */
export function SliderPrev({
  render = true,

  className,
  children,
  onClick,
  ...props
}: SliderPrevProps) {
  const { trackId, canPrev, prev } = useSlider();

  if (!render) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Previous slide"
      aria-controls={trackId}
      disabled={!canPrev}
      className={clsx("slider-arrow", className)}
      onClick={(event) => {
        onClick?.(event);
        prev();
      }}
      {...props}>
      {children ?? (
        <Icon size={1.25}>
          <LuArrowLeft />
        </Icon>
      )}
    </button>
  );
}

export type SliderPrevProps = ComponentPropsWithRef<"button"> & {
  render?: boolean;
};

/**
 * Round arrow button. `children` replace the icon. Disabled at the end, unless `loop`.
 *
 * @props `render`
 */
export function SliderNext({
  render = true,

  className,
  children,
  onClick,
  ...props
}: SliderNextProps) {
  const { trackId, canNext, next } = useSlider();

  if (!render) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Next slide"
      aria-controls={trackId}
      disabled={!canNext}
      className={clsx("slider-arrow", className)}
      onClick={(event) => {
        onClick?.(event);
        next();
      }}
      {...props}>
      {children ?? (
        <Icon size={1.25}>
          <LuArrowRight />
        </Icon>
      )}
    </button>
  );
}

export type SliderNextProps = ComponentPropsWithRef<"button"> & {
  render?: boolean;
};

/**
 * One dot per stop. With several slides per view there are fewer stops than slides.
 *
 * @props `render`
 */
export function SliderDots({
  render = true,

  className,
  ...props
}: SliderDotsProps) {
  const { trackId, index, count, goTo } = useSlider();

  if (!render) {
    return null;
  }

  return (
    <div className={clsx("slider-dots", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          aria-controls={trackId}
          aria-current={i === index ? "true" : undefined}
          className="slider-dot"
          onClick={() => goTo(i)}
        />
      ))}
    </div>
  );
}

export type SliderDotsProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

/** Glides the track to `left` with GSAP. Loaded on first use, so pages without a click don't pay for it. */
async function scrollTrack(track: HTMLElement, left: number, duration: number, ease: Ease) {
  if (prefersReducedMotion()) {
    track.scrollTo({ left, behavior: "instant" });
    return;
  }

  const [{ gsap }, { ScrollToPlugin }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollToPlugin"),
  ]);
  gsap.registerPlugin(ScrollToPlugin);

  // Snapping fights the tween on every frame, so it's off until the tween ends
  const restoreSnap = () => track.style.removeProperty("scroll-snap-type");
  track.style.scrollSnapType = "none";

  gsap.to(track, {
    scrollTo: { x: left, autoKill: true, onAutoKill: restoreSnap },
    duration: duration / 1000,
    // The base.css tokens use GSAP's names: "power3-out" is "power3.out"
    ease:
      ease === "linear" ? "none" : ease.replace("-in-out", ".inOut").replace(/-(in|out)$/, ".$1"),
    overwrite: true,
    onComplete: restoreSnap,
  });
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

css`
  @layer components {
    .slider-component {
      --_duration: 600ms;
      --_ease: var(--power3-out);
      --_time: var(--_duration);
      --_row-gap: var(--sp-5);
      --_col-gap: var(--sp-4);

      /* slidesPerView: each size falls back to the next bigger one, like Grid's colCount */
      --_spv-base: 1;
      --_spv-lg: var(--_spv-base);
      --_spv-md: var(--_spv-lg);
      --_spv-sm: var(--_spv-md);
      --_spv: var(--_spv-base);

      display: grid;
      grid-template-columns: minmax(0, 1fr);
      row-gap: var(--_row-gap);

      @media (width <= bkp(lg)) {
        --_spv: var(--_spv-lg);
      }
      @media (width <= bkp(md)) {
        --_spv: var(--_spv-md);
      }
      @media (width <= bkp(sm)) {
        --_spv: var(--_spv-sm);
      }

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    .slider-track {
      position: relative;
      border-radius: var(--radius-sm);

      &:focus-visible {
        outline-offset: var(--sp-1);
      }

      /* slide: a row that scrolls and snaps to the start of each slide */
      .slider-component[data-effect="slide"] > & {
        display: flex;
        column-gap: var(--_col-gap);

        overflow-x: auto;
        overscroll-behavior-x: contain;
        scrollbar-width: none;
        scroll-snap-type: x mandatory;

        &::-webkit-scrollbar {
          display: none;
        }

        & > .slider-slide {
          flex: none;
          /* 3.5 per view shows 3 gaps: one fewer than the slides you can partly see */
          inline-size: calc(
            (100% - (round(up, var(--_spv), 1) - 1) * var(--_col-gap)) / var(--_spv)
          );
          scroll-snap-align: start;
        }
      }

      /* fade: slides stacked in one cell, the active one on top */
      .slider-component[data-effect="fade"] > & {
        display: grid;
        touch-action: pan-y;

        & > .slider-slide {
          grid-area: 1 / 1;
          opacity: 0;
          visibility: hidden;
          transition:
            opacity var(--_time) var(--_ease),
            visibility var(--_time) allow-discrete;

          &[data-active] {
            opacity: 1;
            visibility: visible;
          }
        }
      }

      /* Before React measures, the first slide shows */
      .slider-component[data-effect="fade"]:not([data-ready]) > & > .slider-slide:first-child {
        opacity: 1;
        visibility: visible;
      }
    }

    .slider-slide {
      min-inline-size: 0;
    }

    .slider-arrow {
      display: grid;
      place-items: center;

      inline-size: 3rem;
      block-size: 3rem;

      border: var(--border-w-1) solid var(--border-c-1);
      border-radius: var(--radius-round);

      transition:
        background-color 200ms ease,
        opacity 200ms ease;

      @media (hover: hover) {
        &:hover:not(:disabled) {
          background-color: var(--bg-2);
        }
      }

      &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
    }

    .slider-dots {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      column-gap: var(--sp-1);
    }

    /* The button is big enough to tap; the dot inside it is small */
    .slider-dot {
      display: grid;
      place-items: center;
      inline-size: 1.5rem;
      block-size: 1.5rem;

      &::before {
        inline-size: 0.5rem;
        block-size: 0.5rem;

        border-radius: var(--radius-round);
        background-color: var(--border-c-1);

        transition:
          background-color 200ms ease,
          inline-size var(--_time) var(--_ease);

        content: "";
      }

      &[aria-current="true"]::before {
        inline-size: 1.25rem;
        background-color: var(--text-1);
      }
    }
  }
`;
