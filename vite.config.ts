import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@app-shared": new URL("./src/app/shared", import.meta.url).pathname,
      "@features/fight": new URL("./src/features/fight/index.ts", import.meta.url).pathname,
      "@features/editor": new URL("./src/features/editor/index.ts", import.meta.url).pathname,
      "@shared/moves": new URL("./src/shared/moves/index.ts", import.meta.url).pathname,
      "@shared/characters": new URL("./src/shared/characters/index.ts", import.meta.url).pathname,
      "@shared/camera": new URL("./src/shared/camera/index.ts", import.meta.url).pathname,
      "@shared/effects": new URL("./src/shared/effects/index.ts", import.meta.url).pathname,
    },
  },
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: [
        "src/app/shared/utils/**",
        "src/app/shared/central-state/**",
        "src/shared/**",
        "src/features/**",
      ],
      exclude: ["**/index.ts", "**/*.test.ts", "**/types/**"],
      thresholds: { lines: 80, functions: 80, statements: 80, branches: 70 },
    },
  },
});
