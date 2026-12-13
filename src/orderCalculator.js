exports.calculateSubtotal = (items) => {
  if (!Array.isArray(items) || !items.length) throw new Error("EMPTY_ITEMS");
  return items.reduce((sum, { price, qty }) => sum + price * qty, 0);
};
const TIER_RATES = { VIP: 0.2, GOLD: 0.1, BASIC: 0 };
exports.applyTierDiscount = (amt, tier = "BASIC") => Math.round(amt * (1 - (TIER_RATES[tier] || 0)));
const COUPONS = { SAVE5000: (a) => (a >= 30000 ? 5000 : 0), PERCENT15: (a) => Math.min(a * 0.15, 10000) };
exports.applyCoupon = (amt, code) => amt - (COUPONS[code] ? COUPONS[code](amt) : 0);
const SHIPPING = { FREE_THRESHOLD: 50000, BASE: 3000, EXPRESS: 2500 };
exports.calculateShipping = (amt, express = false) => (amt >= SHIPPING.FREE_THRESHOLD ? 0 : SHIPPING.BASE) + (express ? SHIPPING.EXPRESS : 0);
