// ESLint flat config. Fleet ships plain browser scripts (IIFEs, no modules,
// no bundler), so files are linted as classic scripts with browser globals.
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "pro/"] },
  js.configs.recommended,
  {
    files: ["assets/js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "script",
      globals: { ...globals.browser },
    },
    rules: {
      // Empty catch blocks are deliberate: localStorage throws in private
      // mode / when disabled, and the UI should simply fall back.
      "no-empty": ["error", { allowEmptyCatch: true }],
      // Same pattern: `catch (e) {}` keeps ES5-era syntax; `e` is unused on purpose.
      "no-unused-vars": ["error", { caughtErrors: "none" }],
    },
  },
  {
    files: ["*.mjs", "scripts/**/*.mjs"],
    languageOptions: { sourceType: "module", globals: { ...globals.node } },
  },
];
