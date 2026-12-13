exports.calculateSubtotal = (items) => {
  if (!Array.isArray(items) || !items.length) throw new Error("EMPTY_ITEMS");
  return items.reduce((sum, { price, qty }) => sum + price * qty, 0);
};
