import type { Ease, PolymorphicProps } from "#/types";
import { durationValue, easeValue, styles } from "#/utils";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  ElementType,
  MouseEvent,
  PointerEvent,
  ReactNode,
  RefObject,
} from "react";
import { createContext, useContext, useEffect, useEffectEvent, useId, useRef } from "react";
import { BiChevronDown } from "react-icons/bi";
import { Button, type ButtonProps } from "../ui/Button";
import { Icon } from "../ui/Icon";

/**
 * A menu in a native popover. The browser closes it on Escape, on an outside click, and when
 * another one opens. CSS anchor positioning keeps it next to its trigger and flips it when
 * there's no room. The trigger uses `command`, so click menus work before React loads.
 *
 * `openOn="hover"` also opens it on mouse hover. A click still toggles it, for touch screens.
 *
 * @props `openOn`, `side`, `align`, `animation`, `duration`, `ease`, `onOpenChange`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Dropdown openOn="hover">
 *   <DropdownTrigger variant="secondary">Services</DropdownTrigger>
 *   <DropdownContent>
 *     <DropdownItemLink to="/blogs">Blogs</DropdownItemLink>
 *     <DropdownItem href="https://...">External</DropdownItem>
 *   </DropdownContent>
 * </Dropdown>
 */
export function Dropdown({
  openOn = "click",
  side = "bottom",
  align = "start",
  animation = "scale",
  duration,
  ease,
  onOpenChange,
  render = true,

  className,
  style,
  children,
}: DropdownProps) {
  const id = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Hover: open on enter, close a moment after leaving, so the pointer can cross the gap
  function handlePointerEnter(event: PointerEvent) {
    if (openOn !== "hover" || event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (!popoverRef.current?.matches(":popover-open")) popoverRef.current?.showPopover();
  }

  function handlePointerLeave(event: PointerEvent) {
    if (openOn !== "hover" || event.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => popoverRef.current?.hidePopover(), 150);
  }

  const reportToggle = useEffectEvent((event: Event) => {
    onOpenChange?.((event as ToggleEvent).newState === "open");
  });
  useEffect(() => {
    const popover = popoverRef.current;
    popover?.addEventListener("toggle", reportToggle);
    return () => {
      popover?.removeEventListener("toggle", reportToggle);
      clearTimeout(closeTimer.current);
    };
  }, []);

  if (!render) {
    return null;
  }

  return (
    <DropdownContext value={{ id, popoverRef }}>
      <div
        className={clsx("dropdown-component", className)}
        data-side={side}
        data-align={align}
        data-animation={animation}
        style={styles(
          {
            "--_anchor": `--${id}`,
            "--_duration": durationValue(duration),
            "--_ease": easeValue(ease),
          },
          style,
        )}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}>
        {children}
      </div>
    </DropdownContext>
  );
}

export type DropdownProps = {
  /** `click` (default) or `hover`. Hover menus still open on click for touch screens. */
  openOn?: "click" | "hover";
  /** Below (default) or above the trigger. Flips if there's no room. */
  side?: "bottom" | "top";
  /** Lines the menu up with the trigger's start, center or end. */
  align?: "start" | "center" | "end";
  /** `scale` (default), `slide` or `fade`. */
  animation?: "scale" | "slide" | "fade";
  /** Milliseconds. Default: 200 */
  duration?: number;
  /** An easing token from base.css. Default: `power2-out` */
  ease?: Ease;
  /** Runs on every open and close. */
  onOpenChange?: (open: boolean) => void;
  render?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

const DropdownContext = createContext<DropdownContextValue | null>(null);

type DropdownContextValue = {
  id: string;
  popoverRef: RefObject<HTMLDivElement | null>;
};

function useDropdown() {
  const context = useContext(DropdownContext);
  if (!context) throw new Error("Dropdown parts must be inside <Dropdown>.");
  return context;
}

// -----------------------------
//  Dropdown Trigger
// -----------------------------

/**
 * A `Button` that toggles the menu. Shows a chevron; `icon={null}` hides it.
 *
 * @props `variant`, `icon`, and all `button` props
 */
export function DropdownTrigger({
  icon = <BiChevronDown />,

  className,
  children,
  onClick,
  ...props
}: DropdownTriggerProps) {
  const { id, popoverRef } = useDropdown();

  return (
    <Button
      as="button"
      type="button"
      command="toggle-popover"
      commandfor={id}
      aria-haspopup="true"
      className={clsx("dropdown-trigger", className)}
      onClick={(event) => {
        onClick?.(event);
        // Browsers without `command` get the same from here
        if (!("command" in HTMLButtonElement.prototype)) popoverRef.current?.togglePopover();
      }}
      {...props}>
      {children}
      {icon && <Icon className="dropdown-icon">{icon}</Icon>}
    </Button>
  );
}

export type DropdownTriggerProps = Omit<ButtonProps<"button">, "as" | "command" | "commandfor"> & {
  icon?: ReactNode;
};

// -----------------------------
//  Dropdown Content
// -----------------------------

/**
 * The popover. Put `DropdownItem`s, `Separator`s or anything else in it.
 *
 * @props `render`
 */
export function DropdownContent({
  render = true,

  className,
  ...props
}: DropdownContentProps) {
  const { id, popoverRef } = useDropdown();

  if (!render) {
    return null;
  }

  return (
    <div
      ref={popoverRef}
      id={id}
      popover="auto"
      className={clsx("dropdown-content", className)}
      {...props}
    />
  );
}

export type DropdownContentProps = Omit<ComponentPropsWithRef<"div">, "popover"> & {
  render?: boolean;
};

// -----------------------------
//  Dropdown Item and Dropdown Item Link
// -----------------------------

/**
 * A row in the menu: a link with `href`, or a button with `as="button"`. Clicking it closes the menu.
 * For pages on this site use `DropdownItemLink`.
 *
 * @props `as`, `render`, and all `a` or `button` props
 */
export function DropdownItem<Tag extends DropdownItemTag = "a">({
  as,
  render = true,

  className,
  onClick,
  ...props
}: DropdownItemProps<Tag>) {
  const { popoverRef } = useDropdown();
  const As = (as ?? "a") as ElementType;

  if (!render) {
    return null;
  }

  return (
    <As
      className={clsx("dropdown-item", className)}
      onClick={(event: MouseEvent<HTMLElement>) => {
        (onClick as ((event: MouseEvent<HTMLElement>) => void) | undefined)?.(event);
        popoverRef.current?.hidePopover();
      }}
      {...props}
    />
  );
}

export type DropdownItemProps<Tag extends DropdownItemTag = "a"> = PolymorphicProps<
  Tag,
  { render?: boolean }
>;

type DropdownItemTag = "a" | "button";

/** `DropdownItem` with TanStack Router's `Link` props (`to`, `params` and more). */
export const DropdownItemLink = createLink(DropdownItem);

css`
  @layer components {
    .dropdown-component {
      --_duration: 200ms;
      --_ease: var(--power2-out);
      --_time: var(--_duration);
      --_from-scale: 1;
      --_from-y: 0rem;

      display: inline-block;

      &[data-animation="scale"] {
        --_from-scale: 0.95;
      }
      &[data-animation="slide"] {
        --_from-y: calc(var(--sp-2) * -1);
      }
      &[data-side="top"][data-animation="slide"] {
        --_from-y: var(--sp-2);
      }

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    .dropdown-trigger {
      anchor-name: var(--_anchor);
    }

    .dropdown-icon {
      transition: rotate var(--_time) var(--_ease);

      .dropdown-component:has(> .dropdown-content:popover-open) & {
        rotate: 180deg;
      }
    }

    .dropdown-content {
      position-anchor: var(--_anchor);
      /* Flips to the other side or edge when there's no room */
      position-try-fallbacks: flip-block, flip-inline;

      min-inline-size: max(12rem, anchor-size(inline));
      max-inline-size: calc(100vw - var(--site-margin) * 2);
      margin: 0;
      margin-block: var(--sp-2);
      padding: var(--sp-2);

      border: var(--border-w-1) solid var(--border-c-1);
      border-radius: var(--radius-sm);
      background-color: var(--bg-1);
      color: var(--text-1);
      box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 8%);

      opacity: 0;
      translate: 0 var(--_from-y);
      scale: var(--_from-scale);
      transition:
        opacity var(--_time) var(--_ease),
        scale var(--_time) var(--_ease),
        translate var(--_time) var(--_ease),
        display var(--_time) allow-discrete,
        overlay var(--_time) allow-discrete;

      &:popover-open {
        display: grid;
        opacity: 1;
        translate: 0 0;
        scale: 1;

        @starting-style {
          opacity: 0;
          translate: 0 var(--_from-y);
          scale: var(--_from-scale);
        }
      }

      /* side × align. position-area puts the menu in a cell around the trigger */
      .dropdown-component[data-side="bottom"][data-align="start"] > & {
        position-area: block-end span-inline-end;
        transform-origin: top left;
      }
      .dropdown-component[data-side="bottom"][data-align="center"] > & {
        position-area: block-end;
        transform-origin: top center;
      }
      .dropdown-component[data-side="bottom"][data-align="end"] > & {
        position-area: block-end span-inline-start;
        transform-origin: top right;
      }
      .dropdown-component[data-side="top"][data-align="start"] > & {
        position-area: block-start span-inline-end;
        transform-origin: bottom left;
      }
      .dropdown-component[data-side="top"][data-align="center"] > & {
        position-area: block-start;
        transform-origin: bottom center;
      }
      .dropdown-component[data-side="top"][data-align="end"] > & {
        position-area: block-start span-inline-start;
        transform-origin: bottom right;
      }
    }

    .dropdown-item {
      display: block;

      padding-block: var(--sp-2);
      padding-inline: var(--sp-3);

      text-align: start;
      white-space: nowrap;

      border-radius: calc(var(--radius-sm) / 2);

      transition: background-color 150ms ease;

      cursor: pointer;

      @media (hover: hover) {
        &:hover {
          background-color: var(--bg-2);
        }
      }

      &:focus-visible {
        background-color: var(--bg-2);
      }
    }
  }
`;
