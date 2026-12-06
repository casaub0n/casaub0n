import { defineConfig } from "eslint/config";
import base from "@casaub0n/eslint-config-astro";

export default defineConfig([
  {
    ignores: ["**/eslint.config.mjs", "**/env.d.ts", "**/*.json"],
  },
  ...base,
  {
    ignores: ["**/eslint.config.mjs", "**/env.d.ts"],
    rules: {
      "unicorn/prevent-abbreviations": "off",
      "unicorn/name-replacements": [
        "error",
        {
          allowList: {
            props: true,
            Props: true,
          },
        },
      ],
    },
  },
  {
    files: ["*.config.mjs", "**/eslint.config.mjs"],
    rules: {
      "unicorn/no-top-level-side-effects": "off",
    },
  },
]);
