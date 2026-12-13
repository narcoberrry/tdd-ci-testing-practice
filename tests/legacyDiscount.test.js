const { calcLegacyPrice } = require("../src/legacyDiscount");
test("레거시 코드 동작 고정용 특성화 테스트", () => {
  expect(calcLegacyPrice("STAFF", 10000, 2, true)).toBe(14000);
  expect(calcLegacyPrice("STAFF", 10000, 2, false)).toBe(16000);
  expect(calcLegacyPrice("PARTNER", 10000, 10, false)).toBe(85000);
  expect(calcLegacyPrice("PARTNER", 10000, 2, false)).toBe(19000);
  expect(calcLegacyPrice("GUEST", 10000, 2, false)).toBe(20000);
});
