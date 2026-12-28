import js from "@eslint/js";
import tseslint from "typescript-eslint";

const patterns = (group, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ group, message }] }],
});

export default tseslint.config(
  { ignores: ["dist", "prototype", "coverage", "scripts", "test-results", "playwright-report"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ["src/**/*.ts"], rules: { "@typescript-eslint/no-explicit-any": "error" } },
  {
    files: ["src/app/shared/**/*", "!src/app/shared/**/index.ts"],
    rules: patterns(
      ["../../../**", "@features/**", "@shared/**"],
      "app/shared dış katmana yalnızca index alias ile; burada feature/shared importu yasak.",
    ),
  },
  {
    files: ["src/features/**/index.ts"],
    rules: patterns(
      ["../*", "@features/*", "@features/*/**", "@shared/*/**", "@app-shared/*/**", "../../**"],
      "Feature yalnızca @shared/<ad> ve @app-shared kullanır; feature'lar birbirine bağlanmaz; derin import yasak.",
    ),
  },
  {
    files: ["src/features/**/*.ts", "!src/features/**/index.ts"],
    rules: patterns(
      ["../../*", "../../**", "@features/*", "@shared/*/**", "@app-shared/*/**"],
      "Feature içi göreli import; başka feature veya derin modül importu yasak.",
    ),
  },
  {
    files: ["src/shared/**/index.ts"],
    rules: patterns(
      ["../*", "@shared/*", "@features/**", "../app/**", "@app-shared/*/**"],
      "Shared modül yalnızca @app-shared; kardeş shared modüle veya feature'a bağlanmaz; derin import yasak.",
    ),
  },
  {
    files: ["src/shared/**/*.ts", "!src/shared/**/index.ts"],
    rules: patterns(
      ["../../*", "../../**", "@shared/*", "@features/**", "../app/**", "@app-shared/*/**"],
      "Shared içi göreli import; kardeş modül, app, feature ve derin @app-shared yasak.",
    ),
  },
  {
    files: ["src/app/**/*.ts"],
    rules: patterns(
      [
        "../features/**",
        "../shared/**",
        "./shared/**",
        "@features/*/**",
        "@shared/*/**",
        "@app-shared/*/**",
      ],
      "Katmanlar arası yalnızca modül alias'ı (@features/<ad>, @shared/<ad>, @app-shared/…/index); derin import yasak.",
    ),
  },
);
