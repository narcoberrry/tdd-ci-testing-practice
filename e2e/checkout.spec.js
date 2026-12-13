const { test, expect } = require("@playwright/test");
const path = require("path");
test("E2E 주문 금액 계산 정상 흐름", async ({ page }) => {
  await page.goto("file://" + path.resolve(__dirname, "../public/index.html"));
  await page.fill("#qty", "3");
  await page.click("#calc-btn");
  await expect(page.locator("#res")).toHaveText("60000원");
});
