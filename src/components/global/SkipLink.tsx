/**
 * @props `render`, `target`, `label`
 */
export default function SkipLink({ render = true }: Props) {
  if (!render) {
    return null;
  }

  return (
    <a href="#main" className="skip-link">
      Skip to main content
    </a>
  );
}

css`
  @layer compositions {
    .skip-link {
      position: fixed;
      inset-block-start: 0;
      inset-inline-start: 0;
      z-index: var(--z-sticky);

      translate: 0 calc(-100% - var(--space-2) * 2);
      opacity: 0;
    }
  }
`;

type Props = {
  render?: boolean;
};
