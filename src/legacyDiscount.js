function calcLegacyPrice(type, price, qty, isHoliday) {
  let total = price * qty;
  if (type === "STAFF") { if (isHoliday) { total = total * 0.7; } else { total = total * 0.8; } }
  else if (type === "PARTNER") { if (qty >= 10) { total = total * 0.85; } else { total = total * 0.95; } }
  return Math.round(total);
}
module.exports = { calcLegacyPrice };
