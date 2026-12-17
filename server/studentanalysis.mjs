// O'qituvchi uchun: bitta talaba ishini non narxlari bo'yicha tekshirish (bozor narxi bilan taqqoslash).
// Natija — dalil emas, shubhali joylarni ko'rsatuvchi yordamchi; yakuniy qarorni o'qituvchi qabul qiladi.

/** Bozordagi real narxlar (so'm): oddiy non va kattaroq non. */
export const BREAD_MARKET = [{ name: "oddiy non", price: 3000 }, { name: "kattaroq non", price: 5000 }];

const BIG = /katta|yirik|og['‘’ʻ`]?ir|kg|tandir|ulkan|jumbo/i;
const SMALL = /oddiy|kichik|an['‘’ʻ`]?anaviy|standart/i;
const MONEY = /(\d{1,3}(?:[ .,\u00a0]\d{3})+|\d+(?:[.,]\d+)?)\s*(mln|million|ming|min)?\.?\s*(so['‘’ʻ`]?m|sum|сўм|uzs)?/gi;

/** Matndagi non narxlari: har bir topilma gap bilan, eng yaqin bozor narxi va og'ishi bilan. */
export function breadPrices(text) {
  const out = [];
  const seen = new Set();
  const segs = String(text || "").split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
  for (const seg of segs) {
    if (!/\bnon/i.test(seg.replace(/nonushta/gi, ""))) continue;
    MONEY.lastIndex = 0;
    let m;
    while ((m = MONEY.exec(seg))) {
      let raw = m[1];
      let v = /^\d{1,3}(?:[ .,\u00a0]\d{3})+$/.test(raw) ? Number(raw.replace(/[ .,\u00a0]/g, "")) : Number(raw.replace(",", "."));
      const unit = (m[2] || "").toLowerCase();
      if (unit === "ming" || unit === "min") v *= 1000;
      else if (unit === "mln" || unit === "million") v *= 1_000_000;
      const explicit = Boolean(m[3]) || unit === "ming" || unit === "min" || /narx|so['‘’ʻ`]?m\b|sum\b/i.test(seg);
      if (!explicit || !Number.isFinite(v) || v < 1000 || v > 50000) continue;
      const hint = BIG.test(seg) && !SMALL.test(seg) ? BREAD_MARKET[1] : SMALL.test(seg) && !BIG.test(seg) ? BREAD_MARKET[0] : null;
      const near = hint || BREAD_MARKET.reduce((a, b) => (Math.abs(b.price - v) < Math.abs(a.price - v) ? b : a));
      const diffPct = Math.round(((v - near.price) / near.price) * 100);
      const key = `${v}|${seg.slice(0, 60)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ value: v, context: seg.length > 260 ? `${seg.slice(0, 260)}…` : seg, market: near.name, marketPrice: near.price, diffPct, ok: Math.abs(diffPct) <= 5, hinted: Boolean(hint) });
    }
  }
  return out;
}
