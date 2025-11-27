prettier.config.cjs
module.exports = {
  plugins: [require("prettier-plugin-tailwindcss")],
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  trailingComma: "es5",
  bracketSpacing: true,
  arrowParens: "always",
  endOfLine: "lf",
};
