import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: { url: "http://localhost:5173/" },
    },
    setupFiles: ["./src/test/setup.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,jsx}"],
      exclude: ["src/test/**", "src/mocks/**", "src/main.jsx", "src/**/*.test.{js,jsx}"],
      reporter: ["text", "html"],
      thresholds: {
        statements: 70,
        functions: 70,
        lines: 70,
      },
    },
  },
});
