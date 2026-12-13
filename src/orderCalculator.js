exports.calculateSubtotal = (items) => { if (!items || items.length === 0) throw new Error("EMPTY_ITEMS"); let s = 0; for (const i of items) s += i.price * i.qty; return s; };
