import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { IoCheckmarkOutline } from "react-icons/io5";
import { Icon } from "../ui/Icon";

/**
 * A list with an icon in front of each item, a checkmark by default.
 *
 * @props `render`
 *
 * @example
 * // --- Anatomy ---
 * <List>
 *   <ListItem>...</ListItem>
 *   <ListItem icon={<LuStar />}>...</ListItem>
 * </List>
 */
export function List({ render = true, className, ...props }: ListProps) {
  if (!render) {
    return null;
  }

  return <ul className={clsx("list", className)} {...props} />;
}

export type ListProps = ComponentPropsWithRef<"ul"> & {
  render?: boolean;
};

/**
 * One item in a `List`.
 *
 * @props `icon`, `render`
 */
export function ListItem({ icon, render = true, className, children, ...props }: ListItemProps) {
  if (!render) {
    return null;
  }

  return (
    <li className={clsx("list-item", className)} {...props}>
      <Icon>{icon ?? <IoCheckmarkOutline />}</Icon>
      {children}
    </li>
  );
}

export type ListItemProps = ComponentPropsWithRef<"li"> & {
  /** Replaces the checkmark for this item. */
  icon?: ReactNode;
  render?: boolean;
};

css`
  @layer compositions {
    .list {
      display: flex;
      flex-direction: column;
      row-gap: var(--sp-2);

      .list-item {
        display: flex;
        align-items: baseline;
        column-gap: var(--sp-1);
      }
    }
  }
`;
