import type { Ease } from "#/types";
import { durationValue, easeValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { createContext, useContext, useId, useLayoutEffect, useRef, useState } from "react";

/**
 * Tabs with a slide-and-fade between panels. The first render already shows the default panel,
 * so the page looks right before React loads. Clicking a tab needs React.
 *
 * Panels share one grid cell, so the tabs never jump when a shorter panel opens.
 * No arrow keys on purpose: each tab is a normal button you reach with Tab.
 *
 * @props `defaultValue`, `value`, `onValueChange`, `variant`, `animation`, `duration`, `ease`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Tabs defaultValue="one">
 *   <TabsList aria-label="Plans">
 *     <TabsTrigger value="one">One</TabsTrigger>
 *     <TabsTrigger value="two">Two</TabsTrigger>
 *   </TabsList>
 *   <TabsPanel value="one">...</TabsPanel>
 *   <TabsPanel value="two">...</TabsPanel>
 * </Tabs>
 */
export function Tabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  variant = "underline",
  animation = "slide",
  duration,
  ease,
  render = true,

  className,
  style,
  children,
  ...props
}: TabsProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const value = controlledValue ?? uncontrolledValue;

  // The order of the tabs, read from the page, so panels know if they're before or after the active one
  const [order, setOrder] = useState<string[]>([]);
  useLayoutEffect(() => {
    const tabs = rootRef.current?.querySelectorAll<HTMLElement>(":scope > .tabs-list [data-value]");
    setOrder(Array.from(tabs ?? [], (tab) => tab.dataset.value ?? ""));
  }, [children]);

  function select(next: string) {
    if (next === value) return;
    if (controlledValue === undefined) setUncontrolledValue(next);
    onValueChange?.(next);
  }

  if (!render) {
    return null;
  }

  return (
    <TabsContext value={{ id, value, order, select }}>
      <div
        ref={rootRef}
        className={clsx("tabs-component", className)}
        data-variant={variant}
        data-animation={animation}
        style={styles(
          { "--_duration": durationValue(duration), "--_ease": easeValue(ease) },
          style,
        )}
        {...props}>
        {children}
      </div>
    </TabsContext>
  );
}

export type TabsProps = Omit<ComponentPropsWithRef<"div">, "defaultValue"> & {
  /** The tab that's open when the page loads. */
  defaultValue?: string;
  /** Controls the open tab. Use with `onValueChange`. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** `underline` draws a bar under the active tab, `pills` gives it a background. */
  variant?: "underline" | "pills";
  /** `slide` moves the panels sideways as they fade, `fade` only fades. Default: `slide` */
  animation?: "slide" | "fade";
  /** Milliseconds. Default: 400 */
  duration?: number;
  /** An easing token from base.css. Default: `power2-out` */
  ease?: Ease;
  render?: boolean;
  children: ReactNode;
};

const TabsContext = createContext<TabsContextValue | null>(null);

type TabsContextValue = {
  id: string;
  value?: string;
  order: string[];
  select: (value: string) => void;
};

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tabs parts must be inside <Tabs>.");
  return context;
}

// -----------------------------
//  Tabs List and Tabs Trigger
// -----------------------------

/**
 * The row of tabs. Give it an `aria-label`. Scrolls sideways when the tabs don't fit.
 *
 * @props `render`
 */
export function TabsList({
  render = true,

  className,
  ...props
}: TabsListProps) {
  if (!render) {
    return null;
  }

  return <div role="tablist" className={clsx("tabs-list", className)} {...props} />;
}

export type TabsListProps = ComponentPropsWithRef<"div"> & {
  render?: boolean;
};

/**
 * One tab. Its `value` matches the `TabsPanel` it shows.
 *
 * @props `value`, `render`, and all `button` props
 */
export function TabsTrigger({
  value,
  render = true,

  className,
  onClick,
  ...props
}: TabsTriggerProps) {
  const { id, value: active, select } = useTabs();
  const selected = value === active;

  if (!render) {
    return null;
  }

  return (
    <button
      type="button"
      role="tab"
      id={`${id}-tab-${value}`}
      aria-controls={`${id}-panel-${value}`}
      aria-selected={selected}
      data-value={value}
      className={clsx("tabs-trigger", className)}
      onClick={(event) => {
        onClick?.(event);
        select(value);
      }}
      {...props}
    />
  );
}

export type TabsTriggerProps = Omit<ComponentPropsWithRef<"button">, "value"> & {
  value: string;
  render?: boolean;
};

// -----------------------------
//  Tabs Panel
// -----------------------------

/**
 * The content for one tab. Hidden panels are `inert`, so their links and buttons can't be reached.
 *
 * @props `value`, `render`
 */
export function TabsPanel({
  value,
  render = true,

  className,
  ...props
}: TabsPanelProps) {
  const { id, value: active, order } = useTabs();
  const selected = value === active;
  const position = selected
    ? "active"
    : order.indexOf(value) < order.indexOf(active ?? "")
      ? "before"
      : "after";

  if (!render) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`${id}-panel-${value}`}
      aria-labelledby={`${id}-tab-${value}`}
      data-position={position}
      inert={!selected}
      className={clsx("tabs-panel", className)}
      {...props}
    />
  );
}

export type TabsPanelProps = ComponentPropsWithRef<"div"> & {
  value: string;
  render?: boolean;
};

css`
  @layer components {
    .tabs-component {
      --_duration: 400ms;
      --_ease: var(--power2-out);
      --_time: var(--_duration);
      --_shift: 0rem;

      display: grid;
      grid-template-columns: minmax(0, 1fr);
      row-gap: var(--sp-6);

      &[data-animation="slide"] {
        --_shift: var(--sp-8);
      }

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    .tabs-list {
      display: flex;
      column-gap: var(--sp-1);
      overflow-x: auto;
      scrollbar-width: none;

      .tabs-component[data-variant="underline"] > & {
        column-gap: var(--sp-6);
        border-block-end: var(--border-w-1) solid var(--border-c-1);
      }
    }

    .tabs-trigger {
      position: relative;

      flex: none;

      padding-block: var(--sp-3);

      font-weight: var(--fw-medium);
      white-space: nowrap;

      color: var(--text-2);

      transition:
        color 200ms ease,
        background-color 200ms ease;

      &[aria-selected="true"] {
        color: var(--text-1);
      }

      @media (hover: hover) {
        &:hover {
          color: var(--text-1);
        }
      }

      /* underline: a bar that grows from the center */
      .tabs-component[data-variant="underline"] > .tabs-list > &::after {
        position: absolute;
        inset: auto 0 calc(var(--border-w-1) * -1);

        block-size: var(--border-w-2);

        background-color: currentcolor;

        scale: 0 1;
        transition: scale var(--_time) var(--_ease);

        content: "";
      }

      .tabs-component[data-variant="underline"] > .tabs-list > &[aria-selected="true"]::after {
        scale: 1 1;
      }

      /* pills: the active tab gets a background */
      .tabs-component[data-variant="pills"] > .tabs-list > & {
        padding-block: var(--sp-2);
        padding-inline: var(--sp-4);
        border-radius: var(--radius-round);

        &[aria-selected="true"] {
          background-color: var(--bg-2);
        }
      }
    }

    .tabs-panel {
      grid-area: 2 / 1;
      transition:
        opacity var(--_time) var(--_ease),
        translate var(--_time) var(--_ease),
        visibility var(--_time) allow-discrete;

      &[data-position="before"],
      &[data-position="after"] {
        opacity: 0;
        visibility: hidden;
      }
      &[data-position="before"] {
        translate: calc(var(--_shift) * -1) 0;
      }
      &[data-position="after"] {
        translate: var(--_shift) 0;
      }
    }
  }
`;
