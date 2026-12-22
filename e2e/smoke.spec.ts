import { expect, test } from '@playwright/test';

const routes = ['/', '/publications/', '/projects/', '/cv/', '/news/'];

for (const route of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator('body')).toBeVisible();
    expect(errors).toEqual([]);
  });
}
