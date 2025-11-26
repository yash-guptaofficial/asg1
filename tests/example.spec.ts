import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('http://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should find heading', async ({ page }) => {
    await page.goto('http://example.com');
    const heading = page.locator('h1');
    await expect(heading).toContainText('Example Domain');
  });

  test('should have link', async ({ page }) => {
    await page.goto('http://example.com');
    const link = page.locator('a');
    await expect(link).toBeVisible();
  });
});

test.describe('Search Tests', () => {
  test('should navigate correctly', async ({ page }) => {
    await page.goto('http://example.com');
    await expect(page).toHaveURL(/example\.com/);
  });
});
