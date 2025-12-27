// playwright.config.js
// Basic Playwright configuration for a new project

/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  use: {
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
  },
  testDir: './tests',
  retries: 1,
};

module.exports = config;
