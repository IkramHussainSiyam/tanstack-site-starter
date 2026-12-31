import type { Ease, Space } from "#/types";
import { durationValue, easeValue, spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { createContext, useContext, useId } from "react";
import { BiChevronDown } from "react-icons/bi";
import { Icon } from "../ui/Icon";

/**
 * Built on `<details>`, so it opens and closes without JavaScript, works with find-in-page
 * (the browser opens the item that holds the match), and needs no keyboard code.
 *
 * @props `variant`, `exclusive`, `duration`, `ease`, `iconTurn`, `rowGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Accordion exclusive>
 *   <AccordionItem defaultOpen>
 *     <AccordionTrigger>Question</AccordionTrigger>
 *     <AccordionContent>Answer</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 */
export function Accordion({
  variant = "lines",
  exclusive = false,
  duration,
  ease,
  iconTurn,
  rowGap,
  render = true,

  className,
  style,
  ...props
}: AccordionProps) {
  const name = useId();

  if (!render) {
    return null;
  }

  return (
    <AccordionContext value={{ name: exclusive ? name : undefined }}>
      <div
        className={clsx("accordion-component", className)}
        data-variant={variant}
        style={styles(
          {
            "--_duration": durationValue(duration),
            "--_ease": easeValue(ease),
            "--_icon-turn": iconTurn !== undefined && `${iconTurn}deg`,
            "--_row-gap": spaceValue(rowGap),
          },
          style,
        )}
        {...props}
      />
    </AccordionContext>
  );
}

/** Lets items know the group's `name`, which the browser uses to keep only one open. */
const AccordionContext = createContext<{ name?: string }>({});

// -----------------------------
//  Accordion Item
// -----------------------------

/**
 * One `<details>`. Also takes all `details` props, such as `onToggle`.
 *
 * @props `defaultOpen`, `render`
 */
export function AccordionItem({
  defaultOpen,
  render = true,

  className,
  ...props
}: AccordionItemProps) {
  const { name } = useContext(AccordionContext);

  if (!render) {
    return null;
  }

  return (
    <details
      className={clsx("accordion-item", className)}
      name={name}
      open={defaultOpen}
      {...props}
    />
  );
}

// -----------------------------
//  Accordion Trigger
// -----------------------------

/**
 * The always-visible row you click. Pass `icon` to change the chevron, or `icon={null}` to hide it.
 * When open, the icon turns by the accordion's `iconTurn`.
 *
 * @props `icon`
 */
export function AccordionTrigger({
  icon = <BiChevronDown />,

  className,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <summary className={clsx("accordion-trigger", className)} {...props}>
      {children}

      {icon && <Icon className="accordion-icon">{icon}</Icon>}
    </summary>
  );
}

// -----------------------------
//  Accordion Content
// -----------------------------

/** The part that opens. The inner `div` holds the padding, so it collapses too. */
export function AccordionContent({ className, children, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div className={clsx("accordion-content", className)} {...props}>
      <div className="accordion-content-inner">{children}</div>
    </div>
  );
}

css`
  @layer components {
    .accordion-component {
      --_duration: 300ms;
      --_ease: var(--power2-out);
      --_row-gap: 0px;
      --_icon-turn: 180deg;

      display: grid;
      row-gap: var(--_row-gap);

      &[data-variant="lines"] > .accordion-item:not(:last-child) {
        border-block-end: var(--border-w-1) solid var(--border-c-1);
      }

      &[data-variant="boxed"] {
        --_row-gap: var(--sp-2);

        & > .accordion-item {
          padding-inline: var(--sp-5);
          border-radius: var(--radius-sm);
          background-color: var(--bg-2);
        }
      }

      --_time: var(--_duration);

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    .accordion-item {
      &::details-content {
        display: grid;
        grid-template-rows: 0fr;
        transition:
          grid-template-rows var(--_time) var(--_ease),
          content-visibility var(--_time) allow-discrete;
      }

      &[open]::details-content {
        grid-template-rows: 1fr;
      }
    }

    .accordion-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      column-gap: var(--sp-4);
      padding-block: var(--sp-5);

      font-size: var(--h6-fs);
      font-weight: var(--h6-fw);
      line-height: var(--h6-lh);

      list-style: none;
      cursor: pointer;
      user-select: none;

      &::-webkit-details-marker {
        display: none;
      }
    }

    .accordion-icon {
      flex: none;
      inline-size: var(--h6-fs);
      transition: rotate var(--_time) var(--_ease);

      .accordion-item[open] > .accordion-trigger > & {
        rotate: var(--_icon-turn);
      }
    }

    .accordion-content {
      min-block-size: 0;
      overflow: clip;
    }

    .accordion-content-inner {
      padding-block-end: var(--sp-5);
      color: var(--text-2);
    }
  }
`;

export type AccordionProps = ComponentPropsWithRef<"div"> & {
  /** `lines` puts a line between items, `boxed` gives each item a background. */
  variant?: "lines" | "boxed";
  /** Only one item open at a time. Opening one closes the others. */
  exclusive?: boolean;
  /** Open and close time in milliseconds. Default: 300 */
  duration?: number;
  /** An easing token from base.css. Default: `power2-out` */
  ease?: Ease;
  /** How far the icon turns when open, in degrees. Default: 180. Use 45 to turn a plus into an x. */
  iconTurn?: number;
  rowGap?: Space;
  render?: boolean;
};

export type AccordionItemProps = Omit<ComponentPropsWithRef<"details">, "open" | "name"> & {
  /** Open when the page loads. */
  defaultOpen?: boolean;
  render?: boolean;
};

export type AccordionTriggerProps = ComponentPropsWithRef<"summary"> & {
  icon?: ReactNode;
};
