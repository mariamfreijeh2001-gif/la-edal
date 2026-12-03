import { defineConfig, devices } from "@playwright/test";

/** Smoke suite against a production build: `npm run build && npm run test:e2e`. */
const executablePath = process.env.PW_CHROMIUM_PATH || undefined; // set to /opt/pw-browsers/chromium in the build container

export default defineConfig({
  testDir: "tests/e2e",
  globalSetup: "./tests/e2e/global-setup.ts",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  retries: 0,
  // Serialised: the demo store is one JSON file, and two browser profiles racing a cold image-optimiser cache
  // intermittently left one request unanswered (see docs/QA_REPORT.md, "Observations").
  workers: 1,
  use: { baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000", trace: "off", locale: "en-QA" },
  webServer: process.env.E2E_BASE_URL ? undefined : { command: "npm run start", url: "http://localhost:3000/en", reuseExistingServer: true, timeout: 120_000 },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], launchOptions: { executablePath } } },
    { name: "mobile", use: { ...devices["Pixel 7"], launchOptions: { executablePath } } },
  ],
});
