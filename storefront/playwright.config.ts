import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: process.env.CARTON_TEST_URL ?? "http://localhost:4321",
    launchOptions: { executablePath: process.env.CARTON_CHROME_PATH },
    trace: "retain-on-failure",
  },
});
