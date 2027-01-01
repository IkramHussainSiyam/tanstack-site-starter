import type { Space } from "#/types";
import { spaceValue, styles } from "#/utils";
import clsx from "clsx";
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from "react";
import { useId } from "react";
import { GoChevronDown } from "react-icons/go";
import { Text } from "../typography/Text";
import { Icon } from "./Icon";

/**
 * Every field brings its own label, hint and error.
 * `className` and `style` go on the wrapper, all other props go on the input itself.
 *
 * @props `rowGap`, `render`
 *
 * @example
 * // --- Anatomy ---
 * <Form>
 *   <FormInput label="Email" name="email" type="email" required />
 *   <FormSelect label="Country" name="country">
 *     <option value="uk">United Kingdom</option>
 *   </FormSelect>
 *   <FormTextarea label="Message" name="message" hint="Max 500 characters" />
 *
 *   <FormFieldset variant="choices" label="Budget">
 *     <FormRadio label="Small" name="budget" value="small" />
 *     <FormRadio label="Large" name="budget" value="large" />
 *   </FormFieldset>
 *
 *   <Button as="button" type="submit" variant="primary">Send</Button>
 * </Form>
 */
export function Form({ rowGap, render = true, className, style, ...props }: FormProps) {
  if (!render) {
    return null;
  }

  return (
    <form
      className={clsx("form-component", className)}
      style={styles({ "--_row-gap": spaceValue(rowGap) }, style)}
      {...props}
    />
  );
}

export type FormProps = ComponentPropsWithRef<"form"> & {
  rowGap?: Space;
  render?: boolean;
};

// -----------------------------
//  Form Fieldset
// -----------------------------

/**
 * `section` stacks a group of fields under a title.
 * `choices` puts radios or checkboxes in a row that wraps.
 *
 * @props `variant`, `label`, `labelVariant`, `hint`, `error`, `rowGap`, `colGap`, `render`
 */
export function FormFieldset({
  variant,
  label,
  labelVariant = "visible",
  hint,
  error,
  rowGap,
  colGap,
  render = true,

  className,
  style,
  children,
  "aria-describedby": describedBy,
  ...props
}: FormFieldsetProps) {
  const messageId = useId();

  if (!render) {
    return null;
  }

  return (
    <fieldset
      className={clsx("form-fieldset", className)}
      data-variant={variant}
      aria-describedby={describedByIds(messageId, hint, error, describedBy)}
      style={styles({ "--_row-gap": spaceValue(rowGap), "--_col-gap": spaceValue(colGap) }, style)}
      {...props}>
      <Text
        as="legend"
        textStyle={variant === "section" ? "h5" : "inherit"}
        className={clsx("form-legend", labelVariant === "sr-only" && "sr-only")}
        maxWidth="none">
        {label}
      </Text>

      {children}

      <FormMessages id={messageId} hint={hint} error={error} />
    </fieldset>
  );
}

export type FormFieldsetProps = ComponentPropsWithRef<"fieldset"> &
  FormLabelProps &
  FormMessageProps & {
    variant: "section" | "choices";
    rowGap?: Space;
    colGap?: Space;
  };

type FormLabelProps = {
  label: ReactNode;
  /** `sr-only` hides the label, but screen readers still read it. */
  labelVariant?: "visible" | "sr-only";
  render?: boolean;
};

type FormMessageProps = {
  /** Help text below the field. */
  hint?: ReactNode;
  /** Shows the message and marks the field as invalid. */
  error?: ReactNode;
};

// -----------------------------
//  Form Input
// -----------------------------

/**
 * For all text-like inputs, and `date`, `file`, `range`, `color`.
 * `children` show below the input, for example an `<output>` or a `<datalist>`.
 *
 * @props `label`, `labelVariant`, `hint`, `error`, `render`, and all `input` props
 */
export function FormInput({ type = "text", children, ...props }: FormInputProps) {
  return (
    <FormField
      {...props}
      after={children}
      control={(fieldProps) => <input className="form-control" type={type} {...fieldProps} />}
    />
  );
}

export type FormInputProps = Omit<ComponentPropsWithRef<"input">, "type"> &
  FormLabelProps &
  FormMessageProps & {
    name: string;
    /** For `checkbox` and `radio`, use `FormCheckbox` and `FormRadio`. */
    type?: InputType;
  };

type InputType =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "url"
  | "search"
  | "number"
  | "range"
  | "date"
  | "time"
  | "datetime-local"
  | "month"
  | "week"
  | "file"
  | "color";

// -----------------------------
//  Form Textarea
// -----------------------------

/**
 * A multi-line text field with its label, hint and error. Four rows tall by default.
 *
 * @props `label`, `labelVariant`, `hint`, `error`, `render`, and all `textarea` props
 */
export function FormTextarea({ rows = 4, ...props }: FormTextareaProps) {
  return (
    <FormField
      {...props}
      control={(fieldProps) => <textarea className="form-control" rows={rows} {...fieldProps} />}
    />
  );
}

export type FormTextareaProps = Omit<ComponentPropsWithRef<"textarea">, "children"> &
  FormLabelProps &
  FormMessageProps & { name: string };

// -----------------------------
//  Form Select
// -----------------------------

/**
 * `children` are the `<option>`s. Give the first one `value=""` to use it as a placeholder.
 *
 * @props `label`, `labelVariant`, `hint`, `error`, `render`, and all `select` props
 */
export function FormSelect({ children, ...props }: FormSelectProps) {
  return (
    <FormField
      {...props}
      control={(fieldProps) => (
        <div className="form-select">
          <select className="form-control" {...fieldProps}>
            {children}
          </select>
          <Icon>
            <GoChevronDown />
          </Icon>
        </div>
      )}
    />
  );
}

export type FormSelectProps = Omit<ComponentPropsWithRef<"select">, "multiple" | "size"> &
  FormLabelProps &
  FormMessageProps & { name: string };

// -----------------------------
//  Form Checkbox and Form Radio
// -----------------------------

/**
 * Put related checkboxes in `<FormFieldset variant="choices">`.
 *
 * @props `label`, `hint`, `error`, `render`, and all `input` props
 */
export function FormCheckbox(props: FormCheckboxProps) {
  return <FormChoice type="checkbox" {...props} />;
}

export type FormCheckboxProps = FormChoiceProps;

type FormChoiceProps = ComponentPropsWithRef<"input"> &
  FormMessageProps & {
    label: ReactNode;
    name: string;
    render?: boolean;
  };

/**
 * Always inside `<FormFieldset variant="choices">`. Radios with the same `name` are one group.
 *
 * @props `label`, `hint`, `error`, `render`, and all `input` props
 */
export function FormRadio(props: FormRadioProps) {
  return <FormChoice type="radio" {...props} />;
}

export type FormRadioProps = FormChoiceProps;

// -----------------------------
//  Shared parts, only used in this file
// -----------------------------

/** Label on top, control below, then the hint and error. */
function FormField<TProps extends ControlProps>({
  label,
  labelVariant = "visible",
  hint,
  error,
  control,
  after,
  render = true,

  className,
  style,
  ...props
}: FormFieldProps<TProps>) {
  const autoId = useId();
  const id = props.id ?? autoId;

  if (!render) {
    return null;
  }

  // TypeScript cannot see that `props` is still TProps after taking props out of it
  const inputProps = {
    ...props,
    ...controlProps(id, hint, error, props["aria-describedby"]),
  } as unknown as TProps;

  return (
    <div className={clsx("form-field", className)} style={style}>
      <Text
        as="label"
        textStyle="inherit"
        className={clsx("form-label", labelVariant === "sr-only" && "sr-only")}
        maxWidth="none"
        htmlFor={id}>
        {label}
        {props.required && <RequiredMark />}
      </Text>

      {control(inputProps)}
      {after}

      <FormMessages id={id} hint={hint} error={error} />
    </div>
  );
}

type ControlProps = {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
};

type FormFieldProps<TProps extends ControlProps> = TProps &
  FormLabelProps &
  FormMessageProps & {
    control: (props: TProps) => ReactNode;
    after?: ReactNode;
    className?: string;
    style?: CSSProperties;
  };

/** Control first, label next to it. */
function FormChoice({
  label,
  hint,
  error,
  render = true,

  className,
  style,
  ...props
}: FormChoiceProps) {
  const autoId = useId();
  const id = props.id ?? autoId;

  if (!render) {
    return null;
  }

  return (
    <div className={clsx("form-field", className)} style={style}>
      <label className="form-choice">
        <input {...props} {...controlProps(id, hint, error, props["aria-describedby"])} />
        <span>
          {label}
          {props.required && props.type === "checkbox" && <RequiredMark />}
        </span>
      </label>

      <FormMessages id={id} hint={hint} error={error} />
    </div>
  );
}

function FormMessages({ id, hint, error }: FormMessagesProps) {
  return (
    <>
      {hint && (
        <Text
          as="p"
          textStyle="sm"
          margin="none"
          maxWidth="none"
          className="form-hint"
          id={`${id}-hint`}>
          {hint}
        </Text>
      )}
      {error && (
        <Text
          as="p"
          textStyle="sm"
          margin="none"
          maxWidth="none"
          className="form-error"
          id={`${id}-error`}>
          {error}
        </Text>
      )}
    </>
  );
}

type FormMessagesProps = FormMessageProps & { id: string };

/** Hidden from screen readers, because the `required` attribute already tells them. */
function RequiredMark() {
  return <span aria-hidden="true"> *</span>;
}

/** Connects the control to its label, hint and error. */
function controlProps(id: string, hint?: ReactNode, error?: ReactNode, describedBy?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedByIds(id, hint, error, describedBy),
  };
}

function describedByIds(id: string, hint?: ReactNode, error?: ReactNode, describedBy?: string) {
  return clsx(describedBy, hint && `${id}-hint`, error && `${id}-error`) || undefined;
}

css`
  @layer components {
    .form-component {
      --_row-gap: var(--sp-5);

      display: flex;
      flex-direction: column;
      row-gap: var(--_row-gap);
      inline-size: 100%;
    }

    .form-fieldset {
      --_row-gap: var(--sp-5);
      --_col-gap: var(--sp-5);

      position: relative;

      display: flex;
      row-gap: var(--_row-gap);
      column-gap: var(--_col-gap);

      min-inline-size: 0;

      &[data-variant="section"] {
        flex-direction: column;
      }

      &[data-variant="choices"] {
        --_row-gap: var(--sp-1);

        flex-wrap: wrap;

        & > .form-legend {
          margin-block-end: var(--sp-1);
          font-weight: var(--fw-medium);
        }

        & > :is(.form-hint, .form-error) {
          flex-basis: 100%;
        }
      }
    }

    .form-field {
      position: relative;

      display: flex;
      flex-direction: column;
      row-gap: var(--sp-1);

      min-inline-size: 0;
    }

    .form-label {
      font-weight: var(--fw-medium);
    }

    .form-hint {
      color: var(--text-2);
    }

    .form-error {
      color: var(--destructive);
    }

    .form-control {
      inline-size: 100%;
      min-block-size: 3rem;
      padding-block: var(--sp-2);
      padding-inline: var(--sp-3);

      /* iOS zooms the page in when the text of a focused input is below 1rem */
      font-size: max(1rem, var(--text-md-fs));
      line-height: var(--lh-md);

      border: var(--border-w-1) solid var(--field-border);
      border-radius: var(--radius-sm);

      transition: border-color 200ms ease;

      &::placeholder {
        color: var(--text-2);
      }

      &:focus {
        border-color: var(--text-1);
      }

      /* :user-invalid is the browser's own check, after the visitor used the field */
      &:is([aria-invalid="true"], :user-invalid) {
        border-color: var(--destructive);
      }

      &[type="range"] {
        min-block-size: 1.5rem;
        padding: 0;

        border: none;
        accent-color: var(--text-1);

        cursor: pointer;
      }

      &[type="color"] {
        inline-size: 5rem;
        padding: var(--sp-1);
        cursor: pointer;
      }

      &[type="file"] {
        cursor: pointer;

        &::file-selector-button {
          margin-inline-end: var(--sp-2);
          font-weight: var(--fw-medium);
          text-decoration: underline;
          cursor: pointer;
        }
      }
    }

    .form-select {
      display: grid;
      align-items: center;

      & > * {
        grid-area: 1 / 1;
      }

      & > .form-control {
        padding-inline-end: calc(var(--sp-3) * 2 + 1rem);
        appearance: none;
        cursor: pointer;
      }

      & > .icon {
        justify-self: end;
        margin-inline-end: var(--sp-3);
        pointer-events: none;
      }
    }

    .form-choice {
      display: flex;
      align-items: flex-start;
      column-gap: var(--sp-1);

      inline-size: fit-content;

      cursor: pointer;

      & > input {
        flex: none;

        inline-size: 1.125rem;
        block-size: 1.125rem;
        /* Centers it on the first line of the label */
        margin-block-start: calc((1lh - 1.125rem) / 2);

        accent-color: var(--text-1);

        cursor: inherit;
      }
    }

    :is(.form-control, .form-choice > input):disabled,
    .form-choice:has(:disabled) {
      cursor: not-allowed;
    }

    .form-field:has(.form-control:disabled, .form-choice > input:disabled) {
      opacity: 0.5;
    }
  }
`;
