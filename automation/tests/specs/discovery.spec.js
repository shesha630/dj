const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

test('Discovery module - filter by location and genre', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.filter('Delhi', 'EDM');
  await expect(page.getByText(/DJ/).first()).toBeVisible();
});
