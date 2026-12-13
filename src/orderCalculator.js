exports.calculateSubtotal = (items) => {
  if (!Array.isArray(items) || !items.length) throw new Error("EMPTY_ITEMS");
  return items.reduce((sum, { price, qty }) => sum + price * qty, 0);
};
exports.applyTierDiscount = (amt, tier) => tier === "VIP" ? amt * 0.8 : tier === "GOLD" ? amt * 0.9 : amt;
