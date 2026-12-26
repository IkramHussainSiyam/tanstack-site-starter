// @ts-check

import { tanstackConfig } from "@tanstack/eslint-config";
import jsxA11y from "eslint-plugin-jsx-a11y";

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
  {
    ignores: [
      ".content-collections/**",
      "eslint.config.js",
      "prettier.config.js",
      "postcss.config.js",
    ],
  },
];
