async function waitForVisible(locator) {
  await locator.waitFor({ state: 'visible' });
}

module.exports = { waitForVisible };
