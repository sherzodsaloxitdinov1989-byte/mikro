// AVTOMATIK YARATILGAN (scripts/build-exam-mikro2-hard.py). Mikroiqtisodiyot 2-oraliq: 331-25, 332-25 uchun murakkab savollar: 200 ta. Faqat serverda.
export const BANK = [
{
"t": 1,
"q": "Mamlakat A da 1 ishchi soati 6 paxta yoki 3 bug‘doy, B da 4 paxta yoki 4 bug‘doy beradi. Qaysi xulosa to‘g‘ri?",
"o": [
"A ikkala tovarda ham ustun, shuning uchun savdo A uchun foydasiz",
"B bug‘doyda mutlaq ustun bo‘lgani uchun paxtada ham taqqosiy ustun",
"A paxtada taqqosiy ustunga ega, B esa bug‘doyda; ixtisoslashuv foydali",
"Muqobil xarajatlar farqi ahamiyatsiz, faqat mutlaq ustunlik hal qiladi"
],
"c": 2,
"w": "A: 1 paxta = 0,5 bug‘doy; B: 1 paxta = 1 bug‘doy. A paxtada, B bug‘doyda taqqosiy ustun.",
"k": "th"
},
{
"t": 1,
"q": "PIC ga nisbatan «samaradorlik» va «samarasizlik» farqi qaysi javobda to‘g‘ri bayon etilgan?",
"o": [
"Chiziq ichidagi nuqtalar samarali, chiziq ustidagilar esa resurslar yetishmasligini bildiradi",
"Chiziq ustidagi nuqtalar ishlab chiqarishda samarali, ichkaridagilar esa samarasiz yoki to‘liq band emas",
"Chiziqdan tashqaridagi nuqtalar eng samarali, chunki ular ko‘proq mahsulot beradi",
"Ishlab chiqarish samaradorligi PICning shakliga emas, faqat narxlarga bog‘liq"
],
"c": 1,
"w": "Ustidagi nuqta — Pareto jihatidan texnik samarali; ichkarisi — resurs isrofi.",
"k": "th"
},
{
"t": 1,
"q": "Nega «aralash iqtisodiyot»ni sof bozor va sof buyruqbozlik tizimidan ajratish mumkin?",
"o": [
"Unda barcha resurslar faqat jamoaviy mulk hisoblanadi va narx bo‘lmaydi",
"Resurslar taqsimotida bozor mexanizmlari va davlat aralashuvi birga ishlatiladi",
"Unda narxlar bozorda shakllanadi, lekin davlat umuman qatnashmaydi",
"Unda barcha qarorlarni faqat urf-odat va an‘ana belgilaydi"
],
"c": 1,
"w": "Aralash tizim: xususiy mulk va bozor + davlat tartibga solishi.",
"k": "th"
},
{
"t": 1,
"q": "Qaysi holatda «tarkib xatosi» (fallacy of composition) yuz berishi mumkin?",
"o": [
"Voqea keyin yuz bergani uchun uni sabab deb bilish",
"Bitta oila tejab boyisa, hamma tejaganda umumiy talab kamayib daromad pasayadi deb e‘tiborga olinmaganda",
"Statistik o‘rtacha har bir kuzatuv uchun to‘g‘ri deb hisoblash (bozor sharoiti o‘zgarmagan holda), shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Firma foyda ko‘rsa, tarmoq ham foyda ko‘radi deb tekshirmaslik, tarmoq kichik bo‘lganda"
],
"c": 1,
"w": "Bitta uchun to‘g‘ri bo‘lgan tejash butun iqtisodiyot uchun teskari natija berishi («tejash paradoksi»).",
"k": "th"
},
{
"t": 1,
"q": "Quyidagi bayonotlardan qaysi biri pozitiv, ammo noto‘g‘ri bo‘lishi mumkin?",
"o": [
"«Minimal ish haqi oshirilganda ishsizlik darajasi albatta pasayadi»",
"«Ishsizlik inflyatsiyadan yomonroq iqtisodiy muammo»",
"«Minimal ish haqi oshirilishi lozim, chunki bu adolatli»",
"«Davlat qashshoqlarga ko‘proq yordam berishi kerak»"
],
"c": 0,
"w": "Pozitiv bayonot tekshiriladi, shu sababli noto‘g‘ri bo‘lishi mumkin; qolganlari normativ.",
"k": "th"
},
{
"t": 1,
"q": "Qaysi qaror «sunk xarajat xatosi»ga misol bo‘ladi?",
"o": [
"Yangi sarmoya kiritishdan oldin kelajakdagi xarajatlarni hisoblash",
"Allaqachon to‘langan bilet tufayli yomon kontsertga oxirigacha o‘tirish",
"Ikki loyihadan kelajakdagi sof foydasi yuqorisini tanlash",
"Eng yuqori marginal foydali variantni tanlash"
],
"c": 1,
"w": "Qaytarilmas xarajat kelgusi qarorga ta‘sir qilmasligi kerak.",
"k": "th"
},
{
"t": 1,
"q": "PIC chiziqli (to‘g‘ri chiziq) bo‘lganda quyidagilardan qaysi biri o‘rinli?",
"o": [
"Ikkala tovar uchun ham muqobil xarajat doimiy bo‘lib, ixtisoslashuv to‘liq bo‘lishi mumkin",
"Resurslar qat’iy nisbatda ishlatilgani uchun chiziq L-shaklli bo‘ladi (qisqa muddatda, resurslar o‘zgarmasa)",
"Muqobil xarajat o‘suvchi, ixtisoslashuv har doim qisman bo‘ladi",
"Texnologiya o‘zgarsa ham chiziq siljimaydi, faqat qiyalik o‘zgaradi"
],
"c": 0,
"w": "Doimiy MRT — to‘liq ixtisoslashuv (burchak yechim).",
"k": "th"
},
{
"t": 1,
"q": "Qaysi hodisa mamlakat PIC ini bir tovar bo‘yicha ham, ikkinchi tovar bo‘yicha ham bir xil nisbatda tashqariga siljitadi?",
"o": [
"Faqat bitta tovar texnologiyasining yaxshilanishi",
"Ishlab chiqarish tarkibini bir tovardan ikkinchisiga o‘tkazish (bozor sharoiti o‘zgarmagan holda)",
"Ikkala tovar ishlab chiqarishda ham foydalaniladigan umumiy resurs (mehnat) miqdorining oshishi",
"Bir tovarga talabning ortishi natijasida narxning oshishi"
],
"c": 2,
"w": "Umumiy resurs oshsa, PIC parallel/proporsional siljiydi.",
"k": "th"
},
{
"t": 1,
"q": "Marginal tahlilga ko‘ra firma qo‘shimcha faoliyat birligini qachon kengaytirishni to‘xtatadi?",
"o": [
"Marginal foyda marginal xarajatga tenglashgach, keyingi birlik foydasiz bo‘lganda",
"O‘rtacha foyda o‘rtacha xarajatdan katta bo‘lganda doim davom etadi",
"Umumiy xarajat umumiy foydadan katta bo‘lganida to‘xtamaydi",
"Marginal xarajat nolga yetgunga qadar to‘xtatmaydi (ko‘pchilik hollarda va uzoq muddatda ham)"
],
"c": 0,
"w": "MB = MC optimal to‘xtash nuqtasi.",
"k": "th"
},
{
"t": 1,
"q": "«Iqtisodiy resurslar»ning to‘g‘ri tasnifi qaysi javobda keltirilgan?",
"o": [
"Narx, talab, taklif va raqobat",
"Foyda, renta, foiz va ish haqi, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Mehnat, yer (tabiiy resurslar), kapital va tadbirkorlik qobiliyati",
"Pul, aktsiya, obligatsiya va ko‘chmas mulk"
],
"c": 2,
"w": "Pul va qimmatli qog‘ozlar — moliyaviy aktivlar, ishlab chiqarish omillari emas.",
"k": "th"
},
{
"t": 1,
"q": "Nima uchun «iqtisodiy foyda» buxgalteriya foydasidan odatda kichik bo‘ladi?",
"o": [
"Chunki u tushumni narxdan emas, miqdordan hisoblaydi",
"Chunki u faqat doimiy xarajatlarni ayiradi",
"Chunki u soliq to‘lovlarini hisobga olmaydi (bozor sharoiti o‘zgarmagan holda) hamda narx darajasi bunga ta‘sir qilmaydi",
"Chunki u yashirin (muqobil) xarajatlarni, jumladan egasining kapitali va mehnati qiymatini ham ayiradi"
],
"c": 3,
"w": "Iqtisodiy foyda = tushum − oshkora − yashirin xarajat.",
"k": "th"
},
{
"t": 1,
"q": "Iqtisodiyotda «rasional tanlov» farazi haqida to‘g‘ri fikr qaysi?",
"o": [
"Odamlar doim eng arzon variantni tanlaydi, sifat hisobga olinmaydi",
"Odamlar maqsadga (foydalilik, foyda) cheklov doirasida erishish uchun marginal foyda va xarajatni solishtiradi",
"Odamlar xato qilmaydi va ular barcha ma‘lumotga to‘liq ega, chunki marginal tahlil buni taqozo qiladi va bu ta‘sir vaqt o‘tishi bilan kuchayadi",
"Odamlarning qarori faqat o‘zgarmas odat va an‘anaga tayanadi"
],
"c": 1,
"w": "Rasionalik — maqsadga yo‘naltirilgan, marginal tahlilga asoslangan tanlov; xatosizlik shart emas.",
"k": "th"
},
{
"t": 1,
"q": "Taqqosiy ustunlik asosida savdo qilayotgan mamlakatlar uchun savdo narxi (terms of trade) qaysi oraliqda bo‘ladi?",
"o": [
"Faqat mutlaq ustunlikka ega mamlakat belgilaydi",
"Eng past muqobil xarajatdan pastda",
"Ikkala mamlakatning muqobil xarajatlari oralig‘ida",
"Eng yuqori muqobil xarajatdan yuqorida, shu sababli tarmoqdagi tanlov o‘zgarmaydi"
],
"c": 2,
"w": "Oraliqda bo‘lgandagina ikkala tomon yutadi.",
"k": "th"
},
{
"t": 1,
"q": "Quyidagilardan qaysi biri «marginal» (chekli) tushunchaga mos keladi?",
"o": [
"Birinchi birlikning qiymati",
"Yana bir birlik qo‘shilganda umumiy qiymatning qo‘shimcha o‘zgarishi",
"Barcha birliklarning o‘rtacha qiymati",
"Umumiy qiymatning o‘rtacha nisbati"
],
"c": 1,
"w": "Marginal = ΔTotal/ΔQ.",
"k": "th"
},
{
"t": 1,
"q": "Bir ish soatida A mamlakat 4 t paxta yoki 12 t bug‘doy, B mamlakat 6 t paxta yoki 9 t bug‘doy yetishtiradi; har birida 100 ish soati bor. Savdosiz har ikkisi vaqtni teng bo‘ladi. B paxtada, A bug‘doyda ixtisoslashib, 300 t paxtani 600 t bug‘doyga almashtirsa, B mamlakat savdodan qo‘shimcha qancha bug‘doy oladi (paxta miqdori o‘zgarmasdan)?",
"o": [
"100 t",
"300 t",
"50 t",
"150 t"
],
"c": 3,
"w": "B savdosiz: 300 t paxta + 450 t bug‘doy. Ixtisoslashuvda: 600 t paxta; 300 t ni 600 t bug‘doyga almashtiradi → 300 t paxta + 600 t bug‘doy: +150 t bug‘doy.",
"k": "pr"
},
{
"t": 1,
"q": "Marginal foyda MB = 90 − 3q, marginal xarajat MC = 10 + 0,5q². Optimal hajm q* va shu hajmdagi umumiy sof foyda (∫MB − ∫MC)?",
"o": [
"q = 10; 750",
"q = 30; 1 350",
"q = 8; 440",
"q = 10; 483,33"
],
"c": 3,
"w": "90 − 3q = 10 + 0,5q² → q² + 6q − 160 = 0 → q = 10. TB = 90q − 1,5q² = 750; TC = 10q + q³/6 = 266,67; sof foyda 483,33.",
"k": "pr"
},
{
"t": 1,
"q": "Tushum 900, yollangan ishchilar 300, xomashyo 250, buxgalteriya amortizatsiyasi 40 (iqtisodiy eskirish 70). Egasining 400 mln kapitali yiliga 9% bilan bankka qo‘yilishi, o‘z mehnati esa boshqa joyda 120 mln berishi mumkin. Iqtisodiy foyda?",
"o": [
"154",
"280",
"124",
"310"
],
"c": 2,
"w": "900 − 300 − 250 − 70 − 36 − 120 = 124 (iqtisodiy eskirish, kapital foizi va o‘z mehnati qiymati hisobga olinadi).",
"k": "pr"
},
{
"t": 1,
"q": "PIC: X² + Y² = 2500. X = 30 nuqtadagi marginal muqobil xarajat (MRT = X/Y) va X ni 30 dan 40 gacha oshirishda o‘rtacha muqobil xarajat?",
"o": [
"0,75; 1",
"0,75; 0,75",
"1,33; 0,75",
"1,33; 1"
],
"c": 0,
"w": "X=30 → Y=40, MRT = 30/40 = 0,75. X=40 → Y=30: ΔY/ΔX = 10/10 = 1.",
"k": "pr"
},
{
"t": 1,
"q": "Kuniga 6 soat bor. 1,2,..-soatning chekli qiymati: o‘qish [90,70,50,40,20,10], ishlash [30,25,20,15,10,5]. Umumiy qiymatni maksimallashtiradigan taqsimot va qiymat?",
"o": [
"4 soat o‘qish, 2 soat ish; 305",
"3 soat o‘qish, 3 soat ish; 285",
"6 soat o‘qish; 280",
"5 soat o‘qish, 1 soat ish; 300"
],
"c": 0,
"w": "Eng yuqori 6 chekli qiymat: 90,70,50,40,30,25 → o‘qish 4 (250), ish 2 (55) → 305.",
"k": "pr"
},
{
"t": 1,
"q": "Mehnat resursi 120 soat. 1 X uchun 2 soat, 1 Y uchun 3 soat. X ishlab chiqarishda unumdorlik 1,5 baravar oshdi. X = 30 da Y ning maksimal miqdori qancha o‘sadi?",
"o": [
"10",
"13,33",
"6,67",
"3,33"
],
"c": 2,
"w": "Avval: 2·30 + 3Y = 120 → Y = 20. Keyin X uchun soat/birlik 4/3: 40 + 3Y = 120 → Y = 26,67; o‘sish 6,67.",
"k": "pr"
},
{
"t": 2,
"q": "Qaysi holatda talab chizig‘i o‘ngga siljimaydi, balki chiziq bo‘ylab harakat yuz beradi?",
"o": [
"Iste‘molchilar daromadi oshganda (normal tovar)",
"Shu tovar narxi pasayganda",
"Tovarga moda kuchayganda",
"O‘rinbosar tovar narxi oshganda"
],
"c": 1,
"w": "O‘z narxi o‘zgarishi — chiziq bo‘ylab harakat.",
"k": "th"
},
{
"t": 2,
"q": "Talab oshishi taklif oshishidan kuchli bo‘lsa, muvozanat narxi va miqdori qanday o‘zgaradi?",
"o": [
"Narx pasayadi, miqdor oshadi",
"Narx o‘zgarmaydi, miqdor oshadi",
"Narx oshadi, miqdor kamayadi",
"Narx ham, miqdor ham oshadi"
],
"c": 3,
"w": "Talab siljishi taklif siljishidan katta bo‘lsa, narx oshadi; miqdor har ikki siljishda oshadi.",
"k": "th"
},
{
"t": 2,
"q": "Sotuvchilarga solingan birlik soliq va xaridorlarga solingan birlik soliq o‘rtasidagi iqtisodiy farq?",
"o": [
"Yuk taqsimoti ikkala holda ham bir xil: elastiklikka bog‘liq, kim to‘lashiga emas",
"Soliq turi muvozanat miqdoriga ta‘sir qilmaydi, faqat narxga",
"Xaridorga solingan soliq faqat xaridor yukini oshiradi",
"Sotuvchiga solingan soliq faqat sotuvchi yukini oshiradi"
],
"c": 0,
"w": "Soliq yukining taqsimlanishi yuridik to‘lovchiga emas, elastikliklarga bog‘liq.",
"k": "th"
},
{
"t": 2,
"q": "Narx pog‘onasi (price floor) muvozanatdan past belgilansa nima bo‘ladi?",
"o": [
"Talab chizig‘i yuqoriga siljiydi",
"Tanqislik yuzaga keladi (qisqa muddatda, resurslar o‘zgarmasa)",
"Ortiqcha taklif yuzaga keladi",
"Hech narsa o‘zgarmaydi: u ta‘sir qilmaydi (bog‘lamaydi)"
],
"c": 3,
"w": "Muvozanatdan past minimal narx bozor narxiga ta‘sir qilmaydi.",
"k": "th"
},
{
"t": 2,
"q": "Quyidagilardan qaysi biri taklif chizig‘ini chapga siljitadi?",
"o": [
"Ishlab chiqarilayotgan tovar narxining oshishi",
"Sotuvchilar soning ko‘payishi",
"Texnologiyaning takomillashishi",
"Ishlab chiqarish uchun zarur xomashyo narxining oshishi"
],
"c": 3,
"w": "Resurs narxi oshsa, xarajat ortib taklif kamayadi.",
"k": "th"
},
{
"t": 2,
"q": "Qora bozor nega paydo bo‘ladi?",
"o": [
"Narx yuqori chegarasi muvozanatdan past bo‘lganda, tanqislik tufayli xaridorlar yuqoriroq to‘lashga tayyor bo‘ladi",
"Narx pog‘onasi muvozanatdan yuqori bo‘lganda ortiqcha taklif tufayli",
"Taklif mukammal elastik bo‘lganda",
"Talab mukammal noelastik bo‘lganda hamda narx darajasi bunga ta‘sir qilmaydi, shu sababli tarmoqdagi tanlov o‘zgarmaydi"
],
"c": 0,
"w": "Tanqislikda to‘lashga tayyor narx rasmiy narxdan yuqori.",
"k": "th"
},
{
"t": 2,
"q": "Taklif mukammal elastik bo‘lsa va talab oshsa, muvozanat?",
"o": [
"Narx oshadi, miqdor o‘zgarmaydi",
"Narx o‘zgarmaydi, miqdor oshadi",
"Narx pasayadi",
"Narx ham miqdor ham oshadi"
],
"c": 1,
"w": "Gorizontal taklif — narx qat’iy.",
"k": "th"
},
{
"t": 2,
"q": "Subsidiya foydasi kimga ko‘proq tushadi?",
"o": [
"Davlatga",
"Talab yoki taklifning nisbatan noelastik tomoniga",
"Ikkala tomonga teng",
"Elastik tomoniga (boshqa sharoitlar teng bo‘lganda)"
],
"c": 1,
"w": "Soliq yuki kabi, subsidiya foydasi ham elastiklikka bog‘liq: noelastik tomon ko‘proq yutadi.",
"k": "th"
},
{
"t": 2,
"q": "CS va PS yig‘indisi nima uchun narx cheklovi bilan kamayadi?",
"o": [
"Chunki davlat soliq undirgani uchun",
"Chunki narx pasayganda CS doim kamayadi, chunki marginal tahlil buni taqozo qiladi (bozor sharoiti o‘zgarmagan holda)",
"Chunki talab elastik bo‘ladi",
"Qaysi tomonning ortiqcha foydasi qisman boshqasiga o‘tsa ham, bitimlar kamayib sof yo‘qotish (DWL) yuzaga keladi"
],
"c": 3,
"w": "Hajm muvozanatdan kam bo‘lib, foydali bitimlar amalga oshmaydi.",
"k": "th"
},
{
"t": 2,
"q": "Talab ham, taklif ham kamaysa, muvozanat miqdori?",
"o": [
"O‘zgarmaydi",
"Aniq kamayadi va narx ham aniq kamayadi",
"Aniq kamayadi; narx noaniq",
"Aniq oshadi"
],
"c": 2,
"w": "Miqdor har ikki siljishda kamayadi; narx siljishlarga bog‘liq.",
"k": "th"
},
{
"t": 2,
"q": "Tovar narxi oshdi, lekin talab etilgan miqdor ham oshdi. Bu qaysi holatda ehtimoliy?",
"o": [
"Bu hech qachon yuz bermaydi",
"Talab qonuni buzilgan, doim shunday, chunki marginal tahlil buni taqozo qiladi",
"Talab chizig‘i o‘ngga siljigan bo‘lishi mumkin (masalan, daromad oshgan)",
"Taklif chizig‘i chapga siljigan, boshqa o‘zgarish yo‘q"
],
"c": 2,
"w": "Kuzatilgan juftlik ikki muvozanat nuqtasi: talab siljigan.",
"k": "th"
},
{
"t": 2,
"q": "Narx pog‘onasi (minimum) muvozanatdan yuqori bo‘lsa, kimlar yutadi?",
"o": [
"Barcha sotuvchilar yutadi",
"Barcha xaridorlar yutadi (bozor sharoiti o‘zgarmagan holda) (boshqa sharoitlar teng bo‘lganda)",
"Ortiqcha sotilganlar emas: sotib olinadigan miqdor kam, ammo sotib olganlar yuqori narx oladi",
"Hech kim yutmaydi va hech kim yutqazmaydi"
],
"c": 2,
"w": "Faqat bitim tuzgan sotuvchilar yutadi; hajm kamayib DWL paydo bo‘ladi.",
"k": "th"
},
{
"t": 2,
"q": "Iste‘molchi ortiqcha foydasi qaysi holda kattaroq bo‘ladi?",
"o": [
"Muvozanat miqdor nolga yaqin bo‘lganda",
"Narx juda yuqori bo‘lganda (boshqa sharoitlar teng bo‘lganda)",
"Talab chizig‘i mukammal elastik bo‘lganda",
"Talab chizig‘i nisbatan noelastik (tik) bo‘lganda"
],
"c": 3,
"w": "Tik talabda CS maydoni katta; mukammal elastikda CS = 0.",
"k": "th"
},
{
"t": 2,
"q": "Quyidagilardan qaysi biri talabga ta‘sir qiluvchi omil EMAS?",
"o": [
"Daromad",
"Iste‘molchilar did-farosati",
"Ishlab chiqarish texnologiyasi",
"O‘rinbosar tovar narxi"
],
"c": 2,
"w": "Texnologiya — taklif omili.",
"k": "th"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P. Sotuvchilarga birlik uchun 12 so‘m soliq solindi. Sotuvchi oladigan sof narx va sof yo‘qotish (DWL)?",
"o": [
"76; 96",
"76; 192",
"80; 96",
"88; 96"
],
"c": 0,
"w": "Xaridor narxi (400+80+48)/6 = 88, Q = 224; sotuvchi 88 − 12 = 76. DWL = ½·12·(240 − 224) = 96.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P. Ishlab chiqaruvchilarga birlik uchun 6 so‘m subsidiya berildi. Budjet xarajati va DWL?",
"o": [
"1 440; 12",
"1 440; 24",
"1 488; 48",
"1 488; 24"
],
"c": 3,
"w": "Qs = −56 + 4P → P = 76, Q = 248. Xarajat = 6·248 = 1 488. DWL = ½·6·(248 − 240) = 24.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P. Narx 60 so‘mda cheklandi va qora bozor paydo bo‘ldi (sotuv Q = taklif). Qora bozor narxi va sof yo‘qotish (DWL)?",
"o": [
"120; 1 200",
"60; 2 400",
"120; 4 800",
"120; 2 400"
],
"c": 3,
"w": "Qs(60) = 160. Qora bozorda xaridor to‘laydigan narx (400 − 160)/2 = 120. DWL = ½·(120 − 60)·(240 − 160) = 2 400.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P muvozanatidagi elastikliklar bo‘yicha soliq yukining xaridorga tushadigan ulushi?",
"o": [
"33,3%",
"75%",
"50%",
"66,7%"
],
"c": 3,
"w": "P = 80, Q = 240. |Ed| = 2·80/240 = 0,67; Es = 4·80/240 = 1,33. Xaridor ulushi = Es/(Es+|Ed|) = 66,7%.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P. Davlat kafolatli narx 100 so‘mda ortiqcha mahsulotni sotib oladi. Davlat xarajati?",
"o": [
"6 000",
"20 000",
"32 000",
"12 000"
],
"c": 3,
"w": "Qd = 200, Qs = 320; davlat 120 birlikni 100 dan oladi = 12 000.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 400 − 2P, Qs = −80 + 4P. Litsenziya kvotasi Q = 180 ga cheklandi. Litsenziyaning birlikka rentasi va jami renta?",
"o": [
"65; 11 700",
"30; 5 400",
"45; 8 100",
"45; 4 050"
],
"c": 2,
"w": "Xaridor narxi (400 − 180)/2 = 110; sotuvchi minimal narxi (180 + 80)/4 = 65. Renta 45; jami 45·180 = 8 100.",
"k": "pr"
},
{
"t": 3,
"q": "Bir xil tovarning talab chizig‘i to‘g‘ri chiziq bo‘lsa, elastiklik chiziq bo‘ylab qanday o‘zgaradi?",
"o": [
"Yuqoridan pastga doimiy oshadi",
"Yuqoridan pastga qarab doimiy kamayadi: yuqorida elastik, pastda noelastik",
"Faqat o‘rta nuqtada 1 ga teng, qolgan joylarda nolga teng",
"Hamma nuqtada doimiy (qiyalikka teng)"
],
"c": 1,
"w": "E = bP/Q: P kamayib, Q oshadi → |E| kamayadi.",
"k": "th"
},
{
"t": 3,
"q": "Soliq yuki taqsimotini aniqlovchi asosiy omil qaysi?",
"o": [
"Davlat byudjeti hajmi",
"Soliq kim tomonidan to‘lanishi (yuridik shaxs)",
"Talab va taklifning nisbiy narx elastikligi",
"Soliq stavkasining foizi"
],
"c": 2,
"w": "Yuk noelastik tomonga ko‘proq tushadi.",
"k": "th"
},
{
"t": 3,
"q": "Taklif elastikligi qaysi omil bilan eng kuchli aniqlanadi?",
"o": [
"Ishlab chiqarishni tezda kengaytirish imkoniyati (vaqt oralig‘i va resurslarning mavjudligi)",
"O‘rinbosar tovarlar soni",
"Tovar narxining daromaddagi ulushi",
"Iste‘molchilarning didi"
],
"c": 0,
"w": "Taklif elastikligi ishlab chiqaruvchi moslashuvi bilan bog‘liq.",
"k": "th"
},
{
"t": 3,
"q": "Narx 20% ga oshsa va tushum o‘zgarmasa, talab elastikligi moduli?",
"o": [
"Birdan kichik",
"Birga teng (birlik elastik)",
"Nolga teng",
"Birdan katta"
],
"c": 1,
"w": "TR o‘zgarmasa |E| = 1.",
"k": "th"
},
{
"t": 3,
"q": "Agar |E| = 0,5 bo‘lsa va narx 8% pasaysa, tushum qanday o‘zgaradi (taxminan)?",
"o": [
"O‘zgarmaydi",
"Taxminan 8% kamayadi",
"Taxminan 4% kamayadi",
"Taxminan 4% oshadi"
],
"c": 2,
"w": "Q + 4%; TR ≈ −8 + 4 = −4%.",
"k": "th"
},
{
"t": 3,
"q": "Qaysi tovar uchun talab eng noelastik bo‘lishi mumkin?",
"o": [
"Muayyan marka sharbati",
"Hayotiy zarur dori vositasi, yaqin o‘rinbosarsiz va byudjetning kichik ulushi",
"Restoranda tushlik",
"Hashamatli yaxta, ko‘p o‘rinbosarli (ko‘pchilik hollarda va uzoq muddatda ham)"
],
"c": 1,
"w": "O‘rinbosarsiz zaruriy tovar — noelastik.",
"k": "th"
},
{
"t": 3,
"q": "Kesishgan elastiklik +2,0 bo‘lsa, bu nimani anglatadi?",
"o": [
"X narxi 1% oshsa, Y miqdori 2% oshadi: tovarlar o‘rinbosar",
"Tovarlar mustaqil",
"Y past sifatli tovar",
"X narxi 1% oshsa, Y miqdori 2% kamayadi: tovarlar to‘ldiruvchi"
],
"c": 0,
"w": "Musbat e_xy — o‘rinbosar.",
"k": "th"
},
{
"t": 3,
"q": "Yuqori daromadli iste‘molchilar uchun elastiklik odatda?",
"o": [
"Nolga teng",
"Qisqa muddatli talabda past, uzoq muddatli talabda ancha yuqori bo‘ladi",
"Doim past",
"Doim yuqori"
],
"c": 1,
"w": "Iste‘molchi moslashishi vaqt o‘tishi bilan oshadi.",
"k": "th"
},
{
"t": 3,
"q": "Narx bo‘yicha talab elastikligi birdan katta bo‘lsa, firma narxni oshirsa?",
"o": [
"Foyda albatta oshadi",
"Tushum oshadi",
"Tushum kamayadi",
"Tushum o‘zgarmaydi"
],
"c": 2,
"w": "Elastik talabda narx ↑ → TR ↓.",
"k": "th"
},
{
"t": 3,
"q": "Talab chizig‘i Q = 100P^(−2) ko‘rinishida (doimiy elastiklik) bo‘lsa, |E|?",
"o": [
"0,5",
"1",
"100",
"2"
],
"c": 3,
"w": "Darajadagi koeffitsient elastiklikka teng.",
"k": "th"
},
{
"t": 3,
"q": "Mukammal noelastik taklif sharoitida talab pasaysa, narx?",
"o": [
"Narx ham, miqdor ham kamayadi",
"O‘zgarmaydi, miqdor kamayadi",
"Narx oshadi",
"Pasayadi, miqdor o‘zgarmaydi"
],
"c": 3,
"w": "Vertikal taklif.",
"k": "th"
},
{
"t": 3,
"q": "Narx va miqdor foizli o‘zgarishi bir xil bo‘lsa (|%ΔQ| = |%ΔP|), elastiklik?",
"o": [
"Noelastik",
"Birga teng",
"Cheksiz",
"Nolga teng"
],
"c": 1,
"w": "|E| = 1.",
"k": "th"
},
{
"t": 3,
"q": "Qaysi holatda soliq tushumi eng katta bo‘ladi (boshqa shartlar teng)?",
"o": [
"Taklif mukammal elastik bo‘lganda (qisqa muddatda, resurslar o‘zgarmasa)",
"Ikkalasi elastik bo‘lganda",
"Talab va taklif nisbatan noelastik bo‘lganda",
"Talab mukammal elastik bo‘lganda"
],
"c": 2,
"w": "Noelastik bozorda hajm kam kamayadi.",
"k": "th"
},
{
"t": 3,
"q": "Daromad bo‘yicha elastiklik 1,8 bo‘lgan tovar uchun daromad 5% oshsa, talab?",
"o": [
"Taxminan 9% oshadi",
"Taxminan 3% oshadi",
"Taxminan 1,8% oshadi",
"Taxminan 5% oshadi"
],
"c": 0,
"w": "5·1,8 = 9.",
"k": "th"
},
{
"t": 3,
"q": "Q = 300 − 3P, Qs = −60 + 6P. Sotuvchilarga 9 so‘m soliq solindi. Xaridorga tushgan soliq yuki (birlik uchun)?",
"o": [
"3",
"6",
"4,5",
"9"
],
"c": 1,
"w": "Dastlab P = 40. Soliqdan so‘ng 300 − 3P = −114 + 6P → P = 46. Xaridor 6, sotuvchi 3.",
"k": "pr"
},
{
"t": 3,
"q": "Q = 300 − 3P. |E| = 2 bo‘ladigan narx?",
"o": [
"50",
"66,67",
"80",
"100"
],
"c": 1,
"w": "3P/(300 − 3P) = 2 → 9P = 600 → P = 66,67.",
"k": "pr"
},
{
"t": 3,
"q": "Narx 20, 25, 30 da talab 120, 90, 70. 20→25 va 25→30 intervallardagi o‘rta nuqta elastikliklari?",
"o": [
"1,67; 1,71",
"1,29; 1,38",
"1,38; 1,29",
"1,00; 1,11"
],
"c": 1,
"w": "(30/105)/(5/22,5) = 1,29; (20/80)/(5/27,5) = 1,38.",
"k": "pr"
},
{
"t": 3,
"q": "Firma X va Y sotadi (boshlang‘ich tushumlar teng, 100 dan). Px 10% oshdi; Ed_x = −1,5; kesishgan elastiklik e_xy = 0,8. Jami tushum o‘zgarishi?",
"o": [
"+1,5%",
"0%",
"−6,5%",
"+0,75%"
],
"c": 3,
"w": "X tushumi: 1,1·0,85 = 0,935; Y tushumi: 1,08. Jami 201,5 → +0,75%.",
"k": "pr"
},
{
"t": 3,
"q": "Es = 2, |Ed| = 0,5. Sotuvchilarga 10 so‘m soliq solinsa, xaridor narxi qanchaga oshadi?",
"o": [
"8",
"2",
"5",
"10"
],
"c": 0,
"w": "Xaridor ulushi 2/(2 + 0,5) = 80% → 8 so‘m.",
"k": "pr"
},
{
"t": 3,
"q": "Xaridor byudjetining 40% i X tovarga ketadi, uning daromad elastikligi 0,5. O‘rtacha daromad elastikligi 1 bo‘lsa, qolgan tovarlar daromad elastikligi?",
"o": [
"1,5",
"1,33",
"2",
"0,75"
],
"c": 1,
"w": "0,4·0,5 + 0,6·E = 1 → E = 0,8/0,6 = 1,33.",
"k": "pr"
},
{
"t": 4,
"q": "Befarqlik chiziqlari kesishmasligining mantiqiy sababi nima?",
"o": [
"Kesishsa, tranzitivlik va to‘yinmaslik aksiomalari buzilardi",
"Daromad cheklovi kesishishni taqiqlaydi",
"Bozor narxlari kesishishga yo‘l qo‘ymaydi",
"Foydalilik doim bir xil bo‘lishi kerak, chunki marginal tahlil buni taqozo qiladi"
],
"c": 0,
"w": "Bir nuqta ikki foydalilik darajasini bildirolmaydi.",
"k": "th"
},
{
"t": 4,
"q": "Mukammal o‘rinbosarlar uchun optimal tanlov qaysi shartga bog‘liq?",
"o": [
"Har doim ichki yechim (ikkala tovar ham)",
"Daromad miqdori ahamiyatsiz",
"MRS va narxlar nisbatini solishtirish: burchak yechim chiqishi mumkin",
"Faqat MRS = 1 bo‘lganda, chunki marginal tahlil buni taqozo qiladi hamda narx darajasi bunga ta‘sir qilmaydi"
],
"c": 2,
"w": "Chiziqli foydalilikda MRS doimiy: burchak yechim.",
"k": "th"
},
{
"t": 4,
"q": "Kardinal va ordinal yondashuv orasidagi asosiy farq?",
"o": [
"Kardinal — foydalilik son bilan o‘lchanadi; ordinal — faqat tartib (afzallik) muhim",
"Ikkalasi bir xil, faqat belgilar farq qiladi",
"Ordinal — son bilan, kardinal — tartib bilan",
"Ikkalasi ham foydalilikni pulda o‘lchaydi (boshqa sharoitlar teng bo‘lganda) (bozor sharoiti o‘zgarmagan holda)"
],
"c": 0,
"w": "Ordinal yondashuvda MRS orqali tahlil.",
"k": "th"
},
{
"t": 4,
"q": "Narx pasayganda iste‘mol oshishi nimaga bog‘liq bo‘lib, uni byudjet chizig‘ida qanday ko‘rish mumkin?",
"o": [
"Byudjet chizig‘i o‘zgarmaydi, shu sababli tarmoqdagi tanlov o‘zgarmaydi, chunki marginal tahlil buni taqozo qiladi",
"Befarqlik chiziqlari siljiydi",
"Byudjet chizig‘i shu tovar o‘qi bo‘yicha uzayadi va yangi tangensiya nuqtasi paydo bo‘ladi",
"Byudjet chizig‘i parallel siljiydi"
],
"c": 2,
"w": "Narx o‘zgarishi qiyalikni o‘zgartiradi.",
"k": "th"
},
{
"t": 4,
"q": "U = min(x, y) uchun Px 2 baravar oshsa, optimal x?",
"o": [
"x oshadi",
"Kamayadi, lekin x = y saqlanadi",
"O‘zgarmaydi",
"Faqat x ni almashtiradi (bozor sharoiti o‘zgarmagan holda)"
],
"c": 1,
"w": "To‘ldiruvchi: qat’iy nisbat.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchi muvozanatida MUx/Px > MUy/Py bo‘lsa, ikkita tovarlar orasida qanday harakat optimallashtiradi?",
"o": [
"Ikkalasini kamaytirish",
"X ni ko‘paytirib Y ni kamaytirish, chunki marginal foyda kamayuvchi",
"Y ni ko‘paytirib X ni kamaytirish",
"Hech narsa qilmaslik"
],
"c": 1,
"w": "X ning MU/P yuqori; iste‘mol oshgach MU kamayib tenglashadi.",
"k": "th"
},
{
"t": 4,
"q": "Quyidagi funksiyalardan qaysi biri bir xil afzalliklarni ifodalaydi (U = xy ga nisbatan)?",
"o": [
"V = ln x + ln y",
"T = x − y",
"Z = −xy, chunki marginal tahlil buni taqozo qiladi",
"W = x + y"
],
"c": 0,
"w": "Monoton o‘sivchi transformatsiya afzallikni saqlaydi.",
"k": "th"
},
{
"t": 4,
"q": "Chekli foydalilik doimiy bo‘lgan iste‘molchi uchun talab egri chizig‘i?",
"o": [
"Gorizontal doim (qisqa muddatda, resurslar o‘zgarmasa) hamda narx darajasi bunga ta‘sir qilmaydi",
"Narxlar nisbatiga ko‘ra burchak yechim: bir tovarga to‘liq o‘tadi (to‘satdan)",
"Vertikal",
"Silliq pastga qiyalikda"
],
"c": 1,
"w": "Chiziqli foydalilikda talab pog‘onali.",
"k": "th"
},
{
"t": 4,
"q": "Daromadi 20% oshgan iste‘molchining barcha narxlar 20% oshgan holat bilan farqi nima?",
"o": [
"Byudjet kengayadi",
"Hech qanday farq yo‘q: byudjet to‘plami o‘zgarmaydi",
"Talab nolga tushadi",
"Foydalilik oshadi"
],
"c": 1,
"w": "Nol darajali bir jinsli talab.",
"k": "th"
},
{
"t": 4,
"q": "Befarqlik chizig‘ining qiyaligi (MRS) kamayishi nimani bildiradi?",
"o": [
"Daromad kamayadi",
"Bir tovar ko‘paygan sari uning o‘rniga ikkinchi tovardan voz kechish tayyorligi pasayadi",
"Foydalilik kamayadi, chunki marginal tahlil buni taqozo qiladi (bozor sharoiti o‘zgarmagan holda)",
"Narx oshadi"
],
"c": 1,
"w": "Kamayuvchi MRS — qavariq.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchining optimal tanlovida befarqlik chizig‘i byudjet chizig‘i bilan qanday nuqtada joylashadi (ichki yechim, qavariq afzallik)?",
"o": [
"Urinish nuqtasida",
"Umuman kesishmaydi",
"Koordinata boshida",
"Ikki nuqtada kesib"
],
"c": 0,
"w": "MRS = Px/Py.",
"k": "th"
},
{
"t": 4,
"q": "Quyidagilardan qaysi biri «foydalilik maksimali»ning zaruriy sharti (ichki yechim)?",
"o": [
"Byudjet to‘liq sarflanadi va MUx/Px = MUy/Py",
"Umumiy foydalilik nolga teng (boshqa sharoitlar teng bo‘lganda)",
"MUx = MUy",
"Px = Py"
],
"c": 0,
"w": "Ikki shart birgalikda.",
"k": "th"
},
{
"t": 4,
"q": "Narx o‘zgarishi iste‘molchi tanlovida «almashtirish yo‘li bilan» qanday ifodalanadi?",
"o": [
"Narxlar nisbati o‘zgarishi tufayli arzonlashgan tovarga o‘tish",
"Byudjetning parallel siljishi",
"Daromad kamayishi tufayli iste‘molni qisqartirish",
"Didning o‘zgarishi (ko‘pchilik hollarda va uzoq muddatda ham) va bu ta‘sir vaqt o‘tishi bilan kuchayadi"
],
"c": 0,
"w": "Narxlar nisbati o‘zgarsa MRS shartiga ko‘ra tanlov o‘zgaradi.",
"k": "th"
},
{
"t": 4,
"q": "U = x^a·y^(1−a) uchun x tovar talabi y tovar narxiga qanday bog‘liq?",
"o": [
"Faqat Py ga bog‘liq",
"Bog‘liq emas: x = aM/Px",
"Py oshsa x kamayadi hamda narx darajasi bunga ta‘sir qilmaydi",
"Py oshsa x oshadi"
],
"c": 1,
"w": "Kobb–Duglasda kesishgan elastiklik 0.",
"k": "th"
},
{
"t": 4,
"q": "U = x^0,3·y^0,5·z^0,2, M = 1000, Px = 5, Py = 10, Pz = 4. Optimal savat?",
"o": [
"x = 100, y = 50, z = 125",
"x = 40, y = 50, z = 75",
"x = 60, y = 100, z = 50",
"x = 60, y = 50, z = 50"
],
"c": 3,
"w": "Kobb–Duglas: x = 0,3M/Px = 60; y = 0,5M/Py = 50; z = 0,2M/Pz = 50.",
"k": "pr"
},
{
"t": 4,
"q": "U = x·y, M = 600, Py = 10. X ning dastlabki 20 birligi 10 dan, undan keyingilari 20 dan. Optimal savat va foydalilik?",
"o": [
"x = 20, y = 30; U = 600",
"x = 20, y = 40; U = 800",
"x = 25, y = 30; U = 750",
"x = 30, y = 30; U = 900"
],
"c": 1,
"w": "Egilgan byudjet: 20 birlikdan keyin qo‘shimcha x qimmat. 20 dan ortiq x ni olish U = 800 − 2x′² ni pasaytiradi → burchak: x = 20, y = 40, U = 800.",
"k": "pr"
},
{
"t": 4,
"q": "U = c1·c2, y1 = 150, y2 = 110, r = 10%. Optimal jamg‘arma (1-davrda)?",
"o": [
"25",
"12,5",
"0",
"50"
],
"c": 0,
"w": "PV = 150 + 110/1,1 = 250; c1 = 125 → jamg‘arma 150 − 125 = 25.",
"k": "pr"
},
{
"t": 4,
"q": "U = C·L (L — dam olish), T = 16 soat, w = 20, ishlamasdan daromad 80. Optimal ish soatlari?",
"o": [
"8",
"10",
"3",
"6"
],
"c": 3,
"w": "L = (T·w + N)/(2w) = (320 + 80)/40 = 10; ish = 16 − 10 = 6.",
"k": "pr"
},
{
"t": 4,
"q": "U = √(x·y), M = 400, Py = 8. Px 4 dan 8 ga oshdi. Foydalilik necha foizga o‘zgaradi?",
"o": [
"−29,3%",
"−25%",
"−50%",
"−41,4%"
],
"c": 0,
"w": "x: 50 → 25; U: √(50·25) = 35,36 → √(25·25) = 25; 25/35,36 = 0,707 → −29,3%.",
"k": "pr"
},
{
"t": 4,
"q": "MUx = 40 − 2x, MUy = 60 − 3y, Px = 2, Py = 3, M = 40. Optimal x va y?",
"o": [
"x = 8, y = 8",
"x = 10, y = 6,67",
"x = 12, y = 5,33",
"x = 5, y = 10"
],
"c": 0,
"w": "(40 − 2x)/2 = (60 − 3y)/3 → x = y; 2x + 3y = 40 → x = y = 8.",
"k": "pr"
},
{
"t": 5,
"q": "Normal tovar uchun narx oshganda almashtirish va daromad samaralari birgalikda qanday ta‘sir qiladi?",
"o": [
"SE kamaytiradi, IE oshiradi",
"SE oshiradi, IE kamaytiradi (ko‘pchilik hollarda va uzoq muddatda ham)",
"Ikkalasi ham iste‘molni kamaytiradi",
"Ikkalasi ham oshiradi"
],
"c": 2,
"w": "Normal tovarda IE ishorasi SE bilan bir xil.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy bo‘yicha kompensatsiya qilingan daromad narx pasayganda?",
"o": [
"Nolga teng bo‘ladi",
"Dastlabkiga teng bo‘ladi",
"Dastlabki daromaddan ko‘p bo‘ladi",
"Dastlabki daromaddan kam bo‘ladi"
],
"c": 3,
"w": "Real daromad ortishi olib qo‘yiladi.",
"k": "th"
},
{
"t": 5,
"q": "Xiks va Slutskiy kompensatsiyalari orasidagi munosabat?",
"o": [
"Ular o‘zaro bog‘liq emas",
"Ikkalasi har doim bir xil",
"Xiks doim Slutskiydan ortiq daromad beradi",
"Slutskiy kompensatsiyasi odatda Xiksnikidan ortiqroq (yoki teng) foydalilik beradi"
],
"c": 3,
"w": "Slutskiy — eski savat; Xiks — foydalilik darajasi.",
"k": "th"
},
{
"t": 5,
"q": "Giffen paradoksi qaysi shartlarda ro‘y beradi?",
"o": [
"Tovar narxi juda past bo‘lganda",
"Tovar o‘rinbosarsiz bo‘lganda",
"Tovar hashamatli bo‘lganda (boshqa sharoitlar teng bo‘lganda) hamda narx darajasi bunga ta‘sir qilmaydi",
"Tovar kuchli past sifatli va byudjetning katta qismini tashkil qilganda"
],
"c": 3,
"w": "IE > SE va IE teskari ishorali.",
"k": "th"
},
{
"t": 5,
"q": "Kompensatsiyalangan (Xiks) talab egri chizig‘i haqida to‘g‘ri fikr?",
"o": [
"Giffen tovarida yuqoriga qiyalik bo‘ladi",
"Hech qachon yuqoriga qiyalik bo‘lmaydi",
"Doim gorizontal",
"Doim vertikal"
],
"c": 1,
"w": "SE har doim manfiy.",
"k": "th"
},
{
"t": 5,
"q": "Mehnat taklifida yuqori ish haqida daromad samarasi ustun bo‘lsa?",
"o": [
"Ish soatlari oshadi",
"O‘zgarmaydi",
"Mehnat taklifi nolga tushadi (qisqa muddatda, resurslar o‘zgarmasa)",
"Ish soatlari qisqaradi (orqaga egilgan taklif)"
],
"c": 3,
"w": "Bo‘sh vaqt normal tovar.",
"k": "th"
},
{
"t": 5,
"q": "Iste‘molchining farovonligidagi o‘zgarishni baholashda CV va EV farqi nimada?",
"o": [
"CV faqat firma uchun",
"Ikkalasi bir xil, chunki marginal tahlil buni taqozo qiladi (ko‘pchilik hollarda va uzoq muddatda ham)",
"CV — yangi narxlarda eski foydalilik; EV — eski narxlarda yangi foydalilik baza sifatida",
"CV — eski narxlarda, EV — yangi narxlarda foydalilik"
],
"c": 2,
"w": "Narxlar bazasi farqlanadi.",
"k": "th"
},
{
"t": 5,
"q": "Narx pasayganda daromad samarasi nolga teng bo‘lishi mumkinmi?",
"o": [
"Faqat Giffen tovarida",
"Faqat hashamatli tovarda",
"Hech qachon",
"Ha, daromad elastikligi nolga teng bo‘lgan tovarda yoki xarajat ulushi juda kichik bo‘lsa"
],
"c": 3,
"w": "IE ∝ s·e_M.",
"k": "th"
},
{
"t": 5,
"q": "Narx pasayishi natijasida real daromad oshadi: bu qaysi tushunchaga mos?",
"o": [
"Almashtirish samarasi",
"Masshtab samarasi",
"Daromad samarasi",
"Bozor samarasi"
],
"c": 2,
"w": "Real daromad = M/P.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy tenglamasida e = e_h − s·e_M. Past sifatli tovar uchun (e_M < 0) e_h ga nisbatan e?",
"o": [
"Teng",
"Ko‘proq manfiy",
"Kamroq manfiy (talab narxga kamroq sezgir)",
"Doim musbat"
],
"c": 2,
"w": "−s·e_M musbat qo‘shiladi.",
"k": "th"
},
{
"t": 5,
"q": "Narx o‘zgarmaganda daromadning oshishi nimaga olib keladi?",
"o": [
"Normal tovar talabi oshadi, past sifatlisi kamayadi",
"Talab o‘zgarmaydi",
"Barcha tovar talabi kamayadi",
"Barcha tovar talabi oshadi"
],
"c": 0,
"w": "Engel egri chizig‘i.",
"k": "th"
},
{
"t": 5,
"q": "Kobb–Duglas talabda (x = aM/Px) almashtirish samarasi qanday?",
"o": [
"Musbat (narx pasayganda x oshadi), daromad samarasi bilan birga umumiy elastiklik −1",
"Manfiy",
"Nolga teng (boshqa sharoitlar teng bo‘lganda) (qisqa muddatda, resurslar o‘zgarmasa)",
"Faqat daromad samarasi bor"
],
"c": 0,
"w": "Umumiy samara SE+IE.",
"k": "th"
},
{
"t": 5,
"q": "Mukammal to‘ldiruvchilarda (L-shaklli) narx pasayganda?",
"o": [
"Faqat daromad samarasi bor, almashtirish samarasi nolga teng",
"Ikkalasi ham nol",
"Ikkalasi bir xil (ko‘pchilik hollarda va uzoq muddatda ham), chunki marginal tahlil buni taqozo qiladi",
"Faqat almashtirish samarasi bor"
],
"c": 0,
"w": "Qat’iy nisbatda SE = 0.",
"k": "th"
},
{
"t": 5,
"q": "Quyidagilardan qaysi biri Engel egri chizig‘ining ishorasiga misol bo‘ladi?",
"o": [
"Past sifatli tovarda daromad oshganda iste‘mol kamayadi: Engel chizig‘i pastga egiladi",
"Normal tovarda daromad oshganda iste‘mol kamayadi",
"Barcha tovarlarda bir xil qiyalik",
"Hashamatli tovarda iste‘mol doim doimiy"
],
"c": 0,
"w": "Inferior — manfiy e_M.",
"k": "th"
},
{
"t": 5,
"q": "U = √(xy), M = 360, Px 6 dan 2 ga tushdi. Xiks (Hicks) bo‘yicha almashtirish samarasi (x ning o‘zgarishi)?",
"o": [
"60",
"30",
"38,04",
"21,96"
],
"c": 3,
"w": "x0 = 30; Xiks talab x_h = x0·√(P0/P1) = 30·√3 = 51,96 → SE = 21,96 (Slutskiy bo‘yicha 30).",
"k": "pr"
},
{
"t": 5,
"q": "Oddiy narx elastikligi −1,2, tovarga xarajat ulushi 0,25, daromad elastikligi 1,6. Xiks elastikligi?",
"o": [
"+0,4",
"−1,0",
"−0,8",
"−1,6"
],
"c": 2,
"w": "e_h = e + s·e_M = −1,2 + 0,25·1,6 = −0,8.",
"k": "pr"
},
{
"t": 5,
"q": "U = √(xy), M0 = 400. Px 4 dan 16 ga oshdi. CV va EV?",
"o": [
"CV = 200; EV = 400",
"CV = 300; EV = 300",
"CV = 400; EV = 200",
"CV = 400; EV = 400"
],
"c": 2,
"w": "CV = M0(√(P1/P0) − 1) = 400·(2 − 1) = 400; EV = M0(1 − √(P0/P1)) = 400·(1 − 0,5) = 200.",
"k": "pr"
},
{
"t": 5,
"q": "Tovar uchun Xiks elastiklik −0,3, daromad elastikligi −0,6. Giffen bo‘lishi uchun xarajat ulushi kamida?",
"o": [
"18%",
"30%",
"60%",
"50%"
],
"c": 3,
"w": "e = e_h − s·e_M > 0 → 0,6s > 0,3 → s > 0,5.",
"k": "pr"
},
{
"t": 5,
"q": "Narxlar P0 = (4; 6), P1 = (5; 5); eski savat (30; 20), yangi (28; 22). Laspeyres va Paasche narx indekslari?",
"o": [
"1,000; 1,025",
"1,042; 1,042",
"1,042; 1,025",
"1,025; 1,042"
],
"c": 2,
"w": "Laspeyres 250/240 = 1,042; Paasche 250/244 = 1,025.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,6M/Px, M = 300, Px 5 dan 10 ga oshdi. Slutskiy bo‘yicha daromad samarasi?",
"o": [
"−18",
"−10,8",
"−7,2",
"10,8"
],
"c": 1,
"w": "x0 = 36, x1 = 18; M′ = 300 + 5·36 = 480; xs = 28,8; IE = x1 − xs = −10,8.",
"k": "pr"
},
{
"t": 6,
"q": "Tavakkalchilikdan qochuvchi shaxs uchun aniq ekvivalent EV dan qanday bo‘ladi?",
"o": [
"Nolga teng, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Teng",
"Kichik (CE < EV)",
"Katta (CE > EV)"
],
"c": 2,
"w": "Botiq foydalilik.",
"k": "th"
},
{
"t": 6,
"q": "Sug‘urta bozorida adverse selection kuchaysa nima yuz beradi?",
"o": [
"Mukofot pasayadi",
"Hamma mijoz sug‘urta oladi",
"Zarar kamayadi (qisqa muddatda, resurslar o‘zgarmasa), shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Yaxshi (kam xatarli) mijozlar chiqib ketadi, mukofot oshadi (o‘lim spirali)"
],
"c": 3,
"w": "Yuqori mukofot kam xatarlilarni chiqaradi.",
"k": "th"
},
{
"t": 6,
"q": "Moral hazard qaysi vositalar bilan kamaytiriladi?",
"o": [
"Axborotni yashirish",
"To‘liq sug‘urtalash (qisqa muddatda, resurslar o‘zgarmasa)",
"Franshiza, birgalikda to‘lov va kuzatuv",
"Mukofotni pasaytirish"
],
"c": 2,
"w": "Mijozni zararga qisman mas‘ul qilish.",
"k": "th"
},
{
"t": 6,
"q": "Portfelda korrelyatsiya manfiy bo‘lsa diversifikatsiya ta‘siri?",
"o": [
"Ta‘sir qilmaydi, chunki marginal tahlil buni taqozo qiladi",
"Riskni oshiradi",
"Riskni sezilarli kamaytiradi",
"Faqat daromadni oshiradi"
],
"c": 2,
"w": "ρ < 0 — eng kuchli diversifikatsiya.",
"k": "th"
},
{
"t": 6,
"q": "Risk-neytral iste‘molchi uchun sug‘urta?",
"o": [
"Yuqori mukofot to‘laydi",
"Faqat adolatli mukofotdan past narxda xohlaydi (odatda sotib olmaydi)",
"Sug‘urtaga bog‘liq emas, ekspertga bog‘liq, chunki marginal tahlil buni taqozo qiladi",
"Doim to‘liq sug‘urta oladi"
],
"c": 1,
"w": "Risk-neytral EV ga qaraydi.",
"k": "th"
},
{
"t": 6,
"q": "Quyidagilardan qaysi biri sistematik riskni anglatadi?",
"o": [
"Diversifikatsiya bilan to‘liq yo‘qoladigan risk",
"Alohida kompaniyaga xos risk",
"Butun bozorga ta‘sir qiluvchi omil (masalan, inflyatsiya) tufayli yuzaga keladigan, diversifikatsiya bilan yo‘qolmaydigan risk",
"Faqat tashqi qarz riski"
],
"c": 2,
"w": "Bozor riski diversifikatsiyalanmaydi.",
"k": "th"
},
{
"t": 6,
"q": "Foydalilik funksiyasi u = W² bo‘lgan shaxs?",
"o": [
"Aniqlanmagan",
"Risk-neytral",
"Tavakkalchilikdan qochuvchi (bozor sharoiti o‘zgarmagan holda)",
"Tavakkalchilikka moyil (qavariq)"
],
"c": 3,
"w": "u″ > 0.",
"k": "th"
},
{
"t": 6,
"q": "Lotereya yutug‘i oshsa, ehtimoli kamaysa, EV qanday o‘zgaradi?",
"o": [
"Doim o‘zgarmaydi",
"Natijalarga bog‘liq: p·x ko‘paytmasiga qarab",
"Doim kamayadi",
"Doim oshadi"
],
"c": 1,
"w": "EV = Σp·x.",
"k": "th"
},
{
"t": 6,
"q": "Qaysi holatda sug‘urta kompaniyasi nol foydada ishlaydi (adolatli sug‘urta)?",
"o": [
"Mukofot kutilayotgan zararga teng bo‘lganda",
"Mukofot zarardan kichik bo‘lganda",
"Mukofot nolga teng bo‘lganda, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Mukofot zarardan katta bo‘lganda"
],
"c": 0,
"w": "Kutilayotgan foyda nol.",
"k": "th"
},
{
"t": 6,
"q": "Axborot asimmetriyasida «signalizatsiya»ga misol qaysi?",
"o": [
"Davlatning narxni belgilashi",
"Ish beruvchining test o‘tkazishi, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Ish qidiruvchining diplomi orqali qobiliyatini ko‘rsatishi",
"Reklama bermaslik"
],
"c": 2,
"w": "Ma‘lumotli tomon signal beradi.",
"k": "th"
},
{
"t": 6,
"q": "Katta sonlar qonuni sug‘urta uchun nimani beradi?",
"o": [
"Mukofotni oshiradi",
"Zararni nolga tenglashtiradi",
"Risk-neytrallikni yo‘qotadi",
"Ko‘p mustaqil mijozlar bo‘yicha umumiy zarar prognozlanadigan bo‘ladi"
],
"c": 3,
"w": "Dispersiya o‘rtachaga nisbatan kamayadi.",
"k": "th"
},
{
"t": 6,
"q": "Qaysi holatda iste‘molchi to‘liq sug‘urtani tanlaydi (u konkav)?",
"o": [
"Hech qachon",
"Mukofot adolatlidan yuqori bo‘lsa doim",
"Mukofot adolatli bo‘lganda",
"Faqat risk-neytral"
],
"c": 2,
"w": "Adolatli narxda to‘liq sug‘urta optimal.",
"k": "th"
},
{
"t": 6,
"q": "Standart og‘ishi 0 bo‘lgan aktiv?",
"o": [
"Hech qachon bo‘lmaydi",
"Risksiz aktiv",
"Faqat aktsiya",
"Eng riskli aktiv"
],
"c": 1,
"w": "σ = 0.",
"k": "th"
},
{
"t": 6,
"q": "Risk mukofoti nimani ifodalaydi?",
"o": [
"Riskli aktivdan talab qilinadigan qo‘shimcha daromad (risksizga nisbatan)",
"Sug‘urta narxi",
"Davlat solig‘i (qisqa muddatda, resurslar o‘zgarmasa) (ko‘pchilik hollarda va uzoq muddatda ham)",
"Inflyatsiya darajasi"
],
"c": 0,
"w": "Riskni qabul qilish uchun kompensatsiya.",
"k": "th"
},
{
"t": 6,
"q": "u(W) = ln W. Boylik 100 yoki 400 (ehtimol 0,5 dan). Aniq ekvivalent (CE)?",
"o": [
"225",
"250",
"150",
"200"
],
"c": 3,
"w": "EU = ½(ln100 + ln400) = ln200 → CE = 200 (geometrik o‘rtacha).",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W, W = 1000, 0,2 ehtimol bilan 600 yo‘qotadi. Sug‘urta uchun to‘lashga tayyor maksimal mukofot?",
"o": [
"141,6",
"120",
"160",
"600"
],
"c": 0,
"w": "EU = 0,8√1000 + 0,2√400 = 29,30; CE = 858,4; maksimal mukofot 1000 − 858,4 = 141,6.",
"k": "pr"
},
{
"t": 6,
"q": "Ikki aktiv: σ1 = 30%, σ2 = 20%, ρ = 0,5; ulushlar 0,6 va 0,4. Portfel standart og‘ishi?",
"o": [
"24%",
"26%",
"19,7%",
"23,07%"
],
"c": 3,
"w": "σp² = 0,36·900 + 0,16·400 + 2·0,6·0,4·0,5·30·20 = 532 → 23,07.",
"k": "pr"
},
{
"t": 6,
"q": "Loyiha 0,4 ehtimol bilan +500, 0,6 ehtimol bilan −200. Natija oldindan to‘liq ma‘lum bo‘lsa (faqat muvaffaqiyatda sarflanadi), axborotning qiymati?",
"o": [
"120",
"200",
"60",
"80"
],
"c": 0,
"w": "Axborotsiz EV = 200 − 120 = 80; axborot bilan 0,4·500 = 200; farq 120.",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W, W = 400, lotereya dispersiyasi 3600. Arrou–Pratt bo‘yicha taxminiy tavakkalchilik mukofoti?",
"o": [
"4,5",
"1,125",
"22,5",
"2,25"
],
"c": 3,
"w": "A = −u″/u′ = 1/(2W) = 0,00125; RP ≈ ½·A·σ² = 0,5·0,00125·3600 = 2,25.",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W. Boylik 36 (0,25), 100 (0,5), 256 (0,25). Tavakkalchilik mukofoti (EV − CE)?",
"o": [
"12,75",
"13,5",
"110,25",
"10,5"
],
"c": 0,
"w": "EU = 10,5 → CE = 110,25; EV = 123; mukofot 12,75.",
"k": "pr"
},
{
"t": 7,
"q": "Qisqa muddatli ishlab chiqarishda kamayuvchi chekli mahsulot nimaga bog‘liq?",
"o": [
"Narxlar oshishiga",
"Texnologiya yomonlashishiga hamda narx darajasi bunga ta‘sir qilmaydi, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Ishchilar mehnatga tayyorligi kamayishiga (doim)",
"Qotib qolgan omil (kapital) bilan o‘zgaruvchan omilning nisbati yomonlashishiga"
],
"c": 3,
"w": "K qotgan, L oshgan sari K/L kamayadi.",
"k": "th"
},
{
"t": 7,
"q": "Kobb–Duglas Q = AK^a L^b da a + b > 1 bo‘lsa?",
"o": [
"O‘suvchi masshtab samarasi",
"Doimiy masshtab samarasi",
"Kamayuvchi chekli mahsulot yo‘q",
"Kamayuvchi masshtab samarasi"
],
"c": 0,
"w": "Daraja yig‘indisi masshtabni belgilaydi.",
"k": "th"
},
{
"t": 7,
"q": "MP_L < AP_L bo‘lsa?",
"o": [
"AP_L oshmoqda",
"TP kamaymoqda",
"AP_L kamaymoqda",
"MP_L nolga teng"
],
"c": 2,
"w": "MP o‘rtachadan past → AP pasayadi.",
"k": "th"
},
{
"t": 7,
"q": "Izoksta (isocost) siljishi nimani bildiradi?",
"o": [
"Texnologiya o‘zgarishi",
"Mahsulot hajmining o‘zgarishi",
"Xarajat byudjeti o‘zgarishini (parallel siljish)",
"Narx o‘zgarishi"
],
"c": 2,
"w": "C o‘zgarsa parallel.",
"k": "th"
},
{
"t": 7,
"q": "Ish haqi (w) oshsa izokosta qiyaligi va optimal L/K?",
"o": [
"O‘zgarmaydi",
"Qiyalik w/r oshadi, L/K kamayadi (mehnat kapitalga almashtiriladi)",
"L/K oshadi hamda narx darajasi bunga ta‘sir qilmaydi, chunki marginal tahlil buni taqozo qiladi",
"Qiyalik kamayadi"
],
"c": 1,
"w": "Mehnat qimmatlashsa kapitalga o‘tish.",
"k": "th"
},
{
"t": 7,
"q": "Texnologik jihatdan samarali variantlar qanday?",
"o": [
"Faqat kapitalga asoslangan, shu sababli tarmoqdagi tanlov o‘zgarmaydi (ko‘pchilik hollarda va uzoq muddatda ham)",
"Eng arzon omillar kombinatsiyasi",
"Berilgan Q ni minimal resurs bilan ishlab chiqaradigan kombinatsiyalar",
"Eng ko‘p omil ishlatiladigan"
],
"c": 2,
"w": "Texnik samaradorlik resurslarni tejashga qaratilgan.",
"k": "th"
},
{
"t": 7,
"q": "Doimiy masshtab samarasi bo‘lgan Kobb–Duglasda barcha resurslar t marta oshsa, Q?",
"o": [
"O‘zgarmaydi",
"t marta oshadi",
"t dan ko‘p marta",
"t dan kam marta"
],
"c": 1,
"w": "Birinchi darajali bir jinsli.",
"k": "th"
},
{
"t": 7,
"q": "Chekli mahsulot (MP) manfiy bo‘lsa?",
"o": [
"Umumiy mahsulot oshadi",
"AP oshadi hamda narx darajasi bunga ta‘sir qilmaydi (bozor sharoiti o‘zgarmagan holda)",
"II bosqich",
"Qo‘shimcha omil umumiy mahsulotni kamaytiradi (III bosqich)"
],
"c": 3,
"w": "TP kamayadi.",
"k": "th"
},
{
"t": 7,
"q": "Texnologik taraqqiyot (neytral) ta‘sirida mehnatning chekli mahsuloti?",
"o": [
"O‘zgarmaydi",
"Oshadi",
"Nolga teng",
"Kamayadi"
],
"c": 1,
"w": "Q = A f(K,L): MPL = A f′.",
"k": "th"
},
{
"t": 7,
"q": "MRTS kamayishi nimani bildiradi?",
"o": [
"Texnologiya yaxshilanadi va bu ta‘sir vaqt o‘tishi bilan kuchayadi",
"L ko‘paygan sari uni K bilan almashtirish qiyinlashadi",
"Kapital arzonlashadi",
"Narx pasayadi"
],
"c": 1,
"w": "Izokvanta qavariq.",
"k": "th"
},
{
"t": 7,
"q": "Rasional firma qaysi bosqichda ishlaydi?",
"o": [
"I bosqichda",
"Istalgan",
"II bosqichda: MP > 0, AP kamayuvchi",
"III bosqichda (bozor sharoiti o‘zgarmagan holda)"
],
"c": 2,
"w": "II bosqich.",
"k": "th"
},
{
"t": 7,
"q": "Izokvanta koordinata boshidan uzoqroq bo‘lsa?",
"o": [
"Ko‘proq mahsulot",
"Kamroq mahsulot",
"Xarajat nol",
"Bir xil mahsulot"
],
"c": 0,
"w": "Q katta.",
"k": "th"
},
{
"t": 7,
"q": "Doimiy masshtab samarasida o‘rtacha xarajat uzoq muddatda?",
"o": [
"Doimiy (LRAC gorizontal)",
"U-shaklli",
"Oshadi",
"Kamayadi (boshqa sharoitlar teng bo‘lganda)"
],
"c": 0,
"w": "CRS → LRAC const.",
"k": "th"
},
{
"t": 7,
"q": "Qaysi omil qisqa muddatda o‘zgarmas bo‘lishi mumkin?",
"o": [
"Vaqtbay ishchilar",
"Xomashyo hamda narx darajasi bunga ta‘sir qilmaydi",
"Elektr energiya",
"Zavod binosi va asosiy uskunalar"
],
"c": 3,
"w": "Kapital qotgan.",
"k": "th"
},
{
"t": 7,
"q": "Q = L^0,6·K^0,4, w = 6, r = 8. Q = 100 ni minimal xarajat bilan ishlab chiqarish xarajati?",
"o": [
"659,75",
"1 319,51",
"1 400",
"1 979,26"
],
"c": 1,
"w": "MPL/MPK = (0,6K)/(0,4L) = w/r → K = 0,5L; Q = 0,758L = 100 → L = 131,9, K = 66,0; C = 1 319,5 (Koeffitsientlar ko‘rsatkichlarga bog‘liq).",
"k": "pr"
},
{
"t": 7,
"q": "Q = 10·K^0,5·L^0,5, K = 16 (qisqa muddat), w = 5, mahsulot narxi 2. Foydani maksimallashtiruvchi L va Q?",
"o": [
"L = 8; Q = 113",
"L = 100; Q = 400",
"L = 64; Q = 320",
"L = 16; Q = 160"
],
"c": 2,
"w": "Q = 40√L; MPL = 20/√L; 2·20/√L = 5 → √L = 8 → L = 64; Q = 320.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K·L², Q = 1000: L = 10 da K = 10. L = 20 ga oshganda K qancha kamayadi va o‘rtacha |MRTS| (ΔK/ΔL)?",
"o": [
"10; 1",
"5; 0,5",
"7,5; 0,75",
"7,5; 1,5"
],
"c": 2,
"w": "K = 1000/400 = 2,5; ΔK = 7,5; ΔK/ΔL = 0,75.",
"k": "pr"
},
{
"t": 7,
"q": "Q = min(2L, K), w = 4, r = 2. r 4 gacha oshsa, birlik mahsulot xarajati necha foizga oshadi?",
"o": [
"33%",
"100%",
"25%",
"50%"
],
"c": 3,
"w": "Birlikka L = 0,5, K = 1: 0,5·4 + 2 = 4; r = 4: 2 + 4 = 6 → +50%.",
"k": "pr"
},
{
"t": 7,
"q": "Q = A·K^0,3·L^0,7. A 10% oshdi, L 20%, K 10% oshdi. Q necha foizga o‘sadi?",
"o": [
"30%",
"40%",
"28,6%",
"16,9%"
],
"c": 2,
"w": "1,1·1,2^0,7·1,1^0,3 = 1,29 → 28,6% o‘sish.",
"k": "pr"
},
{
"t": 7,
"q": "Q = 90L² − L³. Ishlab chiqarishning II bosqichi (rasional hudud) qaysi L oralig‘ida?",
"o": [
"45 ≤ L ≤ 60",
"0 ≤ L ≤ 45",
"30 ≤ L ≤ 45",
"30 ≤ L ≤ 60"
],
"c": 0,
"w": "AP = 90L − L² maksimumi L = 45; MP = 180L − 3L² = 0 → L = 60. II bosqich: 45–60.",
"k": "pr"
},
{
"t": 8,
"q": "MC egri chizig‘i AC dan past bo‘lsa, AC?",
"o": [
"Kamayadi",
"Oshadi",
"Nolga teng",
"O‘zgarmaydi"
],
"c": 0,
"w": "Marginal o‘rtachani pasaytiradi.",
"k": "th"
},
{
"t": 8,
"q": "Firma o‘z binosida faoliyat yuritsa, bino ijarasining muqobil qiymati qanday xarajat?",
"o": [
"Yashirin xarajat (iqtisodiy xarajatga kiradi)",
"Oshkora xarajat (bozor sharoiti o‘zgarmagan holda)",
"Sunk xarajat",
"Doimiy xarajat emas"
],
"c": 0,
"w": "Muqobil ijara daromadi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajat 2 baravar oshsa, AFC va MC?",
"o": [
"AFC 2 baravar oshadi, MC o‘zgarmaydi",
"AFC kamayadi, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"AFC o‘zgarmaydi",
"MC ham oshadi"
],
"c": 0,
"w": "FC → AFC; MC VCga bog‘liq.",
"k": "th"
},
{
"t": 8,
"q": "LRAC ning pasayuvchi qismi?",
"o": [
"Texnologiya yomonlashgan",
"Masshtab iqtisodi mavjud",
"Doimiy samara",
"Masshtab iqtisodsizligi"
],
"c": 1,
"w": "LRAC ↓ → iqtisod.",
"k": "th"
},
{
"t": 8,
"q": "Qisqa muddatli MC egri chizig‘i AVC minimumida?",
"o": [
"AVC bilan kesishmaydi",
"AVC dan yuqorida",
"AVC dan pastda",
"AVC ni kesib o‘tadi"
],
"c": 3,
"w": "MC = AVC min.",
"k": "th"
},
{
"t": 8,
"q": "Resurs narxi oshganda MC egri chizig‘i?",
"o": [
"Vertikal bo‘ladi",
"Pastga siljiydi",
"Yuqoriga siljiydi",
"O‘zgarmaydi"
],
"c": 2,
"w": "VC oshadi.",
"k": "th"
},
{
"t": 8,
"q": "Uzoq muddatda xarajatlarni minimallashtirish uchun firma?",
"o": [
"Barcha omillar nisbatini moslab, MPL/w = MPK/r ni ta‘minlaydi",
"Hech narsani o‘zgartirmaydi",
"Faqat kapitalni o‘zgartiradi",
"Faqat mehnatni o‘zgartiradi (ko‘pchilik hollarda va uzoq muddatda ham)"
],
"c": 0,
"w": "LR da barcha omillar o‘zgaruvchan.",
"k": "th"
},
{
"t": 8,
"q": "Masshtab iqtisodsizligi yuzaga kelishining odatiy sababi?",
"o": [
"Boshqaruv murakkabligi va muvofiqlashtirish xarajatlari",
"Texnologiya takomili",
"Ixtisoslashuv",
"Ulgurji arzonlashuv (bozor sharoiti o‘zgarmagan holda) (boshqa sharoitlar teng bo‘lganda)"
],
"c": 0,
"w": "Katta firma byurokratiyasi.",
"k": "th"
},
{
"t": 8,
"q": "O‘zgaruvchan xarajat (VC)ga quyidagilardan qaysi biri kiradi?",
"o": [
"Xomashyo va ish haqi (hajmga bog‘liq)",
"Litsenziya to‘lovi (doimiy)",
"Sug‘urta mukofoti (doimiy)",
"Bino ijarasi (shartnomaviy) (bozor sharoiti o‘zgarmagan holda)"
],
"c": 0,
"w": "VC hajm bilan o‘zgaradi.",
"k": "th"
},
{
"t": 8,
"q": "ATC egri chizig‘i U-shaklli bo‘lishining sababi?",
"o": [
"Narxlar o‘zgarishi (boshqa sharoitlar teng bo‘lganda)",
"AFC kamayishi va keyin MPL kamayishi",
"Texnologiya yomonlashuvi",
"Talab elastikligi"
],
"c": 1,
"w": "Dastlab AFC, keyin MC ta‘siri.",
"k": "th"
},
{
"t": 8,
"q": "LRAC va SRAC o‘zaro qanday joylashgan?",
"o": [
"Teng",
"LRAC doim yuqori (boshqa sharoitlar teng bo‘lganda) va bu ta‘sir vaqt o‘tishi bilan kuchayadi",
"LRAC har bir SRAC dan past yoki unga teng (envelope)",
"Ular kesishmaydi"
],
"c": 2,
"w": "LRAC — pastki o‘rovchi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajat qisqa muddatda nimaga ta‘sir qilmaydi?",
"o": [
"Umumiy xarajatga",
"Marginal xarajatga",
"O‘rtacha xarajatga",
"Foydaga"
],
"c": 1,
"w": "FC MC ga ta‘sir qilmaydi.",
"k": "th"
},
{
"t": 8,
"q": "Q = 0 bo‘lganda umumiy xarajat?",
"o": [
"Doimiy xarajatga teng",
"Nolga teng",
"Marginal xarajatga teng",
"O‘zgaruvchan xarajatga teng"
],
"c": 0,
"w": "TC(0) = FC.",
"k": "th"
},
{
"t": 8,
"q": "Kumulyativ tajriba hisobiga xarajat pasayishi qaysi tushuncha?",
"o": [
"O‘rganish egri chizig‘i (learning curve)",
"Masshtab iqtisodsizligi",
"Ko‘lam iqtisodi",
"Sunk effekt (ko‘pchilik hollarda va uzoq muddatda ham)"
],
"c": 0,
"w": "Learning by doing.",
"k": "th"
},
{
"t": 8,
"q": "TC = 500 + 6q + 0,02q². AC minimal bo‘ladigan q va minimal AC?",
"o": [
"q = 158,11; AC = 15,32",
"q = 158,11; AC = 12,32",
"q = 316,23; AC = 13,91",
"q = 79,06; AC = 13,91"
],
"c": 1,
"w": "AC = 500/q + 6 + 0,02q; dAC/dq = 0 → q = √(500/0,02) = 158,11; AC = 12,32 (MC = AC).",
"k": "pr"
},
{
"t": 8,
"q": "Q = K^0,4·L^0,6, w = 10, r = 20. Uzoq muddatli o‘rtacha xarajat (LRAC)?",
"o": [
"25,86",
"83,33",
"30",
"29,71"
],
"c": 0,
"w": "LRAC = (w/0,6)^0,6·(r/0,4)^0,4 = 16,67^0,6 · 50^0,4.",
"k": "pr"
},
{
"t": 8,
"q": "SRTC = 4K + Q²/K. K = 50 da qotgan. Q = 140 ishlab chiqarilsa, qisqa muddatli xarajat LRTC dan qancha ortiq (LRTC = 4Q)?",
"o": [
"592",
"16",
"560",
"32"
],
"c": 3,
"w": "SRTC = 200 + 19600/50 = 592; LRTC = 4·140 = 560; farq 32.",
"k": "pr"
},
{
"t": 8,
"q": "TC = 1000 + 4q + 0,01q². q = 200 da masshtab samarasi koeffitsienti S = AC/MC va xulosa?",
"o": [
"1,375; masshtab iqtisodsizligi",
"0,73; masshtab iqtisodi",
"1,375; masshtab iqtisodi",
"0,73; masshtab iqtisodsizligi"
],
"c": 2,
"w": "AC = 5 + 4 + 2 = 11; MC = 4 + 0,02·200 = 8; S = 1,375 > 1: uzoq muddatda AC kamayadi.",
"k": "pr"
},
{
"t": 8,
"q": "Har safar kumulyativ ishlab chiqarish ikki baravar oshganda birlik xarajati 20% kamayadi. 1-birlik 100 bo‘lsa, 8-birlik xarajati?",
"o": [
"51,2",
"60",
"40",
"64"
],
"c": 0,
"w": "8 = 2³ → 100·0,8³ = 51,2.",
"k": "pr"
},
{
"t": 8,
"q": "A va B ni birga ishlab chiqarish xarajati 500 + 2qa + 3qb, alohida 400 + 2qa va 300 + 3qb. Ko‘lam iqtisodi (tejam)?",
"o": [
"700",
"200",
"300",
"100"
],
"c": 1,
"w": "Alohida doimiy 700, birga 500 → tejam 200.",
"k": "pr"
},
{
"t": 9,
"q": "Mukammal raqobat firmasi qisqa muddatda zarar ko‘rib ham ishlashi mumkin, qachon?",
"o": [
"P < MC bo‘lganda (bozor sharoiti o‘zgarmagan holda)",
"P < AFC bo‘lganda",
"P < AVC bo‘lganda",
"P < ATC, lekin P ≥ AVC bo‘lganda"
],
"c": 3,
"w": "Zarar FC dan kam bo‘lsa ishlash afzal.",
"k": "th"
},
{
"t": 9,
"q": "Birlik soliq mukammal raqobat firmasining MC ni?",
"o": [
"Pastga siljitadi",
"Soliq miqdoricha yuqoriga siljitadi",
"Nolga tenglashtiradi (ko‘pchilik hollarda va uzoq muddatda ham)",
"O‘zgartirmaydi"
],
"c": 1,
"w": "MC′ = MC + t.",
"k": "th"
},
{
"t": 9,
"q": "Bozor narxi pasaysa, qisqa muddatli taklif chizig‘i bo‘ylab firma?",
"o": [
"Yopiladi doim",
"O‘zgartirmaydi",
"Hajmini kamaytiradi",
"Oshiradi (bozor sharoiti o‘zgarmagan holda)"
],
"c": 2,
"w": "P = MC.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobat firmasining yopilish nuqtasi qaysi egri chiziqning minimumi bilan belgilanadi?",
"o": [
"AVC",
"AFC",
"MC",
"ATC"
],
"c": 0,
"w": "P < min AVC → yopiladi.",
"k": "th"
},
{
"t": 9,
"q": "Firma P = MC bo‘lgan nuqtada MC kamayuvchi qismida bo‘lsa?",
"o": [
"Bu maksimum nuqta",
"Bu foydani maksimallashtirmaydi: MC o‘suvchi qismida bo‘lishi shart",
"Foyda nolga teng hamda narx darajasi bunga ta‘sir qilmaydi (boshqa sharoitlar teng bo‘lganda)",
"Yopiladi"
],
"c": 1,
"w": "Ikkinchi tartibli shart.",
"k": "th"
},
{
"t": 9,
"q": "Qisqa muddatli bozor taklifi qanday olinadi?",
"o": [
"Eng katta firma taklifi",
"Vertikal qo‘shib",
"O‘rtacha olib",
"Barcha firmalar taklifini gorizontal qo‘shib"
],
"c": 3,
"w": "Narx bo‘yicha miqdor yig‘indisi.",
"k": "th"
},
{
"t": 9,
"q": "Talab oshsa, qisqa muddatda mukammal raqobat firmasi?",
"o": [
"Zarar ko‘radi",
"Iqtisodiy foyda oladi",
"Foyda nol (ko‘pchilik hollarda va uzoq muddatda ham)",
"Yopiladi"
],
"c": 1,
"w": "P oshadi.",
"k": "th"
},
{
"t": 9,
"q": "Firmaning foyda maksimumi P = MC dan qaysi savolga javob beradi?",
"o": [
"Qanday narx belgilash kerak",
"Qancha ishlab chiqarish kerak",
"Qaysi texnologiya (bozor sharoiti o‘zgarmagan holda)",
"Qaysi bozor"
],
"c": 1,
"w": "Narx qabul qiluvchi hajm tanlaydi.",
"k": "th"
},
{
"t": 9,
"q": "Producer surplus (qisqa muddat) nimaga teng?",
"o": [
"TC − VC",
"P·Q",
"TR − VC",
"TR − TC"
],
"c": 2,
"w": "PS = foyda + FC.",
"k": "th"
},
{
"t": 9,
"q": "Firma P = ATC bo‘lgan nuqtada?",
"o": [
"Yopiladi",
"Zarar (ko‘pchilik hollarda va uzoq muddatda ham)",
"Iqtisodiy foyda nol",
"Foyda musbat"
],
"c": 2,
"w": "Break-even.",
"k": "th"
},
{
"t": 9,
"q": "Subsidiya (birlik) bilan firma hajmi?",
"o": [
"O‘zgarmaydi",
"Oshadi",
"Kamayadi",
"Nol"
],
"c": 1,
"w": "MC pasayadi.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobatda MR va narx farqi?",
"o": [
"MR = 0",
"MR < P",
"MR > P",
"Teng"
],
"c": 3,
"w": "Gorizontal talab.",
"k": "th"
},
{
"t": 9,
"q": "Doimiy xarajat o‘zgarsa qisqa muddatli optimal hajm?",
"o": [
"Kamayadi",
"Oshadi (boshqa sharoitlar teng bo‘lganda)",
"O‘zgarmaydi",
"Nol"
],
"c": 2,
"w": "Q* P = MC.",
"k": "th"
},
{
"t": 9,
"q": "Narx min AVC ga teng bo‘lsa firma?",
"o": [
"Ishlash va yopilish o‘rtasida befarq",
"Doim yopiladi",
"Doim ishlaydi",
"Foyda oladi"
],
"c": 0,
"w": "Zarar FC.",
"k": "th"
},
{
"t": 9,
"q": "TC = 200 + 10q + 0,5q², P = 50. Birlikka 4 so‘m soliq joriy qilindi. Optimal q va foyda?",
"o": [
"q = 36; foyda 592",
"q = 38; foyda 446",
"q = 40; foyda 440",
"q = 36; foyda 448"
],
"c": 3,
"w": "MC + t = P → 10 + q + 4 = 50 → q = 36; TR = 1 800; soliq 144; TC = 1 208; foyda 448.",
"k": "pr"
},
{
"t": 9,
"q": "40 ta bir xil firma, har birining TC = 100 + q², talab Q = 1500 − 10P. Qisqa muddatli muvozanatda har bir firma foydasi?",
"o": [
"1 250",
"425",
"525",
"625"
],
"c": 2,
"w": "Firma q = P/2; bozor 20P = 1500 − 10P → P = 50; q = 25; foyda 1 250 − (100 + 625) = 525.",
"k": "pr"
},
{
"t": 9,
"q": "VC = q³ − 9q² + 30q, FC = 50. Qisqa muddatli yopilish narxi?",
"o": [
"9,75",
"10,5",
"30",
"9"
],
"c": 0,
"w": "AVC = q² − 9q + 30 minimumi q = 4,5: 20,25 − 40,5 + 30 = 9,75.",
"k": "pr"
},
{
"t": 9,
"q": "MC = 10 + 0,5q. P = 30 da firma taklifining narx bo‘yicha elastikligi?",
"o": [
"0,75",
"2",
"1,5",
"0,5"
],
"c": 2,
"w": "q = 2P − 20 = 40; E = (dq/dP)·P/q = 2·30/40 = 1,5.",
"k": "pr"
},
{
"t": 9,
"q": "40 ta firma, har birining TC = 100 + q² (q = P/2). P = 50 da bozor ishlab chiqaruvchi ortiqcha foydasi (PS = TR − VC)?",
"o": [
"12 500",
"21 000",
"20 000",
"25 000"
],
"c": 3,
"w": "Har firma: TR = 1 250, VC = 625 → PS = 625; 40 firmada 25 000 (foyda 21 000 + FC 4 000).",
"k": "pr"
},
{
"t": 9,
"q": "TC = 200 + q², quvvat chegarasi q ≤ 15, P = 40. Optimal q va foyda?",
"o": [
"q = 20; foyda 0",
"q = 15; foyda 375",
"q = 20; foyda 200",
"q = 15; foyda 175"
],
"c": 3,
"w": "P = MC → q = 20 > 15, shuning uchun q = 15: TR = 600, TC = 425, foyda 175.",
"k": "pr"
},
{
"t": 10,
"q": "Doimiy xarajatli tarmoqda talab oshgandan keyin uzoq muddatda narx?",
"o": [
"Pasayib ketadi",
"O‘zgarmaydi",
"Oshib qoladi, chunki marginal tahlil buni taqozo qiladi",
"Dastlabki darajaga qaytadi"
],
"c": 3,
"w": "Kirish foydani yo‘qotadi.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda mukammal raqobat firmasi qaysi nuqtada ishlaydi?",
"o": [
"Foyda maksimal",
"LRAC dan yuqorida",
"LRAC minimumida: P = MC = LRAC",
"MC dan pastda, chunki marginal tahlil buni taqozo qiladi"
],
"c": 2,
"w": "Nol foyda.",
"k": "th"
},
{
"t": 10,
"q": "O‘suvchi xarajatli tarmoqda uzoq muddatli taklif?",
"o": [
"Vertikal (ko‘pchilik hollarda va uzoq muddatda ham)",
"Pastga",
"Yuqoriga qiyalikda",
"Gorizontal"
],
"c": 2,
"w": "Resurs narxi oshadi.",
"k": "th"
},
{
"t": 10,
"q": "Kirish to‘siqlari bo‘lmaganda iqtisodiy foyda uzoq muddatda?",
"o": [
"O‘zgarmaydi",
"Nolga intiladi",
"Manfiy bo‘ladi",
"Oshib boradi"
],
"c": 1,
"w": "Kirish.",
"k": "th"
},
{
"t": 10,
"q": "Firmalar soni uzoq muddatda qanday aniqlanadi?",
"o": [
"Tasodif (qisqa muddatda, resurslar o‘zgarmasa)",
"Davlat belgilaydi",
"Bozor hajmi / firma optimal hajmi",
"Foydaga qarab"
],
"c": 2,
"w": "N = Q/q*.",
"k": "th"
},
{
"t": 10,
"q": "Texnologiya yaxshilansa uzoq muddatda narx?",
"o": [
"Oshadi",
"Pasayadi",
"O‘zgarmaydi",
"Nol"
],
"c": 1,
"w": "Min LRAC pasayadi.",
"k": "th"
},
{
"t": 10,
"q": "Tarmoqdan chiqish qachon yuz beradi?",
"o": [
"Foyda nol",
"Foyda ko‘rilganda",
"Hech qachon",
"Zarar ko‘rilganda"
],
"c": 3,
"w": "P < ATC.",
"k": "th"
},
{
"t": 10,
"q": "LR muvozanatida P = MC nimani ta‘minlaydi?",
"o": [
"Tanqislik",
"Monopol foyda",
"Yuqori narx",
"Allokatsion samaradorlik"
],
"c": 3,
"w": "Narx marginal xarajat.",
"k": "th"
},
{
"t": 10,
"q": "Kamayuvchi xarajatli tarmoq LR taklifi?",
"o": [
"Pastga qiyalikda",
"Vertikal (bozor sharoiti o‘zgarmagan holda)",
"Yuqoriga",
"Gorizontal"
],
"c": 0,
"w": "Tashqi iqtisod.",
"k": "th"
},
{
"t": 10,
"q": "Bir martalik soliq barcha firmalarga solinsa, uzoq muddatda?",
"o": [
"Narx pasayadi",
"Firmalar soni oshadi hamda narx darajasi bunga ta‘sir qilmaydi",
"O‘zgarmaydi",
"Narx oshadi, firmalar soni kamayadi"
],
"c": 3,
"w": "LRAC min ko‘tariladi.",
"k": "th"
},
{
"t": 10,
"q": "Resurs egalari renta oladigan holat?",
"o": [
"O‘suvchi xarajatli tarmoq",
"Doimiy xarajatli",
"Kamayuvchi",
"Hech qaysi (boshqa sharoitlar teng bo‘lganda)"
],
"c": 0,
"w": "Cheklangan resurs.",
"k": "th"
},
{
"t": 10,
"q": "Iqtisodiy foyda nol bo‘lsa, buxgalteriya foydasi?",
"o": [
"Albatta nol, shu sababli tarmoqdagi tanlov o‘zgarmaydi",
"Doim nol",
"Manfiy",
"Musbat bo‘lishi mumkin (normal foyda)"
],
"c": 3,
"w": "Normal foyda yashirin xarajat.",
"k": "th"
},
{
"t": 10,
"q": "Talab pasaysa (doimiy xarajat) uzoq muddatda?",
"o": [
"O‘zgarmaydi",
"Narx pasayib qoladi (boshqa sharoitlar teng bo‘lganda)",
"Firmalar soni kamayadi, narx qaytadi",
"Firmalar ko‘payadi"
],
"c": 2,
"w": "Chiqish.",
"k": "th"
},
{
"t": 10,
"q": "Mukammal raqobat uzoq muddatda ishlab chiqarish samaradorligi?",
"o": [
"Narx yuqori",
"P = min ATC → minimal xarajatda ishlab chiqarish",
"Hajm cheksiz",
"Foyda maksimal (ko‘pchilik hollarda va uzoq muddatda ham)"
],
"c": 1,
"w": "Productive efficiency.",
"k": "th"
},
{
"t": 10,
"q": "TC = 900 + q², talab Q = 4200 − 40P. Har bir firmaga 700 lik bir martalik yillik to‘lov joriy etildi. Uzoq muddatli muvozanatda firmalar soni?",
"o": [
"60",
"40",
"30",
"25"
],
"c": 3,
"w": "FC = 1 600: q = 40, P = 80; Q = 4 200 − 3 200 = 1 000; n = 25.",
"k": "pr"
},
{
"t": 10,
"q": "O‘suvchi xarajatli tarmoq: LR taklif P = 20 + 0,01Q, talab P = 120 − 0,015Q. Taklif beruvchilarga birlik soliq 10 joriy etilsa, xaridor narxi va hajm?",
"o": [
"70; 3 600",
"60; 3 600",
"66; 4 000",
"66; 3 600"
],
"c": 3,
"w": "Taklif P = 30 + 0,01Q; 30 + 0,01Q = 120 − 0,015Q → Q = 3 600; xaridor narxi 120 − 54 = 66.",
"k": "pr"
},
{
"t": 10,
"q": "n = 60 firma, TC = 900 + q²; talab Q = 5600 − 40P ga ko‘tarildi. Qisqa muddatda har bir firma foydasi?",
"o": [
"700",
"3 200",
"350",
"2 500"
],
"c": 0,
"w": "Taklif 30P; 70P = 5 600 → P = 80; q = 40; foyda 3 200 − (900 + 1 600) = 700.",
"k": "pr"
},
{
"t": 10,
"q": "Tarmoqda TC = 900 + q² firmalar, Q = 4200 − 40P. Yangi texnologiya (TC = 400 + q²) joriy etildi. Uzoq muddatda firmalar soni?",
"o": [
"87",
"65",
"60",
"130"
],
"c": 3,
"w": "P = 2√400 = 40; q = 20; Q = 4 200 − 1 600 = 2 600; n = 130.",
"k": "pr"
},
{
"t": 10,
"q": "O‘suvchi xarajatli tarmoq: LR taklif P = 20 + 0,01Q, muvozanat Q = 4 000, P = 60. Resurs egalari oladigan renta?",
"o": [
"240 000",
"80 000",
"40 000",
"160 000"
],
"c": 1,
"w": "Renta = ½·(60 − 20)·4 000 = 80 000.",
"k": "pr"
},
{
"t": 10,
"q": "TC = 400 + q². Ish haqi oshib, marginal xarajat qiyaligi ikki baravar (TC = 400 + 2q²) bo‘ldi. Uzoq muddatli narx necha foizga oshadi?",
"o": [
"50%",
"41,42%",
"25%",
"100%"
],
"c": 1,
"w": "Eski P = 2√400 = 40; yangi P = 2√(400·2) = 56,57 → +41,4%.",
"k": "pr"
}
];
