// «Biznes-reja» topshirig'ining aniq (qoidaviy) tekshiruvi: bo'limlar to'liqligi, jadval yig'indilari, tushum zanjiri (kunlik→oylik→yillik),
// ijtimoiy soliq (12%), loyiha summasi = kredit + o'z mablag'i, kredit qaytarish jadvali, foyda = tushum − xarajat, namuna raqamlarini ko'chirish.
// Natija AI so'roviga beriladi va ball chegaralanadi; yordamchi vosita — yakuniy qarorni o'qituvchi qabul qiladi.

const NUM = /\d{1,3}(?:[ \u00a0]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?/g;
const UNIT = { mln: 1e6, million: 1e6, mlrd: 1e9, milliard: 1e9, ming: 1e3 };
const norm = (t) => String(t || "").replace(/[−–—]/g, "-").replace(/\u00a0/g, " ");

/** Matndagi birinchi pul qiymati (mln/mlrd/ming birligi bilan). */
export function moneyAfter(text, re) {
  const m = re.exec(norm(text));
  if (!m) return null;
  const tail = norm(text).slice(m.index + m[0].length, m.index + m[0].length + 90);
  const n = NUM.exec(tail);
  NUM.lastIndex = 0;
  if (!n) return null;
  const v = Number(n[0].replace(/[ ]/g, "").replace(",", "."));
  const u = /^\s*(mln|million|mlrd|milliard|ming)\b/i.exec(tail.slice(n.index + n[0].length));
  return Number.isFinite(v) ? v * (u ? UNIT[u[1].toLowerCase()] : 1) : null;
}
const cellNum = (c) => {
  const s = norm(c).replace(/[^\d.,\- ]/g, "").trim();
  if (!/\d/.test(s)) return null;
  const v = Number(s.replace(/ /g, "").replace(",", "."));
  return Number.isFinite(v) ? v : null;
};
const close = (a, b, tol = 0.02) => Math.abs(a - b) <= Math.max(Math.abs(b) * tol, 1);
const fmt = (x) => (Math.abs(x) >= 1e6 ? `${Math.round(x / 1e4) / 100} mln` : String(Math.round(x * 100) / 100)).replace(".", ",");

/** Jadvallar: ketma-ket kelgan «a | b | c» qatorlar bloklari. */
export function tablesOf(text) {
  const out = [];
  let cur = [];
  for (const line of norm(text).split("\n")) {
    if ((line.match(/\|/g) || []).length >= 1) cur.push(line.split("|").map((c) => c.trim()));
    else if (cur.length) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out.filter((t) => t.length >= 2);
}

const SECTIONS = [
  ["Loyihani tashkil qilish (summa, kredit, moliyalashtirish obyektlari)", /loyiha(ning)? (nomi|summasi|tavsifi)|loyihani tashkil|moliyalashtirish obyekt|kredit mablag|o['‘’`]?z mablag/i],
  ["Xizmat (mahsulot) turlari, kunlik hajm va narx", /xizmat(lar)? (ko['‘’`]?rsatish )?turlari|mahsulot turlari|xizmat turi|narxi/i],
  ["Tushum rejasi (kunlik, oylik, yillik)", /(kunlik|oylik|yillik)\s+(xizmat\s+)?tushum|tushum\s+rejasi/i],
  ["Bir yillik xarajatlar", /xarajat/i],
  ["Shtat jadvali va ish haqi", /shtat|ish haqi|maosh/i],
  ["Kredit shartlari va qaytarish jadvali", /kredit/i],
  ["Foyda va zararlar hisobi", /foyda|zarar|moliyaviy natija/i],
  ["Pul oqimi", /pul\s+oqim/i],
  ["Xulosa (qoplash muddati, kredit qaytarish imkoniyati)", /xulosa|qoplash\s+muddat|o['‘’`]?zini qoplaydi/i],
];

// Namunaviy biznes-rejalarning xarakterli raqamlari: ko'plab mos kelsa, ish namunadan ko'chirilgan
const SAMPLE_FIGURES = ["428,6", "428 600 000", "146,8", "188,16", "168 000 000", "432 000 000", "36 000 000", "528,6", "158,6", "20,16", "130 mln", "700 mln", "1,3 mlrd", "370 mln"];

export function checkBizplan(raw) {
  const text = norm(raw);
  const f = [];
  const add = (level, area, title, detail) => f.push({ level, area, title, detail });
  const words = text.split(/\s+/).filter(Boolean).length;

  // 1. Bo'limlar to'liqligi
  const miss = SECTIONS.filter(([, re]) => !re.test(text)).map(([n]) => n);
  if (miss.length) add(miss.length >= 3 ? "error" : "warn", "c1", `${miss.length} ta bo'lim topilmadi`, miss.join("; "));
  if (words < 900) add("error", "c1", "Hajm juda kichik", `Ishda atigi ${words} ta so'z bor; to'liq biznes-reja kamida 5–8 bet (taxminan 1 500+ so'z) bo'lishi kerak.`);
  else if (words < 1500) add("warn", "c1", "Hajm kichik", `Ishda ${words} ta so'z (5–8 bet talab qilinadi).`);
  const tables = tablesOf(text);
  if (tables.length < 4) add("warn", "c1", "Jadvallar yetarli emas", `Ishda ${tables.length} ta jadval topildi; xizmatlar, tushum, xarajat, shtat, kredit va foyda uchun alohida Word jadvallari kutiladi.`);

  // 2. Jadval yig'indilari («Jami» qatorlari)
  let totalsOk = 0, totalsBad = 0;
  for (const t of tables) {
    t.forEach((row, ri) => {
      if (!/^(jami|yig['‘’`]?indi|umumiy|barchasi)\b/i.test(row[0] || "")) return;
      for (let c = 1; c < row.length; c++) {
        const tot = cellNum(row[c]);
        if (tot === null) continue;
        let sum = 0, n = 0;
        for (let k = ri - 1; k >= 0; k--) {
          if (/^(jami|yig['‘’`]?indi|umumiy|barchasi)\b/i.test(t[k][0] || "")) break;
          const v = cellNum(t[k][c]);
          if (v === null) { if (n) break; continue; }
          sum += v; n++;
        }
        if (n < 2) continue;
        if (close(sum, tot, 0.01)) totalsOk++;
        else { totalsBad++; add("error", "c3", "Jadval yig'indisi noto'g'ri", `«${row[0]}» qatorida ${c + 1}-ustun yig'indisi ${fmt(tot)} deb yozilgan, qatorlar yig'indisi esa ${fmt(sum)}.`); }
      }
    });
  }

  // 3. Tushum zanjiri: kunlik → oylik → yillik
  const kun = moneyAfter(text, /kunlik\s+(xizmat\s+)?tushum[^\d\n|]{0,25}/i);
  const oy = moneyAfter(text, /oylik\s+(xizmat\s+)?tushum[^\d\n|]{0,25}/i);
  const yil = moneyAfter(text, /yillik\s+(xizmat\s+)?tushum[^\d\n|]{0,25}/i);
  if (kun && oy) {
    const k = oy / kun;
    if (k < 20 - 0.5 || k > 31 + 0.5) add("error", "c3", "Kunlik va oylik tushum mos emas", `Kunlik tushum ${fmt(kun)}, oylik ${fmt(oy)}: nisbat ${Math.round(k * 10) / 10} kun (ish kunlari 20–31 oralig'ida bo'lishi kerak).`);
  }
  if (oy && yil && !close(oy * 12, yil, 0.02)) add("error", "c3", "Oylik va yillik tushum mos emas", `Oylik tushum ${fmt(oy)} × 12 = ${fmt(oy * 12)}, yillik tushum esa ${fmt(yil)} deb yozilgan.`);
  else if (!oy && kun && yil && !(close(kun * 360, yil, 0.1) || close(kun * 300, yil, 0.1) || close(kun * 312, yil, 0.1))) add("warn", "c3", "Kunlik va yillik tushum o'zaro mos emas", `Kunlik ${fmt(kun)} bo'yicha yillik tushum ~${fmt(kun * 300)}–${fmt(kun * 360)} bo'lishi kerak, ishda ${fmt(yil)}.`);
  if (!kun && !oy && !yil) add("warn", "c3", "Tushum rejasi aniqlanmadi", "Kunlik, oylik va yillik tushum summalari topilmadi yoki boshqacha yozilgan: tushum = hajm × narx × ish kunlari ekanligi ko'rinib turishi kerak.");

  // 4. Ijtimoiy soliq 12% (ish haqi fondidan)
  const soliq = moneyAfter(text, /ijtimoiy\s+soliq[^\d\n|]{0,25}/i);
  const fond = moneyAfter(text, /(yillik\s+(ish\s+haqi\s+fondi|maosh|ish\s+haqi)|ish\s+haqi\s+fondi)[^\d\n|]{0,25}/i);
  if (soliq && fond) {
    if (!close(fond * 0.12, soliq, 0.04)) add("error", "c4", "Ijtimoiy soliq 12% ga mos emas", `Ish haqi fondi ${fmt(fond)} bo'lsa, 12% ijtimoiy soliq ${fmt(fond * 0.12)} bo'lishi kerak; ishda ${fmt(soliq)}.`);
  }
  const rate = /ijtimoiy\s+soliq[^\n]{0,40}?(\d{1,2}(?:[.,]\d+)?)\s*%/i.exec(text);
  if (rate && Number(rate[1].replace(",", ".")) !== 12) add("warn", "c4", "Ijtimoiy soliq stavkasi", `Ishda ijtimoiy soliq stavkasi ${rate[1]}% deb yozilgan; topshiriq shartida 12%.`);
  if (!/ijtimoiy\s+soliq/i.test(text)) add("error", "c4", "Ijtimoiy soliq hisoblanmagan", "Ish haqi fondidan 12% ijtimoiy soliq hisobi topilmadi.");
  if (!/shtat|lavozim|direktor|ishchi|xodim/i.test(text)) add("error", "c4", "Shtat jadvali yo'q", "Lavozimlar, xodimlar soni va maoshlar topilmadi.");

  // 5. Loyiha summasi = kredit + o'z mablag'i
  const loyiha = moneyAfter(text, /loyiha(ning)?\s+(umumiy\s+)?summasi[^\d\n|]{0,25}/i);
  const kredit = moneyAfter(text, /kredit\s+(mablag['‘’`]?i|summasi|miqdori)\b[^\d\n|]{0,25}/i);
  const oz = moneyAfter(text, /o['‘’`]?z\s+mablag['‘’`]?i?[^\d\n|]{0,25}/i);
  if (loyiha && kredit && oz) {
    if (!close(loyiha, kredit + oz, 0.02)) add("error", "c3", "Loyiha summasi mos emas", `Loyiha summasi ${fmt(loyiha)}, kredit ${fmt(kredit)} + o'z mablag'i ${fmt(oz)} = ${fmt(kredit + oz)}.`);
  }

  // 6. Kredit qaytarish jadvali
  for (const t of tables) {
    const head = t[0].map((c) => c.toLowerCase());
    const pi = head.findIndex((c) => /asosiy\s+qarz|asosiy\s+to['‘’`]?lov|qarz\s+to['‘’`]?lovi/.test(c));
    const ii = head.findIndex((c) => /foiz/.test(c));
    if (pi < 0) continue;
    const rows = t.slice(1).filter((r) => !/^(jami|yig['‘’`]?indi)/i.test(r[0] || ""));
    const pr = rows.map((r) => cellNum(r[pi])).filter((v) => v !== null);
    if (pr.length >= 3 && kredit) {
      const s = pr.reduce((a, b) => a + b, 0);
      if (!close(s, kredit, 0.03)) add("error", "c5", "Kredit qaytarish jadvali kreditga mos emas", `Asosiy qarz to'lovlari yig'indisi ${fmt(s)}, kredit summasi esa ${fmt(kredit)}.`);
      else add("ok", "c5", "Kredit qaytarish jadvali kreditga mos", `Asosiy qarz to'lovlari yig'indisi ${fmt(s)} kredit summasiga teng.`);
    }
    if (ii >= 0) {
      const iv = rows.map((r) => cellNum(r[ii])).filter((v) => v !== null);
      const equalPrincipal = pr.length >= 3 && pr.every((v) => close(v, pr[0], 0.02));
      if (equalPrincipal && iv.length >= 3 && iv.some((v, k) => k > 0 && v > iv[k - 1] * 1.02)) add("error", "c5", "Foiz qoldiq qarzdan kamaymayapti", "Asosiy qarz teng bo'lib to'langanda foiz to'lovi yildan yilga kamayib borishi kerak, jadvalda esa u oshgan.");
    }
  }
  if (!/kredit/i.test(text) || !/foiz/i.test(text)) add("warn", "c5", "Kredit shartlari to'liq emas", "Kredit summasi, yillik foiz yoki muddat aniq yozilmagan.");

  // 7. Foyda = tushum − xarajat (jadval ustunlari bo'yicha)
  for (const t of tables) {
    const head = t[0].map((c) => c.toLowerCase());
    const ti = head.findIndex((c) => /tushum|daromad/.test(c));
    const xi = head.findIndex((c) => /xarajat/.test(c));
    const fi = head.findIndex((c) => /foyda|zarar/.test(c));
    if (ti < 0 || xi < 0 || fi < 0) continue;
    let bad = 0, ok = 0;
    for (const r of t.slice(1)) {
      const [a, b, c] = [cellNum(r[ti]), cellNum(r[xi]), cellNum(r[fi])];
      if (a === null || b === null || c === null) continue;
      if (close(a - b, c, 0.02) || close(a - b, c, 0.0) || Math.abs(a - b - c) <= Math.abs(a) * 0.4 && /soliq|amortizatsiya|foiz/.test(head.join(" "))) ok++; else bad++;
    }
    if (bad) add("error", "c5", "Foyda tushum − xarajatga teng emas", `Foyda-zarar jadvalida ${bad} qatorda foyda ≠ tushum − xarajat.`);
    else if (ok) add("ok", "c5", "Foyda hisobi mos", `${ok} qatorda foyda = tushum − xarajat.`);
  }
  if (!/foyda/i.test(text)) add("error", "c5", "Foyda hisobi yo'q", "Foyda va zararlar hisobi topilmadi.");
  if (!/pul\s+oqim/i.test(text)) add("warn", "c5", "Pul oqimi tahlili yo'q", "Kredit davri bo'yicha pul oqimi (kirim, chiqim, qoldiq) topilmadi.");
  if (!/qoplash|qoplanish|qaytarish imkon/i.test(text)) add("warn", "c6", "Xulosada qoplash muddati yo'q", "Loyihaning o'zini qoplash muddati va kreditni qaytarish imkoniyati haqida xulosa topilmadi.");

  // 8. Namunadan ko'chirish
  const hit = SAMPLE_FIGURES.filter((s) => text.includes(s));
  if (hit.length >= 3) add("error", "c6", "Namuna raqamlari ko'chirilgan ko'rinadi", `Ishda namunaviy biznes-rejalardagi ${hit.length} ta xarakterli raqam aynan uchraydi (${hit.slice(0, 5).join(", ")}). O'z loyihangiz hisob-kitoblarini kiriting.`);

  const order = { error: 0, warn: 1, info: 2, ok: 3 };
  f.sort((a, b) => order[a.level] - order[b.level]);
  return { findings: f, stats: { words, tables: tables.length, totalsOk, totalsBad, sectionsMissing: miss.length }, copied: hit.length >= 3 };
}

/** Qoidaviy topilmalarga ko'ra AI bahosini chegaralaydi va xatolarni ro'yxatga qo'shadi. */
export function applyBizplanCheck(review, check, criteria) {
  const r = { ...review, scores: { ...review.scores }, adjustments: [...(review.adjustments || [])] };
  const max = Object.fromEntries(criteria.map((c) => [c.key, c.max]));
  const cap = (key, v, why) => {
    if (!(key in max)) return;
    const nv = Math.max(Math.round(max[key] * 0.2), Math.min(max[key], Math.round(v)));
    if ((r.scores[key] ?? 0) > nv) { r.adjustments.push(`${criteria.find((c) => c.key === key).name}: ${r.scores[key]} → ${nv} (${why})`); r.scores[key] = nv; }
  };
  const errs = (a) => check.findings.filter((x) => x.area === a && x.level === "error").length;
  const warns = (a) => check.findings.filter((x) => x.area === a && x.level === "warn").length;
  if (errs("c3")) cap("c3", max.c3 - errs("c3") * 6 - warns("c3") * 2, `${errs("c3")} ta aniq hisob xatosi`);
  else if (warns("c3")) cap("c3", max.c3 - warns("c3") * 3, "tushum rejasi to'liq emas");
  if (errs("c4")) cap("c4", max.c4 - errs("c4") * 4, "ish haqi/soliq hisobida kamchilik");
  if (errs("c5")) cap("c5", max.c5 - errs("c5") * 6 - warns("c5") * 2, `${errs("c5")} ta kredit/foyda hisobi xatosi`);
  else if (warns("c5")) cap("c5", max.c5 - warns("c5") * 3, "kredit yoki pul oqimi to'liq emas");
  const missing = check.stats.sectionsMissing;
  if (missing) cap("c1", max.c1 - missing * 3, `${missing} ta bo'lim yo'q`);
  if (check.stats.words < 900) cap("c1", Math.floor(max.c1 / 2), "hajm juda kichik");
  if (check.copied) { cap("c6", 3, "namuna raqamlari ko'chirilgan"); cap("c2", Math.floor(max.c2 / 2), "namuna raqamlari ko'chirilgan"); cap("c3", Math.floor(max.c3 / 2), "namuna raqamlari ko'chirilgan"); r.copiedSample = true; }
  const have = new Set(r.mistakes || []);
  const extra = check.findings.filter((x) => x.level === "error" || x.level === "warn").map((x) => `${x.title}: ${x.detail}`).filter((m) => !have.has(m));
  if (extra.length) r.mistakes = [...(r.mistakes || []), ...extra];
  r.bizCheck = check.findings.map((x) => ({ level: x.level, area: x.area, title: x.title, detail: x.detail }));
  return r;
}
