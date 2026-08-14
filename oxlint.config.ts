import { defineConfig } from "oxlint";

export default defineConfig({
  options: {},
  jsPlugins: [{ name: "regexp", specifier: "eslint-plugin-regexp" }],
  rules: {
    "regexp/no-useless-flag": "warn",
  },
});
