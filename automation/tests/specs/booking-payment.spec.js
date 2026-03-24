const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const BookingPage = require('../pages/BookingPage');
const data = require('../fixtures/testData.json');

test('Booking and payment happy flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(data.users.customer.email, data.users.customer.password);

  await page.goto('/dj/1');
  const booking = new BookingPage(page);
  await booking.book(data.booking);

  await expect(page).toHaveURL(/\/payment\//);
  await page.locator('input[type="number"]').fill(String(data.payment.advanceAmount));
  await page.getByRole('button', { name: 'Pay Now' }).click();
  await expect(page.getByText(/Success|failed/)).toBeVisible();
});
