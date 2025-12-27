import { test, expect } from '@playwright/test';

test('login, add iPhone X to cart, and verify cart', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in login credentials and sign in
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');

  // Wait for navigation to shop page
  await page.waitForURL('**/angularpractice/shop');

  // Find the iPhone X card and click 'Add'
  const productCards = page.locator('.card.h-100');
  const count = await productCards.count();
  let found = false;
  for (let i = 0; i < count; i++) {
    const title = await productCards.nth(i).locator('h4 a').textContent();
    if (title && title.includes('iphone X')) {
      await productCards.nth(i).locator('text=Add').click();
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();

  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');

  // Confirm iPhone X is in the cart
  const cartItems = page.locator('h4.media-heading');
  const cartCount = await cartItems.count();
  let inCart = false;
  for (let i = 0; i < cartCount; i++) {
    const cartTitle = await cartItems.nth(i).textContent();
    if (cartTitle && cartTitle.includes('iphone X')) {
      inCart = true;
      break;
    }
  }
  expect(inCart).toBeTruthy();
});
