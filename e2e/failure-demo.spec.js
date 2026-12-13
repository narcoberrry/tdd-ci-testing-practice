const { test, expect } = require("@playwright/test");
const path = require("path");
test("E2E 실패 시 스크린샷 아티팩트 저장 검증", async ({ page }) => {
  await page.goto("file://" + path.resolve(__dirname, "../public/index.html"));
  await page.click("#calc-btn");
  await expect(page.locator("#res")).toHaveText("999999원");
});
