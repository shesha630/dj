const fs = require('fs');
const path = require('path');

async function captureScreenshot(page, name) {
  const dir = path.join(__dirname, '..', 'reports', 'screenshots');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, `${Date.now()}-${name}.png`), fullPage: true });
}

module.exports = { captureScreenshot };
