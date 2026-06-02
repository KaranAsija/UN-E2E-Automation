import { defineConfig, devices } from '@playwright/test';
import { properties } from './config/properties';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    baseURL: properties.baseURL as string,
    storageState: 'playwright/.auth/user.json',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    video: process.env.CI ? 'retain-on-failure' : 'off',
  },

  /* Configure projects for major browsers */
  projects: [

  {
    name: 'setup-auth',
    testDir: '.',
    testMatch: /global-setup\.ts/
  },

  {
    name: 'ui-chromium',
    testDir: './tests/ui',

    dependencies: ['setup-auth'],

    use: {
      ...devices['Desktop Chrome'],
      baseURL: properties.baseURL,
      storageState: 'playwright/.auth/user.json',
    }
  },

  {
    name: 'api-tests',
    testDir: './tests/api',

    use: {
      baseURL: properties.apiBaseURL,
      extraHTTPHeaders: {
        "X-Client-Id": properties.clientId || "",
        "Content-type": "application/json"
      },
      trace: 'off',
      video: 'off'
    }
  }

],
});
