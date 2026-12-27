import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { IoCheckmarkOutline } from "react-icons/io5";
import { Icon } from "../ui/Icon";

export function List({ className, ...props }: ListProps) {
  return <ul className={clsx("list", className)} {...props} />;
}

export function ListItem({ className, children, icon, ...props }: ListItemProps) {
  return (
    <li className={clsx("list-item", className)} {...props}>
      <Icon>{icon || <IoCheckmarkOutline />}</Icon>
      {children}
    </li>
  );
}

css`
  @layer components {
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

type ListProps = ComponentPropsWithRef<"ul"> & {};

type ListItemProps = ComponentPropsWithRef<"li"> & {
  icon?: ReactNode;
};
