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
test("3. 쿠폰 할인 및 한도 제한", () => {
  expect(calc.applyCoupon(40000, "SAVE5000")).toBe(35000);
  expect(calc.applyCoupon(20000, "SAVE5000")).toBe(20000);
  expect(calc.applyCoupon(100000, "PERCENT15")).toBe(90000);
  expect(calc.applyCoupon(20000, "NONE")).toBe(20000);
});
test("4. 조건부 및 특급 배송비 계산", () => {
  expect(calc.calculateShipping(50000, false)).toBe(0);
  expect(calc.calculateShipping(30000, false)).toBe(3000);
  expect(calc.calculateShipping(50000, true)).toBe(2500);
});
