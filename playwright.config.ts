import fs from "node:fs";
import { defineConfig } from "@playwright/test";

const hasSystemChrome = fs.existsSync("/usr/bin/google-chrome");

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "on-first-retry",
    ...(hasSystemChrome ? { channel: "chrome" } : {}),
  },
  webServer: {
    command: "pnpm exec next start -p 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
