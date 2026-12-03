// Topshiriq hisob-kitoblari (frontend va server uchun umumiy): har bir ta'lim shakli (kunduzgi / masofaviy) o'z topshirig'iga ega.
// Matn himoyalangan: kirmagan foydalanuvchida bo'sh ro'yxat.
const EMPTY = { id: "", form: "", title: "", intro: [], total: 0, semester: 0, groups: [], stages: [] };
const KUNDUZGI = await (async () => {
  try {
    return (await import("../data/assignment.js")).ASSIGNMENT;
  } catch {
    return EMPTY;
  }
})();
const MASOFAVIY = await (async () => {
  try {
    return (await import("../data/assignment-masofaviy.js")).ASSIGNMENT;
  } catch {
    return EMPTY;
  }
})();

export const ASSIGNMENTS = { kunduzgi: KUNDUZGI, masofaviy: MASOFAVIY };
export const DEFAULT_FORM = "kunduzgi";
/** Ta'lim shakli bo'yicha topshiriq (aniqlanmagan bo'lsa — kunduzgi). */
export const assignmentFor = (form) => ASSIGNMENTS[form] || ASSIGNMENTS[DEFAULT_FORM];
export const stageOf = (no, form) => assignmentFor(form).stages.find((s) => s.no === Number(no)) || null;
export const groupOf = (no, form) => assignmentFor(form).groups.find((g) => g.stages.includes(Number(no))) || null;
/** Bosqich uchun maksimal ball: guruh balli guruhdagi bosqichlar soniga teng bo'linadi (7/4, 6/3, 7/4). */
export const stageMax = (no, form) => {
  const g = groupOf(no, form);
  return g ? Math.round((g.max / g.stages.length) * 100) / 100 : 0;
};
/** Muddat: ko'rsatilgan kunning oxiri (Toshkent vaqti, UTC+5). */
export const deadlineOf = (no, form) => {
  const g = groupOf(no, form);
  return g ? new Date(`${g.due}T23:59:59+05:00`) : null;
};
/** Topshiriqni yuklash/o'zgartirish yopiladigan oxirgi vaqt (Toshkent vaqti): shundan keyin hech kim yuklay ham, o'zgartira ham olmaydi. */
export const ASSIGNMENT_CLOSE = new Date("2026-10-31T23:59:59+05:00");
export const assignmentClosed = (now = new Date()) => now > ASSIGNMENT_CLOSE;
/** 5–7-bosqichlar (2-guruh): yuklash va o'zgartirish muddati 30-noyabr 23:59 gacha uzaytirilgan (Toshkent vaqti). */
export const EXTENDED_CLOSE = new Date("2026-11-30T23:59:59+05:00");
export const EXTENDED_STAGES = [5, 6, 7];
/** 8–11-bosqichlar (3-guruh): yuklash muddati 2026-yil 23-dekabr 23:59 gacha. */
export const DEC_CLOSE = new Date("2026-12-23T23:59:59+05:00");
export const DEC_STAGES = [8, 9, 10, 11];
export const stageCloseAt = (no) => (DEC_STAGES.includes(Number(no)) ? DEC_CLOSE : EXTENDED_STAGES.includes(Number(no)) ? EXTENDED_CLOSE : ASSIGNMENT_CLOSE);
export const stageClosed = (no, now = new Date()) => now > stageCloseAt(no);
export const closeLabel = (no) => (DEC_STAGES.includes(Number(no)) ? "23-dekabr" : EXTENDED_STAGES.includes(Number(no)) ? "30-noyabr" : "31-oktyabr");
export const fmtScore = (n) => (n == null ? "—" : String(Math.round(n * 100) / 100).replace(".", ","));
/** Talabaning umumiy balli: faqat o'qituvchi qo'ygan ballar, har bir guruh uchun guruh maksimalidan oshmaydi. */
export function totalScore(items, form) {
  const A = assignmentFor(form);
  const by = new Map(items.map((i) => [i.no, i]));
  let sum = 0;
  for (const g of A.groups) {
    const s = g.stages.reduce((n, no) => n + (by.get(no)?.teacher?.score || 0), 0);
    sum += Math.min(g.max, s);
  }
  return Math.round(sum * 100) / 100;
}

/** Muddatdan keyin hali yuklamagan talaba bir marta yuklay oladigan bosqichlar (50% jarima, chuqur AI tekshiruvi): 1–4 — muddatsiz, 5–7 — 2026-yil 10-dekabr 23:59 gacha. */
export const LATE_FIRST_STAGES = [1, 2, 3, 4, 5, 6, 7];
export const LATE_FIRST_END = new Date("2026-12-10T23:59:59+05:00");
export const lateFirstOpen = (no, now = new Date()) => LATE_FIRST_STAGES.includes(Number(no)) && (Number(no) <= 4 || now <= LATE_FIRST_END);
export const lateFirstLabel = (no) => (Number(no) >= 5 ? " (10-dekabr 23:59 gacha)" : "");
