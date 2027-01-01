// @ts-check

import { tanstackConfig } from "@tanstack/eslint-config";
import jsxA11y from "eslint-plugin-jsx-a11y";
import starter from "./eslint/starter-plugin.js";

export default [
  ...tanstackConfig,
  jsxA11y.flatConfigs.recommended,
  {
    settings: {
      "jsx-a11y": {
        polymorphicPropName: "as",
        components: {
          Link: "a",
        },
      },
    },
    rules: {
      "import/no-cycle": "off",
      "import/order": "off",
      "sort-imports": "off",
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/require-await": "off",
      "pnpm/json-enforce-catalog": "off",
      "import/consistent-type-specifier-style": "off",
      "@typescript-eslint/naming-convention": "off",
      "jsx-a11y/anchor-is-valid": ["error", { components: ["Link"], specialLink: ["to"] }],
    },
  },
  // The component conventions in AGENTS.md
  {
    files: ["src/components/**/*.tsx"],
    plugins: { starter },
    rules: {
      "import/no-default-export": "error",
      "starter/file-order": "error",
      "starter/export-names": "error",
      "starter/component-docs": "error",
      "starter/component-props": "error",
      "starter/no-gap-prop": "error",
    },
  },
  {
    ignores: [
      ".content-collections/**",
      "eslint.config.js",
      "eslint/**",
      "scripts/**",
      "stylelint.config.js",
      "prettier.config.js",
      "postcss.config.js",
    ],
  },
];
