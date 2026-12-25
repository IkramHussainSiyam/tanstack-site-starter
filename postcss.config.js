const breakpoints = {
  lg: "64em", // 1024px
  md: "48em", // 768px
  sm: "30em", // 480px
};

const FLUID = /(?<![\w-])fluid\(([^()]*)\)/g;
const BKP = /(?<![\w-])bkp\(([^()]*)\)/g;
const REM = /^(\d*\.?\d+)rem$/;

// The screen range comes from --site-fluid in src/styles/base.css, so it is set in one place only.
function fluid(args, fail) {
  const [max, min, ...extra] = args
    .split(",")
    .map((arg) => Number(REM.exec(arg.trim())?.[1] ?? NaN));

  if (extra.length > 0 || !Number.isFinite(max) || !Number.isFinite(min)) {
    throw fail(`fluid(${args}) needs two rem values: fluid(max, min), e.g. fluid(5rem, 3rem)`);
  }
  if (max <= min) {
    throw fail(`fluid(${args}) has the values swapped: the larger one goes first`);
  }

  const growth = Number((max - min).toFixed(4));
  return `clamp(${min}rem, ${min}rem + ${growth} * var(--site-fluid), ${max}rem)`;
}

function bkp(arg, fail) {
  const name = arg.trim();
  if (!Object.hasOwn(breakpoints, name)) {
    const names = Object.keys(breakpoints).join(", ");
    throw fail(`bkp(${name}) is not a breakpoint. Use one of: ${names}`);
  }
  return breakpoints[name];
}

const cssFunctions = {
  postcssPlugin: "css-functions",
  Declaration(decl) {
    if (!decl.value.includes("fluid(")) return;
    decl.value = decl.value.replace(FLUID, (_, args) => fluid(args, (msg) => decl.error(msg)));
  },
  AtRule(rule) {
    if (!rule.params.includes("bkp(")) return;
    rule.params = rule.params.replace(BKP, (_, arg) => bkp(arg, (msg) => rule.error(msg)));
  },
};

export default { plugins: [cssFunctions] };
