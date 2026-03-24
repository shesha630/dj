const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const data = require('../fixtures/testData.json');

test('Admin dashboard loads', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(data.users.admin.email, data.users.admin.password);

  await page.goto('/admin');
  await page.getByRole('button', { name: 'Load Dashboard Stats' }).click();
  await expect(page.getByText(/Users:/)).toBeVisible();
});
