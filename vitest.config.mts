import { defineConfig } from "vitest/config"

const shared = {
  environment: "jsdom",
  setupFiles: ["./tests/setup.ts"],
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    projects: [
      {
        extends: true,
        test: { ...shared, name: "unit", include: ["tests/unit/**/*.test.{ts,tsx}"] },
      },
      {
        extends: true,
        test: { ...shared, name: "integration", include: ["tests/integration/**/*.test.{ts,tsx}"] },
      },
    ],
  },
})
