import js from "@eslint/js";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended", eslintPluginPrettierRecommended],
  },
  {
    ignores: ["node_modules"],
    rules: {
      "no-unused-vars": "error",
      "no-undef": "warn",
      semi: "error",
      "no-console": "error",
      eqeqeq: "error",
    },
  },
  tseslint.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
]);
