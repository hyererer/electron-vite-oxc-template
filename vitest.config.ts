import { resolve } from "node:path";

import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@main": resolve("src/main"),
    },
  },
  test: {
    environment: "node",
    include: ["tests/main/**/*.test.ts"],
  },
});
