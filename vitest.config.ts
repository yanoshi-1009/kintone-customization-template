import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    passWithNoTests: true,
    include: ["src/**/*.test.ts"],
    setupFiles: ["src/test/kintone.ts"]
  }
});
