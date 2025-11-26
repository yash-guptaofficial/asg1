import { test } from '@playwright/test';

/**
 * Fixtures module for reusable test setup and teardown
 * Can be extended with custom fixtures as needed
 */

test.beforeEach(async ({ page }) => {
  console.log(`🔧 Setting up test: ${test.info().title}`);
  // Add common setup here
  page.setDefaultTimeout(30000);
});

test.afterEach(async ({ page }, testInfo) => {
  console.log(`🧹 Cleaning up after test: ${testInfo.title}`);
  // Add common teardown here
  await page.close();
});
