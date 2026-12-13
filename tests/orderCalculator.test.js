const calc = require("../src/orderCalculator");
test("1. 기본 상품 합계 계산", () => {
  expect(calc.calculateSubtotal([{ price: 10000, qty: 2 }, { price: 5000, qty: 1 }])).toBe(25000);
  expect(() => calc.calculateSubtotal([])).toThrow("EMPTY_ITEMS");
});
test("2. 회원 등급 할인 적용", () => {
  expect(calc.applyTierDiscount(10000, "VIP")).toBe(8000);
  expect(calc.applyTierDiscount(10000, "GOLD")).toBe(9000);
  expect(calc.applyTierDiscount(10000, "BASIC")).toBe(10000);
});
