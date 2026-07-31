import { defineConfig, devices } from "@playwright/test";

const browserProjects = process.env.CI
  ? [
      { name: "chromium", use: { ...devices["Desktop Chrome"] } },
      {
        name: "chromium-no-js",
        use: { ...devices["Desktop Chrome"], javaScriptEnabled: false },
      },
    ]
  : [
      {
        name: "edge",
        use: { ...devices["Desktop Edge"], channel: "msedge" },
      },
      {
        name: "edge-no-js",
        use: {
          ...devices["Desktop Edge"],
          channel: "msedge",
          javaScriptEnabled: false,
        },
      },
    ];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- -p 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: browserProjects,
});
