// ============================================================================
//  FAN SOZLAMALARI — platformani yangi fanga moslashda ASOSAN SHU FAYL o'zgartiriladi.
//  (Mavzular matni: book.js, testlar va glossariy: layers.js, amaliy masalalar: practice.js,
//   dolzarb ma'lumotlar: updates.js.)
// ============================================================================

/** Vaqtincha kirish guruhlari (sirtqi, faqat «Tadbirkorlik asoslari»): talaba faqat mavzularni o'qiydi va o'qituvchi topshirig'ini bajaradi; muddat va ro'yxatni o'qituvchi panelida boshqaradi. */
export const GUEST_GROUPS = ["551-22", "552-22", "553-22", "554-22", "681-23"];
export const COURSE = {
  // Platforma nomi (sarlavha, menyu, sertifikat). Qisqa va esda qoladigan bo'lsin.
  brand: "MikroAkademiya",
  // Texnik nom (faqat kichik lotin harflar, raqam va "-"): Cloudflare'dagi Worker nomi va sayt manzili
  // (https://<slug>.<akkaunt>.workers.dev), baza nomi. O'zgartirgandan keyin: npm run configure
  slug: "mikro",
  dbName: "mikroiqtisodiyot-db", // eski baza nomi (hisoblar shu yerda saqlangan) — o'zgartirmang
  // Sertifikat raqami prefiksi (2–3 lotin harf): #/cert/FA-XXXXXXXX
  certPrefix: "MI",

  // Logotip belgisi (emoji)
  logo: "📈",

  // Fan to'liq nomi
  title: "Mikroiqtisodiyot",
  // Bosh sahifadagi katta sarlavha: 2 qatorga bo'linadi (1-qism rangli)
  heroTitle: ["Mikroiqtisodiyot", "interaktiv platformasi"],
  audience: "60410100 – Iqtisodiyot ta’lim yo‘nalishi bakalavriat talabalari uchun",
  source: "Saloxitdinov Sh.F. Mikroiqtisodiyot: darslik. – Jizzax: O‘zMU Jizzax filiali, 2026.",
  program: "Mirzo Ulug‘bek nomidagi O‘zbekiston Milliy universitetining Jizzax filiali, «Iqtisodiyot va turizm» kafedrasi. 3–4-semestrlarda o‘qitiladigan 21 ta mavzu (2026–2027 o‘quv yili sillabusi).",
  description:
    "Fan iste’molchilar, uy xo‘jaliklari, firmalar va tarmoqlarning xatti-harakatini hamda ular o‘rtasidagi bozor munosabatlarini o‘rganadi: talab va taklif, elastiklik, iste’molchi tanlovi, ishlab chiqarish va xarajatlar, bozor tuzilmalari, omillar bozori, tashqi samaralar va davlatning roli. Talaba nazariyani O‘zbekiston misollari bilan bog‘lab, hisob-kitob va grafik tahlil ko‘nikmalarini egallaydi.",
  // Fan dasturidagi ta'lim natijalari
  outcomes: [
    "Mikroiqtisodiyotning predmeti, usullari va N.G. Mankiw'ning iqtisodiyot tamoyillarini tushuntira oladi.",
    "Talab, taklif va elastiklikni tahlil qilib, bozor muvozanati va davlat tartibga solishining oqibatlarini baholaydi.",
    "Iste'molchi tanlovi va firma xatti-harakatini (ishlab chiqarish, xarajatlar, foyda) model va hisob-kitob yordamida tahlil qiladi.",
    "Mukammal raqobat, monopoliya va oligopoliya sharoitida narx va ishlab chiqarish hajmini aniqlaydi.",
    "Mehnat, kapital va yer bozorlari, tashqi samaralar va jamoat tovarlari bo'yicha davlat siyosatini baholaydi.",
  ],
  // Baholash: [nazorat turi, maksimal ball, o'tish balli]
  grading: [
    ["Joriy nazorat (amaliy mashg'ulotdagi faollik)", 20, 12],
    ["Oraliq nazorat (yozma-og'zaki yoki test)", 10, 6],
    ["Mustaqil ish", 20, 12],
    ["Yakuniy nazorat (yozma ish yoki test)", 50, 30],
  ],
  // Talaba darajalari (8 ta, eng pastdan yuqoriga) — fanga mos kasbiy unvonlar tanlang.
  levels: [
    ["Boshlovchi", "🎒"],
    ["Iqtisodiyot havaskori", "🔎"],
    ["Bozor kuzatuvchisi", "📗"],
    ["Talab va taklif bilimdoni", "⚖️"],
    ["Mikroiqtisodchi", "🎓"],
    ["Bozor tahlilchisi", "📊"],
    ["Iqtisodiy ekspert", "🏛️"],
    ["Mikroiqtisodiyot ustasi", "👑"],
  ],
  // Talaba shaxsiy sahifasining nomi
  passportName: "Iqtisodchi pasporti",
  // AI tekshiruvchi uchun: fan sohasi (masalan, "marketing", "pedagogika", "buxgalteriya hisobi")
  domain: "mikroiqtisodiyot",

  // Bakalavriat ta'lim shakllari va ularga biriktirilgan guruhlar. Talaba ro'yxatdan o'tganda avval ta'lim shaklini,
  // so'ng shu shakldagi guruhini tanlaydi. Bo'sh ro'yxat bo'lsa, guruh nomi erkin yoziladi.
  studyForms: [
    { key: "kunduzgi", name: "Kunduzgi", title: "Bakalavriat — kunduzgi ta'lim", icon: "🏫", groups: ["331-25", "332-25", "333-25", "334-25", "141-23", "142-23", "231-24", "232-24", "233-24"] },
    { key: "masofaviy", name: "Masofaviy", title: "Bakalavriat — masofaviy ta'lim", icon: "💻", groups: ["841-25", "842-25", "843-25", "844-25", "845-25", "846-25", "847-25", "848-25"] },
    // Vaqtincha kirish (faqat «Tadbirkorlik asoslari»): sirtqi guruhlar talabalari o'qituvchi belgilagan muddatgacha mavzularni o'qiydi
    { key: "sirtqi", name: "Sirtqi (vaqtincha)", title: "Sirtqi ta'lim — vaqtincha kirish", icon: "🕒", groups: ["551-22", "552-22", "553-22", "554-22", "681-23"] },
    { key: "magistratura", name: "Magistratura", title: "Magistratura", icon: "🎓", groups: ["M31-26"] },
  ],

  // Semestrlar (2-bosqich, 2026–2027 o'quv yili): darslik mavzulari semestrlarga bo'lingan.
  // startsAt / endsAt — o'qish muddati (reyting shu muddatda yig'iladi; muddat tugagach natija qotiriladi). null — cheklov yo'q.
  semesters: [
    { no: 3, course: 2, name: "3-semestr", term: "Kuzgi semestr, 2026–2027 o'quv yili", topics: [1, 11], startsAt: "2026-09-01", endsAt: "2027-01-23" },
    { no: 4, course: 2, name: "4-semestr", term: "Bahorgi semestr, 2026–2027 o'quv yili", topics: [12, 21], startsAt: "2027-02-08", endsAt: "2027-06-12" },
  ],

  // Bo'limlarni yoqish/o'chirish
  features: {
    // Tahlil laboratoriyasi — ikki yillik balans va moliyaviy natijalar asosida kompleks moliyaviy tahlil.
    // Faqat iqtisodiy-moliyaviy fanlar uchun (moliyaviy tahlil, buxgalteriya, korxona iqtisodiyoti va h.k.).
    lab: false,
  },

  // Dars taqdimotlari: public/slides/NN.pdf (01.pdf, 02.pdf, ...). Kalit — mavzu raqami, qiymat — sahifalar soni.
  // Taqdimot bo'lmagan mavzuni ko'rsatmang. O'qituvchi panelidan ham yuklash mumkin.
  decks: { 1: 54, 2: 52, 3: 41, 4: 40, 5: 39, 6: 44, 7: 44, 8: 40, 9: 33, 10: 36, 11: 55, 12: 69, 13: 54, 14: 62, 15: 57, 16: 44, 17: 51, 18: 45, 19: 54, 20: 45, 21: 51 },
};

/** Vaqtincha kirish guruhi: talaba faqat mavzularni o'qiydi va o'qituvchi topshirig'ini bajaradi; muddatni o'qituvchi panelida belgilaydi. */
export const isGuestGroup = (g) => GUEST_GROUPS.includes(g);
// Barcha guruhlar (ta'lim shakllaridan yig'iladi) va guruh bo'yicha ta'lim shaklini topish
COURSE.groups = COURSE.studyForms.flatMap((f) => f.groups);
export const formOfGroup = (group) => COURSE.studyForms.find((f) => f.groups.includes(group)) || null;
export const formByKey = (key) => COURSE.studyForms.find((f) => f.key === key) || null;

// ---------- Fanlar (bo'limlar) ----------
// Platformada bir nechta fan bo'lishi mumkin. Har bir fan o'z guruhlariga biriktiriladi: talaba faqat o'z guruhi fanini ko'radi.
// Asosiy fan (darslik, testlar, topshiriq, reyting — yuqoridagi COURSE) — "mikro". Guruhi hech bir fanga biriktirilmagan talaba shu fanga tushadi.
// dir — fan ma'lumotlari papkasi (public/data/<dir>/book.js, layers-auto.js, practice-auto.js); bo'sh — public/data/ ning o'zi.
// idPrefix — mavzu identifikatori (t1, tb1, ...); slides/img — taqdimot va rasm papkalari (himoyalangan).
// hasContent: false — fanning darsligi hali yuklanmagan: talabaga fan sahifasi, o'qituvchi topshiriqlari (Vazifalar) va guruh reytingi ko'rinadi.
// course — shu fan uchun COURSE ning o'zgargan qiymatlari (nom, manba, soha va h.k.).
export const SUBJECTS = [
  {
    key: "mikro",
    title: "Mikroiqtisodiyot",
    icon: "📈",
    direction: "Iqtisodiyot",
    hasContent: true,
    dir: "",
    idPrefix: "t",
    slides: "slides",
    groups: [],
    // Kunduzgi 331–334-25 guruhlar talabalari ID raqam (shifr) bilan qayta ro'yxatdan o'tadi. rosterMigration: mavjud profillar va ularning
    // natijalari saqlanadi (shifr mavjud profilga bog'lanadi); o'qituvchi ro'yxatni yuklamaguncha hech kim to'silmaydi.
    rosterGroups: ["331-25", "332-25", "333-25", "334-25"],
    rosterMigration: true,
  },
  {
    key: "tadbirkorlik",
    title: "Tadbirkorlik asoslari",
    icon: "🏨",
    direction: "Turizm va mehmondo'stlik",
    form: "kunduzgi",
    groups: ["141-23", "142-23", ...GUEST_GROUPS],
    // Bu guruhlarga faqat o'qituvchi yuklagan ro'yxat (F.I.Sh. + shifr) bo'yicha kirish mumkin
    rosterGroups: ["141-23", "142-23", ...GUEST_GROUPS],
    hasContent: true,
    dir: "tb",
    idPrefix: "tb",
    slides: "slides/tb",
    semester: { no: 7, course: 4, term: "Kuzgi semestr, 2026–2027 o'quv yili", startsAt: "2026-09-01", endsAt: "2026-12-26" },
    description: "Tadbirkorlik faoliyatining asoslari: g'oya, biznes-reja, ro'yxatdan o'tish, moliyalash, marketing va boshqaruv — turizm va mehmondo'stlik sohasi misolida.",
    course: {
      title: "Tadbirkorlik asoslari",
      heroTitle: ["Tadbirkorlik asoslari", "interaktiv platformasi"],
      logo: "🏨",
      domain: "tadbirkorlik asoslari (biznes boshlash, biznes-reja, marketing, moliya, soliq va huquqiy rasmiylashtirish)",
      audience: "Barcha bakalavriat ta'lim yo'nalishlari (Turizm va mehmondo'stlik)",
      program: "Turizm va mehmondo'stlik",
      description: "“Tadbirkorlik asoslari” fani bo'yicha interaktiv ta'lim platformasi: darslik, audio va animatsion darslar, taqdimotlar, testlar va amaliy topshiriqlar.",
      source: "Saloxitdinov Sh.F. Tadbirkorlik asoslari: darslik. – Toshkent: O‘zMU Jizzax filiali, 2026.",
      passportName: "Tadbirkor pasporti",
      certPrefix: "TA",
      program: "O‘zMU Jizzax filiali, «Iqtisodiyot va turizm» kafedrasi. Fan 5 ECTS kredit (150 soat): auditoriya 60 soat (30 soat bob, 30 soat amaliy mashg‘ulot), mustaqil ta’lim 90 soat; 15 ta bob (7-semestr, 2026–2027 o‘quv yili). Fanning o‘ziga xosligi — vertikal loyiha: har bir talaba bitta biznes g‘oyani tanlab, semestr davomida uni biznes-rejaga aylantiradi.",
      outcomes: [
        "Tadbirkorlik tafakkurini namoyon etib, kundalik muammolardan biznes imkoniyat va g‘oya yaratadi, uni MVP va “Acid Test” orqali kam xarajat bilan bozorda sinaydi.",
        "Biznesni qonuniy rasmiylashtirish, soliq rejimini tanlash va hujjatlarni yuritish tartibini tushuntiradi; kredit va davlat qo‘llab-quvvatlash dasturlaridan foydalanish yo‘l xaritasini tuzadi.",
        "Biznes-modelni (Business Model Canvas), mijoz portretini va bozor hajmini (TAM/SAM/SOM) tahlil qiladi; marketing, savdo va narx qarorlarini asoslaydi.",
        "Pul oqimi, foyda va zarar, zararsizlik nuqtasi va unit-iqtisod hisob-kitoblarini bajaradi.",
        "Jamoa va xavflarni boshqaradi, yagona biznes-reja tuzadi va uni ekspertlar oldida taqdim etadi.",
      ],
      grading: [
        ["Joriy nazorat (amaliy mashg‘ulotlardagi faollik, haftalik topshiriqlar)", 20, 12],
        ["Mustaqil ishlar (bosqichma-bosqich topshiriqlar, yozma hisobotlar)", 20, 12],
        ["Biznes-reja loyihasi (yakuniy hujjat)", 30, 18],
        ["Biznes g‘oyani taqdim etish (ekspertlar hay’ati oldida)", 30, 18],
      ],
      levels: [
        ["Boshlovchi", "🎒"],
        ["G‘oya izlovchi", "💡"],
        ["Bozor o‘rganuvchi", "🔍"],
        ["Mikrobiznes egasi", "🏪"],
        ["Biznes-rejachi", "📝"],
        ["Startap asoschisi", "🚀"],
        ["Tadbirkor", "💼"],
        ["Biznes lider", "👑"],
      ],
    },
  },
  {
    // Magistratura bo'limi: «Mikroiqtisodiyot-2» (M. Soy, Sh. Saloxitdinov darsligi): 11 bob, M31-26 guruhi.
    key: "mikro2",
    title: "Mikroiqtisodiyot-2",
    icon: "📈",
    direction: "Magistratura",
    form: "magistratura",
    groups: ["M31-26"],
    hasContent: true,
    dir: "mikro2",
    idPrefix: "mm",
    slides: "slides/mikro2",
    // Sillabus olinmaguncha namunaviy muddat (kuzgi semestr); o'qituvchi tasdiqlagach aniqlanadi.
    semester: { no: 1, course: 1, term: "Kuzgi semestr, 2026–2027 o'quv yili", startsAt: "2026-09-01", endsAt: "2026-12-26" },
    description: "Mikroiqtisodiyot fanining magistratura darajasidagi davomi: iste'molchi nazariyasi, noaniqlik va aktivlar bozori, firma va tarmoq, monopoliya va oligopoliya, o'yinlar nazariyasi, tashqi samaralar va assimetrik axborot.",
    course: {
      title: "Mikroiqtisodiyot-2",
      author: "M. Soy, Sh. Saloxitdinov",
      heroTitle: ["Mikroiqtisodiyot-2", "interaktiv platformasi"],
      logo: "📈",
      domain: "mikroiqtisodiyot (magistratura, ilg'or daraja: iste'molchi nazariyasi, noaniqlik, firma va tarmoq, nomukammal raqobat, o'yinlar nazariyasi, tashqi samaralar, assimetrik axborot)",
      audience: "70410102 – Iqtisodiyot (tarmoqlar va sohalar bo‘yicha) ta’lim yo‘nalishi magistratura talabalari uchun",
      description: "“Mikroiqtisodiyot-2” fani bo'yicha interaktiv ta'lim platformasi: darslik, audio va animatsion darslar, taqdimotlar, testlar va amaliy topshiriqlar.",
      source: "Soy M., Saloxitdinov Sh. Mikroiqtisodiyot-2: darslik. – Jizzax: O‘zMU Jizzax filiali, 2026.",
      program: "Mirzo Ulug‘bek nomidagi O‘zbekiston Milliy universitetining Jizzax filiali, «Iqtisodiyot va turizm» kafedrasi. Darslik “Mikroiqtisodiyot-2” fanining 2025/2026 o‘quv yili uchun tasdiqlangan sillabusi asosida tayyorlangan: 11 ta ma’ruza mavzusi (bob), 11 ta amaliy mashg‘ulot (24 soat) va 19 ta mustaqil ta’lim mavzusi.",
      passportName: "Magistrant pasporti",
      certPrefix: "MG",
      outcomes: [
        "Iste’molchi tanlovi nazariyasini (byudjet cheklovi, afzal ko‘rish, naflilik, Slutskiy tenglamasi) qat’iy tahliliy apparat bilan qo‘llaydi.",
        "Vaqtlararo tanlov, aktivlar bozori va noaniqlik sharoitida qaror qabul qilish modellarini tahlil qiladi.",
        "Iste’molchi va ishlab chiqaruvchi ortiqchaligi orqali farovonlik o‘zgarishini hisoblaydi; bozor talabi, muvozanat, firma va tarmoq taklifini yagona tizimda izohlaydi.",
        "Monopoliya, oligopoliya va o‘yinlar nazariyasi modellari bilan strategik o‘zaro ta’sirni tahlil qiladi.",
        "Tashqi samaralar, jamoat ne’matlari va assimetrik axborot sharoitida bozor muvaffaqiyatsizliklarini va ularni bartaraf etish siyosatini baholaydi.",
      ],
      grading: [
        ["Joriy nazorat (amaliy mashg‘ulotdagi faollik)", 20, 12],
        ["Oraliq nazorat (yozma-og‘zaki yoki test)", 10, 6],
        ["Mustaqil ish", 20, 12],
        ["Yakuniy nazorat (yozma ish yoki test)", 50, 30],
      ],
      levels: [
        ["Magistrant", "🎒"],
        ["Iste’molchi tahlilchisi", "🛒"],
        ["Talab modelchisi", "📉"],
        ["Bozor muvozanatchisi", "⚖️"],
        ["Firma strategi", "🏭"],
        ["O‘yinlar nazariyachisi", "♟️"],
        ["Bozor mexanizmi loyihachisi", "🏛️"],
        ["Mikroiqtisodiyot ustasi", "👑"],
      ],
    },
  },
  {
    // «Makroiqtisodiyot» (Sh.F. Saloxitdinov darsligi): 20 bob; Iqtisodiyot yo'nalishi, 231-24, 232-24, 233-24 guruhlari (faqat ro'yxat va ID raqam bo'yicha kirish).
    key: "makro",
    title: "Makroiqtisodiyot",
    icon: "🌍",
    direction: "Iqtisodiyot",
    form: "kunduzgi",
    groups: ["231-24", "232-24", "233-24"],
    rosterGroups: ["231-24", "232-24", "233-24"],
    hasContent: true,
    dir: "makro",
    idPrefix: "mk",
    slides: "slides/makro",
    // Sillabus olinmaguncha namunaviy muddat (kuzgi semestr); o'qituvchi tasdiqlagach aniqlanadi.
    semester: { no: 5, course: 3, term: "Kuzgi semestr, 2026–2027 o'quv yili", startsAt: "2026-09-01", endsAt: "2026-12-26" },
    description: "Makroiqtisodiyot: milliy hisoblar, iqtisodiy tsikl, ishsizlik va inflyatsiya, yalpi talab va yalpi taklif, Keyns modeli, pul va byudjet-soliq siyosati, IS-LM, iqtisodiy o'sish va ochiq iqtisodiyot.",
    course: {
      title: "Makroiqtisodiyot",
      author: "Sh.F. Saloxitdinov",
      heroTitle: ["Makroiqtisodiyot", "interaktiv platformasi"],
      logo: "🌍",
      domain: "makroiqtisodiyot (milliy hisoblar, ishsizlik, inflyatsiya, yalpi talab va taklif, Keyns modeli, pul va byudjet-soliq siyosati, IS-LM, iqtisodiy o'sish, xalqaro savdo, valyuta kursi, to'lov balansi)",
      audience: "Iqtisodiyot ta’lim yo‘nalishi bakalavriat talabalari uchun",
      description: "«Makroiqtisodiyot» fani bo'yicha interaktiv ta'lim platformasi: darslik, audio va animatsion darslar, taqdimotlar, testlar va amaliy topshiriqlar.",
      source: "Saloxitdinov Sh.F. Makroiqtisodiyot: darslik. – Jizzax: O‘zMU Jizzax filiali, 2026.",
      program: "Mirzo Ulug‘bek nomidagi O‘zbekiston Milliy universitetining Jizzax filiali, «Iqtisodiyot va turizm» kafedrasi. «Makroiqtisodiyot» fanining 20 ta mavzusi.",
      passportName: "Makroiqtisodchi pasporti",
      certPrefix: "MK",
      outcomes: [
        "Makroiqtisodiyotning predmeti, usullari va asosiy ko‘rsatkichlarini (YaIM, inflyatsiya, ishsizlik) tushuntiradi va hisoblaydi.",
        "Iqtisodiy tsikl, ishsizlik va inflyatsiyaning sabablari va oqibatlarini tahlil qiladi.",
        "Yalpi talab – yalpi taklif, Keyns va IS-LM modellari yordamida makroiqtisodiy muvozanatni aniqlaydi.",
        "Fiskal va monetar siyosat vositalarining iqtisodiyotga ta’sirini baholaydi.",
        "Iqtisodiy o‘sish modellarini va ochiq iqtisodiyot (savdo, valyuta kursi, to‘lov balansi) masalalarini tahlil qiladi.",
      ],
      grading: [
        ["Joriy nazorat (amaliy mashg‘ulotdagi faollik)", 20, 12],
        ["Oraliq nazorat (yozma-og‘zaki yoki test)", 10, 6],
        ["Mustaqil ish", 20, 12],
        ["Yakuniy nazorat (yozma ish yoki test)", 50, 30],
      ],
      levels: [
        ["Boshlovchi", "🎒"],
        ["Iqtisodiy kuzatuvchi", "🔎"],
        ["Ko‘rsatkichlar bilimdoni", "📊"],
        ["Tsikl tahlilchisi", "📈"],
        ["Siyosat modelchisi", "🏦"],
        ["IS-LM mutaxassisi", "⚖️"],
        ["Makroiqtisodiy ekspert", "🌍"],
        ["Makroiqtisodiyot ustasi", "👑"],
      ],
    },
  },
];
/** Guruhga biriktirilgan fan; biriktirilmagan guruh — asosiy fan. */
export const subjectOfGroup = (group) => SUBJECTS.find((s) => s.groups.includes(group)) || SUBJECTS[0];
/** O'qituvchiga biriktirilgan fanlar (user.subjects yo'q bo'lsa — hammasi). */
export const teacherSubjects = (user) => (Array.isArray(user?.subjects) ? SUBJECTS.filter((s) => user.subjects.includes(s.key)) : SUBJECTS);
export const subjectByKey = (key) => SUBJECTS.find((s) => s.key === key) || null;
/** Talaba (yoki o'qituvchi) uchun asosiy fan kontenti (darslik, test, topshiriq, reyting) ochiqmi. O'qituvchi — doim. */
/** Talaba asosiy fan (Mikroiqtisodiyot) guruhidami: reyting, 3-semestr topshirig'i va tahlillar faqat shu talabalar uchun. */
export const isMainUser = (user) => Boolean(user) && user.role === "student" && subjectOfGroup(user.group).key === SUBJECTS[0].key;
export const userHasContent = (user) => !user || user.role !== "student" || subjectOfGroup(user.group).hasContent;

// Semestrlar: mavzu raqami bo'yicha semestr, sana bo'yicha joriy semestr
export const semesterOf = (num) => COURSE.semesters.find((s) => num >= s.topics[0] && num <= s.topics[1]) || null;
export const semesterByNo = (no) => COURSE.semesters.find((s) => s.no === Number(no)) || null;
/** Joriy semestr: sana muddat oralig'iga tushgani; bo'lmasa — oxirgi tugagan semestrdan keyingisi (yoki oxirgisi); aks holda birinchisi. */
export function currentSemester(today = new Date()) {
  const iso = today.toISOString().slice(0, 10);
  const list = COURSE.semesters;
  const inside = list.find((s) => (!s.startsAt || iso >= s.startsAt) && (!s.endsAt || iso <= s.endsAt));
  if (inside) return inside;
  const finished = list.filter((s) => s.endsAt && iso > s.endsAt);
  if (finished.length) return list[Math.min(list.indexOf(finished[finished.length - 1]) + 1, list.length - 1)];
  return list[0];
}

/** Mikroiqtisodiyot fanidagi 20 ballik (11 bosqichli) topshiriq faqat shu guruhlar uchun: kunduzgi ta'lim, 331-25 … 334-25. */
export const ASSIGNMENT_GROUPS = ["331-25", "332-25", "333-25", "334-25"];
export const hasAssignment = (group) => ASSIGNMENT_GROUPS.includes(group);

/** Mikroiqtisodiyot: masofaviy (841–848-25) va kunduzgi 331–334-25 talabalari uchun mavzu ishi — nazorat savollariga yozma javob (AI bahosi), mavzu testi,
 *  amaliy mashg'ulotda har bir mavzudan 2 ta masalani yechib, Word (.docx) faylda yuklash (AI bahosi). «Mustaqil ta'lim» bo'limi bu talabalarga kerak emas. */
export const usesAiWork = (user) => Boolean(user) && user.role === "student" && subjectOfGroup(user.group).key === SUBJECTS[0].key && (formOfGroup(user.group)?.key === "masofaviy" || ASSIGNMENT_GROUPS.includes(user.group));

/** Mikroiqtisodiyot 331–334-25: 2026-yil 30-noyabr 00:01 dan 1–7-mavzular faqat o'qish uchun — mavzu testi, nazorat savollari va amaliy masalalar bloklanadi (20 ballik topshiriqqa aloqasi yo'q). */
const W_PRACTICE = "mavzu testi, nazorat savollari va amaliy topshiriqlarni";
const W_TOPIC = "mavzu testi va nazorat savollarini";
export const FREEZES = [
  // Mikroiqtisodiyot 331–334-25: 1–8-mavzular darhol faqat o'qish uchun; keyingi mavzular belgilangan kunlarda 23:59 da yopiladi
  { groups: ["331-25", "332-25", "333-25", "334-25"], subject: "Mikroiqtisodiyot", topics: [1, 8], at: "2026-12-01T00:00:00+05:00", label: "hozirdan", since: "hozirdan", works: W_PRACTICE, note: "(20 ballik topshiriq bunga kirmaydi.)" },
  { groups: ["331-25", "332-25", "333-25", "334-25"], subject: "Mikroiqtisodiyot", topics: [9, 9], at: "2026-12-04T23:59:00+05:00", label: "4-dekabr 23:59", works: W_PRACTICE, note: "(20 ballik topshiriq bunga kirmaydi.)" },
  { groups: ["331-25", "332-25", "333-25", "334-25"], subject: "Mikroiqtisodiyot", topics: [10, 10], at: "2026-12-12T23:59:00+05:00", label: "12-dekabr 23:59", works: W_PRACTICE, note: "(20 ballik topshiriq bunga kirmaydi.)" },
  { groups: ["331-25", "332-25", "333-25", "334-25"], subject: "Mikroiqtisodiyot", topics: [11, 11], at: "2026-12-23T23:59:00+05:00", label: "23-dekabr 23:59", works: W_PRACTICE, note: "(20 ballik topshiriq bunga kirmaydi.)" },
  // Tadbirkorlik asoslari (141-23, 142-23): 1–10-mavzular 30-noyabr 00:01 dan faqat o'qish uchun
  { groups: ["141-23", "142-23"], subject: "Tadbirkorlik asoslari", topics: [1, 10], at: "2026-11-30T00:01:00+05:00", label: "30-noyabr 00:01", works: W_TOPIC, note: "(Biznes-reja topshirig'i va oraliq nazorat testlari bunga kirmaydi.)" },
  // Makroiqtisodiyot (231-24, 232-24, 233-24): 1–17-mavzular darhol faqat o'qish uchun; 18-mavzu 5-dekabr, 19–20-mavzular 23-dekabr 23:59 da yopiladi
  { groups: ["231-24", "232-24", "233-24"], subject: "Makroiqtisodiyot", topics: [1, 17], at: "2026-12-01T00:00:00+05:00", label: "hozirdan", since: "hozirdan", works: "mavzu testi, nazorat savollari va masalalarni", note: "(Oraliq nazorat testlari bunga kirmaydi.)" },
  { groups: ["231-24", "232-24", "233-24"], subject: "Makroiqtisodiyot", topics: [18, 18], at: "2026-12-05T23:59:00+05:00", label: "5-dekabr 23:59", works: "mavzu testi, nazorat savollari va masalalarni", note: "(Oraliq nazorat testlari bunga kirmaydi.)" },
  { groups: ["231-24", "232-24", "233-24"], subject: "Makroiqtisodiyot", topics: [19, 20], at: "2026-12-23T23:59:00+05:00", label: "23-dekabr 23:59", works: "mavzu testi, nazorat savollari va masalalarni", note: "(Oraliq nazorat testlari bunga kirmaydi.)" },
];
const FREEZE_GROUPS = [...new Set(FREEZES.flatMap((f) => f.groups))];
export const inFreeze = (user) => Boolean(user) && user.role === "student" && FREEZE_GROUPS.includes(user.group);
const freezesOf = (user) => FREEZES.filter((f) => f.groups.includes(user?.group));
const freezeOf = (user, topicNum) => freezesOf(user).find((f) => Number(topicNum) >= f.topics[0] && Number(topicNum) <= f.topics[1]) || null;
const topicsText = (f) => f.topicsName || (f.topics[0] === f.topics[1] ? `${f.topics[0]}-mavzu` : `${f.topics[0]}–${f.topics[1]}-mavzular`);
/** Shu talaba uchun mavzu topshiriqlari (test, savollar, masalalar) bloklanganmi? */
export const isFrozen = (user, topicNum, now = Date.now()) => { const f = inFreeze(user) && freezeOf(user, topicNum); return Boolean(f) && now >= new Date(f.at).getTime(); };
export const freezeMsg = (user, topicNum) => { const f = freezeOf(user, topicNum); return f ? (f.until ? `${topicsText(f)} topshiriqlari muddati (${f.until} gacha) tugagan: endi mavzular faqat o'qish uchun ochiq — ${f.works} bajarish yopilgan.` : `${topicsText(f)} ${f.since || `${f.label} dan`} faqat o'qish uchun ochiq: ${f.works} bajarish yopilgan.`) : ""; };
/** Banner uchun: shu talabaning bloklash bosqichlari holati. */
export const freezeBannerText = (user, now = Date.now()) => {
  const list = freezesOf(user);
  const started = list.filter((f) => now >= new Date(f.at).getTime());
  const upcoming = list.filter((f) => now < new Date(f.at).getTime());
  const parts = [];
  const subj = list[0]?.subject || "";
  const works = list[0]?.works || "";
  if (started.length) parts.push(started.map((f) => f.until ? `🔒 ${subj} ${topicsText(f)}: topshiriq muddati (${f.until} gacha) tugagan — faqat o'qish uchun, ${f.works} bajarish yopilgan.` : `🔒 ${subj} ${topicsText(f)} (${f.since || `${f.label} dan`}) faqat o'qish uchun: ${f.works} bajarish yopilgan.`).join(" "));
  const plain = upcoming.filter((f) => !f.until);
  if (plain.length) parts.push(`⚠️ Diqqat: ${plain.map((f) => `${f.label} dan ${topicsText(f)}`).join("; ")} faqat o'qish uchun ochiq bo'ladi — ${works} bajarish yopiladi. Bajarmagan ishlaringizni shu vaqtgacha topshiring.`);
  upcoming.filter((f) => f.until).forEach((f) => parts.push(`⚠️ Diqqat: ${subj} ${topicsText(f)} bo'yicha ${works} va vazifalarni, shuningdek 20 ballik topshiriqning 8–11-bosqichlarini ${f.until} gacha bajarib topshirishingiz mumkin. Undan keyin faqat o'qish uchun ochiq bo'ladi.`));
  return `${parts.join(" ")} ${list[0]?.note || ""}`.trim();
};

/** Mikroiqtisodiyot 331–334-25: o'qituvchi vazifalari (Vazifalar) muddati kamida shu sanagacha uzaytirilgan. */
export const TASKS_EXTENDED_DUE = "2027-01-23";
/** Vazifa muddati: 23-yanvargacha uzaytirish faqat hali yuklamagan talabalarga. Yuklagan talabada avvalgi qoida (331–334-25: 23-dekabrgacha) saqlanadi. */
export const TASKS_OLD_EXTENDED_DUE = "2026-12-23";
export const extendedTaskDue = (user, due, hasSub = false) => {
  if (!user || user.role !== "student" || !due) return due;
  if (hasSub) return ASSIGNMENT_GROUPS.includes(user.group) && due < TASKS_OLD_EXTENDED_DUE ? TASKS_OLD_EXTENDED_DUE : due;
  return due < TASKS_EXTENDED_DUE ? TASKS_EXTENDED_DUE : due;
};

/** Nazorat testi (oraliq) belgilangan guruhlar: server/exams.mjs bilan bir xil bo'lishi kerak. */
export const EXAM_GROUPS = ["231-24", "232-24", "233-24", "331-25", "332-25", "333-25", "334-25", "141-23", "142-23"];
export const hasExam = (group) => EXAM_GROUPS.includes(group);

/** Nazorat testiga tayyorlanish ogohlantirishlari: test tugaguncha talabaga sahifa tepasida ko'rsatiladi. */
export const EXAM_PREP = [
  { groups: ["231-24", "232-24", "233-24"], endsAt: "2026-12-15T23:59:00+05:00", text: "📝 Makroiqtisodiyot 2-oraliq nazorat testi 2026-yil 15-dekabr kuni soat 08:40 da ochiladi (1–18-mavzular). Testni boshlaganingizdan so'ng 50 daqiqa vaqt beriladi, 30 ta savol: ~70% nazariy, ~30% murakkab masala. Hozirdan 1–18-mavzular matnini takrorlang, formulalar va masalalarni qayta yechib chiqing. Test paytida boshqa oynaga o'tish, ekran surati olish va nusxalash qayd etiladi va ballni kamaytiradi. Internet va qurilmangiz tayyor bo'lsin." },
  { groups: ["333-25", "334-25"], endsAt: "2026-12-09T23:59:00+05:00", text: "📝 Mikroiqtisodiyot 2-oraliq nazorat testi bugun, 2026-yil 9-dekabr kuni soat 11:40 da ochiladi (1–10-mavzular). Testni boshlaganingizdan so'ng 60 daqiqa vaqt beriladi, 30 ta savol: ~70% nazariy, ~30% murakkab masala (daraja yuqori). Hozirdan 1–10-mavzular matnini takrorlang, formulalar va masalalarni qayta yechib chiqing. Test paytida boshqa oynaga o'tish, ekran surati olish va nusxalash qayd etiladi va ballni kamaytiradi. Internet va qurilmangiz tayyor bo'lsin. Natija 2-oraliq nazorat (5 ball) sifatida hisoblanadi." },
  { groups: ["331-25", "332-25"], endsAt: "2026-12-09T23:59:00+05:00", text: "📝 Mikroiqtisodiyot 2-oraliq nazorat testi bugun, 2026-yil 9-dekabr kuni soat 13:40 da ochiladi (1–10-mavzular). Testni boshlaganingizdan so'ng 60 daqiqa vaqt beriladi, 30 ta savol: ~70% nazariy, ~30% murakkab masala (daraja yuqori). Hozirdan 1–10-mavzular matnini takrorlang, formulalar va masalalarni qayta yechib chiqing. Test paytida boshqa oynaga o'tish, ekran surati olish va nusxalash qayd etiladi va ballni kamaytiradi. Internet va qurilmangiz tayyor bo'lsin. Natija 2-oraliq nazorat (5 ball) sifatida hisoblanadi." },
  { groups: ["141-23", "142-23"], endsAt: "2026-12-14T23:59:00+05:00", text: "📝 Tadbirkorlik asoslari 2-oraliq nazorat testi 2026-yil 14-dekabr kuni soat 15:10 da ochiladi (1–13-mavzular). Testni boshlaganingizdan so'ng 60 daqiqa vaqt beriladi, 30 ta savol: ~70% nazariy, ~30% murakkab masala (daraja yuqori). Hozirdan 1–13-mavzular matnini takrorlang, formulalar (zararsizlik nuqtasi, ustama va marja, kredit to'lovi, soliqlar, pul oqimi, LTV/CAC) va masalalarni qayta yechib chiqing. Test paytida boshqa oynaga o'tish, ekran surati olish va nusxalash qayd etiladi va ballni kamaytiradi. Internet va qurilmangiz tayyor bo'lsin. Natija 2-oraliq nazorat (5 ball) sifatida hisoblanadi." },
];
export const examPrepText = (user, now = Date.now()) => (user && user.role === "student" ? EXAM_PREP.filter((e) => e.groups.includes(user.group) && now < new Date(e.endsAt).getTime()).map((e) => e.text).join(" ") : "");

/** Fanga biriktirilgan guruhlar (asosiy fan — hech bir boshqa fanga biriktirilmagan barcha guruhlar). */
export const groupsOfSubject = (key) => {
  const s = subjectByKey(key) || SUBJECTS[0];
  if (s.groups.length) return [...s.groups];
  return (COURSE.studyForms || []).flatMap((f) => f.groups).filter((g) => subjectOfGroup(g).key === s.key);
};
/** Fanga tegishli ta'lim shakllari (shu shaklda fan guruhlari bor bo'lganlari). */
export const formsOfSubject = (key) => {
  const gs = new Set(groupsOfSubject(key));
  return (COURSE.studyForms || []).filter((f) => f.groups.some((g) => gs.has(g)));
};

/** Guruhga faqat o'qituvchi yuklagan ro'yxat va shifr bilan kiriladimi. */
export const isRosterMigration = (group) => SUBJECTS.some((s) => s.rosterMigration && (s.rosterGroups || []).includes(group));
export const isRosterGroup = (group) => SUBJECTS.some((s) => (s.rosterGroups || []).includes(group));

// ---------- Ball tizimi: ma'ruza va amaliy mashg'ulot ----------
// Har bir fan va semestr bo'yicha talaba ikki yo'nalishda ball yig'adi (har biri 10 ball). Faqat Mikroiqtisodiyotdan masofaviy ta'limda:
// ma'ruza — 30 ball (shundan 10 balli oraliq nazorat), amaliy mashg'ulot — 20 ball.
// Oraliq nazorat o'qituvchi tomonidan 5 ballik tizimda baholanadi; masofaviy ta'limdan tashqari u alohida qo'shimcha ball hisoblanadi.
export const SCORING = {
  default: { lecture: 10, practice: 10, midtermInLecture: 0 },
  distance: { lecture: 30, practice: 20, midtermInLecture: 0, passPct: 60 }, // masofaviy: ma'ruza 30 (mavzu ishi), amaliy 20; o'tish bali — 60%
};
// Mikroiqtisodiyot, kunduzgi 331–334-25 (3- va 4-semestr; 4-semestrda 20 ballik topshiriq balini o'qituvchi kiritadi): ma'ruza 30 ball = 20 ballik topshiriq + 2 ta nazorat testi (5 ballik, jami 10);
// amaliy topshiriq — 10 ball: nazariy qism (tushunchalar, nazorat savollari, mavzu testlari) 5 ball + darslik amaliy topshiriqlari 5 ball (qat'iy bo'linadi).
// Tadbirkorlik asoslari, 141-23 va 142-23: ma'ruza 30 ball = biznes-reja topshirig'i 10 ball (AI + o'qituvchi) + oraliq nazorat testi 5 ball + mavzu ishi 15 ball; amaliy mashg'ulot — 10 ball.
export const PLAN_GROUPS = ["141-23", "142-23"];
// 141-23 va 142-23 (Tadbirkorlik asoslari): saytda faqat ma'ruza — 30 ball = biznes-reja 10 (AI + o'qituvchi bahosi) + 2 ta oraliq nazorat testi 10 (har biri 5) + mavzu topshiriqlari 10
// (har mavzuda 5 ta nazorat savoli — har biriga 5 daqiqa, AI bahosi; so'ng 20 ta test — 10 daqiqa). Amaliy mashg'ulot saytda o'tilmaydi va baholanmaydi.
SCORING.plan = { lecture: 30, practice: 0, midtermInLecture: 10, planMax: 10, workMax: 10, mode: "plan2", parts: ["q", "quiz"] };
// Makroiqtisodiyot 231-24, 232-24, 233-24: saytda faqat ma'ruza — 20 ball = 2 ta oraliq nazorat testi 10 + mavzu topshiriqlari 10 (nazorat savollari, test, 2 ta masala Word faylda).
// Amaliy mashg'ulotni (231-24 va 232-24) 2-o'qituvchi o'zi yuklagan vazifalar («Vazifalar» bo'limi) asosida baholaydi; 233-24 uchun saytda amaliy yo'q. Saytdagi jami ball — 20.
export const MAKRO_GROUPS = ["231-24", "232-24", "233-24"];
SCORING.makro = { lecture: 20, practice: 0, midtermInLecture: 10, planMax: 0, workMax: 10, mode: "plan2", parts: ["q", "quiz", "prob"] };
/** Mavzu topshirig'i tartibi (o'qish → 5 ta nazorat savoli → 20 ta test [→ 2 ta masala]) qo'llanadigan talabalar. */
export const isPlanStudent = (user) => Boolean(user) && user.role === "student" && (PLAN_GROUPS.includes(user.group) || MAKRO_GROUPS.includes(user.group));
/** Mavzu topshirig'ida 2 ta masalani Word faylda yuklash ham bormi (Makroiqtisodiyot). */
export const hasProblemPart = (user) => Boolean(user) && user.role === "student" && MAKRO_GROUPS.includes(user.group);
/** Vaqt cheklovi: nazorat savoliga javob yozish (daqiqa) va mavzu testi (daqiqa). */
export const PLAN_Q_MIN = 5;
export const PLAN_QUIZ_MIN = 10;
SCORING.assignment = { lecture: 30, practice: 10, midtermInLecture: 10, mode: "assignment", assignmentMax: 20, theoryMax: 5, practiceMax: 5 };
/** O'tish bali: eng ko'p to'planadigan ballning 60% i (barcha ta'lim shakllari uchun). */
export const PASS_PCT = 60;
export const scoringOf = (subjectKey, form, group = "", semNo = 0) =>
  subjectKey === "tadbirkorlik" && PLAN_GROUPS.includes(group) ? SCORING.plan : subjectKey === "makro" && MAKRO_GROUPS.includes(group) ? SCORING.makro : subjectKey === "mikro" && form === "masofaviy" ? SCORING.distance : subjectKey === "mikro" && ASSIGNMENT_GROUPS.includes(group) && [3, 4].includes(Number(semNo)) ? SCORING.assignment : SCORING.default;

/** Fanning semestrlari: [{ no, name, term, topics:[dan,gacha], startsAt, endsAt }]. Asosiy fan — course.semesters; boshqalar — bitta semestr (barcha mavzular). */
export function semestersOfSubject(key) {
  const sub = subjectByKey(key) || SUBJECTS[0];
  if (sub.key === SUBJECTS[0].key) return COURSE.semesters.map((s) => ({ no: s.no, name: s.name, term: s.term, topics: s.topics, startsAt: s.startsAt, endsAt: s.endsAt }));
  const s = sub.semester;
  return s ? [{ no: s.no, name: `${s.no}-semestr`, term: s.term, topics: [1, 999], startsAt: s.startsAt || null, endsAt: s.endsAt || null }] : [];
}
export const semesterEnded = (sem, now = Date.now()) => Boolean(sem?.endsAt) && now > new Date(`${sem.endsAt}T23:59:59+05:00`).getTime();
