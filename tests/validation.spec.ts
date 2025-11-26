import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  test('should perform basic validation', async ({ page }) => {
    await page.goto('http://example.com');
    const content = await page.content();
    expect(content).toContain('Example');
  });

  test.skip('skip this test temporarily', async ({ page }) => {
    await page.goto('http://example.com');
  });

  test('should check status codes', async ({ page }) => {
    const response = await page.goto('http://example.com');
    expect(response?.status()).toBe(200);
  });
});
