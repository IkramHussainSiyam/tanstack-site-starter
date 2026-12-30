import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { BiChevronDown } from "react-icons/bi";
import { Icon } from "../ui/Icon";

/**
 * @props `variant`, `render`
 */
export function Accordion({
  variant,
  render = true,

  className,
  ...props
}: AccordionProps) {
  if (!render) {
    return null;
  }

  return (
    <div className={clsx("accordion-component", className)} data-variant={variant} {...props} />
  );
}

export type AccordionProps = ComponentPropsWithRef<"div"> & {
  variant?: "base";
  render?: boolean;
};

/**
 * @props `title`, `render`
 */
export function AccordionItem({
  title,
  render = true,

  className,
  children,
  ...props
}: AccordionItemProps) {
  if (!render) {
    return null;
  }

  return (
    <details className={clsx("accordion-item", className)} {...props}>
      <summary className="accordion-title">
        {title}

        <Icon className="accordion-icon">
          <BiChevronDown />
        </Icon>
      </summary>

      <div className="accordion-content">
        <div className="accordion-content-inner">{children}</div>
      </div>
    </details>
  );
}

export type AccordionItemProps = ComponentPropsWithRef<"details"> & {
  title: string;
  children: ReactNode;
  render?: boolean;
};

css`
  @layer components {
    .accordion-component {
      display: grid;
      row-gap: 0rem;
    }

    .accordion-item:not(:last-child) {
      border-bottom: var(--border-w-1) solid var(--border-c-1);
    }

    .accordion-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-block: var(--sp-5);

      font-size: var(--h6-fs);
      font-weight: var(--h6-fw);
      line-height: var(--h6-lh);

      cursor: pointer;
      user-select: none;
    }

    .accordion-content {
      min-block-size: 0;
      overflow: clip;
    }

    .accordion-content-inner {
      padding-block-end: var(--sp-5);
    }

    .accordion-icon {
      inline-size: var(--h6-fs);

      transition: transform 200ms ease;
    }

    .accordion-item[open] .accordion-icon {
      transform: rotate(180deg);
    }

    .accordion-item::details-content {
      display: grid;
      grid-template-rows: 0fr;
      transition:
        grid-template-rows 200ms ease,
        content-visibility 200ms allow-discrete;
    }

    .accordion-item[open]::details-content {
      grid-template-rows: 1fr;
    }
  }
`;
