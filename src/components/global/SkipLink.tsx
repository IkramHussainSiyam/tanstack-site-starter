/**
 * The first Tab stop on every page. Hidden until it has keyboard focus.
 *
 * @props `render`
 */
export function SkipLink({ render = true }: SkipLinkProps) {
  if (!render) {
    return null;
  }

  return (
    <a href="#main" className="skip-link-component">
      Skip to main content
    </a>
  );
}

export type SkipLinkProps = {
  render?: boolean;
};

css`
  @layer components {
    .skip-link-component {
      position: fixed;
      inset-block-start: var(--sp-2);
      inset-inline-start: var(--sp-2);
      z-index: var(--z-top);

      padding-block: var(--sp-2);
      padding-inline: var(--sp-4);

      border-radius: var(--radius-sm);
      background-color: var(--text-1);
      color: var(--bg-1);

      translate: 0 calc(-100% - var(--sp-2) * 2);

      &:focus {
        translate: 0 0;
      }
    }
  }
`;
