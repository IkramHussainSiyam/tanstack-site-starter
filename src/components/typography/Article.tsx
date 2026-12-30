import type { PolymorphicProps } from "#/types";
import clsx from "clsx";
import type { ElementType } from "react";

/**
 * @props `as`, `render`
 */
export function Article<Tag extends ArticleTag = "article">({
  as,
  render = true,

  className,
  ...props
}: ArticleProps<Tag>) {
  const As = (as ?? "article") as ElementType;

  if (!render) {
    return null;
  }

  return <As className={clsx("article", className)} {...props} />;
}

export type ArticleProps<Tag extends ArticleTag = "article"> = PolymorphicProps<
  Tag,
  {
    render?: boolean;
  }
>;

export type ArticleTag = "article" | "div";

css`
  @layer compositions {
    .article {
      --_font-body: var(--ff-body);
      --_font-heading: var(--ff-heading);
      --_font-mono: "Menlo", monospace;
      --_flow: 1.5em;

      overflow-wrap: break-word;

      > * {
        margin-block-end: var(--_flow);
      }

      /* Paragraphs */
      font-family: var(--_font-body);
      font-size: var(--text-md-fs);
      line-height: var(--text-md-lh);

      /* Headings. */
      :where(h1, h2, h3, h4, h5, h6) {
        font-family: var(--_font-heading);
        font-weight: var(--fw-regular);
        line-height: var(--lh-md);
      }
      :where(h1, h2, h3) {
        margin-block-end: calc(var(--_flow) / 3);
      }
      :where(h2, h3) {
        margin-block-start: calc(var(--_flow) / 1.2);
      }
      :where(h4, h5, h6) {
        margin-block-start: var(--_flow);
        margin-block-end: calc(var(--_flow) / 2);
      }

      :where(h1) {
        font-size: fluid(3.25rem, 3rem);
      }
      :where(h2) {
        font-size: fluid(3rem, 2.25rem);
      }
      :where(h3) {
        font-size: fluid(2.25rem, 2rem);

        margin-block-end: calc(var(--_flow) / 2.4);
      }
      :where(h4) {
        font-size: 1.5rem;
      }
      :where(h5) {
        font-size: 1.25rem;
      }
      :where(h6) {
        font-size: 1.125rem;
      }

      /* Links. */
      :where(a) {
        font-weight: var(--fw-bold);
        text-decoration: 0.0625rem underline currentColor;
        text-underline-offset: 0.25em;
      }

      /* Inline semantics. */
      :where(strong, b) {
        font-weight: var(--fw-bold);
      }

      :where(abbr[title]) {
        text-decoration-line: underline;
        text-decoration-style: dotted;
        text-underline-offset: 0.25em;
        cursor: help;
      }
      :where(del, s) {
        color: var(--text-2);
        text-decoration-line: line-through;
      }

      /* Lists. */
      :where(ul) {
        list-style-type: disc;
      }
      :where(ol) {
        list-style-type: decimal;
      }
      :where(ul ul) {
        list-style-type: circle;
      }
      :where(ul ul ul) {
        list-style-type: square;
      }
      :where(ol[type="a" i]) {
        list-style-type: lower-alpha;
      }
      :where(ol[type="i" i]) {
        list-style-type: lower-roman;
      }
      :where(ol[type="A" s]) {
        list-style-type: upper-alpha;
      }
      :where(ol[type="I" s]) {
        list-style-type: upper-roman;
      }
      :where(ul, ol) {
        padding-inline-start: 1.75em;
      }
      :where(li) {
        margin-block-end: calc(var(--_flow) / 3.5);
      }
      :where(li > p, li > ul, li > ol) {
        margin-block-start: calc(var(--_flow) / 3.5);
      }
      :where(ul > li)::marker {
        color: var(--text-1);
      }
      :where(ol > li)::marker {
        color: var(--text-1);
      }

      /* Disclosures. */
      :where(details) {
        margin-block-end: var(--_flow);
      }
      :where(summary) {
        cursor: pointer;
        font-weight: var(--fw-medium);
      }
      :where(summary)::marker {
        color: var(--text-1);
      }

      /* Keyboard keys. */
      :where(kbd) {
        font-family: inherit;
        font-size: 0.85em;
        font-weight: var(--fw-medium);
        border: var(--border-w-1) solid var(--border-c-1);
        border-block-end-width: var(--border-w-2);
        border-radius: 0.25em;
        padding: 0.0625em 0.35em;
      }

      /* Inline code. */
      :where(:not(pre) > code) {
        background-color: var(--bg-2);
        font-family: var(--_font-mono);
        border-radius: 0.25em;
        padding: 0.125em 0.3em;
      }

      /* Code blocks. */
      :where(pre) {
        background-color: var(--bg-2);
        font-family: var(--_font-mono);
        font-size: 0.875em;
        line-height: 1.5;
        tab-size: 2;
        direction: ltr;
        border-radius: 0.5em;
        padding: 1em;
        overflow-x: auto;
        margin-block-end: var(--_flow);
      }
      :where(pre code) {
        background-color: transparent;
        font-family: inherit;
        font-size: inherit;
        padding: 0;
        border-radius: 0;
      }

      /* Blockquote. */
      :where(blockquote) {
        border-inline-start: 0.125rem solid currentColor;
        padding-inline-start: 1.25em;
        margin-block-end: var(--_flow);
        margin-inline: 0;
      }

      /* Dividers. */

      :where(hr) {
        border: 0;
        border-block-start: 0.0625rem solid var(--border-c-1);

        margin-block-start: calc(var(--_flow) * 1.75);
        margin-block-end: var(--_flow);
      }

      :where(*:has(+ hr)) {
        margin-block-end: 0;
      }

      :where(hr + *) {
        margin-block-start: 0;
      }

      /* Math. */
      :where(math[display="block"]) {
        margin-block-end: var(--_flow);

        overflow-x: auto;
        overflow-y: hidden;
        padding-block: 0.25em;
      }

      /* Media. */
      :where(img, video) {
        border-radius: var(--radius-md);
        max-inline-size: 100%;
        block-size: auto;
        object-fit: cover;

        margin-block-end: calc(var(--_flow) / 1.5);
      }
      :where(figure) {
        margin-inline: 0;
        margin-block-start: var(--_flow);
        margin-block-end: calc(var(--_flow) * 1.75);
      }
      :where(figcaption, caption) {
        color: color-mix(in srgb, currentColor 70%, transparent);
        font-size: var(--text-sm-fs);
        text-align: center;
      }
      :where(caption) {
        caption-side: bottom;
        margin-block-start: 1em;
      }

      /* Tables: same look as <Table> in components/ui/Table.tsx. Markdown can't wrap a table
         in a scroll container, so the table itself scrolls (and sizes to its content). */
      :where(table) {
        display: block;
        max-inline-size: 100%;
        overflow-x: auto;

        border-collapse: collapse;
        font-size: var(--text-sm-fs);
        line-height: 1.5;
        font-variant-numeric: tabular-nums;
        margin-block-end: var(--_flow);
      }

      :where(th, td) {
        padding-block: 0.625em;
        padding-inline: 0.5em;
        text-align: start;
        vertical-align: middle;
        border-block-end: var(--border-w-1) solid var(--border-c-1);
      }
      :where(th) {
        font-weight: var(--fw-medium);
      }
      :where(thead th) {
        white-space: nowrap;
      }
      :where(tbody tr:last-child) > :where(th, td) {
        border-block-end: 0;
      }
      :where(tfoot) :where(th, td) {
        background-color: color-mix(in srgb, var(--bg-2) 40%, transparent);
        font-weight: var(--fw-medium);
        border-block-start: var(--border-w-1) solid var(--border-c-1);
        border-block-end: 0;
      }

      /* Markdown alignment (:--- :---: ---:) */
      :where(th[align="center"], td[align="center"]) {
        text-align: center;
      }
      :where(th[align="right"], td[align="right"]) {
        text-align: end;
      }

      @media print {
        :where(pre, table, blockquote, figure) {
          break-inside: avoid;
        }
        :where(h1, h2, h3, h4) {
          break-after: avoid;
        }
      }

      :where(:last-child),
      :where(:last-child) > :where(:last-child),
      :where(
        li > :last-child,
        blockquote > :last-child,
        td > :last-child,
        th > :last-child,
        figure > :last-child,
        figure > picture > img
      ) {
        margin-block-end: 0;
      }

      > *:first-child {
        margin-block-start: 0;
      }
    }
  }
`;
