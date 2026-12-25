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

const KUNDUZGI4 = await (async () => {
  try {
    return (await import("../data/assignment4.js")).ASSIGNMENT;
  } catch {
    return EMPTY;
  }
})();

export const ASSIGNMENTS = { kunduzgi: KUNDUZGI, masofaviy: MASOFAVIY };
/** 4-semestr topshirig'i (12–21-bosqichlar): hozircha faqat kunduzgi ta'lim. */
export const ASSIGNMENTS4 = { kunduzgi: KUNDUZGI4 };
export const assignment4For = (form) => ASSIGNMENTS4[form] || null;
/** Ta'lim shakli uchun barcha semestr topshiriqlari (3-semestr, keyin 4-semestr). */
export const assignmentsOf = (form) => [assignmentFor(form), assignment4For(form)].filter((a) => a && a.stages.length);
/** Semestr raqami bo'yicha topshiriq (yo'q bo'lsa — null). */
export const assignmentForSem = (form, semNo) => assignmentsOf(form).find((a) => a.semester === Number(semNo)) || null;
/** Bosqich qaysi topshiriqqa tegishli (1–11 — 3-semestr, 12–21 — 4-semestr). */
export const assignmentOfStage = (no, form) => assignmentsOf(form).find((a) => a.stages.some((s) => s.no === Number(no))) || assignmentFor(form);
/** 4-semestr topshirig'i yuklash uchun ochiladigan vaqt (4-semestr boshlanishi, Toshkent vaqti). */
export const ASSIGNMENT4_OPEN = new Date("2027-02-08T00:00:00+05:00");
export const stageOpensAt = (no) => (Number(no) >= 12 ? ASSIGNMENT4_OPEN : null);
export const stageOpen = (no, now = new Date()) => !stageOpensAt(no) || now >= stageOpensAt(no);
export const DEFAULT_FORM = "kunduzgi";
/** Ta'lim shakli bo'yicha topshiriq (aniqlanmagan bo'lsa — kunduzgi). */
export const assignmentFor = (form) => ASSIGNMENTS[form] || ASSIGNMENTS[DEFAULT_FORM];
export const stageOf = (no, form) => assignmentsOf(form).flatMap((a) => a.stages).find((s) => s.no === Number(no)) || null;
export const groupOf = (no, form) => assignmentsOf(form).flatMap((a) => a.groups).find((g) => g.stages.includes(Number(no))) || null;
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
export const ASSIGNMENT_CLOSE = new Date("2027-01-23T23:59:59+05:00");
export const assignmentClosed = (now = new Date()) => now > ASSIGNMENT_CLOSE;
/** 5–7-bosqichlar (2-guruh): yuklash va o'zgartirish muddati 30-noyabr 23:59 gacha uzaytirilgan (Toshkent vaqti). */
export const EXTENDED_CLOSE = new Date("2027-01-23T23:59:59+05:00");
export const EXTENDED_STAGES = [5, 6, 7];
/** 8–11-bosqichlar (3-guruh): yuklash muddati 2026-yil 23-dekabr 23:59 gacha. */
export const DEC_CLOSE = new Date("2027-01-23T23:59:59+05:00");
export const DEC_STAGES = [8, 9, 10, 11];
export const stageCloseAt = (no) => (Number(no) >= 12 ? new Date(`${assignment4For("kunduzgi")?.groups.find((g) => g.stages.includes(Number(no)))?.due || "2027-06-12"}T23:59:59+05:00`) : DEC_STAGES.includes(Number(no)) ? DEC_CLOSE : EXTENDED_STAGES.includes(Number(no)) ? EXTENDED_CLOSE : ASSIGNMENT_CLOSE);
/** Avvalgi (uzaytirilmagan) muddat: topshirig'ini allaqachon yuklagan talaba uchun amal qiladi — uzaytirish faqat hali yuklamaganlarga. */
export const stageOldCloseAt = (no) => (Number(no) >= 12 ? stageCloseAt(no) : new Date(DEC_STAGES.includes(Number(no)) ? "2026-12-23T23:59:59+05:00" : EXTENDED_STAGES.includes(Number(no)) ? "2026-11-30T23:59:59+05:00" : "2026-10-31T23:59:59+05:00"));
/** hasSub — talaba shu bosqichni allaqachon yuklagan bo'lsa, eski muddat qo'llanadi. */
export const stageClosed = (no, now = new Date(), hasSub = false) => now > (hasSub ? stageOldCloseAt(no) : stageCloseAt(no));
export const closeLabel = (no) => (Number(no) >= 12 ? stageCloseAt(no).toLocaleDateString("uz-UZ", { day: "numeric", month: "long", timeZone: "Asia/Tashkent" }) : "23-yanvar");
export const fmtScore = (n) => (n == null ? "—" : String(Math.round(n * 100) / 100).replace(".", ","));
/** Talabaning umumiy balli: faqat o'qituvchi qo'ygan ballar, har bir guruh uchun guruh maksimalidan oshmaydi. */
export function totalScore(items, form, A = assignmentFor(form)) {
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
