const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  reporter: 'html',
  use: {
    baseURL: 'https://iamshlokzz.github.io',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
  },
});
