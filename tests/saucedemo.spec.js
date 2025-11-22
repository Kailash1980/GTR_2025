const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { FinishPage } = require('../pages/FinishPage');

test('Saucedemo order flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const finishPage = new FinishPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addFirstProductToCart();
  await productsPage.openCart();
  await cartPage.clickCheckout();
  await checkoutPage.fillInformation('John', 'Mark', '212222');
  await checkoutPage.clickContinue();
  await finishPage.clickFinish();
  expect(await finishPage.isThankYouMessageVisible()).toBeTruthy();
  expect(await finishPage.getThankYouMessageText()).toContain('Thank you for your order');
});
