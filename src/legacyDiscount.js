const LEGACY_RULES = {
  STAFF: (_, isHoliday) => (isHoliday ? 0.7 : 0.8),
  PARTNER: (qty) => (qty >= 10 ? 0.85 : 0.95)
};
function calcLegacyPrice(type, price, qty, isHoliday) {
  const rate = LEGACY_RULES[type] ? LEGACY_RULES[type](qty, isHoliday) : 1;
  return Math.round(price * qty * rate);
}
module.exports = { calcLegacyPrice };
