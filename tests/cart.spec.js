const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
});

test('Homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Thendral Organics/);
    await expect(page.locator('h1')).toContainText('Freshness Straight From Nature');
});

test('Product is displayed', async ({ page }) => {
    await expect(page.locator('.product-card')).toHaveCount(8);
    await expect(page.locator('.product-name').first()).toHaveText('Organic Foxtail Millet');
});

test('Add product to cart', async ({ page }) => {
    await page.locator('.add-to-cart').first().click();

    await expect(page.locator('#cart-count')).toHaveText('1');
    await expect(page.locator('#cart-total')).toHaveText('120.00');
});

test('Increase product quantity', async ({ page }) => {
    await page.locator('.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Increase Organic Foxtail Millet quantity' }).click();

    await expect(page.locator('#cart-count')).toHaveText('2');
    await expect(page.locator('#cart-total')).toHaveText('240.00');
});

test('Decrease product quantity', async ({ page }) => {
    await page.locator('.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Increase Organic Foxtail Millet quantity' }).click();
    await page.getByRole('button', { name: 'Decrease Organic Foxtail Millet quantity' }).click();

    await expect(page.locator('#cart-count')).toHaveText('1');
    await expect(page.locator('#cart-total')).toHaveText('120.00');
});

test('Remove product from cart', async ({ page }) => {
    await page.locator('.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Remove Organic Foxtail Millet from cart' }).click();

    await expect(page.locator('#cart-count')).toHaveText('0');
    await expect(page.locator('#cart-total')).toHaveText('0.00');
    await expect(page.locator('#cart-empty')).toBeVisible();
    await expect(page.locator('#cart-empty')).toContainText('Your cart is empty.');
});

test('Cart persists after page refresh', async ({ page }) => {
    await page.locator('.add-to-cart').first().click();
    await page.reload();

    await expect(page.locator('#cart-count')).toHaveText('1');
    await expect(page.locator('#cart-total')).toHaveText('120.00');
    await expect(page.locator('#cart-items')).toContainText('Organic Foxtail Millet');
});
