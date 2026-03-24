const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const data = require('../fixtures/testData.json');

test('Auth module - valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(data.users.customer.email, data.users.customer.password);
  await expect(page.getByText('Hi,')).toBeVisible();
});

test('Auth module - invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('wrong@mail.com', 'wrongpass');
  await expect(page.getByText(/Login failed|Invalid credentials/)).toBeVisible();
});
