import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Global ignores — must be a standalone object with ONLY `ignores`
  {
    ignores: ["dist/**", "build/**", "node_modules/**", "**/*.min.js"],
  },

  js.configs.recommended,
  pluginReact.configs.flat.recommended,

  {
    files: ["**/*.{js,mjs,cjs,jsx}"],

    languageOptions: {
      globals: {
        ...globals.browser,  // gives you window, document, setTimeout, fetch, etc.
        ...globals.node,     // optional: adds process, __dirname, etc.
      },
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    plugins: {
      react: pluginReact,
    },

    settings: {
      react: {
        version: "detect",
      },
    },

    rules: {
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "react/prop-types": "off",        // turn off if not using PropTypes
      "no-unused-vars": "warn",         // warn instead of error, common in bundles
      "no-prototype-builtins": "warn",  // or "off" if you don't control the code
    },
  },
]);