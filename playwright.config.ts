import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * Playwright configuration with support for:
 * - Headed and headless modes
 * - Multiple browsers (Chromium, Firefox, WebKit)
 * - Custom JSON reporter
 * - Test artifacts and tracing
 */
export default defineConfig({
  testDir: path.join(__dirname, 'tests'),
  testMatch: '**/*.spec.ts',
  outputDir: path.join(__dirname, 'test-results'),
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Opt out of parallel tests on CI */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter configuration */
  reporter: [
    /* Built-in reporters */
    ['list'],
    // Put HTML report outside the `outputDir` to avoid a clash
    ['html', { outputFolder: 'reports/html' }],
    
    /* Custom JSON reporter */
    ['./reporters/json-reporter.ts'],
  ],

  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('/')` */
    baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Video on failure */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Set headless to true by default, can be overridden via CLI
        headless: true,
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        headless: true,
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        headless: true,
      },
    },

    /* Test against branded browsers */
    {
      name: 'Microsoft Edge',
      use: {
        ...devices['Desktop Edge'],
        headless: true,
      },
    },
    {
      name: 'Google Chrome',
      use: {
        ...devices['Desktop Chrome'],
        headless: true,
      },
    },
  ],

  /*
   * webServer is disabled by default in this template because not every
   * project exposes a `npm run dev` script. If you need Playwright to start
   * your app before tests, restore the block below and ensure `npm run dev`
   * is defined in `package.json` or replace the command with your start script.
   */
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120000,
  // },
});
