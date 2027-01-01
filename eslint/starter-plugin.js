// @ts-check

/**
 * The component conventions from AGENTS.md, as ESLint rules. They only run on `src/components`.
 * Each message says how to fix the problem, so a person or an AI agent can act on it directly.
 */

import path from "node:path";

/** @typedef {import("eslint").Rule.RuleModule} RuleModule */
/** @typedef {import("eslint").Rule.RuleContext} RuleContext */

const isPascalCase = (/** @type {string} */ name) => /^[A-Z][A-Za-z0-9]*$/.test(name);

/** @param {any} node */
const isTypeDeclaration = (node) =>
  node.type === "TSTypeAliasDeclaration" || node.type === "TSInterfaceDeclaration";

/** The declaration inside `export ...`, or the statement itself. @param {any} statement */
const unwrap = (statement) =>
  statement.type === "ExportNamedDeclaration" && statement.declaration
    ? statement.declaration
    : statement;

/** @param {any} statement */
const isCssBlock = (statement) =>
  statement.type === "ExpressionStatement" &&
  statement.expression.type === "TaggedTemplateExpression" &&
  statement.expression.tag.type === "Identifier" &&
  statement.expression.tag.name === "css";

/** `Button` for `src/components/ui/Button.tsx`. @param {RuleContext} context */
const fileName = (context) => path.basename(context.filename, path.extname(context.filename));

/**
 * Exported components: `export function Name()` and `export const NameLink = createLink(...)`.
 * @param {any} program
 */
function exportedComponents(program) {
  /** @type {{ name: string, node: any, statement: any, fn: any }[]} */
  const components = [];

  for (const statement of program.body) {
    if (statement.type !== "ExportNamedDeclaration" || !statement.declaration) continue;
    const declaration = statement.declaration;

    if (
      declaration.type === "FunctionDeclaration" &&
      declaration.id &&
      isPascalCase(declaration.id.name)
    ) {
      components.push({
        name: declaration.id.name,
        node: declaration.id,
        statement,
        fn: declaration,
      });
    }

    if (declaration.type === "VariableDeclaration") {
      for (const declarator of declaration.declarations) {
        if (declarator.id.type === "Identifier" && isPascalCase(declarator.id.name)) {
          components.push({ name: declarator.id.name, node: declarator.id, statement, fn: null });
        }
      }
    }
  }

  return components;
}

/** @type {RuleModule} */
const fileOrder = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Components first, each type right under the code that uses it, css`` last.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program(program) {
        const statements = program.body.filter(
          (/** @type {any} */ s) => s.type !== "ImportDeclaration",
        );
        const source = context.sourceCode;

        // One css`` block, at the very bottom
        const cssBlocks = statements.filter(isCssBlock);
        for (const extra of cssBlocks.slice(1)) {
          context.report({
            node: extra,
            message:
              "Use one css`` block per file. Merge this one into the first (see AGENTS.md > Files).",
          });
        }
        if (cssBlocks.length > 0 && statements.at(-1) !== cssBlocks[0]) {
          context.report({
            node: cssBlocks[0],
            message:
              "Move the css`` block to the very bottom of the file, below every component and type (see AGENTS.md > Files).",
          });
        }

        // A type comes after the first code that uses it, so the markup reads first
        statements.forEach((/** @type {any} */ statement, /** @type {number} */ index) => {
          const declaration = unwrap(statement);
          if (!isTypeDeclaration(declaration)) return;

          const name = declaration.id.name;
          const usedBy = new RegExp(`\\b${name}\\b`);
          const firstUser = statements.find(
            (/** @type {any} */ other, /** @type {number} */ otherIndex) =>
              otherIndex !== index && !isCssBlock(other) && usedBy.test(source.getText(other)),
          );
          if (!firstUser) return;

          const userIndex = statements.indexOf(firstUser);
          const userDeclaration = unwrap(firstUser);
          const userName =
            userDeclaration.id?.name ?? userDeclaration.declarations?.[0]?.id?.name ?? "the code";

          if (userIndex > index) {
            context.report({
              node: declaration.id,
              message: `Move \`${name}\` below \`${userName}\`, the first code that uses it. Each type goes right under the component it belongs to (see AGENTS.md > Files).`,
            });
            return;
          }

          // …and before the next component starts
          const nextComponentIndex = statements.findIndex(
            (/** @type {any} */ other, /** @type {number} */ otherIndex) =>
              otherIndex > userIndex &&
              unwrap(other).type === "FunctionDeclaration" &&
              isPascalCase(unwrap(other).id?.name ?? ""),
          );
          if (nextComponentIndex !== -1 && index > nextComponentIndex) {
            context.report({
              node: declaration.id,
              message: `Move \`${name}\` up, right under \`${userName}\`, the first code that uses it. Each type goes right under the component it belongs to (see AGENTS.md > Files).`,
            });
          }
        });
      },
    };
  },
};

/** @type {RuleModule} */
const exportNames = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Every export starts with the file name; only components and types are exported.",
    },
    schema: [],
  },
  create(context) {
    const prefix = fileName(context);

    /** @param {any} node @param {string} name */
    function check(node, name) {
      if (!isPascalCase(name)) {
        context.report({
          node,
          message: `\`${name}\` isn't a component or type. Component files export only those: move it to src/utils (see AGENTS.md > Files).`,
        });
      } else if (!name.startsWith(prefix)) {
        context.report({
          node,
          message: `Rename \`${name}\` to start with \`${prefix}\`, the file name. Parts start with their parent's name, like \`ButtonIcon\` in Button.tsx (see AGENTS.md > Files).`,
        });
      }
    }

    return {
      ExportNamedDeclaration(node) {
        const declaration = /** @type {any} */ (node.declaration);
        if (!declaration) return;
        if (declaration.type === "VariableDeclaration") {
          for (const declarator of declaration.declarations) {
            if (declarator.id.type === "Identifier") check(declarator.id, declarator.id.name);
          }
        } else if (declaration.id) {
          check(declaration.id, declaration.id.name);
        }
      },
    };
  },
};

/** @type {RuleModule} */
const componentDocs = {
  meta: {
    type: "suggestion",
    docs: { description: "Every exported component has a JSDoc." },
    schema: [],
  },
  create(context) {
    return {
      Program(program) {
        for (const { name, node, statement } of exportedComponents(program)) {
          const comment = context.sourceCode.getCommentsBefore(statement).at(-1);
          const hasDoc =
            comment?.type === "Block" &&
            comment.value.startsWith("*") &&
            /** @type {any} */ (comment).loc.end.line >= statement.loc.start.line - 1;
          if (!hasDoc) {
            context.report({
              node,
              message: `Add a JSDoc above \`${name}\`: what it is and when to use it, then \`@props\` with its own props (see AGENTS.md > Docs).`,
            });
          }
        }
      },
    };
  },
};

/** @type {RuleModule} */
const componentProps = {
  meta: {
    type: "suggestion",
    docs: {
      description: "`render` prop, a named `<Component>Props` type, and `...props` for the rest.",
    },
    schema: [],
  },
  create(context) {
    const isSection = context.filename.split(path.sep).includes("sections");

    return {
      Program(program) {
        const localTypes = new Map();
        for (const statement of program.body) {
          const declaration = unwrap(statement);
          if (isTypeDeclaration(declaration)) {
            localTypes.set(declaration.id.name, statement.type === "ExportNamedDeclaration");
          }
        }

        for (const { name, node, fn } of exportedComponents(program)) {
          if (!fn) continue; // createLink() versions get their props from the component they wrap
          const param = fn.params[0];
          const expected = `${name}Props`;

          // Props type: a named type, `<Component>Props` when it's declared here, and exported
          const annotation = param?.typeAnnotation?.typeAnnotation;
          if (param && annotation) {
            const typeName =
              annotation.type === "TSTypeReference" ? annotation.typeName.name : null;
            if (!typeName || !typeName.endsWith("Props")) {
              context.report({
                node: param,
                message: `Give \`${name}\`'s props a named type: \`export type ${expected} = ...\` below the component (see AGENTS.md > Props).`,
              });
            } else if (localTypes.has(typeName) && typeName !== expected) {
              context.report({
                node: param,
                message: `Rename \`${typeName}\` to \`${expected}\` (see AGENTS.md > Props).`,
              });
            } else if (localTypes.get(typeName) === false) {
              context.report({
                node: param,
                message: `Export \`${typeName}\`, so other code can use it (see AGENTS.md > Props).`,
              });
            }
          }

          if (param?.type === "ObjectPattern") {
            // The rest is always called `props`
            const rest = param.properties.find((/** @type {any} */ p) => p.type === "RestElement");
            if (rest && rest.argument.name !== "props") {
              context.report({
                node: rest,
                message: `Call the rest \`...props\`, not \`...${rest.argument.name}\` (see AGENTS.md > Props).`,
              });
            }
          }

          if (isSection) continue;

          // `render`: destructured here, or handed on to another component with {...props}
          const takesRender =
            param?.type === "ObjectPattern" &&
            param.properties.some(
              (/** @type {any} */ p) =>
                p.type === "Property" && p.key.type === "Identifier" && p.key.name === "render",
            );
          const restName =
            param?.type === "Identifier"
              ? param.name
              : param?.type === "ObjectPattern"
                ? param.properties.find((/** @type {any} */ p) => p.type === "RestElement")
                    ?.argument.name
                : undefined;
          const body = context.sourceCode.getText(fn.body);
          const handsOn =
            restName !== undefined &&
            // `=>` inside an attribute (an arrow function) doesn't end the tag
            new RegExp(`<[A-Z][\\w.]*(?:=>|[^>])*\\{\\.\\.\\.${restName}\\}`, "s").test(body);

          if (!takesRender && !handsOn) {
            context.report({
              node,
              message: `\`${name}\` needs a \`render\` prop: add \`render?: boolean\` to \`${expected}\`, destructure \`render = true\`, and \`if (!render) return null;\` (see AGENTS.md > Props).`,
            });
          }
        }
      },
    };
  },
};

/** @type {RuleModule} */
const noGapProp = {
  meta: {
    type: "suggestion",
    docs: { description: "Gaps are two props, `rowGap` and `colGap`." },
    schema: [],
  },
  create(context) {
    return {
      TSPropertySignature(node) {
        const key = /** @type {any} */ (node.key);
        if (key.type === "Identifier" && key.name === "gap") {
          context.report({
            node,
            message:
              "Use two props, `rowGap` and `colGap`, instead of `gap` (see AGENTS.md > Props).",
          });
        }
      },
    };
  },
};

const plugin = {
  meta: { name: "starter" },
  rules: {
    "file-order": fileOrder,
    "export-names": exportNames,
    "component-docs": componentDocs,
    "component-props": componentProps,
    "no-gap-prop": noGapProp,
  },
};

export default plugin;
