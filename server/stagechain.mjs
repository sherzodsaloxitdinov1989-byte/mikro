// 20 ballik topshiriq: bosqichlarning o'zaro uzviyligi va ko'rsatkichlar mosligini tekshirish (o'qituvchi uchun).
// Qoidalar deterministik: tenglamalar, jadval hisoblari, bosqichlar o'rtasidagi raqamlar mosligi. Natija — yordamchi, dalil emas.
import { breadPrices } from "./studentanalysis.mjs";

const norm = (t) => String(t || "").replace(/[−–—]/g, "-").replace(/[·×⋅]/g, "*").replace(/\u00a0/g, " ");
const toNum = (s) => {
  const t = String(s ?? "").replace(/\s+/g, "").replace(/%|so['‘’ʻ`]?m|sum/gi, "").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
};
const close = (a, b, tol = 0.02) => Math.abs(a - b) <= Math.max(tol * Math.max(Math.abs(a), Math.abs(b)), 0.51);
const fmt = (x) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100).replace(".", ","));

/** Matndagi jadval qatorlari: «a | b | c» ko'rinishidagi satrlar. */
export function tableRows(text) {
  return String(text || "").split("\n").filter((l) => (l.match(/\|/g) || []).length >= 2).map((l) => l.split("|").map((c) => c.trim()).filter((c, i, a) => !(c === "" && (i === 0 || i === a.length - 1))));
}
const numbersOf = (text) => [...new Set((norm(text).match(/-?\d[\d ]*(?:[.,]\d+)?/g) || []).map((x) => toNum(x)).filter((x) => x !== null && Math.abs(x) >= 2 && !(x >= 1900 && x <= 2100)))];

function equations(text) {
  const t = norm(text);
  const qd = /Q\s*_?\s*[dD]\s*=\s*(-?\d[\d ]*(?:[.,]\d+)?)\s*-\s*(\d[\d ]*(?:[.,]\d+)?)\s*\*?\s*P/.exec(t);
  const qs = /Q\s*_?\s*[sS]\s*=\s*(?:(-?\d[\d ]*(?:[.,]\d+)?)\s*)?\+\s*(\d[\d ]*(?:[.,]\d+)?)\s*\*?\s*P/.exec(t) || /Q\s*_?\s*[sS]\s*=\s*(-\d[\d ]*(?:[.,]\d+)?)\s*\+\s*(\d[\d ]*(?:[.,]\d+)?)\s*\*?\s*P/.exec(t);
  if (!qd || !qs) return null;
  const a = toNum(qd[1]), b = toNum(qd[2]), c = toNum(qs[1] ?? "0"), d = toNum(qs[2]);
  if ([a, b, c, d].some((x) => x === null) || b + d === 0) return null;
  const Pe = (a - c) / (b + d);
  return { a, b, c, d, Pe, Qe: a - b * Pe };
}
const stated = (text, name) => {
  const m = new RegExp(`\\b${name}\\s*\\*?\\s*=\\s*(-?\\d[\\d ]*(?:[.,]\\d+)?)`, "i").exec(norm(text));
  return m ? toNum(m[1]) : null;
};

/** Sarlavhali jadval: { header:[...], rows:[[numbers...]] } (sarlavha nomlari bo'yicha ustunlar). */
function headerTable(text, names) {
  const rows = tableRows(text);
  for (let i = 0; i < rows.length; i++) {
    const idx = {};
    rows[i].forEach((c, k) => { const key = c.replace(/[\s_]/g, "").toUpperCase(); if (names.includes(key) && !(key in idx)) idx[key] = k; });
    if (Object.keys(idx).length >= Math.min(3, names.length)) {
      const data = [];
      for (let j = i + 1; j < rows.length; j++) {
        const nums = rows[j].map(toNum);
        if (nums.filter((x) => x !== null).length < 2) break;
        data.push(Object.fromEntries(Object.entries(idx).map(([k, p]) => [k, nums[p] ?? null])));
      }
      if (data.length) return { idx, data };
    }
  }
  return null;
}

export function analyzeChain(texts, deps, objectOf = {}) {
  const findings = [];
  const checked = [];
  const add = (level, stage, title, detail, refs = []) => findings.push({ level, stage, refs, title, detail });
  const has = (n) => Boolean(texts[n]);
  const nums = Object.fromEntries(Object.keys(texts).map((n) => [n, numbersOf(texts[n])]));

  // 1. Bosqichlar o'rtasidagi raqamlar mosligi (bog'liq bosqichlar)
  const links = [];
  for (const [childStr, parents] of Object.entries(deps)) {
    const child = Number(childStr);
    for (const parent of parents) {
      if (!has(child) || !has(parent)) { if (has(child)) links.push({ child, parent, status: "missing", note: `${parent}-bosqich yuklanmagan — bog'liqlikni tekshirib bo'lmadi.` }); continue; }
      const A = new Set(nums[child]), B = new Set(nums[parent]);
      const shared = [...A].filter((x) => B.has(x));
      const ratio = A.size ? shared.length / Math.min(A.size, B.size || 1) : 0;
      const level = shared.length === 0 && A.size >= 4 && B.size >= 4 ? "error" : ratio < 0.1 && A.size >= 6 ? "warn" : "ok";
      links.push({ child, parent, status: level, shared: shared.slice(0, 12), sharedCount: shared.length, childNumbers: A.size, parentNumbers: B.size, note: level === "error" ? `${child}-bosqichda ${parent}-bosqichdagi birorta raqam ishlatilmagan — bosqichlar o'zaro uzilgan ko'rinadi.` : level === "warn" ? `${child}-bosqich raqamlarining atigi ${Math.round(ratio * 100)}% i ${parent}-bosqichga mos.` : `${shared.length} ta umumiy raqam (${Math.round(ratio * 100)}%).` });
    }
  }
  checked.push("bog'liq bosqichlar o'rtasidagi umumiy raqamlar");

  // 2. Sub'ekt (ob'ekt) izchilligi
  const obj1 = objectOf[1];
  if (obj1) {
    const key = obj1.split(/\s+/).filter((w) => w.length >= 4)[0] || obj1;
    for (const n of Object.keys(texts).map(Number).filter((x) => x > 1)) {
      const o = objectOf[n];
      if (o && !o.includes(key.toLowerCase()) && !obj1.includes(o)) add("warn", n, "Boshqa sub'ekt nomi", `${n}-bosqichda «${o}» sub'ekti tilga olingan, 1-bosqichda esa «${obj1}». Hamma bosqichlarda bir sub'ekt bo'lishi kerak.`, [1, n]);
    }
    checked.push("sub'ekt nomi bosqichlar bo'yicha");
  }

  // 3. Non narxi izchilligi (bosqichlar bo'yicha)
  const priceSets = Object.fromEntries(Object.keys(texts).map((n) => [n, [...new Set(breadPrices(texts[n]).map((p) => p.value))]]));
  const withPrice = Object.entries(priceSets).filter(([, v]) => v.length);
  if (withPrice.length >= 2) {
    const all = new Set(withPrice.flatMap(([, v]) => v));
    if (all.size > 2) add("warn", Number(withPrice[1][0]), "Non narxi bosqichlarda turlicha", `Non narxlari bosqichlar bo'yicha: ${withPrice.map(([n, v]) => `${n}-bosqich — ${v.join(", ")}`).join("; ")}. Bitta mahsulot narxi hamma bosqichda bir xil bo'lishi kerak.`, withPrice.map(([n]) => Number(n)));
    checked.push("non narxining bosqichlar bo'yicha izchilligi");
  }

  // 4. 2-bosqich: talab-taklif tenglamalari va muvozanat
  let eq = null;
  if (has(2)) {
    eq = equations(texts[2]);
    if (!eq) add("info", 2, "Talab-taklif tenglamalari o'qilmadi", "2-bosqichda Qd = a − bP va Qs = c + dP ko'rinishidagi tenglamalar topilmadi (yoki boshqacha yozilgan). Qo'lda tekshiring.", [2]);
    else {
      checked.push("2-bosqich: tenglamalardan muvozanat narxi va hajmi");
      const Pe = stated(texts[2], "Pe"), Qe = stated(texts[2], "Qe");
      if (Pe !== null && !close(Pe, eq.Pe, 0.03)) add("error", 2, "Muvozanat narxi noto'g'ri", `Tenglamalardan Pe = ${fmt(eq.Pe)}, ishda esa Pe = ${fmt(Pe)}.`, [2]);
      if (Qe !== null && !close(Qe, eq.Qe, 0.03)) add("error", 2, "Muvozanat hajmi noto'g'ri", `Tenglamalardan Qe = ${fmt(eq.Qe)}, ishda esa Qe = ${fmt(Qe)}.`, [2]);
      const t = headerTable(texts[2], ["P", "QD", "QS"]);
      if (t) {
        let bad = 0, n = 0, ex = "";
        for (const r of t.data) { if (r.P == null) continue; if (r.QD != null) { n++; if (!close(r.QD, eq.a - eq.b * r.P, 0.04)) { bad++; ex ||= `P=${fmt(r.P)} da Qd jadvalda ${fmt(r.QD)}, tenglamadan ${fmt(eq.a - eq.b * r.P)}`; } } if (r.QS != null) { n++; if (!close(r.QS, eq.c + eq.d * r.P, 0.04)) { bad++; ex ||= `P=${fmt(r.P)} da Qs jadvalda ${fmt(r.QS)}, tenglamadan ${fmt(eq.c + eq.d * r.P)}`; } } }
        if (n && bad) add("error", 2, "Jadval tenglamaga mos emas", `Jadvaldagi ${n} ta qiymatdan ${bad} tasi tenglamalarga to'g'ri kelmaydi. Masalan: ${ex}.`, [2]);
        else if (n) add("ok", 2, "Jadval va tenglamalar mos", `Jadvaldagi ${n} ta qiymat tenglamalarga mos.`, [2]);
      }
    }
  }

  // 5. 3-bosqich: elastiklik 2-bosqich jadvalidan hisoblanganmi
  if (has(3) && has(2)) {
    const t = headerTable(texts[2], ["P", "QD", "QS"]);
    if (t && t.data.filter((r) => r.P != null && r.QD != null).length >= 2) {
      const rows = t.data.filter((r) => r.P != null && r.QD != null).sort((x, y) => x.P - y.P);
      const exp = [];
      for (let i = 1; i < rows.length; i++) { const dP = rows[i].P - rows[i - 1].P, dQ = rows[i].QD - rows[i - 1].QD, aP = (rows[i].P + rows[i - 1].P) / 2, aQ = (rows[i].QD + rows[i - 1].QD) / 2; if (dP && aQ) exp.push(Math.abs((dQ / aQ) / (dP / aP))); }
      const decs = (norm(texts[3]).match(/\d+[.,]\d+/g) || []).map(toNum);
      const hit = exp.filter((e) => decs.some((d) => close(d, e, 0.06))).length;
      if (exp.length) {
        if (!hit) add("error", 3, "Elastiklik 2-bosqich jadvaliga mos emas", `2-bosqich jadvalidan yoy (arc) formulasi bilan |Ed| ≈ ${exp.slice(0, 4).map(fmt).join("; ")} chiqishi kerak, 3-bosqichdagi qiymatlarning birortasi ham unga to'g'ri kelmaydi.`, [2, 3]);
        else add("ok", 3, "Elastiklik jadvaldan hisoblangan", `2-bosqich jadvalidan hisoblangan ${exp.length} ta Ed qiymatdan ${hit} tasi 3-bosqichda uchraydi.`, [2, 3]);
        checked.push("3-bosqich: elastiklikni 2-bosqich jadvalidan qayta hisoblash");
      }
    }
  }

  // 6. 8-bosqich: xarajatlar jadvalidagi identifikatsiyalar
  const cost = has(8) ? headerTable(texts[8], ["Q", "FC", "VC", "TC", "AFC", "AVC", "ATC", "MC"]) : null;
  if (has(8) && !cost) add("info", 8, "Xarajatlar jadvali o'qilmadi", "8-bosqichda sarlavhali (Q, FC, VC, TC, …) jadval topilmadi — hisob-kitoblarni qo'lda tekshiring.", [8]);
  if (cost) {
    checked.push("8-bosqich: TC = FC + VC, AFC, AVC, ATC, MC formulalari");
    const errs = [];
    const R = cost.data;
    R.forEach((r, i) => {
      if (r.TC != null && r.FC != null && r.VC != null && !close(r.TC, r.FC + r.VC, 0.01)) errs.push(`Q=${fmt(r.Q)}: TC=${fmt(r.TC)}, FC+VC=${fmt(r.FC + r.VC)}`);
      if (r.Q) { for (const [k, num] of [["AFC", "FC"], ["AVC", "VC"], ["ATC", "TC"]]) if (r[k] != null && r[num] != null && !close(r[k], r[num] / r.Q, 0.03)) errs.push(`Q=${fmt(r.Q)}: ${k}=${fmt(r[k])}, ${num}/Q=${fmt(r[num] / r.Q)}`); }
      if (i > 0 && r.MC != null && r.TC != null && R[i - 1].TC != null && r.Q !== R[i - 1].Q) { const mc = (r.TC - R[i - 1].TC) / (r.Q - R[i - 1].Q); if (!close(r.MC, mc, 0.04)) errs.push(`Q=${fmt(r.Q)}: MC=${fmt(r.MC)}, ΔTC/ΔQ=${fmt(mc)}`); }
    });
    const fcs = [...new Set(R.map((r) => r.FC).filter((x) => x != null && x !== 0))];
    if (fcs.length > 1) errs.push(`Doimiy xarajat (FC) hajm o'zgarganda turlicha: ${fcs.slice(0, 4).map(fmt).join(", ")}`);
    if (errs.length) add("error", 8, "Xarajatlar jadvalida hisob xatolari", `${errs.length} ta nomuvofiqlik: ${errs.slice(0, 6).join("; ")}.`, [8]);
    else add("ok", 8, "Xarajatlar jadvali ichki mos", `${R.length} qator: TC=FC+VC, AFC/AVC/ATC va MC formulalariga mos.`, [8]);
  }

  // 7. 9-bosqich: P, MR=MC, Q*, foyda — 8-bosqich jadvaliga mosligi
  if (has(9) && cost && cost.idx.MC !== undefined) {
    const P = stated(texts[9], "P") ?? stated(texts[9], "MR");
    const Qs = stated(texts[9], "Q\\*") ?? stated(texts[9], "Qopt");
    const R = cost.data.filter((r) => r.Q != null && r.MC != null);
    if (P != null && R.length) {
      const cand = R.filter((r) => r.MC <= P + 1e-9).pop() || R[0];
      checked.push("9-bosqich: MR = MC bo'yicha optimal hajm va foyda");
      if (Qs != null && !close(Qs, cand.Q, 0.01) && !R.some((r) => close(r.Q, Qs, 0.01) && r.MC <= P * 1.15 && (R[R.indexOf(r) + 1]?.MC ?? Infinity) > P)) add("error", 9, "Optimal hajm 8-bosqich MC jadvaliga mos emas", `P = ${fmt(P)} bo'lganda 8-bosqich jadvalidagi MC ≤ P shartini qanoatlantiruvchi eng katta hajm Q ≈ ${fmt(cand.Q)} (MC=${fmt(cand.MC)}), ishda esa Q* = ${fmt(Qs)}.`, [8, 9]);
      const row = R.find((r) => Qs != null && close(r.Q, Qs, 0.01));
      const prof = stated(texts[9], "(?:Π|foyda|Pi)");
      if (row && row.TC != null && Qs != null && prof != null) { const exp = P * Qs - row.TC; if (!close(prof, exp, 0.03)) add("error", 9, "Foyda hisobi 8-bosqich TC ga mos emas", `TR = ${fmt(P * Qs)}, 8-bosqichdagi TC(${fmt(Qs)}) = ${fmt(row.TC)}, demak foyda = ${fmt(exp)}; ishda ${fmt(prof)}.`, [8, 9]); else add("ok", 9, "Foyda 8-bosqich xarajatlariga mos", `TR − TC = ${fmt(exp)} 9-bosqichdagi foydaga mos.`, [8, 9]); }
    }
  }

  // 8. 10-bosqich: 9-bosqich foyda ishorasi bilan mazmun mosligi
  if (has(9) && has(10)) {
    const prof = stated(texts[9], "(?:Π|foyda|Pi)");
    if (prof != null) {
      const t10 = norm(texts[10]).toLowerCase();
      if (prof > 0 && !/kir(ish|adi|ib)|yangi (raqobatchi|firma)/.test(t10)) add("warn", 10, "Ijobiy foyda — bozorga kirish tilga olinmagan", "9-bosqichda foyda musbat, 10-bosqichda esa yangi firmalar kirishi haqida gap yo'q.", [9, 10]);
      if (prof < 0 && !/chiq(ish|adi|ib)|zarar/.test(t10)) add("warn", 10, "Zarar — bozordan chiqish tilga olinmagan", "9-bosqichda zarar chiqqan, 10-bosqichda esa firmalar chiqishi haqida gap yo'q.", [9, 10]);
      checked.push("10-bosqich: 9-bosqich foydasi ishorasi bilan mazmun mosligi");
    }
  }

  // 9. 11-bosqich: monopoliya natijalari 2-bosqich muvozanatiga nisbatan
  if (has(11) && eq) {
    const t11 = nums[11];
    const hasPe = t11.some((x) => close(x, eq.Pe, 0.02)), hasQe = t11.some((x) => close(x, eq.Qe, 0.02));
    if (!hasPe && !hasQe) add("error", 11, "Raqobat muvozanati 2-bosqichdan olinmagan", `11-bosqichda 2-bosqichdagi muvozanat (Pe = ${fmt(eq.Pe)}, Qe = ${fmt(eq.Qe)}) ishlatilmagan.`, [2, 11]);
    else if (!hasPe || !hasQe) add("warn", 11, "Muvozanatning faqat bir qismi mos", `11-bosqichda Pe = ${fmt(eq.Pe)} ${hasPe ? "bor" : "yo'q"}, Qe = ${fmt(eq.Qe)} ${hasQe ? "bor" : "yo'q"}.`, [2, 11]);
    const Pm = stated(texts[11], "Pm"), Qm = stated(texts[11], "Qm");
    if (Pm != null && Pm <= eq.Pe) add("error", 11, "Monopoliya narxi raqobat narxidan past", `Pm = ${fmt(Pm)} ≤ Pe = ${fmt(eq.Pe)}; monopoliyada narx raqobat narxidan yuqori, hajm esa past bo'lishi kerak.`, [2, 11]);
    if (Qm != null && Qm >= eq.Qe) add("error", 11, "Monopoliya hajmi raqobat hajmidan yuqori", `Qm = ${fmt(Qm)} ≥ Qe = ${fmt(eq.Qe)}; monopolist hajmni kamaytiradi.`, [2, 11]);
    checked.push("11-bosqich: monopoliya va raqobat muvozanatini solishtirish");
  }

  const order = { error: 0, warn: 1, info: 2, ok: 3 };
  findings.sort((a, b) => order[a.level] - order[b.level] || a.stage - b.stage);
  const stagesPresent = Object.keys(texts).map(Number).sort((a, b) => a - b);
  const missing = Array.from({ length: 11 }, (_, i) => i + 1).filter((n) => !stagesPresent.includes(n));
  return { stagesPresent, missing, links, findings, checked, counts: { error: findings.filter((f) => f.level === "error").length, warn: findings.filter((f) => f.level === "warn").length, ok: findings.filter((f) => f.level === "ok").length } };
}
