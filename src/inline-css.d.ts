// Types for the css`...` tag that vite-plugin-inline-global-css removes at build time.
// Put this file anywhere your tsconfig "include" covers (for example src/inline-css.d.ts).
export {};

declare global {
  /**
   * Global CSS for this file. It must be a top-level statement, and it cannot use
   * interpolation (`${}`): the type below rejects any interpolated value.
   */
  function css(strings: TemplateStringsArray, ...values: never[]): void;
}
