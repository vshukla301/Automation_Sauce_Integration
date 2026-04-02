import { test, expect } from '@playwright/test';
test('Add to cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.locator("//input[@id='login-button']").click();
    await page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' })
    .getByRole('button', { name: 'Add to cart' })
    .click();
   // await page.click("//button[@id='add-to-cart-sauce-labs-backpack']")
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    // 6. Click on cart
    await page.click('.shopping_cart_link');

    // 7. Verify product is added in cart
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
   await page.waitForTimeout(7000);
});