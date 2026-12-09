/** @type {import("prettier").Config} */
const config = {
  arrowParens: "always",
  useTabs: true,
  singleQuote: false,
  trailingComma: "all",
  semi: true,
  endOfLine: "auto",
  printWidth: 190,
  plugins: ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  overrides: [{ files: "*.svelte", options: { parser: "svelte" } }],
  tailwindStylesheet: "./src/routes/layout.css",
};

export default config;
