const { defineConfig } = require('@playwright/test');

// Jenkins sets APP_DIR to the checked-out dev repo. When it's set, Playwright serves
// that folder locally and tests it. Otherwise the tests run against the live site.
const appDir = process.env.APP_DIR;
const localPort = 4173;

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  webServer: appDir
    ? {
        command: `npx http-server "${appDir}" -p ${localPort} -c-1 --silent`,
        url: `http://127.0.0.1:${localPort}`,
        reuseExistingServer: false,
        timeout: 60000,
      }
    : undefined,
  use: {
    baseURL: appDir ? `http://127.0.0.1:${localPort}` : 'https://iamshlokzz.github.io',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
  },
});