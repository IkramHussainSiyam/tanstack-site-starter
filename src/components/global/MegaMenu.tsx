import type { Ease, Space } from "#/types";
import { closeOuterPopover, durationValue, easeValue, spaceValue, styles } from "#/utils";
import { createLink } from "@tanstack/react-router";
import clsx from "clsx";
import type { ComponentPropsWithRef, MouseEvent, PointerEvent, ReactNode, RefObject } from "react";
import { createContext, useContext, useEffect, useId, useRef } from "react";
import { BiChevronDown, BiChevronLeft, BiChevronRight } from "react-icons/bi";
import { Text } from "../typography/Text";
import { Icon } from "../ui/Icon";

// Hover only runs where the desktop layout shows: a mouse, and wider than bkp(lg)
const HOVER_QUERY = "(hover: hover) and (width > 64em)";

/**
 * Navigation where some items open a full-width panel of links. Each panel is a native
 * popover, so the browser handles Escape, outside clicks, and closing one when another opens.
 * Triggers use `command`, so panels open on click before React loads.
 *
 * Desktop (above `lg`): panels drop down under the header. A mouse also opens them on hover.
 * Mobile: put the menu in a popover drawer. Panels then slide in over the drawer as their own
 * view, with a Back button. Popovers nested in an open popover stack, so Escape goes back first.
 *
 * Not ARIA `role="menu"`: that is for app menus and tells screen readers to expect arrow keys.
 * This is the disclosure pattern: buttons that show and hide a group of links.
 *
 * @props `duration`, `ease`, `openDelay`, `closeDelay`, `rowGap`, `colGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <MegaMenu>
 *   <MegaMenuItem>
 *     <MegaMenuLink to="/about">About</MegaMenuLink>
 *   </MegaMenuItem>
 *
 *   <MegaMenuItem>
 *     <MegaMenuTrigger>Services</MegaMenuTrigger>
 *     <MegaMenuPanel title="Services">
 *       <MegaMenuGroups>
 *         <MegaMenuGroup title="Design">
 *           <MegaMenuGroupLink to="/design">Web design</MegaMenuGroupLink>
 *         </MegaMenuGroup>
 *       </MegaMenuGroups>
 *       <MegaMenuFeature>...any card or CTA...</MegaMenuFeature>
 *     </MegaMenuPanel>
 *   </MegaMenuItem>
 * </MegaMenu>
 */
export function MegaMenu({
  duration,
  ease,
  openDelay = 80,
  closeDelay = 250,
  rowGap,
  colGap,
  render = true,

  className,
  style,
  ...props
}: MegaMenuProps) {
  const rootRef = useRef<HTMLUListElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverOpened = useRef<HTMLElement | null>(null);

  function openPanel(panel: HTMLElement) {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    if (panel.matches(":popover-open")) return;

    const root = rootRef.current;
    const alreadyOpen = root?.querySelector(".mega-menu-panel:popover-open");
    const show = () => {
      panel.showPopover();
      hoverOpened.current = panel;
    };

    if (!alreadyOpen || !root) {
      openTimer.current = setTimeout(show, openDelay);
      return;
    }

    // Moving from one open panel to the next swaps them at once, without animating
    root.dataset.switching = "";
    show();
    requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.switching));
  }

  function closePanels() {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      rootRef.current?.querySelector<HTMLElement>(".mega-menu-panel:popover-open")?.hidePopover();
    }, closeDelay);
  }

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
    },
    [],
  );

  if (!render) {
    return null;
  }

  return (
    <MegaMenuContext value={{ openPanel, closePanels, openTimer, hoverOpened }}>
      <ul
        ref={rootRef}
        className={clsx("mega-menu-component", className)}
        style={styles(
          {
            "--_duration": durationValue(duration),
            "--_ease": easeValue(ease),
            "--_row-gap": spaceValue(rowGap),
            "--_col-gap": spaceValue(colGap),
          },
          style,
        )}
        {...props}
      />
    </MegaMenuContext>
  );
}

export type MegaMenuProps = ComponentPropsWithRef<"ul"> & {
  /** Milliseconds, for the panels and the mobile slide. Default: 250 */
  duration?: number;
  /** An easing token from base.css. Default: `power2-out` */
  ease?: Ease;
  /** Milliseconds the mouse rests on a trigger before its panel opens. Default: 80 */
  openDelay?: number;
  /** Milliseconds after the mouse leaves before the panel closes. Default: 250 */
  closeDelay?: number;
  /** Space between items on mobile. Default: `1` */
  rowGap?: Space;
  /** Space between items on desktop. Default: `6` */
  colGap?: Space;
  render?: boolean;
};

const MegaMenuContext = createContext<MegaMenuContextValue | null>(null);

type MegaMenuContextValue = {
  openPanel: (panel: HTMLElement) => void;
  closePanels: () => void;
  openTimer: RefObject<ReturnType<typeof setTimeout> | undefined>;
  hoverOpened: RefObject<HTMLElement | null>;
};

const MegaMenuItemContext = createContext<MegaMenuItemContextValue | null>(null);

type MegaMenuItemContextValue = {
  panelId: string;
  triggerId: string;
  panelRef: RefObject<HTMLDivElement | null>;
};

function useMegaMenu() {
  const context = useContext(MegaMenuContext);
  if (!context) throw new Error("MegaMenu parts must be inside <MegaMenu>.");
  return context;
}

function useMegaMenuItem() {
  const context = useContext(MegaMenuItemContext);
  if (!context) throw new Error("MegaMenuTrigger and MegaMenuPanel must be inside <MegaMenuItem>.");
  return context;
}

function canHover(event: PointerEvent) {
  return event.pointerType === "mouse" && window.matchMedia(HOVER_QUERY).matches;
}

// -----------------------------
//  Mega Menu Item
// -----------------------------

/**
 * One item in the row: a `<li>`. Holds either a `MegaMenuLink`, or a `MegaMenuTrigger` and its
 * `MegaMenuPanel`. Hovering anywhere in it, panel included, keeps the panel open.
 *
 * @props `render`
 */
export function MegaMenuItem({
  render = true,

  className,
  onPointerEnter,
  onPointerLeave,
  ...props
}: MegaMenuItemProps) {
  const { openPanel, closePanels } = useMegaMenu();
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  if (!render) {
    return null;
  }

  return (
    <MegaMenuItemContext value={{ panelId: `${id}panel`, triggerId: `${id}trigger`, panelRef }}>
      <li
        className={clsx("mega-menu-item", className)}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (panelRef.current && canHover(event)) openPanel(panelRef.current);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          if (canHover(event)) closePanels();
        }}
        {...props}
      />
    </MegaMenuItemContext>
  );
}

export type MegaMenuItemProps = ComponentPropsWithRef<"li"> & {
  render?: boolean;
};

// -----------------------------
//  Mega Menu Trigger
// -----------------------------

/**
 * The button that opens its item's panel. A chevron points down on desktop and right on mobile.
 *
 * @props `render`
 */
export function MegaMenuTrigger({
  render = true,

  className,
  children,
  onClick,
  ...props
}: MegaMenuTriggerProps) {
  const { openTimer, hoverOpened } = useMegaMenu();
  const { panelId, triggerId, panelRef } = useMegaMenuItem();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    clearTimeout(openTimer.current);
    const panel = panelRef.current;
    if (!panel) return;

    // Hover already opened it. Without this, the click that follows would close it again.
    // Cancelling the click also cancels the `command`.
    if (hoverOpened.current === panel && panel.matches(":popover-open")) {
      hoverOpened.current = null;
      event.preventDefault();
      return;
    }

    hoverOpened.current = null;
    // Browsers without `command` get the same from here
    if (!("command" in HTMLButtonElement.prototype)) panel.togglePopover();
  }

  if (!render) {
    return null;
  }

  return (
    <button
      type="button"
      id={triggerId}
      command="toggle-popover"
      commandfor={panelId}
      className={clsx("mega-menu-trigger", className)}
      onClick={handleClick}
      {...props}>
      {children}
      <Icon className="mega-menu-trigger-icon" data-screen="desktop">
        <BiChevronDown />
      </Icon>
      <Icon className="mega-menu-trigger-icon" data-screen="mobile">
        <BiChevronRight />
      </Icon>
    </button>
  );
}

export type MegaMenuTriggerProps = Omit<
  ComponentPropsWithRef<"button">,
  "type" | "command" | "commandfor"
> & {
  render?: boolean;
};

// -----------------------------
//  Mega Menu Panel
// -----------------------------

/**
 * The popover. Put `MegaMenuGroups` and an optional `MegaMenuFeature` in it.
 * `title` shows in the mobile bar next to Back.
 *
 * @props `title`, `backLabel`, `render`
 */
export function MegaMenuPanel({
  title,
  backLabel = "Back",
  render = true,

  className,
  children,
  ...props
}: MegaMenuPanelProps) {
  const { panelId, triggerId, panelRef } = useMegaMenuItem();

  if (!render) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      id={panelId}
      popover="auto"
      role="group"
      aria-labelledby={triggerId}
      className={clsx("mega-menu-panel", className)}
      {...props}>
      <div className="mega-menu-panel-bar">
        <button
          type="button"
          className="mega-menu-back"
          command="hide-popover"
          commandfor={panelId}
          onClick={() => {
            if (!("command" in HTMLButtonElement.prototype)) panelRef.current?.hidePopover();
          }}>
          <Icon>
            <BiChevronLeft />
          </Icon>
          {backLabel}
        </button>
        {title && (
          <Text
            as="p"
            textStyle="md"
            margin="none"
            maxWidth="none"
            className="mega-menu-panel-title">
            {title}
          </Text>
        )}
      </div>

      <div className="mega-menu-panel-inner">{children}</div>
    </div>
  );
}

export type MegaMenuPanelProps = Omit<ComponentPropsWithRef<"div">, "popover" | "title"> & {
  /** Shown in the mobile bar next to Back. Usually the trigger's text. */
  title?: ReactNode;
  /** Default: `Back` */
  backLabel?: string;
  render?: boolean;
};

// -----------------------------
//  Mega Menu Groups and Mega Menu Group
// -----------------------------

/**
 * The columns of link groups. Fills the row and wraps; one column on mobile.
 *
 * @props `rowGap`, `colGap`, `render`
 */
export function MegaMenuGroups({
  rowGap,
  colGap,
  render = true,

  className,
  style,
  ...props
}: MegaMenuGroupsProps) {
  if (!render) {
    return null;
  }

  return (
    <div
      className={clsx("mega-menu-groups", className)}
      style={styles({ "--_row-gap": spaceValue(rowGap), "--_col-gap": spaceValue(colGap) }, style)}
      {...props}
    />
  );
}

export type MegaMenuGroupsProps = ComponentPropsWithRef<"div"> & {
  /** Default: `8` */
  rowGap?: Space;
  /** Default: `6` */
  colGap?: Space;
  render?: boolean;
};

/**
 * A titled list of links. Screen readers announce the title with the list.
 *
 * @props `title`, `render`
 */
export function MegaMenuGroup({
  title,
  render = true,

  className,
  children,
  ...props
}: MegaMenuGroupProps) {
  const id = useId();

  if (!render) {
    return null;
  }

  return (
    <div className={clsx("mega-menu-group", className)} {...props}>
      <Text
        as="p"
        id={id}
        textStyle="md"
        margin="3"
        maxWidth="none"
        className="mega-menu-group-title">
        {title}
      </Text>
      <ul aria-labelledby={id} className="mega-menu-group-list">
        {children}
      </ul>
    </div>
  );
}

export type MegaMenuGroupProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
  title: ReactNode;
  render?: boolean;
};

// -----------------------------
//  Mega Menu Group Anchor and Mega Menu Group Link
// -----------------------------

/**
 * A link in a group, in its own `<li>`. Clicking it closes the panel, and the drawer on mobile.
 * For pages on this site use `MegaMenuGroupLink`.
 *
 * @props `render`, and all `a` props
 */
export function MegaMenuGroupAnchor({
  render = true,

  className,
  children,
  onClick,
  ...props
}: MegaMenuGroupAnchorProps) {
  if (!render) {
    return null;
  }

  return (
    <li>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a link; href comes through props */}
      <a
        className={clsx("mega-menu-group-link", className)}
        onClick={(event) => {
          onClick?.(event);
          closeOuterPopover(event.currentTarget);
        }}
        {...props}>
        {children}
      </a>
    </li>
  );
}

export type MegaMenuGroupAnchorProps = ComponentPropsWithRef<"a"> & {
  render?: boolean;
};

/** `MegaMenuGroupAnchor` with TanStack Router's `Link` props (`to`, `params` and more). */
export const MegaMenuGroupLink = createLink(MegaMenuGroupAnchor);

// -----------------------------
//  Mega Menu Feature
// -----------------------------

/**
 * The side slot of a panel: a card, a CTA or anything else. Moves under the groups on mobile.
 *
 * @props `render`
 */
export function MegaMenuFeature({
  render = true,

  className,
  ...props
}: MegaMenuFeatureProps) {
  if (!render) {
    return null;
  }

  return <div className={clsx("mega-menu-feature", className)} {...props} />;
}

export type MegaMenuFeatureProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

// -----------------------------
//  Mega Menu Anchor and Mega Menu Link
// -----------------------------

/**
 * A plain link in the row, next to the triggers. Closes the mobile drawer on click.
 * For pages on this site use `MegaMenuLink`.
 *
 * @props `render`, and all `a` props
 */
export function MegaMenuAnchor({
  render = true,

  className,
  children,
  onClick,
  ...props
}: MegaMenuAnchorProps) {
  if (!render) {
    return null;
  }

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a link; href comes through props
    <a
      className={clsx("mega-menu-link", className)}
      onClick={(event) => {
        onClick?.(event);
        closeOuterPopover(event.currentTarget);
      }}
      {...props}>
      {children}
    </a>
  );
}

export type MegaMenuAnchorProps = ComponentPropsWithRef<"a"> & {
  render?: boolean;
};

/** `MegaMenuAnchor` with TanStack Router's `Link` props (`to`, `params` and more). */
export const MegaMenuLink = createLink(MegaMenuAnchor);

css`
  @layer components {
    .mega-menu-component {
      --_duration: 250ms;
      --_ease: var(--power2-out);
      --_time: var(--_duration);
      --_row-gap: var(--sp-1);
      --_col-gap: var(--sp-6);

      display: flex;
      align-items: center;
      column-gap: var(--_col-gap);

      @media (width <= bkp(lg)) {
        flex-direction: column;
        align-items: stretch;
        row-gap: var(--_row-gap);

        /* The list slides back a little while a panel slides in over it, like an app */
        transition:
          translate var(--_time) var(--_ease),
          opacity var(--_time) var(--_ease);

        &:has(.mega-menu-panel:popover-open) {
          opacity: 0;
          translate: -30% 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    /* ---------- Row items ---------- */

    .mega-menu-link,
    .mega-menu-trigger {
      display: flex;
      align-items: center;
      column-gap: var(--sp-1);

      padding-block: var(--sp-1);

      font-weight: var(--fw-medium);
      text-decoration: underline transparent;
      text-decoration-thickness: var(--border-w-2);
      text-underline-offset: 0.375em;

      transition: text-decoration-color 200ms ease;

      @media (hover: hover) {
        &:hover {
          text-decoration-color: var(--border-c-1);
        }
      }

      @media (width <= bkp(lg)) {
        justify-content: space-between;
        inline-size: 100%;
        padding-block: var(--sp-2);
        font-size: var(--h6-fs);
      }
    }

    .mega-menu-link[aria-current="page"],
    .mega-menu-item:has(> .mega-menu-panel:popover-open) > .mega-menu-trigger {
      text-decoration-color: currentcolor;
    }

    .mega-menu-trigger-icon {
      transition: rotate var(--_time) var(--_ease);

      .mega-menu-item:has(> .mega-menu-panel:popover-open) &[data-screen="desktop"] {
        rotate: 180deg;
      }

      @media (width > bkp(lg)) {
        &[data-screen="mobile"] {
          display: none;
        }
      }
      @media (width <= bkp(lg)) {
        &[data-screen="desktop"] {
          display: none;
        }
      }
    }

    /* ---------- Panel ---------- */

    .mega-menu-panel {
      --_from-x: 0%;
      --_from-y: calc(var(--sp-2) * -1);
      --_from-opacity: 0;

      /* Under the header, full width. It's in the top layer, so fixed means the viewport */
      position: fixed;
      inset: var(--nav-height) 0 auto;

      inline-size: 100%;
      max-inline-size: none;
      max-block-size: calc(100dvh - var(--nav-height));
      margin: 0;
      padding: 0;
      overflow-y: auto;
      overscroll-behavior: contain;

      border: 0;
      border-block-end: var(--border-w-1) solid var(--border-c-1);
      background-color: var(--nav-bg);
      color: var(--text-1);
      box-shadow: 0 1.5rem 3rem rgb(0 0 0 / 8%);

      opacity: var(--_from-opacity);
      translate: var(--_from-x) var(--_from-y);
      transition:
        opacity var(--_time) var(--_ease),
        translate var(--_time) var(--_ease),
        display var(--_time) allow-discrete,
        overlay var(--_time) allow-discrete;

      &:popover-open {
        display: block;
        opacity: 1;
        translate: 0 0;

        @starting-style {
          opacity: var(--_from-opacity);
          translate: var(--_from-x) var(--_from-y);
        }
      }

      .mega-menu-component[data-switching] & {
        transition: none;
      }

      /* Mobile: a full view that slides in from the right */
      @media (width <= bkp(lg)) {
        --_from-x: 100%;
        --_from-y: 0rem;
        --_from-opacity: 1;

        inset: var(--nav-height) 0 0;
        /* Popovers default to height: fit-content. auto lets the insets set the height */
        block-size: auto;
        max-block-size: none;

        border-block-end: 0;
        box-shadow: none;
      }
    }

    .mega-menu-panel-bar {
      display: none;

      @media (width <= bkp(lg)) {
        position: sticky;
        inset-block-start: 0;
        z-index: var(--z-raised);

        display: flex;
        align-items: center;
        justify-content: space-between;
        column-gap: var(--sp-3);

        padding-block: var(--sp-2);
        padding-inline: var(--site-margin);

        border-block-end: var(--border-w-1) solid var(--border-c-1);
        background-color: var(--nav-bg);
      }
    }

    .mega-menu-back {
      display: flex;
      align-items: center;
      column-gap: var(--sp-1);

      min-block-size: 2.75rem;
      /* Lines the icon up with the edge of the page */
      margin-inline-start: -0.375rem;

      font-weight: var(--fw-medium);
    }

    .mega-menu-panel-title {
      font-weight: var(--fw-semibold);
      color: var(--text-2);
    }

    .mega-menu-panel-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--sp-8);

      inline-size: var(--site-width);
      max-inline-size: var(--mw-main);
      margin-inline: auto;
      padding-block: var(--sp-8);

      @media (width > bkp(lg)) {
        &:has(> .mega-menu-feature) {
          grid-template-columns: minmax(0, 1fr) minmax(16rem, 22rem);
        }
      }

      @media (width <= bkp(lg)) {
        padding-block: var(--sp-5) var(--sp-8);
      }
    }

    /* ---------- Groups ---------- */

    .mega-menu-groups {
      --_row-gap: var(--sp-8);
      --_col-gap: var(--sp-6);

      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(11rem, 100%), 1fr));
      align-content: start;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      @media (width <= bkp(lg)) {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .mega-menu-group-title {
      font-weight: var(--fw-semibold);
    }

    .mega-menu-group-list {
      display: grid;
      row-gap: var(--sp-1);
    }

    .mega-menu-group-link {
      display: inline-block;
      padding-block: 0.125rem;
      color: var(--text-2);
      transition: color 150ms ease;

      @media (hover: hover) {
        &:hover {
          color: var(--text-1);
        }
      }

      &[aria-current="page"] {
        color: var(--text-1);
      }

      @media (width <= bkp(lg)) {
        padding-block: var(--sp-1);
      }
    }

    .mega-menu-feature {
      align-self: start;
    }
  }
`;
