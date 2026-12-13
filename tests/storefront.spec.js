const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.product-card')).toHaveCount(8);
});

test('homepage loads all eight products', async ({ page }) => {
  await expect(page.getByText('Organic Foxtail Millet')).toBeVisible();
  await expect(page.locator('#result-count')).toContainText('8');
});

test('search filters products by name', async ({ page }) => {
  await page.locator('#search-input').fill('Ragi');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await expect(page.locator('.product-name')).toHaveText('Organic Ragi');
});

test('category filters show matching products and All restores them', async ({ page }) => {
  await page.getByRole('button', { name: 'Oils' }).click();
  await expect(page.locator('.product-card')).toHaveCount(2);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(8);
});

test('search and category filters combine', async ({ page }) => {
  await page.getByRole('button', { name: 'Millets' }).click();
  await page.locator('#search-input').fill('Ragi');
  await expect(page.locator('.product-card')).toHaveCount(1);
});

test('add product updates cart count and subtotal', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await expect(page.locator('#cart-count')).toHaveText('1');
  await expect(page.locator('#cart-subtotal')).toHaveText('120.00');
  await expect(page.locator('#cart-empty')).toBeHidden();
});

test('quantity controls and remove update cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await page.getByRole('button', { name: 'Increase Organic Foxtail Millet quantity' }).click();
  await expect(page.locator('#cart-count')).toHaveText('2');
  await expect(page.locator('#cart-subtotal')).toHaveText('240.00');
  await page.getByRole('button', { name: 'Decrease Organic Foxtail Millet quantity' }).click();
  await expect(page.locator('#cart-count')).toHaveText('1');
  await page.getByRole('button', { name: 'Remove Organic Foxtail Millet from cart' }).click();
  await expect(page.locator('#cart-empty')).toBeVisible();
  await expect(page.locator('#cart-subtotal')).toHaveText('0.00');
});

test('cart persists after refresh', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await page.reload();
  await expect(page.locator('#cart-count')).toHaveText('1');
  await expect(page.locator('#cart-subtotal')).toHaveText('120.00');
});
