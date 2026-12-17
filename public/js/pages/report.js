// Talabaning to'liq hisoboti: mavzu ishlari, vazifalar va maxsus topshiriq — ballar va to'liq izohlar bilan, PDF qilib yuklab olinadi.
import { h, mount, toast, loading, emptyState } from "../ui.js";
import { api, session } from "../api.js";
import { Report, saveBlobAs } from "../pdf-report.js";
import { COURSE, formByKey } from "../../data/course.js";
import { assignmentFor, assignmentsOf, stageOf } from "../assignment-util.js";

const AVAILABLE_FROM = new Date("2026-12-15T14:00:00+05:00");
const fmt = (n) => (n === null || n === undefined ? "—" : String(Math.round(Number(n) * 100) / 100).replace(".", ","));
const dt = (iso) => (iso ? new Date(iso).toLocaleDateString("uz-UZ") : "");
const STATUS = { done: "bajarilgan", partial: "qisman bajarilgan", missing: "bajarilmagan" };
const INDENT = 26;

/** Izoh bloki: umumiy xulosa, kuchli tomonlar, kamchiliklar, tavsiyalar, talablar, o'qituvchi izohi. */
function reviewBlock(r, rv, x) {
  const w = r.width - (x - r.x0);
  const t = (s, o = {}) => r.text(s, { size: 21, x, width: w, gap: 4, ...o });
  if (!rv) return;
  if (rv.estimated) t("Eslatma: AI xizmati ishlamagani uchun bu taxminiy baho (o'qituvchi tasdiqlagach yakunlanadi).", { color: "#a15c00", size: 19 });
  if (rv.summary) t(`AI xulosasi: ${rv.summary}`);
  if (rv.requirements?.length) {
    t("Talablar:", { weight: 700, gap: 2 });
    for (const q of rv.requirements) t(`• ${q.text} — ${STATUS[q.status] || q.status}${q.note ? `. ${q.note}` : ""}`, { size: 19, color: "#3a4a4d", gap: 2 });
  }
  if (rv.strengths?.length) { t("Kuchli tomonlari:", { weight: 700, gap: 2, color: "#0e6b62" }); rv.strengths.forEach((s) => t(`+ ${s}`, { size: 19, gap: 2 })); }
  if (rv.mistakes?.length) { t("Kamchiliklar:", { weight: 700, gap: 2, color: "#a12b2b" }); rv.mistakes.forEach((s) => t(`− ${s}`, { size: 19, gap: 2 })); }
  if (rv.recommendations?.length) { t("Tavsiyalar:", { weight: 700, gap: 2 }); rv.recommendations.forEach((s) => t(`→ ${s}`, { size: 19, gap: 2 })); }
  if (rv.adjustments?.length) rv.adjustments.forEach((s) => t(`Tuzatish: ${s}`, { size: 19, color: "#7a8a8d", gap: 2 }));
  const pens = [rv.latePenalty ? `muddatdan keyin topshirilgani uchun −${rv.latePenalty}%` : "", rv.integrityPct ? `qoidabuzarlik jarimasi −${rv.integrityPct}%` : ""].filter(Boolean);
  if (pens.length) t(`Jarimalar: ${pens.join("; ")}`, { size: 19, color: "#a12b2b", gap: 2 });
  if (rv.teacher?.comment || rv.teacher?.score != null) t(`O'qituvchi${rv.teacher.by ? ` (${rv.teacher.by})` : ""}${rv.teacher.at ? `, ${dt(rv.teacher.at)}` : ""}: ${rv.teacher.score != null ? `ball ${fmt(rv.teacher.score)}. ` : ""}${rv.teacher.comment || "izoh qoldirilmagan"}`, { weight: 600, color: "#0e4a6b", gap: 6 });
  r.y += 6;
}

function heading(r, text, size = 30, color = "#0e6b62") {
  r.need(110);
  r.text(text, { size, weight: 700, color, gap: 8 });
}

function item(r, title, scoreText, extra) {
  r.need(120);
  r.text(`${title}${scoreText ? ` — ${scoreText}` : ""}`, { size: 24, weight: 700, gap: 4, x: r.x0 + 10, width: r.width - 10 });
  extra?.();
}

function header(r, d, title, sub) {
  const u = d.student;
  r.text(`${COURSE.brand} · ${d.subject.title}`, { size: 22, color: "#5b6b6e", gap: 6 });
  r.text(title, { size: 44, weight: 700, gap: 6 });
  r.text(sub, { size: 24, color: "#5b6b6e", gap: 14 });
  r.rule();
  r.text(`Talaba: ${u.name}`, { size: 28, weight: 600, gap: 4 });
  r.text(`${u.idNumber ? `ID raqami: ${u.idNumber} · ` : ""}Guruh: ${u.group || "—"} · Ta'lim shakli: ${formByKey(u.form)?.title || u.form || "—"} · Sana: ${new Date().toLocaleDateString("uz-UZ")}`, { size: 22, color: "#5b6b6e", gap: 14 });
}

function scoreBox(r, d) {
  const sc = d.score;
  if (!sc) return;
  r.box(120, "#e8f4f2", (c, y) => {
    c.font = "700 60px sans-serif"; c.fillStyle = "#0e6b62"; c.textBaseline = "top";
    c.fillText(`${fmt(sc.total)} / ${fmt(sc.totalMax)}`, r.x0 + 30, y + 22);
    c.font = "400 24px sans-serif"; c.fillStyle = "#1c2b2e";
    c.fillText(`${d.sem?.name || "Semestr"}: umumiy ball`, r.x0 + 420, y + 36);
  });
  r.row(["Yo'nalish", "To'plangan", "Eng ko'pi"], [0.6, 0.2, 0.2], { weight: 700, fill: "#eef3f4" });
  r.row(["Ma'ruza mashg'uloti", fmt(sc.lecture?.points), fmt(sc.lecture?.max)], [0.6, 0.2, 0.2]);
  r.row(["Amaliy mashg'ulot", fmt(sc.practice?.points), fmt(sc.practice?.max)], [0.6, 0.2, 0.2]);
  r.y += 12;
}

const gradeText = (x) => (x.score != null ? `${fmt(x.score)} / ${fmt(x.max)} ball` : x.review?.aiScore != null ? `AI bahosi ${fmt(x.review.aiScore)} / ${fmt(x.max)} (o'qituvchi tasdiqlamagan)` : "baholanmagan");
const submitLine = (r, x) => r.text(`${x.late ? "Muddatdan keyin topshirilgan · " : ""}Topshirilgan: ${dt(x.submittedAt) || "—"}${x.file ? ` · Fayl: ${x.file}` : ""}`, { size: 19, color: "#7a8a8d", x: r.x0 + 10 + INDENT, gap: 4 });

function renderLecture(r, t) {
  r.need(130);
  r.text(`${t.num}-mavzu. ${t.title}`, { size: 27, weight: 700, gap: 6 });
  if (t.quiz) r.text(`Mavzu testi: ${t.quiz.percent}% (${t.quiz.attempts} urinish)`, { size: 22, x: r.x0 + 10, gap: 6 });
  if (!t.questions.length && !t.quiz) r.text("Bu mavzuda ma'ruza topshirig'i bajarilmagan.", { size: 21, color: "#7a8a8d", x: r.x0 + 10, gap: 6 });
  if (t.questions.length) {
    r.text("Nazorat savollari", { size: 23, weight: 700, color: "#3a4a4d", x: r.x0 + 10, gap: 4 });
    for (const q of t.questions) {
      item(r, q.question, q.pending ? "tekshirilmoqda" : `${fmt(q.score)} / ${q.max} ball`);
      if (q.answer) r.text(`Javobingiz: ${q.answer}`, { size: 20, color: "#5b6b6e", x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 4 });
      if (q.feedback) r.text(`AI izohi: ${q.feedback}`, { size: 21, x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 4 });
      if (q.missing?.length) r.text(`Yetishmagan: ${q.missing.join("; ")}`, { size: 20, color: "#a12b2b", x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 8 });
    }
  }
  r.y += 8;
}

/** Talabaning o'z yechimi: matn, hisob-kitob javoblari, ochiq javoblar. */
function workBlock(r, w, x) {
  if (!w) return;
  const wd = r.width - (x - r.x0);
  const t = (s2, o = {}) => r.text(s2, { size: 19, color: "#5b6b6e", x, width: wd, gap: 3, ...o });
  if (w.docText) { t("Yuklangan yechim (matn):", { weight: 700, color: "#3a4a4d" }); t(w.docText); }
  for (const k of w.tasks || []) t(`Masala ${k.id}: ${(k.values || []).join("; ")}${k.work ? ` · yechim: ${k.work}` : ""}${k.ok === true ? " ✓" : k.ok === false ? " ✗" : ""}`);
  (w.open || []).forEach((o, i) => o && t(`Ochiq topshiriq ${i + 1}: ${o}`));
  if (w.conclusion) t(`Xulosa: ${w.conclusion}`);
}

function renderPractice(r, t) {
  r.need(120);
  r.text(`${t.num}-mavzu. ${t.title}`, { size: 27, weight: 700, gap: 6 });
  if (!t.practice.length) r.text("Bu mavzuda amaliy topshiriq bajarilmagan.", { size: 21, color: "#7a8a8d", x: r.x0 + 10, gap: 6 });
  for (const p of t.practice) item(r, p.title, p.pending ? "tekshirilmoqda" : `${fmt(p.score)} / ${p.max} ball`, () => { workBlock(r, p.work, r.x0 + 10 + INDENT); reviewBlock(r, p.review, r.x0 + 10 + INDENT); });
  r.y += 8;
}

function renderTopic(r, t) {
  renderLecture(r, t);
  for (const p of t.practice) item(r, `Amaliy mashg'ulot: ${p.title}`, p.pending ? "tekshirilmoqda" : `${fmt(p.score)} / ${p.max} ball`, () => { workBlock(r, p.work, r.x0 + 10 + INDENT); reviewBlock(r, p.review, r.x0 + 10 + INDENT); });
}

const workText = (r, x) => x.work && r.text(`Talaba yuklagan ish (matn): ${x.work}`, { size: 19, color: "#5b6b6e", x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 4 });

function renderTask(r, x) {
  item(r, x.title, gradeText(x), () => { submitLine(r, x); workText(r, x); reviewBlock(r, x.review, r.x0 + 10 + INDENT); });
}

function renderStage(r, d, s) {
  const st = stageOf(s.no, d.student.form);
  item(r, `${s.no}-bosqich. ${st?.title || ""}`, gradeText(s), () => { submitLine(r, s); workText(r, s); reviewBlock(r, s.review, r.x0 + 10 + INDENT); });
}

function renderExam(r, x) {
  item(r, x.title, x.done ? `${x.correct} / ${x.total} to'g'ri · ${x.percent}% · baho ${x.grade} / 5` : "ishlanmagan (baho yo'q)", () => {
    if (x.startedAt) r.text(`Boshlangan: ${new Date(x.startedAt).toLocaleString("uz-UZ")}${x.integrityPct ? ` · qoidabuzarlik jarimasi −${x.integrityPct}% (jarimadan oldin ${x.percentRaw}%)` : ""}`, { size: 19, color: "#7a8a8d", x: r.x0 + 10 + INDENT, gap: 4 });
    if (!x.done) return r.text("Test o'z vaqtida ishlanmagan.", { size: 21, color: "#a12b2b", x: r.x0 + 10 + INDENT, gap: 6 });
    if (!x.revealed) return r.text("Savollar tahlili test vaqti tugagach ko'rinadi.", { size: 20, color: "#7a8a8d", x: r.x0 + 10 + INDENT, gap: 6 });
    const L = "ABCD";
    for (const q of x.review) {
      r.text(`${q.n}. ${q.q}`, { size: 20, weight: 600, x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 2 });
      r.text(`${q.ok ? "✓ To'g'ri" : q.chosen == null ? "✗ Javobsiz" : "✗ Noto'g'ri"}. Sizning javobingiz: ${q.chosen == null ? "—" : `${L[q.chosen]}) ${q.options[q.chosen]}`}${q.ok ? "" : ` · To'g'ri javob: ${q.right == null ? "—" : `${L[q.right]}) ${q.options[q.right]}`}`}`, { size: 19, color: q.ok ? "#0e6b62" : "#a12b2b", x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 2 });
      if (q.why && !q.ok) r.text(`Izoh: ${q.why}`, { size: 18, color: "#5b6b6e", x: r.x0 + 10 + INDENT, width: r.width - 10 - INDENT, gap: 6 });
      else r.y += 4;
    }
  });
}

/** Barcha ishlar bitta hisobotda. */
export async function buildPdf(d) {
  const r = new Report();
  header(r, d, "To'liq hisobot", "Mavzu ishlari, vazifalar va topshiriqlar — ballar va izohlar bilan");
  scoreBox(r, d);
  heading(r, "1. Mavzular bo'yicha ishlar");
  if (!d.topics.length) r.text("Mavzular bo'yicha topshirilgan ish yo'q.", { color: "#7a8a8d" });
  for (const t of d.topics) { renderTopic(r, t); r.rule(); }
  heading(r, "2. O'qituvchi vazifalari");
  if (!d.tasks.length) r.text("Topshirilgan vazifa yo'q.", { color: "#7a8a8d" });
  d.tasks.forEach((x) => renderTask(r, x));
  if (d.assignment) {
    r.rule();
    heading(r, "3. 20 ballik topshiriq");
    const used = assignmentsOf(d.student.form).filter((a) => a.stages.some((x) => d.assignment.stages.some((s) => s.no === x.no)));
    const A = used.length ? { title: used.map((a) => a.title).join("; "), total: used.reduce((n, a) => n + a.total, 0) } : assignmentFor(d.student.form);
    r.text(`${A.title} — to'plangan ball: ${fmt(d.assignment.stages.reduce((n, s) => n + (s.score || 0), 0))} / ${A.total}`, { size: 24, weight: 600, gap: 10 });
    if (!d.assignment.stages.length) r.text("Topshirilgan bosqich yo'q.", { color: "#7a8a8d" });
    d.assignment.stages.forEach((s) => renderStage(r, d, s));
  }
  if (d.bizplan) { r.rule(); heading(r, "3. Biznes-reja topshirig'i"); renderTask(r, d.bizplan); }
  if (d.exams?.length) { r.rule(); heading(r, "4. Nazorat testlari"); d.exams.forEach((x) => renderExam(r, x)); }
  r.footer(`${COURSE.brand} · ${d.student.name} · to'liq hisobot`);
  return r.toPdf();
}

/** Alohida hisobot fayllari: ma'ruza topshirig'i, amaliy topshiriqlar, vazifalar va (fanga qarab) 20 ballik topshiriq yoki biznes-reja. */
export function reportItems(d) {
  const list = [];
  list.push({ group: "Ma'ruza topshirig'i", key: "maruza", title: "Barcha mavzular — bajarilgan ishlar va AI izohlari", grade: `${d.topics.reduce((n, t) => n + t.questions.length, 0)} ta savol`, build: (r) => (d.topics.length ? d.topics.forEach((t) => { renderLecture(r, t); r.rule(); }) : r.text("Ma'ruza topshirig'i bajarilmagan.", { color: "#7a8a8d" })) });
  list.push({ group: "Amaliy topshiriqlar", key: "amaliy", title: "Barcha mavzular — talaba bajargan amaliy ishlar", grade: `${d.topics.reduce((n, t) => n + t.practice.length, 0)} ta ish`, build: (r) => (d.topics.some((t) => t.practice.length) ? d.topics.filter((t) => t.practice.length).forEach((t) => { renderPractice(r, t); r.rule(); }) : r.text("Amaliy topshiriq bajarilmagan.", { color: "#7a8a8d" })) });
  if (d.tasks.length) list.push({ group: "O'qituvchi vazifalari", key: "vazifalar", title: "Barcha vazifalar — bajarilgan ishlar va izohlar", grade: `${d.tasks.length} ta vazifa`, build: (r) => d.tasks.forEach((x) => renderTask(r, x)) });
  if (d.assignment) list.push({ group: "20 ballik topshiriq", key: "topshiriq20", title: "Barcha bosqichlar — talaba yuklagan ishlar va AI izohlari", grade: `${fmt(d.assignment.stages.reduce((n, s) => n + (s.score || 0), 0))} ball`, build: (r) => (d.assignment.stages.length ? d.assignment.stages.forEach((s) => renderStage(r, d, s)) : r.text("Topshirilgan bosqich yo'q.", { color: "#7a8a8d" })) });
  if (d.bizplan) list.push({ group: "Biznes-reja topshirig'i", key: "reja", title: d.bizplan.title, grade: gradeText(d.bizplan), build: (r) => renderTask(r, d.bizplan) });
  if (d.exams?.length) list.push({ group: "Nazorat testlari", key: "nazorat", title: "Barcha nazorat testlari — natijalar va savollar tahlili", grade: `${d.exams.filter((x) => x.done).length} / ${d.exams.length} ishlangan`, build: (r) => d.exams.forEach((x) => renderExam(r, x)) });
  return list;
}

export async function buildItemPdf(d, it) {
  const r = new Report();
  header(r, d, it.group, it.title);
  it.build(r);
  r.footer(`${COURSE.brand} · ${d.student.name} · ${it.title}`);
  return r.toPdf();
}

const fname = (d, tail = "") => `hisobot-${(d.student.name || "talaba").replace(/[^\w]+/g, "_")}${tail}.pdf`;

export async function render(el) {
  if (Date.now() < AVAILABLE_FROM.getTime()) {
    return mount(el, h("div", { class: "page-head" }, h("div", {}, h("h1", {}, "📄 To'liq hisobot"))),
      emptyState("⏳", "Hisobot hali tayyor emas", "Hisobotlar (mavzu ishlari, vazifalar va topshiriqlar — ballar va izohlar bilan) 2026-yil 15-dekabr soat 14:00 dan boshlab PDF qilib yuklab olinadi."));
  }
  mount(el, loading());
  let d;
  try {
    d = await api.get("my-report");
  } catch (e) {
    return mount(el, h("div", { class: "page-head" }, h("div", {}, h("h1", {}, "📄 To'liq hisobot"))), emptyState(e.data?.code === "EXAMS_PENDING" ? "📝" : "⚠️", e.data?.code === "EXAMS_PENDING" ? "Avval nazorat testlarini bajaring" : "Hisobotni yuklab bo'lmadi", e.message || "Keyinroq qayta urinib ko'ring."));
  }
  const dl = (btn, label, make, name) => async () => {
    btn.disabled = true; btn.textContent = "PDF tayyorlanmoqda…";
    try { saveBlobAs(await make(), name); toast("PDF tayyor", "ok"); } catch (ex) { console.error("PDF xatosi:", ex); toast("PDF yaratib bo'lmadi", "error"); }
    btn.disabled = false; btn.textContent = label;
  };
  const all = h("button", { class: "btn lg" }, "⬇ To'liq hisobotni PDF qilib yuklab olish");
  all.onclick = dl(all, "⬇ To'liq hisobotni PDF qilib yuklab olish", () => buildPdf(d), fname(d));
  const items = reportItems(d);
  const groups = [...new Set(items.map((i) => i.group))];
  mount(el,
    h("div", { class: "page-head" }, h("div", {}, h("h1", {}, "📄 Hisobotlar"), h("p", { class: "muted" }, `${d.subject.title} · ${d.student.name}`))),
    h("div", { class: "card stack" }, h("h3", {}, "To'liq hisobot"), h("p", { class: "muted small" }, "Barcha ishlar — ballar va to'liq izohlar bilan — bitta PDF faylda."), h("div", { class: "row" }, all)),
    !items.length && h("div", { class: "alert alert-info" }, "Hali topshirilgan ish yo'q."),
    ...groups.map((g) => h("div", { class: "card stack" }, h("h3", {}, `${g} — alohida fayl`),
      h("div", { class: "table-wrap" }, h("table", { class: "table small" }, h("tbody", {}, items.filter((i) => i.group === g).map((it) => {
        const b = h("button", { class: "btn small" }, "⬇ PDF");
        b.onclick = dl(b, "⬇ PDF", () => buildItemPdf(d, it), fname(d, `-${it.key}`));
        return h("tr", {}, h("td", {}, h("b", {}, it.title)), h("td", { class: "small" }, it.grade), h("td", {}, b));
      })))))));
}
