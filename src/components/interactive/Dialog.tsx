import type { Ease } from "#/types";
import { durationValue, easeValue, styles } from "#/utils";
import clsx from "clsx";
import type {
  ComponentPropsWithRef,
  MouseEvent,
  ReactNode,
  RefObject,
  SyntheticEvent,
} from "react";
import { createContext, useContext, useEffect, useEffectEvent, useId, useRef } from "react";
import { IoClose } from "react-icons/io5";
import { Heading, type HeadingProps } from "../typography/Heading";
import { Text, type TextProps } from "../typography/Text";
import { Button, type ButtonProps } from "../ui/Button";
import { Icon } from "../ui/Icon";

/**
 * A native `<dialog>`: the browser handles the focus trap, Escape, the backdrop and putting focus
 * back on the trigger. The trigger and close buttons use `command`, so they work before React loads.
 *
 * Uncontrolled by default. Pass `open` and `onOpenChange` to control it, for example to close it
 * after a form is sent.
 *
 * @props `open`, `defaultOpen`, `onOpenChange`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Dialog>
 *   <DialogTrigger variant="primary">Open</DialogTrigger>
 *   <DialogContent>
 *     <DialogTitle>Title</DialogTitle>
 *     <DialogDescription>Text</DialogDescription>
 *     <DialogClose variant="secondary">Close</DialogClose>
 *   </DialogContent>
 * </Dialog>
 */
export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  render = true,

  children,
}: DialogProps) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!render) {
    return null;
  }

  return (
    <DialogContext value={{ id, dialogRef, open, defaultOpen, onOpenChange }}>
      {children}
    </DialogContext>
  );
}

export type DialogProps = {
  /** Controls the dialog. Use with `onOpenChange`. */
  open?: boolean;
  /** Open when the page loads (uncontrolled). */
  defaultOpen?: boolean;
  /** Runs on every open and close, including Escape and outside clicks. */
  onOpenChange?: (open: boolean) => void;
  render?: boolean;
  children: ReactNode;
};

const DialogContext = createContext<DialogContextValue | null>(null);

type DialogContextValue = {
  id: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function useDialog() {
  const context = useContext(DialogContext);
  if (!context) throw new Error("Dialog parts must be inside <Dialog>.");
  return context;
}

// -----------------------------
//  Dialog Trigger and Dialog Close
// -----------------------------

/**
 * Opens the dialog. Takes all `Button` props.
 *
 * @props `variant`, and all `button` props
 */
export function DialogTrigger({ onClick, ...props }: DialogTriggerProps) {
  const { id, dialogRef } = useDialog();

  return (
    <Button
      as="button"
      type="button"
      command="show-modal"
      commandfor={id}
      onClick={withFallback(onClick, () => dialogRef.current?.showModal())}
      {...props}
    />
  );
}

export type DialogTriggerProps = Omit<ButtonProps<"button">, "as" | "command" | "commandfor">;

/**
 * Closes the dialog. Takes all `Button` props.
 *
 * @props `variant`, and all `button` props
 */
export function DialogClose({ onClick, ...props }: DialogCloseProps) {
  const { id, dialogRef } = useDialog();

  return (
    <Button
      as="button"
      type="button"
      command="close"
      commandfor={id}
      onClick={withFallback(onClick, () => dialogRef.current?.close())}
      {...props}
    />
  );
}

export type DialogCloseProps = DialogTriggerProps;

// -----------------------------
//  Dialog Content
// -----------------------------

/**
 * The `<dialog>` itself.
 *
 * - Escape closes it, unless `locked`.
 * - Clicking outside closes it only with `closeOnOutsideClick`.
 * - `alert` is for confirmations: screen readers announce it as an alert, and it's `locked`.
 *
 * @props `size`, `animation`, `duration`, `ease`, `closeOnOutsideClick`, `locked`, `alert`, `closeButton`, `render`
 */
export function DialogContent({
  size = "md",
  animation = "scale",
  duration,
  ease,
  closeOnOutsideClick = false,
  alert = false,
  locked = alert,
  closeButton = !alert,
  render = true,

  className,
  style,
  children,
  onCancel,
  onClick,
  ...props
}: DialogContentProps) {
  const { id, dialogRef, open, defaultOpen, onOpenChange } = useDialog();

  // Controlled: follow the `open` prop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || open === undefined) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, dialogRef]);

  // Uncontrolled: open once after the page loads
  const openByDefault = useEffectEvent(() => {
    if (defaultOpen && open === undefined) dialogRef.current?.showModal();
  });
  useEffect(() => openByDefault(), []);

  // Tells the parent about every open and close, however it happened (buttons, Escape, outside click)
  const reportToggle = useEffectEvent((event: Event) => {
    onOpenChange?.((event as ToggleEvent).newState === "open");
  });
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.addEventListener("toggle", reportToggle);
    return () => dialog?.removeEventListener("toggle", reportToggle);
  }, [dialogRef]);

  // `closedby` does this natively. These handlers cover browsers that don't support it yet.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    onCancel?.(event);
    if (locked) event.preventDefault();
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    onClick?.(event);
    const dialog = event.currentTarget;
    const native = "closedBy" in HTMLDialogElement.prototype;
    if (!closeOnOutsideClick || locked || native || event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  }

  if (!render) {
    return null;
  }

  return (
    // The click only catches backdrop clicks in older browsers; keyboard users have Escape
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      id={id}
      className={clsx("dialog-component", className)}
      role={alert ? "alertdialog" : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      closedby={locked ? "none" : closeOnOutsideClick ? "any" : "closerequest"}
      data-size={size}
      data-animation={animation}
      style={styles({ "--_duration": durationValue(duration), "--_ease": easeValue(ease) }, style)}
      onCancel={handleCancel}
      onClick={handleClick}
      {...props}>
      {closeButton && (
        <button
          type="button"
          className="dialog-close-icon"
          aria-label="Close"
          command="close"
          commandfor={id}
          onClick={withFallback(undefined, () => dialogRef.current?.close())}>
          <Icon size={1.25}>
            <IoClose />
          </Icon>
        </button>
      )}

      {children}
    </dialog>
  );
}

export type DialogContentProps = Omit<ComponentPropsWithRef<"dialog">, "open" | "closedby"> & {
  /** Width: `sm` 24rem, `md` 32rem, `lg` 48rem. Never wider than the screen. */
  size?: "sm" | "md" | "lg";
  /** How it appears. Default: `scale` */
  animation?: "scale" | "fade" | "slide-up";
  /** Open and close time in milliseconds. Default: 300 */
  duration?: number;
  /** An easing token from base.css. Default: `power2-out` */
  ease?: Ease;
  /** Clicking the backdrop closes it. */
  closeOnOutsideClick?: boolean;
  /** Only its own buttons close it: no Escape, no outside click. */
  locked?: boolean;
  /** A confirmation. Announced as an alert, `locked`, and no close icon, unless you set them. */
  alert?: boolean;
  /** The × in the corner. Default: true, false for `alert` */
  closeButton?: boolean;
  render?: boolean;
};

// -----------------------------
//  Dialog Title and Dialog Description
// -----------------------------

/** Names the dialog for screen readers. An `h2` by default. */
export function DialogTitle({ as = "h2", ...props }: DialogTitleProps) {
  const { id } = useDialog();

  return (
    <Heading
      as={as}
      textStyle="h4"
      margin="3"
      maxWidth="none"
      {...props}
      id={`${id}-title`}
      className={clsx("dialog-title", props.className)}
    />
  );
}

export type DialogTitleProps = Partial<HeadingProps>;

/** Read out by screen readers when the dialog opens. */
export function DialogDescription(props: DialogDescriptionProps) {
  const { id } = useDialog();

  return (
    <Text
      as="p"
      textStyle="md"
      maxWidth="none"
      {...props}
      id={`${id}-description`}
      className={clsx("dialog-description", props.className)}
    />
  );
}

export type DialogDescriptionProps = Omit<TextProps, "as">;

/**
 * Browsers with the `command` attribute open and close the dialog themselves.
 * Others get the same from the click handler.
 */
function withFallback<E>(onClick: ((event: E) => void) | undefined, action: () => void) {
  return (event: E) => {
    onClick?.(event);
    if (!("command" in HTMLButtonElement.prototype)) action();
  };
}

css`
  @layer components {
    .dialog-component {
      --_duration: 300ms;
      --_ease: var(--power2-out);
      --_time: var(--_duration);
      --_size: 32rem;
      --_from-scale: 1;
      --_from-y: 0rem;

      inline-size: min(100% - var(--site-margin) * 2, var(--_size));
      max-inline-size: none;
      max-block-size: calc(100svh - var(--site-margin) * 2);
      margin: auto;
      padding: var(--sp-6);
      overflow-y: auto;
      overscroll-behavior: contain;

      border: none;
      border-radius: var(--radius-md);
      background-color: var(--bg-1);
      color: var(--text-1);

      /* Closed state. The open state and @starting-style below animate from here */
      opacity: 0;
      translate: 0 var(--_from-y);
      scale: var(--_from-scale);

      /* display and overlay keep the dialog on screen until the close animation ends */
      transition:
        opacity var(--_time) var(--_ease),
        scale var(--_time) var(--_ease),
        translate var(--_time) var(--_ease),
        display var(--_time) allow-discrete,
        overlay var(--_time) allow-discrete;

      &[open] {
        opacity: 1;
        translate: 0 0;
        scale: 1;

        @starting-style {
          opacity: 0;
          translate: 0 var(--_from-y);
          scale: var(--_from-scale);
        }
      }

      &::backdrop {
        background-color: rgb(0 0 0 / 0%);
        transition:
          background-color var(--_time) var(--_ease),
          display var(--_time) allow-discrete,
          overlay var(--_time) allow-discrete;
      }

      &[open]::backdrop {
        background-color: rgb(0 0 0 / 50%);

        @starting-style {
          background-color: rgb(0 0 0 / 0%);
        }
      }

      &[data-size="sm"] {
        --_size: 24rem;
      }
      &[data-size="lg"] {
        --_size: 48rem;
      }

      &[data-animation="scale"] {
        --_from-scale: 0.9;
      }
      &[data-animation="slide-up"] {
        --_from-y: var(--sp-8);
      }

      > :last-child {
        margin-block-end: 0;
      }

      @media (prefers-reduced-motion: reduce) {
        --_time: 0ms;
      }
    }

    /* Floats so the title wraps around it instead of running under it */
    .dialog-close-icon {
      float: inline-end;

      display: grid;
      place-items: center;

      inline-size: 2.5rem;
      block-size: 2.5rem;
      margin-block-start: calc(var(--sp-2) * -1);
      margin-inline: var(--sp-4) calc(var(--sp-2) * -1);

      border-radius: var(--radius-round);

      transition: background-color 200ms ease;

      @media (hover: hover) {
        &:hover {
          background-color: var(--bg-2);
        }
      }
    }

    /* Modal dialogs don't stop the page behind them from scrolling */
    :root:has(.dialog-component[open]) {
      overflow: hidden;
    }
  }
`;
