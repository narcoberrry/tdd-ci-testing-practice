exports.calculateSubtotal = (items) => {
  if (!Array.isArray(items) || !items.length) throw new Error("EMPTY_ITEMS");
  return items.reduce((sum, { price, qty }) => sum + price * qty, 0);
};
const TIER_RATES = { VIP: 0.2, GOLD: 0.1, BASIC: 0 };
exports.applyTierDiscount = (amt, tier = "BASIC") => Math.round(amt * (1 - (TIER_RATES[tier] || 0)));
exports.applyCoupon = (amt, code) => code === "SAVE5000" && amt >= 30000 ? amt - 5000 : code === "PERCENT15" ? amt - Math.min(amt * 0.15, 10000) : amt;
