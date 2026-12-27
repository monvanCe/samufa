import js from "@eslint/js";
import tseslint from "typescript-eslint";

const deep = (group, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ group, message }] }],
});

export default tseslint.config(
  { ignores: ["dist", "prototype", "coverage", "scripts", "test-results", "playwright-report"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ["src/**/*.ts"], rules: { "@typescript-eslint/no-explicit-any": "error" } },
  {
    files: ["src/features/**/*.ts"],
    rules: deep(["../*/*"], "Başka feature'a yalnızca '../<feature>' (index.ts) üzerinden bağlan."),
  },
  {
    files: ["src/app/**/*.ts"],
    rules: deep(["../features/*/*"], "Feature'a yalnızca index.ts üzerinden bağlan."),
  },
  {
    files: ["src/shared/**/*.ts"],
    rules: deep(["../features/**", "../app/**"], "shared hiçbir feature'a veya app'e bağlanmaz."),
  },
);
