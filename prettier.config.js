//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  jsxSingleQuote: false,
  quoteProps: "as-needed",
  trailingComma: "all",
  bracketSpacing: true,
  bracketSameLine: true,
  arrowParens: "always",
  proseWrap: "preserve",
  htmlWhitespaceSensitivity: "css",
  endOfLine: "auto",
  singleAttributePerLine: false,
  embeddedLanguageFormatting: "auto",
  objectWrap: "preserve",
  overrides: [
    {
      // Examples in the docs are short and annotated; formatting them would move the comments
      files: ["AGENTS.md", ".claude/skills/**/*.md"],
      options: { embeddedLanguageFormatting: "off" },
    },
  ],
};

export default config;
