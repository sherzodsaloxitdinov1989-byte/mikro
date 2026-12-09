// AVTOMATIK YARATILGAN (scripts/build-exam-mikro2.py). Mikroiqtisodiyot 2-oraliq nazorati savollar bazasi: 400 ta. Faqat serverda — javob kalitlari brauzerga yuborilmaydi.
export const BANK = [
{
"t": 1,
"q": "Iqtisodiy fanning asosiy muammosi nimadan kelib chiqadi?",
"o": [
"Cheksiz ehtiyojlar va cheklangan resurslar o‘rtasidagi ziddiyatdan",
"Davlat tartibga solishining yetarli emasligidan",
"Aholi daromadlari tengsizligining kuchayishidan",
"Pul muomalasi, kredit tizimi va narxlar darajasining umumiy beqarorligidan"
],
"c": 0,
"w": "Cheklanganlik (kamyoblik) — iqtisodiyotning asosiy muammosi: resurslar ehtiyojlarni to‘liq qondirishga yetmaydi.",
"k": "th"
},
{
"t": 1,
"q": "Muqobil xarajat (imkoniyat xarajati) nima?",
"o": [
"Voz kechilgan barcha muqobil variantlarning pul qiymatlari yig‘indisi",
"Tanlangan variantning boshqa variantlardan arzonligi",
"Tanlangan variant uchun voz kechilgan eng yaxshi muqobilning qiymati",
"Tanlov uchun to‘langan barcha pul xarajatlari yig‘indisi"
],
"c": 2,
"w": "Muqobil xarajat — faqat eng yaxshi voz kechilgan variant qiymati.",
"k": "th"
},
{
"t": 1,
"q": "Quyidagilardan qaysi biri pozitiv (ijobiy) iqtisodiy bayonot?",
"o": [
"Ishsizlik daromad tengsizligidan ko‘ra yomonroq muammo",
"Hukumat minimal ish haqini oshirishi kerak",
"Minimal ish haqini oshirish yoshlar bandligini 3% ga kamaytiradi",
"Soliqlar adolatli bo‘lishi uchun progressiv shkala bo‘yicha undirilgani ma‘qul"
],
"c": 2,
"w": "Pozitiv bayonot faktlar bilan tekshirib bo‘ladi (to‘g‘ri yoki noto‘g‘ri bo‘lishidan qat’i nazar); qolganlari qiymat hukmi.",
"k": "th"
},
{
"t": 1,
"q": "Ishlab chiqarish imkoniyatlari chizig‘i (PIC) tashqariga siljishining sababi?",
"o": [
"Iste‘mol tovarlariga talabning ortishi",
"Ishlab chiqarilayotgan tovarlar tarkibining o‘zgarishi",
"Resurslar miqdori yoki texnologiya darajasining oshishi",
"Narxlar umumiy darajasining pasayishi va inflyatsiyaning sekinlashuvi"
],
"c": 2,
"w": "PIC faqat resurslar yoki texnologiya o‘zgarganda siljiydi; tarkib o‘zgarishi chiziq bo‘ylab harakatdir.",
"k": "th"
},
{
"t": 1,
"q": "PIC dan ichkaridagi nuqta nimani bildiradi?",
"o": [
"Resurslar to‘liq ishlatilmayapti yoki samarasiz ishlatilmoqda",
"Muqobil xarajat nolga tengligi",
"Mavjud resurslar bilan erishib bo‘lmaydigan holat",
"Iqtisodiyot barcha resurslardan to‘liq foydalanib optimal tanlovga erishganligi"
],
"c": 0,
"w": "Chiziq ichidagi nuqta — ishsizlik yoki samarasizlik; chiziqdan tashqaridagi nuqta — erishib bo‘lmaydi.",
"k": "th"
},
{
"t": 1,
"q": "PIC ning botiq (o‘suvchi muqobil xarajatli) bo‘lishi sababi?",
"o": [
"Texnologiya vaqt o‘tishi bilan yomonlashadi",
"Resurslar turli tovarlarga bir xil darajada mos kelmaydi",
"Narxlar ishlab chiqarish hajmiga qarab doimiy o‘zgarib turadi",
"Ehtiyojlar tovarlar bo‘yicha o‘zgarib turadi"
],
"c": 1,
"w": "Resurslar ixtisoslashgan: bir tovar ko‘paytirilganda kam mos resurslar jalb etiladi.",
"k": "th"
},
{
"t": 1,
"q": "«Ceteris paribus» farazi nimani anglatadi?",
"o": [
"Hodisaning oldingi va keyingi holati taqqoslanmaydi",
"Faqat pul ko‘rinishidagi omillar hisobga olinadi",
"Barcha omillar bir vaqtda birgalikda o‘zgaradi",
"Boshqa omillar o‘zgarmas deb olinib, bitta omilning ta‘siri o‘rganiladi"
],
"c": 3,
"w": "Boshqa sharoitlar teng — sabab-oqibat bog‘lanishini ajratib o‘rganish usuli.",
"k": "th"
},
{
"t": 1,
"q": "Mikroiqtisodiyotning o‘rganish ob‘ekti qaysi?",
"o": [
"Alohida iste‘molchi, firma va bozorlardagi tanlov hamda narx belgilanishi",
"Yalpi talab, yalpi taklif va inflyatsiya darajasi",
"Davlat byudjeti va tashqi qarz ko‘rsatkichlari",
"Milliy daromad va ishsizlikning umumiy dinamikasi"
],
"c": 0,
"w": "Qolgan variantlar makroiqtisodiyot mavzulari.",
"k": "th"
},
{
"t": 1,
"q": "Marginal (chekli) tahlilda qaror qachon optimal?",
"o": [
"Umumiy foyda umumiy xarajatdan katta bo‘lganda",
"Marginal foyda marginal xarajatga tenglashganda",
"Marginal xarajat nolga yetganda",
"O‘rtacha foyda o‘rtacha xarajatga teng bo‘lganda"
],
"c": 1,
"w": "Faoliyat MB = MC bo‘lguncha kengaytiriladi.",
"k": "th"
},
{
"t": 1,
"q": "Sunk (qaytarilmas) xarajat haqida qaysi tasdiq to‘g‘ri?",
"o": [
"Qaror qabul qilishda eng muhim va birinchi o‘rindagi marginal xarajat hisoblanadi",
"Muqobil xarajatning boshqa nomi hisoblanadi",
"Faqat firmalarda mavjud, iste‘molchilarda bo‘lmaydi",
"Qaror qabul qilishda hisobga olinmaydi, chunki baribir qaytib kelmaydi"
],
"c": 3,
"w": "Sunk xarajat o‘tgan; kelgusi qarorlarga ta‘sir qilmasligi kerak.",
"k": "th"
},
{
"t": 1,
"q": "Mutlaq va taqqosiy ustunlik farqi qaysi javobda to‘g‘ri berilgan?",
"o": [
"Mutlaq — birlikka kam resurs sarfi; taqqosiy — kamroq muqobil xarajat",
"Ikkalasi bir xil tushuncha bo‘lib, faqat hisoblash birligi bilan farq qiladi",
"Mutlaq — kamroq muqobil xarajat; taqqosiy — kam resurs sarfi",
"Mutlaq — eksport bilan; taqqosiy — import bilan bog‘liq"
],
"c": 0,
"w": "Savdo foydasi taqqosiy ustunlikka tayanadi.",
"k": "th"
},
{
"t": 1,
"q": "Mamlakatlar o‘rtasida savdo foydali bo‘lishining asosiy sharti?",
"o": [
"Bir tomon barcha tovarlarda mutlaq ustunlikka ega bo‘lishi",
"Ikkala tomonda resurslar miqdori teng bo‘lishi",
"Tomonlarning muqobil xarajatlari farq qilishi",
"Tovar narxlari hukumat tomonidan tenglashtirilishi"
],
"c": 2,
"w": "Muqobil xarajatlar farqi ixtisoslashuv va savdodan umumiy yutuq beradi.",
"k": "th"
},
{
"t": 1,
"q": "Quyidagilardan qaysi biri ishlab chiqarish omiliga kirmaydi?",
"o": [
"Fabrika binosi, stanoklar va uskunalar",
"Yer va tabiiy resurslar",
"Pul mablag‘lari (moliyaviy kapital)",
"Tadbirkorlik qobiliyati"
],
"c": 2,
"w": "Pul o‘zi mahsulot yaratmaydi; ishlab chiqarish omili — real kapital.",
"k": "th"
},
{
"t": 1,
"q": "Tarkib xatosi (fallacy of composition) nima?",
"o": [
"Ikki voqea birga ro‘y bersa, birini ikkinchisining sababi deb bilish",
"Qism uchun to‘g‘ri narsani butun uchun ham to‘g‘ri deb hisoblash",
"Statistik o‘rtachani har bir kuzatuvga tatbiq etish",
"Butun uchun to‘g‘ri narsani har bir qism uchun to‘g‘ri deb hisoblash"
],
"c": 1,
"w": "Masalan, bir kishi tik turib yaxshi ko‘rsa, hamma tik tursa ham yaxshi ko‘radi deb o‘ylash.",
"k": "th"
},
{
"t": 1,
"q": "Post hoc xatosi nima?",
"o": [
"Qism haqidagi xulosani, tekshirmasdan, butun iqtisodiyotga mexanik ravishda o‘tkazish",
"Bog‘liqlikni umuman inkor etish",
"Sababni oqibatdan ajrata olmaslik oqibatida modelni rad etish",
"Voqea boshqasidan keyin ro‘y bergani uchun uni sabab deb hisoblash"
],
"c": 3,
"w": "Ketma-ketlik sababiyat emas.",
"k": "th"
},
{
"t": 1,
"q": "Iqtisodiy model nimaga xizmat qiladi?",
"o": [
"Real iqtisodiyotning barcha tafsilotlarini hech qanday soddalashtirishsiz to‘liq aks ettiradi",
"Qiymat hukmlarini isbotlash uchun ishlatiladi",
"Faqat o‘tgan davr statistikasini tartibga soladi",
"Murakkab voqelikni soddalashtirib, asosiy bog‘lanishlarni ajratib ko‘rsatadi"
],
"c": 3,
"w": "Model — ongli soddalashtirish.",
"k": "th"
},
{
"t": 1,
"q": "Iqtisodiyotda (Pareto) samaradorlik deganda nima tushuniladi?",
"o": [
"Hech kimning ahvolini yomonlashtirmay boshqasini yaxshilab bo‘lmaydigan taqsimot",
"Daromadlar hamma o‘rtasida teng taqsimlangan holat",
"Narxlar eng past darajaga tushgan holat",
"Ishlab chiqarish hajmi maksimal bo‘lgan holat"
],
"c": 0,
"w": "Pareto-samarali holatda yaxshilanish faqat kimningdir hisobiga bo‘ladi.",
"k": "th"
},
{
"t": 1,
"q": "«Tekin tushlik yo‘q» tamoyili nimani bildiradi?",
"o": [
"Har qanday tanlovning muqobil xarajati bor, hatto narx to‘lanmasa ham",
"Bozor har doim talab va taklifni tenglashtiradi",
"Davlat xizmatlari doim narxdan qimmat turadi",
"Resurslar bepul bo‘lsa, ehtiyojlar tez to‘yinadi"
],
"c": 0,
"w": "Bepul ko‘ringan narsaning ham muqobil xarajati bor (vaqt, resurs).",
"k": "th"
},
{
"t": 1,
"q": "Tadbirkorlik qobiliyati omilining daromadi qaysi?",
"o": [
"Ish haqi va mehnat bonuslari",
"Kredit foizi va aksiyalar dividendlari",
"Yer rentasi va ijara to‘lovi",
"Foyda (tadbirkorlik daromadi)"
],
"c": 3,
"w": "Mehnat — ish haqi, kapital — foiz, yer — renta, tadbirkorlik — foyda.",
"k": "th"
},
{
"t": 1,
"q": "Quyidagilardan qaysi biri normativ bayonot?",
"o": [
"Benzinga talab qisqa muddatda noelastik",
"Aholi jon boshiga benzin iste‘moli o‘tgan yili 3% kamaydi",
"Benzin narxining oshishi talabni kamaytirdi",
"Hukumat benzin narxini tartibga solishi kerak"
],
"c": 3,
"w": "«Kerak» so‘zli qiymat hukmi normativ bo‘ladi.",
"k": "th"
},
{
"t": 1,
"q": "Qaysi holatda resursning muqobil xarajati nolga teng bo‘lishi mumkin?",
"o": [
"Resurs to‘liq davlat mulki hisoblangan hollarda",
"Tovar iste‘molchilarga bepul tarqatilayotgan hollarda",
"Resurs boshqa hech qanday foydali maqsadda ishlatilishi mumkin bo‘lmaganda",
"Tovarning bozor narxi nolga teng bo‘lgan hollarda"
],
"c": 2,
"w": "Muqobil xarajat narxga emas, voz kechilgan eng yaxshi muqobilga bog‘liq.",
"k": "th"
},
{
"t": 1,
"q": "Qaysi hodisa mamlakat PIC ni chapga (ichkariga) siljitadi?",
"o": [
"Soliq stavkalarining pasayishi",
"Iste‘molchilar didining o‘zgarishi",
"Urush yoki ofat natijasida kapital va ishchi kuchining kamayishi",
"Eksport hajmining oshishi"
],
"c": 2,
"w": "PIC faqat resurslar va texnologiyaga bog‘liq.",
"k": "th"
},
{
"t": 1,
"q": "Mamlakat resurslarining ko‘pini kapital tovar ishlab chiqarishga yo‘naltirsa, uzoq muddatli ta‘sir?",
"o": [
"Iqtisodiy o‘sish tezlashadi: PIC kelajakda tashqariga siljiydi",
"PIC ichkariga siljiydi, chunki joriy davrda iste‘mol hajmi kamayadi",
"PIC o‘zgarmaydi, chunki resurslar bir xil",
"PIC chiziqli bo‘lib qoladi"
],
"c": 0,
"w": "Investitsiya kapital zaxirasini oshiradi va PIC ni kengaytiradi.",
"k": "th"
},
{
"t": 1,
"q": "Bozor tizimida «nima, qanday, kim uchun ishlab chiqarish» savollarini kim hal qiladi?",
"o": [
"Faqat an‘ana va urf-odatlar asosida",
"Markaziy reja organlari ko‘rsatma orqali",
"Davlat monopoliyasi buyruqlari orqali",
"Narxlar va erkin raqobat orqali iste‘molchilar va ishlab chiqaruvchilar"
],
"c": 3,
"w": "Bozor tizimida narxlar signal vazifasini bajaradi.",
"k": "th"
},
{
"t": 1,
"q": "Iqtisodiy renta nima?",
"o": [
"Taklifi mutlaq noelastik resurs egasi oladigan daromad",
"Ishchiga mehnati evaziga to‘lanadigan ish haqi va mukofot",
"Tadbirkor oladigan sof foyda",
"Kapitalga to‘lanadigan foiz daromadi"
],
"c": 0,
"w": "Taklif qat’iy bo‘lgan resurs (yer) egasi narx oshishidan renta oladi.",
"k": "th"
},
{
"t": 1,
"q": "Iste‘molchi rasionalligi haqidagi faraz nimani bildiradi?",
"o": [
"Cheklangan daromad doirasida o‘z foydaliligini maksimallashtirishga intiladi",
"Daromadining hammasini jamg‘aradi",
"Hamisha eng arzon tovarni tanlaydi",
"Boshqalarning tanloviga ergashadi"
],
"c": 0,
"w": "Rasional tanlov — maqsad (foydalilik) va cheklov (byudjet) orqali.",
"k": "th"
},
{
"t": 1,
"q": "«Bitta firma ishchilar sonini ko‘paytirdi» tahlili qaysi sohaga kiradi?",
"o": [
"Iqtisodiy tarix tahlili: o‘tgan davr voqealari",
"Normativ tahlil: ishchilar soni qancha bo‘lishi kerakligi",
"Makroiqtisodiy tahlil: yalpi bandlik darajasining o‘zgarishi",
"Mikroiqtisodiy tahlil: alohida iqtisodiy subyektning qarori"
],
"c": 3,
"w": "Alohida firma qarori — mikroiqtisodiyot.",
"k": "th"
},
{
"t": 1,
"q": "PIC to‘g‘ri chiziq bo‘lsa, bu nimani bildiradi?",
"o": [
"Resurslar faqat bitta tovarga mos",
"Texnologiya o‘zgarmaydi, lekin ishlab chiqarish uchun resurslar doim kamayib boradi",
"Muqobil xarajat doimiy: resurslar ikkala tovarga bir xil darajada mos",
"Muqobil xarajat ortib boradi"
],
"c": 2,
"w": "To‘g‘ri chiziqli PIC — doimiy muqobil xarajat (qiyalik o‘zgarmaydi).",
"k": "th"
},
{
"t": 1,
"q": "Bir ish kunida A mamlakat 6 t paxta yoki 18 t bug‘doy, B mamlakat 5 t paxta yoki 10 t bug‘doy yetishtira oladi (texnologiya chiziqli, resurslar to‘liq band). Paxta bo‘yicha taqqosiy ustunlik kimda va ikkala tomonga foydali savdo uchun 1 t paxtaning bug‘doydagi narxi qaysi oraliqda bo‘lishi kerak?",
"o": [
"A mamlakatda; 1 t paxta narxi 2 va 3 t bug‘doy oralig‘ida",
"B mamlakatda; 1 t paxta narxi 2 t bug‘doydan past bo‘lishi kerak",
"B mamlakatda; 1 t paxta narxi 2 va 3 t bug‘doy oralig‘ida",
"A mamlakatda; 1 t paxta narxi 3 t bug‘doydan yuqori bo‘lishi kerak"
],
"c": 2,
"w": "Muqobil xarajat: A da 1 paxta = 3 bug‘doy, B da 2. Muqobil xarajati kam mamlakat (B) ustun; savdo narxi ikkala muqobil xarajat orasida bo‘ladi.",
"k": "pr"
},
{
"t": 1,
"q": "Bir ish kunida A mamlakat 8 t paxta yoki 12 t bug‘doy, B mamlakat 9 t paxta yoki 27 t bug‘doy yetishtira oladi (texnologiya chiziqli, resurslar to‘liq band). Paxta bo‘yicha taqqosiy ustunlik kimda va ikkala tomonga foydali savdo uchun 1 t paxtaning bug‘doydagi narxi qaysi oraliqda bo‘lishi kerak?",
"o": [
"A mamlakatda; 1 t paxta narxi 1,5 t bug‘doydan past bo‘lishi kerak",
"B mamlakatda; 1 t paxta narxi 3 t bug‘doydan yuqori bo‘lishi kerak",
"A mamlakatda; 1 t paxta narxi 1,5 va 3 t bug‘doy oralig‘ida",
"B mamlakatda; 1 t paxta narxi 1,5 va 3 t bug‘doy oralig‘ida"
],
"c": 2,
"w": "Muqobil xarajat: A da 1 paxta = 1,5 bug‘doy, B da 3. Muqobil xarajati kam mamlakat (A) ustun; savdo narxi ikkala muqobil xarajat orasida bo‘ladi.",
"k": "pr"
},
{
"t": 1,
"q": "Bir ish kunida A mamlakat 10 t paxta yoki 40 t bug‘doy, B mamlakat 12 t paxta yoki 24 t bug‘doy yetishtira oladi (texnologiya chiziqli, resurslar to‘liq band). Paxta bo‘yicha taqqosiy ustunlik kimda va ikkala tomonga foydali savdo uchun 1 t paxtaning bug‘doydagi narxi qaysi oraliqda bo‘lishi kerak?",
"o": [
"A mamlakatda; 1 t paxta narxi 2 va 4 t bug‘doy oralig‘ida",
"B mamlakatda; 1 t paxta narxi 2 t bug‘doydan past bo‘lishi kerak",
"B mamlakatda; 1 t paxta narxi 2 va 4 t bug‘doy oralig‘ida",
"A mamlakatda; 1 t paxta narxi 4 t bug‘doydan yuqori bo‘lishi kerak"
],
"c": 2,
"w": "Muqobil xarajat: A da 1 paxta = 4 bug‘doy, B da 2. Muqobil xarajati kam mamlakat (B) ustun; savdo narxi ikkala muqobil xarajat orasida bo‘ladi.",
"k": "pr"
},
{
"t": 1,
"q": "Talaba bir yilda o‘qish uchun 14 mln, darsliklarga 3 mln so‘m sarflaydi. O‘qimaganda yiliga 36 mln so‘m maosh ishlay olardi. Yashash xarajatlari (12 mln so‘m) o‘qishdan qat’i nazar bir xil. Bir yillik o‘qishning iqtisodiy (muqobil) xarajati qancha?",
"o": [
"48 mln so‘m",
"65 mln so‘m",
"53 mln so‘m",
"17 mln so‘m"
],
"c": 2,
"w": "Iqtisodiy xarajat = oshkora xarajatlar (to‘lov + kitoblar) + imkoniyat xarajati (boy berilgan maosh). Baribir qilinadigan yashash xarajati hisobga olinmaydi.",
"k": "pr"
},
{
"t": 1,
"q": "Talaba bir yilda o‘qish uchun 9 mln, darsliklarga 2 mln so‘m sarflaydi. O‘qimaganda yiliga 24 mln so‘m maosh ishlay olardi. Yashash xarajatlari (10 mln so‘m) o‘qishdan qat’i nazar bir xil. Bir yillik o‘qishning iqtisodiy (muqobil) xarajati qancha?",
"o": [
"35 mln so‘m",
"45 mln so‘m",
"34 mln so‘m",
"11 mln so‘m"
],
"c": 0,
"w": "Iqtisodiy xarajat = oshkora xarajatlar (to‘lov + kitoblar) + imkoniyat xarajati (boy berilgan maosh). Baribir qilinadigan yashash xarajati hisobga olinmaydi.",
"k": "pr"
},
{
"t": 1,
"q": "Mamlakat ishlab chiqarish imkoniyatlari chizig‘ining nuqtalari (tank; traktor): (0; 100), (20; 95), (40; 80), (60; 55), (80; 20). Tank ishlab chiqarish 40 dan 60 gacha oshirilganda 1 qo‘shimcha tankning muqobil xarajati (traktorda) qancha?",
"o": [
"2",
"25",
"1,25",
"0,8"
],
"c": 2,
"w": "Muqobil xarajat = Δtraktor/Δtank = 25/20 = 1,25. PIChning botiq ekanligi sababli u oshib boradi.",
"k": "pr"
},
{
"t": 1,
"q": "Mamlakat ishlab chiqarish imkoniyatlari chizig‘ining nuqtalari (tank; traktor): (0; 120), (10; 118), (20; 110), (30; 96), (40; 72). Tank ishlab chiqarish 20 dan 40 gacha oshirilganda 1 qo‘shimcha tankning muqobil xarajati (traktorda) qancha?",
"o": [
"38",
"0,53",
"5,5",
"1,9"
],
"c": 3,
"w": "Muqobil xarajat = Δtraktor/Δtank = 38/20 = 1,9. PIChning botiq ekanligi sababli u oshib boradi.",
"k": "pr"
},
{
"t": 1,
"q": "Firmaning reklama hajmi q (mln so‘m) uchun marginal foyda MB = 120 − 4q, marginal xarajat MC = 30 + 2q. Marginal tahlil bo‘yicha optimal reklama hajmi qancha?",
"o": [
"15",
"22,5",
"20",
"45"
],
"c": 0,
"w": "Optimum: MB = MC → 120 − 4q = 30 + 2q → q = 90/6 = 15.",
"k": "pr"
},
{
"t": 1,
"q": "Firmaning reklama hajmi q (mln so‘m) uchun marginal foyda MB = 200 − 3q, marginal xarajat MC = 50 + 2q. Marginal tahlil bo‘yicha optimal reklama hajmi qancha?",
"o": [
"40",
"75",
"30",
"50"
],
"c": 2,
"w": "Optimum: MB = MC → 200 − 3q = 50 + 2q → q = 150/5 = 30.",
"k": "pr"
},
{
"t": 1,
"q": "Fermer yillik 500 mln so‘m tushum oldi, oshkora xarajati 320 mln so‘m. U o‘zining 200 mln so‘mlik mablag‘ini yillik 8% bilan bankka qo‘ya olardi va o‘z mehnatini boshqa joyda yiliga 60 mln so‘mga sota olardi. Iqtisodiy foyda qancha?",
"o": [
"120 mln so‘m",
"104 mln so‘m",
"164 mln so‘m",
"180 mln so‘m"
],
"c": 1,
"w": "Iqtisodiy foyda = 500 − 320 − 16 (kapitalning muqobil daromadi) − 60 (o‘z mehnati) = 104. Buxgalteriya foydasi 180.",
"k": "pr"
},
{
"t": 1,
"q": "Fermer yillik 800 mln so‘m tushum oldi, oshkora xarajati 540 mln so‘m. U o‘zining 300 mln so‘mlik mablag‘ini yillik 10% bilan bankka qo‘ya olardi va o‘z mehnatini boshqa joyda yiliga 90 mln so‘mga sota olardi. Iqtisodiy foyda qancha?",
"o": [
"140 mln so‘m",
"260 mln so‘m",
"170 mln so‘m",
"230 mln so‘m"
],
"c": 0,
"w": "Iqtisodiy foyda = 800 − 540 − 30 (kapitalning muqobil daromadi) − 90 (o‘z mehnati) = 140. Buxgalteriya foydasi 260.",
"k": "pr"
},
{
"t": 1,
"q": "Mamlakat PIChi 3X + 2Y = 120 ko‘rinishida (X, Y — ming dona). X = 16 ming ishlab chiqarilganda Y ning maksimal miqdori va 1 ta X ning muqobil xarajati qancha?",
"o": [
"Y = 24 ming; muqobil xarajat 0,67 Y",
"Y = 72 ming; muqobil xarajat 1,5 Y",
"Y = 36 ming; muqobil xarajat 1,5 Y",
"Y = 36 ming; muqobil xarajat 0,67 Y"
],
"c": 2,
"w": "2Y = 120 − 48 = 72 → Y = 36. Muqobil xarajat = 3/2 = 1,5 Y.",
"k": "pr"
},
{
"t": 2,
"q": "Talab qonunining mohiyati qaysi javobda to‘g‘ri berilgan?",
"o": [
"Narx oshsa, talab etilgan miqdor ham oshadi",
"Boshqa shartlar teng bo‘lganda narx oshsa, talab etilgan miqdor kamayadi",
"Narx o‘zgarsa ham talab miqdori o‘zgarmaydi",
"Boshqa shartlar teng bo‘lganda daromad oshsa, talab etilgan miqdor har doim kamayadi"
],
"c": 1,
"w": "Narx va talab etilgan miqdor teskari bog‘liq.",
"k": "th"
},
{
"t": 2,
"q": "Talab etilgan miqdorning o‘zgarishi va talabning o‘zgarishi farqi?",
"o": [
"Birinchisi — chiziqning siljishi (narx), ikkinchisi — chiziq bo‘ylab harakat (daromad)",
"Birinchisi — chiziq bo‘ylab harakat (narx), ikkinchisi — chiziqning siljishi (boshqa omil)",
"Ikkalasi ham faqat narx o‘zgarishidan yuzaga keladi va farqlanmaydi",
"Ikkalasi ham chiziqning parallel siljishini ifodalaydi va ularning farqi faqat o‘lchov birligida"
],
"c": 1,
"w": "Narx — harakat; narxdan boshqa omillar — siljish.",
"k": "th"
},
{
"t": 2,
"q": "Past sifatli (inferior) tovar uchun daromad oshganda talab qanday o‘zgaradi?",
"o": [
"O‘zgarmaydi, chunki narx unga ta‘sir qilmaydi",
"Kamayadi (talab chizig‘i chapga siljiydi)",
"Oshadi (talab chizig‘i o‘ngga siljiydi)",
"Narx pasayguncha o‘zgarmaydi"
],
"c": 1,
"w": "Inferior tovarda daromad elastikligi manfiy.",
"k": "th"
},
{
"t": 2,
"q": "Choy narxi oshdi. O‘rinbosar kofe bozoriga ta‘siri?",
"o": [
"Kofe talabi oshadi, muvozanat narx va miqdor ko‘tariladi",
"Kofe taklifi oshadi, muvozanat narx pasayadi",
"Kofe talabi kamayadi, muvozanat narx pasayadi",
"Kofe bozorida talab ham, taklif ham hech qanday o‘zgarmaydi"
],
"c": 0,
"w": "O‘rinbosar narxi oshsa, talab o‘ngga siljiydi.",
"k": "th"
},
{
"t": 2,
"q": "Benzin narxi oshganda avtomobillar bozoriga ta‘siri (to‘ldiruvchi tovar)?",
"o": [
"Avtomobillar taklifi kamayadi va narxi oshadi",
"Avtomobillarga talab kamayadi, talab chizig‘i chapga siljiydi",
"Avtomobillarga talab o‘zgarmaydi, faqat talab etilgan miqdor o‘zgaradi",
"Avtomobillarga talab oshadi, chunki benzin o‘rnini bosadi"
],
"c": 1,
"w": "To‘ldiruvchi tovar narxi oshsa, talab chapga siljiydi.",
"k": "th"
},
{
"t": 2,
"q": "Taklif chizig‘ini o‘ngga siljitadigan omil qaysi?",
"o": [
"Ishlab chiqarishda samaraliroq texnologiya joriy etilishi",
"Ishlab chiqaruvchilar sonining kamayishi",
"Resurs narxlarining oshishi",
"Ishlab chiqarilayotgan tovar narxining sezilarli darajada oshishi"
],
"c": 0,
"w": "Texnologiya xarajatni kamaytirib, taklifni oshiradi.",
"k": "th"
},
{
"t": 2,
"q": "Talab ham, taklif ham bir vaqtda oshsa, muvozanat miqdori va narxi?",
"o": [
"Miqdor ham, narx ham aniq oshadi",
"Miqdor aniq kamayadi; narx ham kamayadi",
"Miqdor o‘zgarmaydi; narx oshadi",
"Miqdor aniq oshadi; narxning o‘zgarishi siljishlar kuchiga bog‘liq"
],
"c": 3,
"w": "Miqdor har ikkala siljishda ham oshadi; narx noaniq.",
"k": "th"
},
{
"t": 2,
"q": "Narxning yuqori chegarasi muvozanatdan past belgilansa nima yuz beradi?",
"o": [
"Ortiqcha taklif yuzaga keladi va ombor zahiralari to‘planadi",
"Tanqislik yuzaga keladi va qora bozor paydo bo‘lishi mumkin",
"Tovar sifati yaxshilanadi, chunki raqobat kuchayadi",
"Sotuv hajmi muvozanatdagidan ko‘payadi"
],
"c": 1,
"w": "Past narxda Qd > Qs.",
"k": "th"
},
{
"t": 2,
"q": "Kafolatli minimal narx muvozanatdan yuqori bo‘lsa?",
"o": [
"Tanqislik yuzaga keladi; sotuv taklif bilan cheklanadi",
"Talab chizig‘i yuqoriga siljiydi",
"Muvozanat saqlanadi, faqat daromadlar sotuvchilardan xaridorlarga qayta taqsimlanadi",
"Ortiqcha taklif yuzaga keladi; sotuv talab bilan cheklanadi"
],
"c": 3,
"w": "Yuqori narxda Qs > Qd; sotuv Qd.",
"k": "th"
},
{
"t": 2,
"q": "Sotuvchilarga birlik soliq joriy etilsa, taklif chizig‘i qanday siljiydi?",
"o": [
"Soliq miqdoricha yuqoriga (chapga) siljiydi",
"Qiyaligi nolga tenglashadi",
"Talab chizig‘i bilan birga parallel siljiydi",
"Soliq miqdoricha pastga (o‘ngga) siljiydi"
],
"c": 0,
"w": "Soliq marginal xarajatni oshiradi.",
"k": "th"
},
{
"t": 2,
"q": "Soliqning yuridik va iqtisodiy yuki farqi?",
"o": [
"Ikkalasi doim bir xil tomonga tushadi",
"Soliqni kim to‘lashi bilan uni kim ko‘tarishi bir xil bo‘lmasligi mumkin",
"Iqtisodiy yuk davlat byudjetiga tushadi",
"Iqtisodiy yuk doim sotuvchiga, yuridik yuk esa doim xaridorga tushishi shart"
],
"c": 1,
"w": "Yukning taqsimlanishi elastiklikka bog‘liq.",
"k": "th"
},
{
"t": 2,
"q": "Iste‘molchi ortiqcha foydasi (CS) nima?",
"o": [
"Narx bilan marginal xarajat o‘rtasidagi farq",
"To‘lashga tayyor summa bilan haqiqatda to‘langan summa farqi",
"Iste‘molchi daromadi bilan xarajati farqi",
"Muvozanat narx bilan talabning maksimal narxi yig‘indisining yarmi"
],
"c": 1,
"w": "CS = talab chizig‘i ostida va narx ustida qolgan maydon.",
"k": "th"
},
{
"t": 2,
"q": "Ishlab chiqaruvchi ortiqcha foydasi (PS) nima?",
"o": [
"Haqiqiy narx bilan sotuvchining minimal qabul qiladigan narxi orasidagi farq",
"Talab chizig‘i ostidagi umumiy maydon",
"Tushum bilan umumiy xarajat farqi (buxgalteriya foydasi)",
"Marginal foyda bilan narx o‘rtasidagi farq"
],
"c": 0,
"w": "PS — narx ostida va taklif chizig‘i ustida qolgan maydon.",
"k": "th"
},
{
"t": 2,
"q": "Ijara narxini davlat belgilab qo‘ysa (past), uzoq muddatda nima yuz beradi?",
"o": [
"Taklif oshadi, chunki ijara arzonlashadi",
"Talab pasayadi va bozorda ortiqcha taklif paydo bo‘ladi",
"Uy-joy sifati va taklifi kamayadi, tanqislik kuchayadi",
"Narx o‘zi muvozanatga qaytadi"
],
"c": 2,
"w": "Past narx egalarni ta‘mirlash va yangi qurilishdan chalg‘itadi.",
"k": "th"
},
{
"t": 2,
"q": "Raqobatli mehnat bozorida minimal ish haqi muvozanatdan yuqori bo‘lsa?",
"o": [
"Bandlik ham, ish haqi ham oshadi",
"Muvozanat o‘zgarmaydi",
"Mehnat taklifi talabdan oshadi: ishsizlik paydo bo‘ladi",
"Mehnat talabi taklifdan oshadi: ishchi tanqisligi bo‘ladi"
],
"c": 2,
"w": "Narx pog‘onasi (floor).",
"k": "th"
},
{
"t": 2,
"q": "Talab chizig‘ining pastga qiyaligini qaysi ikki samara tushuntiradi?",
"o": [
"Masshtab samarasi hamda tajriba samarasi",
"Multiplikator samarasi hamda akselerator samarasi",
"Almashtirish samarasi hamda daromad samarasi",
"Inflyatsiya samarasi hamda kutish samarasi"
],
"c": 2,
"w": "Narx pasayganda tovar nisbatan arzonlashadi (SE) va haqiqiy daromad oshadi (IE).",
"k": "th"
},
{
"t": 2,
"q": "Kelgusida narx oshishi kutilsa, bugungi talab?",
"o": [
"O‘zgarmaydi",
"Kamayadi (chapga siljiydi)",
"Faqat talab etilgan miqdor oshadi, talab o‘zgarmaydi",
"Oshadi (talab chizig‘i o‘ngga siljiydi)"
],
"c": 3,
"w": "Kutilma — talab siljituvchi omil.",
"k": "th"
},
{
"t": 2,
"q": "Muvozanat narxdan yuqori narxda bozor qanday moslashadi?",
"o": [
"Talab chizig‘i pastga siljiydi",
"Bozor barqaror holatda qoladi, hech qanday siljish bo‘lmaydi",
"Ortiqcha taklif narxni pasaytiruvchi bosim yaratadi",
"Tanqislik narxni oshiruvchi bosim yaratadi"
],
"c": 2,
"w": "Qs > Qd → narx tushadi.",
"k": "th"
},
{
"t": 2,
"q": "Taklif chizig‘ining yuqoriga qiyaligi sababi?",
"o": [
"Iste‘molchilar yuqori narxlarda ham ko‘proq to‘lashga tayyor bo‘lishi",
"Davlat subsidiyalarining ko‘payishi",
"Texnologiyaning doimiy yaxshilanishi",
"Ishlab chiqarish ko‘paygan sari marginal xarajatlar o‘sib borishi"
],
"c": 3,
"w": "Ortib boruvchi MC taklif chizig‘ini belgilaydi.",
"k": "th"
},
{
"t": 2,
"q": "Birlik subsidiya ishlab chiqaruvchiga berilsa?",
"o": [
"Talab o‘ngga siljiydi; narx oshadi, miqdor kamayadi",
"Taklif chapga siljiydi; narx oshadi, miqdor kamayadi",
"Taklif o‘ngga siljiydi; narx pasayadi, miqdor oshadi",
"Muvozanat o‘zgarmaydi, faqat daromad qayta taqsimlanadi"
],
"c": 2,
"w": "Subsidiya xarajatni kamaytiradi.",
"k": "th"
},
{
"t": 2,
"q": "Muvozanatda umumiy farovonlik (CS + PS) haqida qaysi gap to‘g‘ri?",
"o": [
"Faqat sotuvchilar uchun maksimal bo‘ladi",
"Maksimal bo‘ladi; narxni cheklash sof yo‘qotish keltirib chiqaradi",
"Minimal bo‘ladi; cheklov farovonlikni oshiradi",
"Narx cheklovi ta‘siridan qat’i nazar, hech qanday o‘zgarmay qolaveradi"
],
"c": 1,
"w": "Bozor muvozanati samarali: har bir birlik qadri ≥ xarajati.",
"k": "th"
},
{
"t": 2,
"q": "Giffen tovarining talab chizig‘i qanday bo‘lishi mumkin?",
"o": [
"Hamisha pastga qiyalikda",
"Gorizontal",
"Vertikal",
"Yuqoriga qiyalikda: narx oshsa, talab etilgan miqdor oshadi"
],
"c": 3,
"w": "Giffen — daromad samarasi almashtirish samarasidan kuchli bo‘lgan past sifatli tovar.",
"k": "th"
},
{
"t": 2,
"q": "Talab chizig‘i vertikal bo‘lsa va taklif oshsa?",
"o": [
"Narx ham, miqdor ham oshadi",
"Narx o‘zgarmaydi, miqdor oshadi",
"Narx pasayadi, miqdor ham kamayadi",
"Narx pasayadi, miqdor o‘zgarmaydi"
],
"c": 3,
"w": "Talab mukammal noelastik.",
"k": "th"
},
{
"t": 2,
"q": "Talab kamayib, taklif oshsa, muvozanat narxi?",
"o": [
"Aniq oshadi; miqdor ham aniq kamayadi, ikkala siljish tufayli",
"Aniq pasayadi; miqdor aniq oshadi",
"Aniq pasayadi; miqdor siljishlar nisbatiga bog‘liq",
"O‘zgarmaydi; miqdor oshadi"
],
"c": 2,
"w": "Ikkala siljish ham narxni pasaytiradi.",
"k": "th"
},
{
"t": 2,
"q": "Tovar narxi pasayganda taklif etilgan miqdorning kamayishi nimani bildiradi?",
"o": [
"Taklif chizig‘ining chapga parallel siljishi",
"Talab chizig‘ining siljishi",
"Taklif chizig‘i bo‘ylab pastga harakat",
"Taklif chizig‘ining o‘ngga siljishi"
],
"c": 2,
"w": "Taklif etilgan miqdor — chiziq bo‘ylab harakat.",
"k": "th"
},
{
"t": 2,
"q": "Tanqislikda navbat bilan taqsimlash bozor narxi bilan taqsimlashdan nimasi bilan farq qiladi?",
"o": [
"Narx — to‘lashga tayyor va qodirlarga; navbat — vaqt xarajatiga qarab taqsimlaydi",
"Navbat sof yo‘qotishsiz taqsimlashni ta‘minlaydi",
"Navbat — eng ko‘p to‘lashga tayyorlarga; narx — vaqtga qarab",
"Ikkalasida ham taqsimot bir xil bo‘ladi"
],
"c": 0,
"w": "Navbat vaqtni sarflatadi, sof yo‘qotish keltiradi.",
"k": "th"
},
{
"t": 2,
"q": "Qaysi omil talab chizig‘ini siljitmaydi?",
"o": [
"Shu tovarning o‘z narxi o‘zgarishi",
"O‘rinbosar tovar narxining o‘zgarishi",
"Iste‘molchilar daromadining o‘zgarishi",
"Iste‘molchilar didining o‘zgarishi"
],
"c": 0,
"w": "O‘z narxi — chiziq bo‘ylab harakat.",
"k": "th"
},
{
"t": 2,
"q": "Bozor muvozanati barqaror hisoblanishi uchun?",
"o": [
"Talab va taklif chiziqlari parallel bo‘lishi kerak",
"Talab elastikligi taklif elastikligidan katta bo‘lishi kerak",
"Chetga chiqishda bozor kuchlari uni qayta tiklashi kerak",
"Narx davlat tomonidan belgilanishi kerak"
],
"c": 2,
"w": "Barqarorlik — muvozanatga qaytish tendensiyasi.",
"k": "th"
},
{
"t": 2,
"q": "Bozor talabi Qd = 240 − 4P, taklifi Qs = −60 + 6P. Muvozanat narxi va hajmini toping.",
"o": [
"P = 30; Q = 120",
"P = 30; Q = 180",
"P = 24; Q = 144",
"P = 18; Q = 168"
],
"c": 0,
"w": "Qd = Qs: 240 − 4P = −60 + 6P → P = 300/10 = 30; Q = 120.",
"k": "pr"
},
{
"t": 2,
"q": "Bozor talabi Qd = 500 − 5P, taklifi Qs = −100 + 10P. Muvozanat narxi va hajmini toping.",
"o": [
"P = 26,67; Q = 366,67",
"P = 33,33; Q = 333,33",
"P = 40; Q = 400",
"P = 40; Q = 300"
],
"c": 3,
"w": "Qd = Qs: 500 − 5P = −100 + 10P → P = 600/15 = 40; Q = 300.",
"k": "pr"
},
{
"t": 2,
"q": "Bozor talabi Qd = 900 − 12P, taklifi Qs = −300 + 8P. Muvozanat narxi va hajmini toping.",
"o": [
"P = 45; Q = 360",
"P = 60; Q = 480",
"P = 30; Q = 540",
"P = 60; Q = 180"
],
"c": 3,
"w": "Qd = Qs: 900 − 12P = −300 + 8P → P = 1200/20 = 60; Q = 180.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 240 − 4P, Qs = −60 + 6P. Hukumat narxning yuqori chegarasini 20 so‘mda belgiladi. Tanqislik va real sotiladigan hajm qancha?",
"o": [
"tanqislik 100; sotuv 160",
"tanqislik 160; sotuv 60",
"tanqislik 60; sotuv 120",
"tanqislik 100; sotuv 60"
],
"c": 3,
"w": "Narx muvozanatdan past: Qd = 160, Qs = 60. Tanqislik = 100. Sotuv qisqa tomon — taklif bilan cheklanadi: 60.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 900 − 12P, Qs = −300 + 8P. Davlat kafolatli (quyi) narxni 70 so‘mda belgiladi. Ortiqcha taklif va real sotiladigan hajm qancha?",
"o": [
"ortiqcha 60; sotuv 60",
"ortiqcha 260; sotuv 200",
"ortiqcha 200; sotuv 60",
"ortiqcha 200; sotuv 260"
],
"c": 2,
"w": "Narx muvozanatdan yuqori: Qd = 60, Qs = 260; ortiqcha 200. Sotuv talab bilan cheklanadi: 60.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 240 − 4P, Qs = −60 + 6P. Sotuvchilardan har bir birlik uchun 5 so‘m soliq olinadi. Soliq tushumi va xaridor to‘laydigan narxning oshishi (birlik uchun) qancha?",
"o": [
"tushum 600; xaridor narxi 3 so‘mga oshadi",
"tushum 540; xaridor narxi 3 so‘mga oshadi",
"tushum 540; xaridor narxi 5 so‘mga oshadi",
"tushum 540; xaridor narxi 2 so‘mga oshadi"
],
"c": 1,
"w": "Yangi muvozanat: xaridor narxi 33 (oldin 30), Q = 108. Tushum = 5×108 = 540. Soliq yukining xaridorga tushgan ulushi 3.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 500 − 5P, Qs = −100 + 10P. Sotuvchilardan har bir birlik uchun 6 so‘m soliq olinadi. Soliq tushumi va xaridor to‘laydigan narxning oshishi (birlik uchun) qancha?",
"o": [
"tushum 1 800; xaridor narxi 4 so‘mga oshadi",
"tushum 1 680; xaridor narxi 2 so‘mga oshadi",
"tushum 1 680; xaridor narxi 6 so‘mga oshadi",
"tushum 1 680; xaridor narxi 4 so‘mga oshadi"
],
"c": 3,
"w": "Yangi muvozanat: xaridor narxi 44 (oldin 40), Q = 280. Tushum = 6×280 = 1 680. Soliq yukining xaridorga tushgan ulushi 4.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 900 − 12P, Qs = −300 + 8P. Sotuvchilardan har bir birlik uchun 10 so‘m soliq olinadi. Soliq tushumi va xaridor to‘laydigan narxning oshishi (birlik uchun) qancha?",
"o": [
"tushum 1 320; xaridor narxi 6 so‘mga oshadi",
"tushum 1 320; xaridor narxi 4 so‘mga oshadi",
"tushum 1 800; xaridor narxi 4 so‘mga oshadi",
"tushum 1 320; xaridor narxi 10 so‘mga oshadi"
],
"c": 1,
"w": "Yangi muvozanat: xaridor narxi 64 (oldin 60), Q = 132. Tushum = 10×132 = 1 320. Soliq yukining xaridorga tushgan ulushi 4.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 240 − 4P, Qs = −60 + 6P. Sotuvchilarga birlik uchun 5 so‘m soliq joriy etildi. Soliqdan kelib chiqqan sof yo‘qotish (DWL) qancha?",
"o": [
"60",
"30",
"540",
"300"
],
"c": 1,
"w": "DWL = ½·t·(Q0 − Q1) = ½·5·(120 − 108) = 30.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 500 − 5P, Qs = −100 + 10P. Sotuvchilarga birlik uchun 6 so‘m soliq joriy etildi. Soliqdan kelib chiqqan sof yo‘qotish (DWL) qancha?",
"o": [
"120",
"60",
"900",
"1 680"
],
"c": 1,
"w": "DWL = ½·t·(Q0 − Q1) = ½·6·(300 − 280) = 60.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 240 − 4P, Qs = −60 + 6P. Muvozanatda iste‘molchi va ishlab chiqaruvchi ortiqcha foydasining yig‘indisi (umumiy farovonlik) qancha?",
"o": [
"6 000",
"3 000",
"1 800",
"1 200"
],
"c": 1,
"w": "CS = ½(60 − 30)·120 = 1 800; PS = ½(30 − 10)·120 = 1 200. Yig‘indi 3 000.",
"k": "pr"
},
{
"t": 2,
"q": "Qd = 900 − 12P, Qs = −300 + 8P. Muvozanatda iste‘molchi va ishlab chiqaruvchi ortiqcha foydasining yig‘indisi (umumiy farovonlik) qancha?",
"o": [
"3 375",
"1 350",
"2 025",
"6 750"
],
"c": 0,
"w": "CS = ½(75 − 60)·180 = 1 350; PS = ½(60 − 37,5)·180 = 2 025. Yig‘indi 3 375.",
"k": "pr"
},
{
"t": 3,
"q": "Talab elastik (|E| > 1) bo‘lsa, narx pasayganda tushum qanday o‘zgaradi?",
"o": [
"O‘zgarmaydi, chunki elastiklik birdan katta",
"Oshadi, chunki miqdor foizi narx foizidan ko‘p o‘zgaradi",
"Faqat xarajatlarga bog‘liq bo‘lib, uni oldindan aniqlab bo‘lmaydi",
"Kamayadi, chunki miqdor deyarli o‘zgarmaydi"
],
"c": 1,
"w": "|E| > 1 da narx va tushum teskari yo‘nalishda.",
"k": "th"
},
{
"t": 3,
"q": "Mukammal noelastik talab chizig‘i qanday?",
"o": [
"Gorizontal: miqdor har qanday narxda cheksiz o‘zgaradi",
"45 gradusli to‘g‘ri chiziq: elastiklik birga teng",
"Vertikal: narx o‘zgarsa ham miqdor o‘zgarmaydi",
"Giperbola: elastiklik hamma nuqtada birga teng"
],
"c": 2,
"w": "E = 0 — vertikal chiziq.",
"k": "th"
},
{
"t": 3,
"q": "To‘g‘ri chiziqli talab chizig‘ining yuqori qismida (narx baland) elastiklik qanday?",
"o": [
"|E| = 1 hamma nuqtada",
"|E| = 0 hamma nuqtada",
"|E| < 1 (noelastik)",
"|E| > 1 (elastik)"
],
"c": 3,
"w": "E = bP/Q: yuqori narxda P/Q katta.",
"k": "th"
},
{
"t": 3,
"q": "Talab elastikligini oshiradigan omil qaysi?",
"o": [
"O‘rinbosar tovarlar ko‘pligi va uzoqroq vaqt oralig‘i",
"Tovarning zaruriyligi",
"Tovar narxining iste‘molchi daromadidagi juda kichik ulushi",
"Qisqa vaqt oralig‘i"
],
"c": 0,
"w": "O‘rinbosarlar ko‘p va vaqt uzoq bo‘lsa, iste‘molchi moslasha oladi.",
"k": "th"
},
{
"t": 3,
"q": "Elastiklik koeffitsienti nima uchun foizli o‘zgarishlar orqali aniqlanadi?",
"o": [
"Chiziq qiyaligini aniq ko‘rsatish uchun",
"O‘lchov birliklaridan mustaqil, solishtirsa bo‘ladigan ko‘rsatkich olish uchun",
"Foizli o‘zgarish doim kattaroq natija beradi",
"Davlat statistikasi foizda yuritilgani uchun"
],
"c": 1,
"w": "Qiyalik birlikka bog‘liq; elastiklik bog‘liq emas.",
"k": "th"
},
{
"t": 3,
"q": "|E| = 1 bo‘lgan narx nuqtasida tushum?",
"o": [
"Minimal bo‘ladi",
"Maksimal bo‘ladi",
"Faqat narx pasayganda o‘sadi",
"Nolga teng bo‘ladi"
],
"c": 1,
"w": "Elastik va noelastik qismlar chegarasida TR maksimum.",
"k": "th"
},
{
"t": 3,
"q": "Noelastik talabli tovarga narx oshirilsa tushum nima bo‘ladi?",
"o": [
"Tushum o‘zgarmaydi: ikki ta‘sir tenglashadi",
"Tushum kamayadi: miqdor narxdan ancha ko‘p foizga kamayadi",
"Tushum oshadi: miqdor narxga nisbatan kam foizga kamayadi",
"Tushum nolga tushadi: talab yo‘qoladi"
],
"c": 2,
"w": "|E| < 1 da narx va tushum bir yo‘nalishda.",
"k": "th"
},
{
"t": 3,
"q": "Bumper hosil «paradoksi» nimadan kelib chiqadi?",
"o": [
"Talab elastik: narx tushishi hisobiga tushum oshadi",
"Taklif mukammal elastik bo‘lgani uchun",
"Davlat doim hosilni sotib olgani uchun",
"Qishloq xo‘jaligi mahsulotiga talab noelastik: narx keskin tushib, tushum kamayadi"
],
"c": 3,
"w": "Taklif ortsa narx keskin tushadi, miqdor kam oshadi.",
"k": "th"
},
{
"t": 3,
"q": "Kesishgan elastiklik manfiy bo‘lsa, tovarlar qanday bo‘ladi?",
"o": [
"O‘rinbosar (substitut) tovarlar",
"Past sifatli (inferior) tovarlar",
"To‘ldiruvchi (komplement) tovarlar",
"Mustaqil (bog‘liq bo‘lmagan) tovarlar"
],
"c": 2,
"w": "X narxi oshib, Y miqdori kamaysa — to‘ldiruvchi.",
"k": "th"
},
{
"t": 3,
"q": "Daromad bo‘yicha elastiklik 0 < E < 1 bo‘lgan tovar qaysi?",
"o": [
"Giffen tovari (narx oshsa talab oshadi)",
"Past sifatli tovar (daromad oshsa talab kamayadi)",
"Hashamatli tovar (daromaddan tez o‘sadi)",
"Zaruriy normal tovar (daromaddan sekin o‘sadi)"
],
"c": 3,
"w": "E_M < 1 — zaruriy tovarlar.",
"k": "th"
},
{
"t": 3,
"q": "Taklif elastikligi uzoq muddatda qisqa muddatdagiga nisbatan?",
"o": [
"Bir xil, vaqtga bog‘liq emas",
"Kichikroq, chunki omillar qotib qoladi",
"Nolga teng, chunki doimiy xarajatlar uzoq muddatda ham o‘zgarmaydi",
"Kattaroq, chunki firmalar resurslarni moslashtirishga ulguradi"
],
"c": 3,
"w": "Vaqt oshgan sari taklif elastikligi oshadi.",
"k": "th"
},
{
"t": 3,
"q": "Soliq yukining katta qismini qaysi tomon ko‘taradi?",
"o": [
"Doim yuridik to‘lovchi",
"Doim iste‘molchi",
"Nisbatan elastik tomon",
"Nisbatan noelastik tomon (talab yoki taklif)"
],
"c": 3,
"w": "Noelastik tomon moslasha olmaydi.",
"k": "th"
},
{
"t": 3,
"q": "Taklif mukammal elastik bo‘lsa va sotuvchilarga soliq solinsa?",
"o": [
"Soliq yuki to‘liq iste‘molchiga tushadi",
"Soliq tushumi nolga teng, yuk esa davlatga tushadi",
"Yuk teng taqsimlanadi",
"Soliq yuki to‘liq sotuvchiga tushadi"
],
"c": 0,
"w": "Es → ∞: iste‘molchi ulushi Es/(Es+|Ed|) → 1.",
"k": "th"
},
{
"t": 3,
"q": "Narx 5% oshib, miqdor 2% kamaydi. Talab qanday?",
"o": [
"Mukammal elastik (|E| = ∞)",
"Noelastik (|E| = 0,4)",
"Birlik elastik (|E| = 1)",
"Elastik (|E| = 2,5)"
],
"c": 1,
"w": "E = 2/5 = 0,4.",
"k": "th"
},
{
"t": 3,
"q": "PQ = const (teng yonli giperbola) talab chizig‘ining xossasi?",
"o": [
"Talab mukammal noelastik",
"Tushum narx oshgan sari ortadi",
"Elastiklik pastga tushgan sari ortadi",
"Har nuqtada |E| = 1, tushum doimiy"
],
"c": 3,
"w": "TR = PQ = const → |E| = 1.",
"k": "th"
},
{
"t": 3,
"q": "Kesishgan elastiklik nolga teng bo‘lsa?",
"o": [
"Tovarlar mukammal o‘rinbosar",
"Ikkala tovar ham past sifatli",
"Tovarlar mukammal to‘ldiruvchi",
"Tovarlar bir-biriga bog‘liq emas, narx o‘zgarishi ta‘sir qilmaydi"
],
"c": 3,
"w": "Mustaqil tovarlar.",
"k": "th"
},
{
"t": 3,
"q": "Sigaret kabi qaramlik tug‘diruvchi tovar talabi haqida?",
"o": [
"Narxga sezgirligi past: qisqa muddatda talab noelastik",
"Talab birlik elastik",
"Narxga sezgirligi yuqori: narx oshsa talab keskin kamayadi",
"Talab mukammal elastik"
],
"c": 0,
"w": "Qaramlik talabni noelastik qiladi.",
"k": "th"
},
{
"t": 3,
"q": "Elastik talabli firma tushumini oshirish uchun narxni qanday o‘zgartirishi kerak?",
"o": [
"Avval oshirib, keyin keskin pasaytirishi kerak",
"Pasaytirishi kerak: miqdor foizi narx foizidan ko‘proq oshadi",
"O‘zgartirmasligi kerak: tushum narx va elastiklikka bog‘liq emas",
"Oshirishi kerak: sotuv deyarli o‘zgarmaydi"
],
"c": 1,
"w": "Elastik talabda TR narx pasayganda o‘sadi.",
"k": "th"
},
{
"t": 3,
"q": "Talab chizig‘ining qiyaligi va elastiklik farqi?",
"o": [
"Qiyalik o‘lchov birliklariga bog‘liq; elastiklik foizli va nuqtadan nuqtaga o‘zgaradi",
"Ikkalasi bir xil ko‘rsatkich",
"Elastiklik doimiy, qiyalik o‘zgaradi",
"Qiyalik foizda, elastiklik mutlaq birlikda o‘lchanadi"
],
"c": 0,
"w": "To‘g‘ri chiziqda qiyalik doimiy, elastiklik o‘zgaruvchan.",
"k": "th"
},
{
"t": 3,
"q": "O‘rta nuqta (arc) usuli nima uchun qo‘llaniladi?",
"o": [
"Faqat taklif uchun mos kelgani uchun",
"A dan B ga va B dan A ga o‘tishda bir xil natija berishi uchun",
"Narx va miqdorni bir xil o‘lchov birligida ifodalab olish uchun",
"Natija har doim 1 ga teng chiqishi uchun"
],
"c": 1,
"w": "O‘rtacha qiymatlar bazasi simmetrik natija beradi.",
"k": "th"
},
{
"t": 3,
"q": "Daromad bo‘yicha elastiklik manfiy bo‘lsa?",
"o": [
"Tovar past sifatli (inferior)",
"Tovar o‘rinbosar",
"Tovar Veblen (nufuz) tovari hisoblanadi",
"Tovar hashamatli"
],
"c": 0,
"w": "E_M < 0 — daromad oshsa talab kamayadi.",
"k": "th"
},
{
"t": 3,
"q": "Taklif mukammal noelastik (vertikal) bo‘lib, talab oshsa?",
"o": [
"Narx ham, miqdor ham oshadi",
"Narx o‘zgarmaydi, miqdor oshadi",
"Narx pasayadi, miqdor oshadi",
"Narx oshadi, miqdor o‘zgarmaydi"
],
"c": 3,
"w": "Miqdor qat’iy, narx talab bilan belgilanadi.",
"k": "th"
},
{
"t": 3,
"q": "Narxi daromadning kichik ulushini tashkil etadigan tovar (tuz, gugurt) uchun talab?",
"o": [
"Doim elastik bo‘ladi",
"Noelastik bo‘lishi mumkin emas",
"Mukammal elastik bo‘ladi",
"Noelastik bo‘lishi mumkin: narx o‘zgarishi byudjetda sezilmaydi"
],
"c": 3,
"w": "Byudjet ulushi kichik → sezgirlik past.",
"k": "th"
},
{
"t": 3,
"q": "Narx 10% oshganda sotuv A tovarda 4%, B da 10%, C da 25% kamaydi. Qaysi xulosa to‘g‘ri?",
"o": [
"A va C noelastik, B elastik",
"C elastik, B birlik elastik, A noelastik",
"A elastik, B birlik elastik, C noelastik",
"Hammasi elastik, chunki miqdor kamaygan"
],
"c": 1,
"w": "|E| = 0,4; 1; 2,5.",
"k": "th"
},
{
"t": 3,
"q": "Benzinga talab elastikligi uzoq muddatda qisqa muddatdagiga nisbatan?",
"o": [
"Yuqoriroq, chunki iste‘molchilar tejamkor avtomobilga o‘tishga ulguradi",
"Teng, chunki zaruriy tovar",
"Nolga teng, chunki taklif noelastik",
"Pastroq, chunki odatlar o‘zgarmaydi"
],
"c": 0,
"w": "Uzoq muddatda moslashish ko‘proq.",
"k": "th"
},
{
"t": 3,
"q": "Soliq stavkasi o‘sishi bilan soliq tushumi qanday o‘zgaradi (Laffer)?",
"o": [
"Stavka oshgan sari doim oshadi",
"Stavkaga bog‘liq emas",
"Stavka oshgan sari doim kamayadi",
"Dastlab oshadi, keyin maksimumdan so‘ng stavka oshganda tushum kamayadi"
],
"c": 3,
"w": "Yuqori stavka bazani qisqartiradi.",
"k": "th"
},
{
"t": 3,
"q": "Kartel qisqa muddatda ishlab chiqarishni cheklab tushumini oshirishi uchun talab qanday bo‘lishi kerak?",
"o": [
"Noelastik: narx o‘sishi miqdor kamayishidan ustun bo‘lishi kerak",
"Elastiklik ahamiyatsiz: ishlab chiqarishni kamaytirish tushumni doim oshiradi",
"Elastik: miqdor kamayishi narx oshishidan ustun bo‘lishi kerak",
"Mukammal elastik bo‘lishi kerak"
],
"c": 0,
"w": "Noelastik talabda taklifni cheklash tushumni oshiradi.",
"k": "th"
},
{
"t": 3,
"q": "Mukammal elastik talab nimani bildiradi?",
"o": [
"Narx har qanday o‘zgarganda ham talab etilgan miqdor o‘zgarmaydi",
"Narx o‘zgarishi miqdorga ta‘sir qilmaydi",
"Narx va miqdor teskari proporsional",
"Narx biroz oshsa, talab etilgan miqdor nolga tushadi"
],
"c": 3,
"w": "E = ∞ — gorizontal chiziq.",
"k": "th"
},
{
"t": 3,
"q": "Narx 10 dan 14 so‘mga oshganda talab miqdori 120 dan 80 gacha kamaydi. O‘rta nuqta (arc) formulasi bo‘yicha talab elastikligi moduli qancha?",
"o": [
"0,83",
"1,75",
"1,2",
"10"
],
"c": 2,
"w": "E = [ΔQ/Qo‘rt]/[ΔP/Po‘rt] = [40/100]/[4/12] = 1,2.",
"k": "pr"
},
{
"t": 3,
"q": "Narx 50 dan 70 so‘mga oshganda talab miqdori 100 dan 60 gacha kamaydi. O‘rta nuqta (arc) formulasi bo‘yicha talab elastikligi moduli qancha?",
"o": [
"2",
"1",
"2,33",
"1,5"
],
"c": 3,
"w": "E = [ΔQ/Qo‘rt]/[ΔP/Po‘rt] = [40/80]/[20/60] = 1,5.",
"k": "pr"
},
{
"t": 3,
"q": "Talab Qd = 240 − 4P. P = 40 nuqtadagi talab elastikligi moduli va tushumni oshirish uchun narx siyosati qanday bo‘lishi kerak?",
"o": [
"|E| = 0,5; narxni oshirish tushumni oshiradi",
"|E| = 2; narxni oshirish tushumni oshiradi",
"|E| = 0,5; narxni pasaytirish tushumni oshiradi",
"|E| = 2; narxni pasaytirish tushumni oshiradi"
],
"c": 3,
"w": "Q = 80; |E| = bP/Q = 4·40/80 = 2 > 1 → talab elastik, narx pasaysa tushum o‘sadi.",
"k": "pr"
},
{
"t": 3,
"q": "Talab Qd = 500 − 5P. P = 60 nuqtadagi talab elastikligi moduli va tushumni oshirish uchun narx siyosati qanday bo‘lishi kerak?",
"o": [
"|E| = 1,5; narxni oshirish tushumni oshiradi",
"|E| = 0,67; narxni pasaytirish tushumni oshiradi",
"|E| = 1,5; narxni pasaytirish tushumni oshiradi",
"|E| = 0,67; narxni oshirish tushumni oshiradi"
],
"c": 2,
"w": "Q = 200; |E| = bP/Q = 5·60/200 = 1,5 > 1 → talab elastik, narx pasaysa tushum o‘sadi.",
"k": "pr"
},
{
"t": 3,
"q": "Talabning narx bo‘yicha elastikligi modul bo‘yicha 1,6. Narx oshsa (5% ga), sotuvchining tushumi qanday o‘zgaradi (taxminiy hisob)?",
"o": [
"taxminan 13% oshadi",
"taxminan 13% kamayadi",
"taxminan 3% kamayadi",
"taxminan 3% oshadi"
],
"c": 2,
"w": "ΔQ% ≈ −8%; ΔTR% ≈ ΔP% + ΔQ% = 5 -8 = −3%.",
"k": "pr"
},
{
"t": 3,
"q": "Talabning narx bo‘yicha elastikligi modul bo‘yicha 0,6. Narx tushsa (10% ga), sotuvchining tushumi qanday o‘zgaradi (taxminiy hisob)?",
"o": [
"taxminan 4% kamayadi",
"taxminan 4% oshadi",
"taxminan 16% kamayadi",
"taxminan 16% oshadi"
],
"c": 0,
"w": "ΔQ% ≈ 6%; ΔTR% ≈ ΔP% + ΔQ% = -10 +6 = −4%.",
"k": "pr"
},
{
"t": 3,
"q": "X tovar narxi 10% oshganda Y tovarga talab miqdori 15% oshdi. Kesishgan elastiklik koeffitsienti va tovarlar turi?",
"o": [
"−1,5; to‘ldiruvchi",
"1,5; o‘rinbosar",
"1,5; to‘ldiruvchi",
"−1,5; o‘rinbosar"
],
"c": 1,
"w": "E_xy = %ΔQy/%ΔPx = 15/10 = 1,5; ishorasi musbat → o‘rinbosar.",
"k": "pr"
},
{
"t": 3,
"q": "X tovar narxi 20% oshganda Y tovarga talab miqdori 8% kamaydi. Kesishgan elastiklik koeffitsienti va tovarlar turi?",
"o": [
"−0,4; to‘ldiruvchi",
"−0,4; o‘rinbosar",
"0,4; to‘ldiruvchi",
"0,4; o‘rinbosar"
],
"c": 0,
"w": "E_xy = %ΔQy/%ΔPx = -8/20 = −0,4; ishorasi manfiy → to‘ldiruvchi.",
"k": "pr"
},
{
"t": 3,
"q": "Daromad 20% oshganda tovarga talab 30% oshdi. Daromad bo‘yicha elastiklik va tovar turi?",
"o": [
"1,5; yuqori sifatli (hashamatli) tovar",
"1,5; zaruriy tovar",
"0,67; hashamatli tovar",
"0,67; past sifatli tovar"
],
"c": 0,
"w": "E_M = 30/20 = 1,5 > 1 → talab daromaddan tezroq o‘sadi: hashamatli tovar.",
"k": "pr"
},
{
"t": 3,
"q": "Soliq yuki taqsimlanishi: taklif elastikligi 1,5, talab elastikligi moduli 0,5. Soliq yukining qancha qismini iste‘molchi ko‘taradi?",
"o": [
"33%",
"75%",
"25%",
"50%"
],
"c": 1,
"w": "Iste‘molchi ulushi = Es/(Es+|Ed|) = 1,5/(1,5+0,5) = 75%: talab noelastik bo‘lgani uchun yuk asosan iste‘molchida.",
"k": "pr"
},
{
"t": 3,
"q": "Talab Qd = 240 − 4P. Sotuvchi tushumini maksimallashtiradigan narx va maksimal tushum qancha?",
"o": [
"P = 15; TR = 2700",
"P = 30; TR = 3600",
"P = 30; TR = 7200",
"P = 60; TR = 3600"
],
"c": 1,
"w": "TR = P(240 − 4P), dTR/dP = 240 − 8P = 0 → P = 30; Q = 120; TR = 3600 (|E| = 1).",
"k": "pr"
},
{
"t": 3,
"q": "Narx 8 dan 12 so‘mga oshganda taklif miqdori 70 dan 130 gacha oshdi. Taklif elastikligi (o‘rta nuqta usuli)?",
"o": [
"1,2",
"1,5",
"0,67",
"2,14"
],
"c": 1,
"w": "Es = (60/100)/(4/10) = 1,5.",
"k": "pr"
},
{
"t": 4,
"q": "Chekli (marginal) foydalilik qonuni nimani ifodalaydi?",
"o": [
"Qo‘shimcha birlik foydaliligi hamisha oshib boradi",
"Umumiy foydalilik iste‘mol ko‘payishi bilan doim kamayadi",
"Chekli foydalilik narxga teng bo‘lib qoladi",
"Tovar iste‘moli ko‘paygan sari qo‘shimcha birlikdan olinadigan foydalilik kamayadi"
],
"c": 3,
"w": "MU kamayishi — iste‘mol to‘yinishi.",
"k": "th"
},
{
"t": 4,
"q": "Umumiy foydalilik (TU) maksimal bo‘ladigan nuqtada?",
"o": [
"MU manfiy bo‘lib, TU o‘sadi",
"MU maksimal",
"AU nolga teng",
"MU nolga teng"
],
"c": 3,
"w": "TU maksimumida qo‘shimcha birlik foyda bermaydi.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchi muvozanati (kardinal yondashuv) sharti?",
"o": [
"MUx·Px = MUy·Py",
"Px = Py va MUx = MUy",
"MUx/Px = MUy/Py va byudjet to‘liq sarflanadi",
"MUx = MUy bo‘lishi va byudjet to‘liq sarflanishi"
],
"c": 2,
"w": "Har bir so‘mga to‘g‘ri keladigan MU tenglashadi.",
"k": "th"
},
{
"t": 4,
"q": "MUx/Px > MUy/Py bo‘lsa, iste‘molchi nima qilishi kerak?",
"o": [
"Y ni ko‘paytirib, X ni kamaytirishi kerak",
"Ikkala tovarni teng ko‘paytirishi kerak",
"Daromadini jamg‘arishi kerak",
"X ni ko‘paytirib, Y ni kamaytirishi kerak"
],
"c": 3,
"w": "Har so‘mga ko‘proq foyda X dan.",
"k": "th"
},
{
"t": 4,
"q": "Befarqlik chizig‘ining xossasi qaysi javobda to‘g‘ri?",
"o": [
"Yuqoriga qiyalikda va koordinata boshiga botiq bo‘lib, o‘zaro kesishishi shart",
"Pastga qiyalikda va koordinata boshiga qavariq bo‘lib, o‘zaro kesishmaydi",
"Boshqa befarqlik chiziqlarini kesib o‘tishi mumkin",
"Doim to‘g‘ri chiziq ko‘rinishida bo‘ladi"
],
"c": 1,
"w": "Tranzitivlik va to‘yinmaslik shartlari kesishmaslikni beradi.",
"k": "th"
},
{
"t": 4,
"q": "MRS_xy nimani ko‘rsatadi?",
"o": [
"X va Y narxlari nisbati",
"Byudjet chizig‘ining uzunligi",
"X va Y daromad elastikliklari nisbati",
"Bir xil foydalilik saqlanganda 1 birlik X uchun voz kechiladigan Y miqdori"
],
"c": 3,
"w": "MRS = MUx/MUy = −dY/dX.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchi optimumi (ichki yechim) shartini ifodalang.",
"o": [
"MRS_xy = Py/Px bo‘lmog‘i shart",
"Befarqlik chizig‘i byudjet chizig‘ini kesadi",
"MRS_xy = Px/Py, ya‘ni befarqlik chizig‘i byudjet chizig‘iga urinadi",
"MRS_xy = 1"
],
"c": 2,
"w": "Urinish nuqtasida qiyaliklar teng.",
"k": "th"
},
{
"t": 4,
"q": "Byudjet chizig‘ining qiyaligi nimaga teng?",
"o": [
"−Py/Px",
"−M/Px",
"−Px/Py",
"Px·Py"
],
"c": 2,
"w": "Y = M/Py − (Px/Py)X.",
"k": "th"
},
{
"t": 4,
"q": "Daromad (M) oshib narxlar o‘zgarmasa, byudjet chizig‘i?",
"o": [
"O‘zgarmaydi",
"Parallel ichkariga siljiydi",
"Parallel ravishda tashqariga siljiydi",
"Qiyaligi o‘zgarib, bir nuqta atrofida aylanadi"
],
"c": 2,
"w": "Qiyalik Px/Py o‘zgarmaydi.",
"k": "th"
},
{
"t": 4,
"q": "Faqat Px pasaysa byudjet chizig‘i qanday o‘zgaradi?",
"o": [
"Parallel tashqariga siljiydi",
"X o‘qidagi kesishma o‘zgarmaydi, Y o‘qidagisi uzayadi (aylanadi)",
"Y o‘qidagi kesishma o‘zgarmaydi, X o‘qidagisi uzayadi (aylanadi)",
"O‘zgarmaydi"
],
"c": 2,
"w": "X kesishmasi M/Px oshadi.",
"k": "th"
},
{
"t": 4,
"q": "Mukammal o‘rinbosar tovarlar uchun befarqlik chiziqlari?",
"o": [
"To‘g‘ri chiziq (MRS doimiy)",
"Gorizontal chiziq",
"Giperbola shaklli (MRS kamayuvchi)",
"L-shaklli"
],
"c": 0,
"w": "MRS = const.",
"k": "th"
},
{
"t": 4,
"q": "Mukammal to‘ldiruvchi tovarlar uchun befarqlik chiziqlari?",
"o": [
"Vertikal chiziq",
"To‘g‘ri chiziq: optimum har doim burchakda",
"Giperbola",
"L-shaklli: optimum burchak nuqtada"
],
"c": 3,
"w": "Tovarlar qat’iy nisbatda iste‘mol qilinadi.",
"k": "th"
},
{
"t": 4,
"q": "Burchak yechim (corner solution) qachon yuz beradi?",
"o": [
"Optimumda iste‘molchi tovarlardan birini umuman sotib olmaganda",
"Daromad nolga teng bo‘lganda",
"Befarqlik chizig‘i byudjet chizig‘ini ikki nuqtada kesib o‘tganda",
"MRS = Px/Py bajarilganda"
],
"c": 0,
"w": "Burchakda MRS ≠ Px/Py bo‘lishi mumkin.",
"k": "th"
},
{
"t": 4,
"q": "Daromad–iste‘mol chizig‘i (ICC) nimani ko‘rsatadi?",
"o": [
"Daromad o‘zgarganda optimal savatning o‘zgarishini",
"Narx va daromad nisbatini",
"Narx o‘zgarganda optimal savatning o‘zgarishini",
"Foydalilik darajasi va narx o‘rtasidagi bog‘liqlikni"
],
"c": 0,
"w": "ICC — daromad o‘zgarishi bilan optimumlar chizig‘i.",
"k": "th"
},
{
"t": 4,
"q": "Narx–iste‘mol chizig‘i (PCC) dan nima hosil qilinadi?",
"o": [
"Ishlab chiqarish imkoniyatlari chizig‘i",
"Individual talab chizig‘i",
"Taklif chizig‘i",
"Engel egri chizig‘i"
],
"c": 1,
"w": "PCC nuqtalaridan narx–miqdor juftliklari talabni beradi.",
"k": "th"
},
{
"t": 4,
"q": "Suv–olmos paradoksi qanday hal qilinadi?",
"o": [
"Narx umumiy emas, chekli foydalilikka bog‘liq: suv ko‘p, MU past",
"Narxni faqat ishlab chiqarish xarajati belgilaydi",
"Suvga talab elastik",
"Olmos suvdan ko‘ra ancha ko‘proq umumiy foydalilik va qulaylik beradi"
],
"c": 0,
"w": "Narx marginal foydalilikka tayanadi.",
"k": "th"
},
{
"t": 4,
"q": "Qaysi aksioma befarqlik chiziqlarining kesishmasligini ta‘minlaydi?",
"o": [
"Tranzitivlik (o‘tuvchanlik)",
"Bozor raqobati",
"To‘liqlik",
"Bir xil daromad darajasi talabi"
],
"c": 0,
"w": "A ≻ B va B ≻ C bo‘lsa, A ≻ C.",
"k": "th"
},
{
"t": 4,
"q": "To‘yinmaslik (monotonlik) farazi?",
"o": [
"Foydalilik doim bir xil",
"Ko‘proq tovar kamidan ko‘ra afzal ko‘riladi",
"Iste‘molchi to‘yinganda tovar sotib olmaydi",
"Ko‘proq tovar har doim foydalilikni kamaytiradi"
],
"c": 1,
"w": "Yuqoriroq befarqlik chizig‘i — afzalroq.",
"k": "th"
},
{
"t": 4,
"q": "Pul shaklidagi kompensatsiya (naqd) va natura shaklida (kupon) berilgan yordam taqqoslansa?",
"o": [
"Naqd pul foydalilikni doim kamaytiradi",
"Naqd pul kamida kuponchalik foydalilik beradi, chunki tanlov kengroq",
"Ikkalasi har qanday vaziyatda aynan teng",
"Kupon doim naqd pulga nisbatan ko‘proq foydalilik beradi, chunki u maqsadli"
],
"c": 1,
"w": "Naqd pul byudjet to‘plamini kengroq qoldiradi.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchiga bir xil tushum keltiruvchi soliqlardan qaysi biri foydalilikni ko‘proq kamaytiradi?",
"o": [
"Ikkalasi bir xil kamaytiradi",
"Alohida tovarga solingan aksiz (narx tanloviga buzadi)",
"Bir martalik daromad solig‘i (lump-sum)",
"Soliqlar iste‘molchining foydaliligiga hech qanday ta‘sir qilmaydi"
],
"c": 1,
"w": "Aksiz almashtirish samarasini keltiradi.",
"k": "th"
},
{
"t": 4,
"q": "Ochiqlangan afzallik (revealed preference) nazariyasiga ko‘ra?",
"o": [
"Afzalliklar tasodifiy",
"Tanlangan savat har doim eng arzon savat",
"Iste‘molchi afzalligi so‘rovnoma bilan aniqlanadi",
"Tanlangan savat tanlanmagan, lekin imkoniyat doirasidagi savatdan afzal ko‘riladi"
],
"c": 3,
"w": "Real tanlov afzallikni ochib beradi.",
"k": "th"
},
{
"t": 4,
"q": "Lagranj ko‘paytuvchi iqtisodiy ma‘noda nimani bildiradi?",
"o": [
"Foydalilik darajasi",
"Marginal almashtirish normasi",
"Narxlar nisbati",
"Daromadning chekli foydaliligi (qo‘shimcha 1 so‘mning foydasi)"
],
"c": 3,
"w": "λ = MUx/Px = MUy/Py.",
"k": "th"
},
{
"t": 4,
"q": "Mukammal to‘ldiruvchi tovarlarda Px ning pasayishi nimaga olib keladi?",
"o": [
"Y iste‘moli kamayadi",
"Ikkala tovar iste‘moli oshadi (nisbat saqlanadi)",
"Hech narsa o‘zgarmaydi",
"Faqat X iste‘moli oshadi"
],
"c": 1,
"w": "Almashtirish samarasi nolga teng.",
"k": "th"
},
{
"t": 4,
"q": "Kobb–Duglas U = x^a y^(1−a) uchun x tovarga sarflanadigan daromad ulushi?",
"o": [
"Daromadga teskari bog‘liq bo‘lib, narxga qarab o‘zgaradi",
"a ga teng va narxlarga bog‘liq emas",
"Px/Py ga teng",
"1 − a ga teng"
],
"c": 1,
"w": "Px·x = aM.",
"k": "th"
},
{
"t": 4,
"q": "Befarqlik chizig‘ining koordinata boshiga qavariqligi nimani bildiradi?",
"o": [
"MRS nolga teng",
"MRS oshuvchi",
"MRS kamayuvchi: bir tovar ko‘paygan sari uni almashtirish qimmatroq",
"MRS doimiy"
],
"c": 2,
"w": "Kamayuvchi MRS — qavariq chiziq.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchi tanlovida daromadning ikki baravar oshishi va barcha narxlarning ikki baravar oshishi qanday ta‘sir qiladi?",
"o": [
"Byudjet to‘plami ikki baravar kengayib, tanlov ikki baravar oshadi",
"Optimal savat ikki baravar oshadi",
"Byudjet to‘plami o‘zgarmaydi, optimal tanlov o‘zgarmaydi",
"Foydalilik ikki baravar oshadi"
],
"c": 2,
"w": "Talab nol darajali bir jinsli: pul illyuziyasi yo‘q.",
"k": "th"
},
{
"t": 4,
"q": "Optimumda emas: MRS_xy = 2, Px/Py = 1. Iste‘molchi qanday harakat qilishi kerak?",
"o": [
"Tanlovini o‘zgartirmasligi kerak, chunki MRS musbat",
"X ni ko‘paytirib, Y ni kamaytirishi kerak: 1 X uchun 2 Y berishga tayyor, bozor esa 1 Y so‘raydi",
"Ikkala tovarni ham kamaytirib, jamg‘arishi kerak",
"Y ni ko‘paytirib, X ni kamaytirishi kerak"
],
"c": 1,
"w": "MRS > Px/Py: X ning subyektiv qadri bozor narxidan yuqori.",
"k": "th"
},
{
"t": 4,
"q": "Befarqlik chiziqlari xaritasida yuqoriroq joylashgan chiziq nimani bildiradi?",
"o": [
"Kattaroq byudjet chizig‘ini",
"Yuqoriroq foydalilik darajasini (to‘yinmaslikka ko‘ra afzalroq savatlar)",
"Pastroq foydalilik darajasini",
"Yuqoriroq narxlar darajasini"
],
"c": 1,
"w": "Koordinata boshidan uzoqroq chiziq — katta foydalilik.",
"k": "th"
},
{
"t": 4,
"q": "Iste‘molchi foydaliligi U = x^0,4·y^0,6, daromadi M = 600, Px = 8, Py = 10. Optimal savatni toping.",
"o": [
"x = 45, y = 24",
"x = 75, y = 60",
"x = 30, y = 36",
"x = 37,5, y = 30"
],
"c": 2,
"w": "Kobb–Duglas: x = aM/Px = 0,4·600/8 = 30; y = (1−a)M/Py = 36.",
"k": "pr"
},
{
"t": 4,
"q": "Iste‘molchi foydaliligi U = x^0,25·y^0,75, daromadi M = 480, Px = 6, Py = 4. Optimal savatni toping.",
"o": [
"x = 80, y = 120",
"x = 60, y = 30",
"x = 20, y = 90",
"x = 40, y = 60"
],
"c": 2,
"w": "Kobb–Duglas: x = aM/Px = 0,25·480/6 = 20; y = (1−a)M/Py = 90.",
"k": "pr"
},
{
"t": 4,
"q": "U = x·y, M = 240, Px = 4, Py = 6. Optimal tanlovdagi umumiy foydalilik (U) qancha?",
"o": [
"2 400",
"1 200",
"600",
"50"
],
"c": 2,
"w": "x = 30, y = 20, U = 600.",
"k": "pr"
},
{
"t": 4,
"q": "U = x·y, M = 360, Px = 3, Py = 12. Optimal tanlovdagi umumiy foydalilik (U) qancha?",
"o": [
"900",
"75",
"1 800",
"3 600"
],
"c": 0,
"w": "x = 60, y = 15, U = 900.",
"k": "pr"
},
{
"t": 4,
"q": "U = x²y, M = 300, Px = 5, Py = 10. Optimal nuqtada x = 40 bo‘lsa, y miqdori va MRS_xy qancha?",
"o": [
"y = 10; MRS = 2",
"y = 30; MRS = 0,5",
"y = 15; MRS = 2",
"y = 10; MRS = 0,5"
],
"c": 3,
"w": "Optimumda MRS = Px/Py = 0,5; y = (butun daromadning mos ulushi)/Py = 10.",
"k": "pr"
},
{
"t": 4,
"q": "U = xy², M = 240, Px = 4, Py = 8. Optimal nuqtada x = 20 bo‘lsa, y miqdori va MRS_xy qancha?",
"o": [
"y = 20; MRS = 0,5",
"y = 30; MRS = 0,5",
"y = 20; MRS = 2",
"y = 15; MRS = 2"
],
"c": 0,
"w": "Optimumda MRS = Px/Py = 0,5; y = (butun daromadning mos ulushi)/Py = 20.",
"k": "pr"
},
{
"t": 4,
"q": "Daromad M = 600, Px = 20, Py = 30. Px 25% ga arzonlashdi. Yangi budjet chizig‘ining x va y o‘qlaridagi kesishmalari?",
"o": [
"x: 40; y: 20 (o‘zgarmaydi)",
"x: 30; y: 26,67",
"x: 40; y: 26,67",
"x: 50; y: 20"
],
"c": 0,
"w": "Px = 15 → x-kesishma 600/15 = 40; y-kesishma 600/30 = 20 (Py o‘zgarmagan).",
"k": "pr"
},
{
"t": 4,
"q": "Iste‘molchining i-birlikdagi marginal foydaliligi: MUx = [40, 32, 26, 20, 14], MUy = [30, 24, 18, 12, 6] (1,2,3,... birliklar uchun). Px = 4, Py = 3, M = 14. Foydalilikni maksimallashtiradigan savat qaysi?",
"o": [
"x = 5, y = 0",
"x = 2, y = 2",
"x = 3, y = 1",
"x = 0, y = 5"
],
"c": 1,
"w": "Har bir qo‘shimcha so‘mga MU/P ni solishtirib, byudjet (14) to‘lguncha eng yuqori MU/P li birliklar olinadi → x = 2, y = 2 (jami foydalilik 126).",
"k": "pr"
},
{
"t": 4,
"q": "Iste‘molchining i-birlikdagi marginal foydaliligi: MUx = [60, 44, 30, 18, 8], MUy = [50, 36, 24, 14, 6] (1,2,3,... birliklar uchun). Px = 5, Py = 4, M = 22. Foydalilikni maksimallashtiradigan savat qaysi?",
"o": [
"x = 3, y = 1",
"x = 2, y = 3",
"x = 0, y = 5",
"x = 5, y = 0"
],
"c": 1,
"w": "Har bir qo‘shimcha so‘mga MU/P ni solishtirib, byudjet (22) to‘lguncha eng yuqori MU/P li birliklar olinadi → x = 2, y = 3 (jami foydalilik 214).",
"k": "pr"
},
{
"t": 4,
"q": "U = 2x + 3y (mukammal o‘rinbosarlar), Px = 4, Py = 5, M = 100. Optimal tanlov?",
"o": [
"x = 0, y = 20",
"x = 12,5, y = 10",
"x = 25, y = 0",
"x = 10, y = 12"
],
"c": 0,
"w": "MUx/Px = 2/4 = 0,5; MUy/Py = 3/5 = 0,6 → y arzonroq foydali: burchak yechim, butun daromad y ga: 100/5 = 20.",
"k": "pr"
},
{
"t": 4,
"q": "U = min(x; 2y) (mukammal to‘ldiruvchilar), Px = 3, Py = 6, M = 120. Optimal savat?",
"o": [
"x = 40, y = 20",
"x = 10, y = 20",
"x = 20, y = 10",
"x = 24, y = 8"
],
"c": 2,
"w": "Optimumda x = 2y. Byudjet: 3x + 6y = 120 dan x = 20, y = 10.",
"k": "pr"
},
{
"t": 4,
"q": "U = min(2x; y) (mukammal to‘ldiruvchilar), Px = 5, Py = 2, M = 180. Optimal savat?",
"o": [
"x = 18, y = 36",
"x = 40, y = 20",
"x = 20, y = 40",
"x = 30, y = 15"
],
"c": 2,
"w": "Optimumda y = 2x. Byudjet: 5x + 2y = 180 dan x = 20, y = 40.",
"k": "pr"
},
{
"t": 5,
"q": "Narx pasayganda almashtirish samarasi talab etilgan miqdorga qanday ta‘sir qiladi?",
"o": [
"Ta‘sir qilmaydi",
"Normal tovarda kamaytiradi",
"Har doim oshiradi (normal va past sifatli tovarlar uchun)",
"Past sifatli tovarda kamaytiradi"
],
"c": 2,
"w": "SE doimo narx bilan teskari yo‘nalishda.",
"k": "th"
},
{
"t": 5,
"q": "Narx pasayganda normal tovar uchun daromad samarasi?",
"o": [
"Talabni oshiradi (real daromad ortadi)",
"Talabni kamaytiradi",
"Talabga hech qanday ta‘sir qilmaydi (real daromad o‘zgarmaydi)",
"Nolga teng"
],
"c": 0,
"w": "Normal tovar: real daromad oshsa, iste‘mol oshadi.",
"k": "th"
},
{
"t": 5,
"q": "Past sifatli tovar uchun narx pasayganda umumiy samara?",
"o": [
"SE kamaytiradi, IE oshiradi",
"Ikkalasi ham kamaytiradi",
"Ikkalasi ham oshiradi",
"SE oshiradi, IE kamaytiradi; umumiy samara SE va IE nisbatiga bog‘liq"
],
"c": 3,
"w": "Inferior tovarda IE teskari ishorali.",
"k": "th"
},
{
"t": 5,
"q": "Giffen tovari uchun qaysi shart bajariladi?",
"o": [
"O‘rinbosarlari yo‘q tovar",
"Normal tovar va SE IE dan kuchli",
"Past sifatli tovar va daromad samarasi almashtirish samarasidan kuchli",
"Hashamatli tovar"
],
"c": 2,
"w": "Faqat shu holda narx oshsa talab oshadi.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy bo‘yicha almashtirish samarasi hisoblanganda kompensatsiyalangan daromad?",
"o": [
"Eski savat yangi narxlarda aynan sotib olinadigan daromad",
"Eski foydalilik saqlanadigan daromad",
"Yangi savat eski narxlarda aynan sotib olinadigan daromad miqdori",
"Doimiy nominal daromad"
],
"c": 0,
"w": "M' = P1·x0 + Py·y0.",
"k": "th"
},
{
"t": 5,
"q": "Xiks bo‘yicha almashtirish samarasida nima doimiy ushlab turiladi?",
"o": [
"Nominal daromad",
"Sotib olish qobiliyati (eski savatni olish imkoniyati)",
"Narxlar nisbati",
"Haqiqiy daromad (foydalilik darajasi)"
],
"c": 3,
"w": "Hicks — foydalilik darajasi.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy tenglamasi qanday ifodalanadi?",
"o": [
"Umumiy samara = SE − IE",
"Umumiy samara = IE",
"Umumiy samara = almashtirish samarasi + daromad samarasi",
"Umumiy samara = SE · IE"
],
"c": 2,
"w": "∂x/∂P = ∂xh/∂P − x·∂x/∂M.",
"k": "th"
},
{
"t": 5,
"q": "Kompensatsiyalangan (Xiks) talab egri chizig‘i oddiy talabga nisbatan?",
"o": [
"Yuqoriga qiyalik bo‘ladi",
"Normal tovar uchun qiyaroq (kamroq elastik) bo‘ladi",
"Bir xil",
"Doim yotiqroq"
],
"c": 1,
"w": "Normal tovarda IE ham oshiradi, shuning uchun oddiy talab elastikroq.",
"k": "th"
},
{
"t": 5,
"q": "Mehnat taklifida daromad samarasi yuqori ish haqida nimaga olib keladi?",
"o": [
"Hech qanday o‘zgarishsiz",
"Mehnat taklifini doim oshirishga",
"Dam olishni (bo‘sh vaqtni) ko‘paytirishga, ya‘ni mehnat taklifini kamaytirishga",
"Bo‘sh vaqtni kamaytirishga"
],
"c": 2,
"w": "Bo‘sh vaqt normal tovar: IE mehnatni kamaytiradi.",
"k": "th"
},
{
"t": 5,
"q": "Orqaga egilgan mehnat taklifi chizig‘i nimadan kelib chiqadi?",
"o": [
"Ish haqi pasayishidan",
"Yuqori ish haqida daromad samarasi almashtirish samarasidan kuchli bo‘lishidan",
"Almashtirish samarasi doim kuchli bo‘lishidan",
"Soliqlarning yo‘qligidan"
],
"c": 1,
"w": "Dastlab SE ustun, keyin IE ustun.",
"k": "th"
},
{
"t": 5,
"q": "Bonus (naqd mukofot) olgan iste‘molchi uchun almashtirish samarasi?",
"o": [
"Manfiy",
"Nolga teng: narxlar nisbati o‘zgarmagan",
"Daromadga teskari",
"Musbat"
],
"c": 1,
"w": "SE faqat narxlar nisbati o‘zgarganda yuz beradi.",
"k": "th"
},
{
"t": 5,
"q": "Narxning o‘zgarishi iste‘molchi farovonligiga ta‘sirini pul bilan o‘lchashda CV nima?",
"o": [
"Daromad bo‘yicha elastiklik",
"Narx o‘zgarishining taklifga ta‘siri",
"Eski narxlarda yangi foydalilikka erishish uchun daromad o‘zgarishi",
"Yangi narxlarda eski foydalilikni saqlab qolish uchun kerak bo‘ladigan daromad o‘zgarishi"
],
"c": 3,
"w": "CV — kompensatsion o‘zgarish.",
"k": "th"
},
{
"t": 5,
"q": "EV (ekvivalent o‘zgarish) nimani o‘lchaydi?",
"o": [
"Eski narxlarda yangi foydalilikka erishish uchun zarur daromad o‘zgarishini",
"Tovar talabining elastikligini",
"Yangi narxlarda eski foydalilikka erishish uchun zarur daromad o‘zgarishini",
"Narx o‘zgarishi tufayli firma foydasini"
],
"c": 0,
"w": "EV — eski narxlar bazasida.",
"k": "th"
},
{
"t": 5,
"q": "Normal tovar uchun narx oshganda umumiy samara?",
"o": [
"Talab etilgan miqdor oshadi",
"Talab etilgan miqdor kamayadi (SE va IE bir yo‘nalishda)",
"O‘zgarmaydi",
"Faqat SE ta‘sir qiladi"
],
"c": 1,
"w": "Ikkalasi ham miqdorni kamaytiradi.",
"k": "th"
},
{
"t": 5,
"q": "Past sifatli tovar uchun narx oshganda umumiy samara ko‘pincha?",
"o": [
"Talab etilgan miqdor kamayadi, lekin kamayish SE dan kam",
"Talab nolga tushadi",
"IE ishorasi musbat",
"Talab etilgan miqdor oshadi doim"
],
"c": 0,
"w": "IE miqdorni oshiradi va SE ning bir qismini bekor qiladi.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy bo‘yicha SE aniqlashda iste‘molchi foydaliligi?",
"o": [
"Aniq doimiy saqlanadi",
"Odatda ortishi yoki o‘zgarishi mumkin (eski savat afzalligi saqlanadi)",
"Doim nolga teng",
"Faqat pasayadi"
],
"c": 1,
"w": "Slutskiy — sotib olish qobiliyatini saqlaydi, foydalilik emas.",
"k": "th"
},
{
"t": 5,
"q": "Narx pasayishi natijasida real daromad oshadi. Bu qaysi samara?",
"o": [
"Bozor samarasi",
"Almashtirish samarasi",
"Masshtab samarasi",
"Daromad samarasi"
],
"c": 3,
"w": "Narx pasayishi haqiqiy daromadni oshiradi.",
"k": "th"
},
{
"t": 5,
"q": "Engel egri chizig‘i nimani ko‘rsatadi?",
"o": [
"Daromad va narx orasidagi bog‘lanishni",
"Narx va tovar talab etilgan miqdori o‘rtasidagi bog‘lanishni",
"Daromad va tovar iste‘moli miqdori o‘rtasidagi bog‘lanishni",
"Foydalilik va daromad orasidagi bog‘lanishni"
],
"c": 2,
"w": "Engel — daromad–miqdor.",
"k": "th"
},
{
"t": 5,
"q": "Slutskiy tenglamasida daromad samarasi ishorasi qanday aniqlanadi?",
"o": [
"Faqat narxlar nisbatiga bog‘liq",
"Doim manfiy",
"Doim musbat",
"Tovar normal bo‘lsa musbat, past sifatli bo‘lsa manfiy (narx pasayganda)"
],
"c": 3,
"w": "IE ≈ −x·(∂x/∂M)·ΔP.",
"k": "th"
},
{
"t": 5,
"q": "Nega Giffen tovarlari amalda juda kam uchraydi?",
"o": [
"Normal tovarlar ko‘p bo‘lgani uchun",
"Tovar kuchli past sifatli va byudjetning katta qismini egallashi kerak",
"Narx doim oshgani uchun",
"Giffen tovari mavjud emas"
],
"c": 1,
"w": "IE SE dan kuchli bo‘lishi uchun ikki shart bir vaqtda bajarilishi kerak.",
"k": "th"
},
{
"t": 5,
"q": "Tovarga sarflangan daromad ulushi katta bo‘lsa, narx o‘zgarishining daromad samarasi?",
"o": [
"Kuchsizroq bo‘ladi",
"Kuchliroq bo‘ladi",
"Nolga teng",
"Almashtirish samarasiga teng"
],
"c": 1,
"w": "IE ∝ xarajat ulushi × daromad elastikligi.",
"k": "th"
},
{
"t": 5,
"q": "Narx o‘zgarishi natijasida iste‘molchi foydaliligi ortgan bo‘lsa CV?",
"o": [
"Musbat qiymatda: olib qo‘yilsa ham eski foydalilik saqlanadi",
"Nolga teng",
"Manfiy",
"Mavjud emas"
],
"c": 0,
"w": "Narx pasaysa CV — kompensatsiya olib qo‘yiladigan summa.",
"k": "th"
},
{
"t": 5,
"q": "Kobb–Duglas foydalilikda (x = aM/Px) narxga talab elastikligi?",
"o": [
"−1 (birlik elastik)",
"0",
"−a (daraja ko‘rsatkichiga teng)",
"−1/a"
],
"c": 0,
"w": "x·Px = aM = const.",
"k": "th"
},
{
"t": 5,
"q": "Kobb–Duglas foydalilik uchun daromad elastikligi?",
"o": [
"a",
"−1",
"0",
"1"
],
"c": 3,
"w": "x = aM/Px ning M bo‘yicha elastikligi 1.",
"k": "th"
},
{
"t": 5,
"q": "Nominal daromad doimiy, narx pasaygan. Haqiqiy daromadning o‘zgarishini nima bildiradi?",
"o": [
"Daromad samarasi",
"Giffen samarasi",
"Almashtirish samarasi",
"Narxga taklif elastikligi"
],
"c": 0,
"w": "Real daromad = M/P.",
"k": "th"
},
{
"t": 5,
"q": "Soliq (ayirboshlash) siyosatida kompensatsiya: agar hukumat narx oshishini aynan eski savat qiymatida qoplasa, iste‘molchi?",
"o": [
"Kamida avvalgi foydalilikka ega bo‘ladi (Slutskiy)",
"Foydalilik pasayadi",
"Faqat daromad samarasi (IE) qisman kompensatsiya qilinadi",
"Foydalilik doim bir xil"
],
"c": 0,
"w": "Eski savat hamon mavjud, shuning uchun foydalilik kamaymaydi.",
"k": "th"
},
{
"t": 5,
"q": "Almashtirish samarasi nima uchun doimo narxga teskari yo‘nalishda?",
"o": [
"Taklif elastik bo‘lgani uchun",
"Nisbatan arzonlashgan tovarga o‘tish foydalilikni oshirish yo‘li",
"Iste‘molchi tasodifiy tanlaydi",
"Narx pasaysa daromad oshgani uchun"
],
"c": 1,
"w": "Kompensatsiya qilingan holda ham arzon tovar ko‘proq olinadi.",
"k": "th"
},
{
"t": 5,
"q": "Tovar narxi oshib, iste‘molchi uni ko‘proq sotib ola boshlasa va tovar byudjetning katta ulushi bo‘lsa, bu?",
"o": [
"Veblen tovari holati albatta yuz beradi",
"Giffen holati bo‘lishi mumkin",
"Normal tovar holati",
"Elastik talab"
],
"c": 1,
"w": "Giffen paradoksi.",
"k": "th"
},
{
"t": 5,
"q": "x = 0,3M/Px talab funksiyasi, M = 600, Px 10 dan 6 ga tushdi. Slutskiy usuli bo‘yicha almashtirish samarasi (x ning o‘zgarishi) qancha?",
"o": [
"3,6",
"12",
"26,4",
"8,4"
],
"c": 3,
"w": "x0 = 18; kompensatsiyalangan daromad M' = M + (P1−P0)x0 = 528; xs = 26,4; SE = xs − x0 = 8,4.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,3M/Px talab funksiyasi, M = 600, Px 10 dan 6 ga tushdi. Slutskiy usuli bo‘yicha daromad samarasi qancha?",
"o": [
"12",
"8,4",
"−3,6",
"3,6"
],
"c": 3,
"w": "x1 = 30; IE = x1 − xs = 30 − 26,4 = 3,6; umumiy samara 12.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,4M/Px talab funksiyasi, M = 500, Px 10 dan 5 ga tushdi. Slutskiy usuli bo‘yicha almashtirish samarasi (x ning o‘zgarishi) qancha?",
"o": [
"8",
"12",
"20",
"32"
],
"c": 1,
"w": "x0 = 20; kompensatsiyalangan daromad M' = M + (P1−P0)x0 = 400; xs = 32; SE = xs − x0 = 12.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,4M/Px talab funksiyasi, M = 500, Px 10 dan 5 ga tushdi. Slutskiy usuli bo‘yicha daromad samarasi qancha?",
"o": [
"−8",
"8",
"12",
"20"
],
"c": 1,
"w": "x1 = 40; IE = x1 − xs = 40 − 32 = 8; umumiy samara 20.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,6M/Px talab funksiyasi, M = 360, Px 6 dan 9 ga oshdi. Slutskiy usuli bo‘yicha almashtirish samarasi (x ning o‘zgarishi) qancha?",
"o": [
"31,2",
"−4,8",
"−7,2",
"−12"
],
"c": 1,
"w": "x0 = 36; kompensatsiyalangan daromad M' = M + (P1−P0)x0 = 468; xs = 31,2; SE = xs − x0 = −4,8.",
"k": "pr"
},
{
"t": 5,
"q": "x = 0,6M/Px talab funksiyasi, M = 360, Px 6 dan 9 ga oshdi. Slutskiy usuli bo‘yicha daromad samarasi qancha?",
"o": [
"−4,8",
"−7,2",
"−12",
"7,2"
],
"c": 1,
"w": "x1 = 24; IE = x1 − xs = 24 − 31,2 = −7,2; umumiy samara −12.",
"k": "pr"
},
{
"t": 5,
"q": "Talab funksiyasi x = 5 + 0,1M. M = 200 dagi daromad bo‘yicha elastiklik va tovar turi?",
"o": [
"−0,8; past sifatli tovar",
"0,8; normal (zaruriy) tovar",
"0,8; past sifatli tovar",
"0,1; normal (zaruriy) tovar"
],
"c": 1,
"w": "x = 25; E_M = c·M/x = 0,1·200/25 = 0,8.",
"k": "pr"
},
{
"t": 5,
"q": "Talab funksiyasi x = 50 − 0,05M. M = 400 dagi daromad bo‘yicha elastiklik va tovar turi?",
"o": [
"−0,05; past sifatli tovar",
"0,67; normal (zaruriy) tovar",
"−0,67; normal (zaruriy) tovar",
"−0,67; past sifatli tovar"
],
"c": 3,
"w": "x = 30; E_M = c·M/x = −0,05·400/30 = −0,67.",
"k": "pr"
},
{
"t": 5,
"q": "Daromad 200 dan 300 ga oshganda tovar iste‘moli 40 dan 34 ga tushdi. Daromad bo‘yicha elastiklik (o‘rta nuqta) va xulosa?",
"o": [
"0,41; normal tovar",
"−2,47; hashamatli tovar",
"−0,41; past sifatli tovar",
"−0,41; Giffen tovari albatta"
],
"c": 2,
"w": "E = (−6/37)/(100/250) = −0,41 < 0 → past sifatli tovar (Giffen deyish uchun narx effekti ham tekshiriladi).",
"k": "pr"
},
{
"t": 5,
"q": "U = √(xy), Py ixtiyoriy, M = 300. Px 9 dan 4 gacha tushdi. Kompensatsion o‘zgarish (CV: iste‘molchidan qancha daromad olinganda foydalilik eski darajada qoladi)?",
"o": [
"100",
"187,5",
"83,33",
"166,67"
],
"c": 0,
"w": "Yangi narxda eski foydalilik uchun M' = M0·√(P1/P0) = 200; CV = 300 − 200 = 100.",
"k": "pr"
},
{
"t": 5,
"q": "U = √(xy), Py ixtiyoriy, M = 480. Px 16 dan 4 gacha tushdi. Kompensatsion o‘zgarish (CV: iste‘molchidan qancha daromad olinganda foydalilik eski darajada qoladi)?",
"o": [
"720",
"360",
"180",
"240"
],
"c": 3,
"w": "Yangi narxda eski foydalilik uchun M' = M0·√(P1/P0) = 240; CV = 480 − 240 = 240.",
"k": "pr"
},
{
"t": 5,
"q": "x tovar uchun Xiks bo‘yicha narx elastikligi −0,3, daromad elastikligi −0,8, tovarga xarajat ulushi 0,6. Slutskiy tenglamasi bo‘yicha to‘liq narx elastikligi va tovar turi?",
"o": [
"+0,18; Giffen tovari",
"+0,78; Giffen tovari",
"−0,18; oddiy past sifatli tovar",
"−0,78; oddiy tovar"
],
"c": 0,
"w": "e_p = e_h − s·e_M = −0,3 − 0,6·(−0,8) = +0,18 > 0: daromad samarasi almashtirish samarasidan kuchli → Giffen tovari.",
"k": "pr"
},
{
"t": 6,
"q": "Tavakkalchilik (risk) va noaniqlik farqi nimada?",
"o": [
"Tavakkalchilik faqat yo‘qotishni, noaniqlik foydani bildiradi",
"Tavakkalchilikda natijalar ehtimollari ma‘lum, noaniqlikda ma‘lum emas",
"Tavakkalchilikda natijalar ehtimoli noma‘lum, noaniqlikda esa ma‘lum bo‘ladi",
"Ikkalasi bir xil tushuncha"
],
"c": 1,
"w": "Risk — ehtimol taqsimoti ma‘lum (Nayt farqlashi).",
"k": "th"
},
{
"t": 6,
"q": "Kutilayotgan qiymat (EV) nima?",
"o": [
"Natijalarning ehtimollar bilan tortilgan o‘rtacha qiymati",
"Natijalar yig‘indisi",
"Eng ehtimolli natija qiymati",
"Eng yaxshi va eng yomon natijalarning oddiy o‘rtacha qiymati"
],
"c": 0,
"w": "EV = Σ p_i · x_i.",
"k": "th"
},
{
"t": 6,
"q": "Tavakkalchilikdan qochuvchi shaxsning foydalilik funksiyasi qanday?",
"o": [
"Gorizontal",
"Boylikka nisbatan qavariq (MU doimiy o‘suvchi)",
"Boylikka nisbatan botiq (MU kamayuvchi)",
"To‘g‘ri chiziqli"
],
"c": 2,
"w": "Botiq u(W): u(EV) > EU.",
"k": "th"
},
{
"t": 6,
"q": "Tavakkalchilikka befarq shaxs?",
"o": [
"Eng yuqori variansli loyihani doim afzal ko‘radi",
"Dispersiyani minimallashtiradi",
"EV ni ko‘radi, dispersiya uni qiziqtirmaydi",
"Har doim sug‘urta sotib oladi"
],
"c": 2,
"w": "Foydalilik chiziqli.",
"k": "th"
},
{
"t": 6,
"q": "Aniq ekvivalent (CE) nima?",
"o": [
"Loteriyaning kutilayotgan qiymati",
"Loteriyaning eng yuqori yutug‘i",
"Sug‘urta mukofotining maksimal miqdori",
"Loteriya bilan bir xil foydalilik beradigan kafolatlangan summa"
],
"c": 3,
"w": "u(CE) = EU.",
"k": "th"
},
{
"t": 6,
"q": "Tavakkalchilik mukofoti qanday aniqlanadi?",
"o": [
"EV + CE",
"CE − EV",
"EV − CE",
"Eng yuqori − eng past natija"
],
"c": 2,
"w": "Riskdan qochuvchi uchun EV > CE.",
"k": "th"
},
{
"t": 6,
"q": "Aktuar jihatdan adolatli sug‘urta (fair insurance) mukofoti nimaga teng?",
"o": [
"Kutilayotgan zararga (ehtimol × zarar)",
"Sug‘urta kompaniyasining foydasiga teng",
"Maksimal zararga",
"Boylikning yarmiga"
],
"c": 0,
"w": "Kompaniya kutilayotgan foydasi nol.",
"k": "th"
},
{
"t": 6,
"q": "Adolatli mukofotda to‘liq sug‘urta sotib olish tavakkalchilikdan qochuvchi uchun?",
"o": [
"Faqat boylar uchun foydali",
"Foydalilikni oshiradi: boylik barcha holatda bir xil bo‘ladi",
"Foydalilikka ta‘sir qilmaydi",
"Foydalilikni kamaytiradi"
],
"c": 1,
"w": "To‘liq sug‘urta riskni yo‘qotadi, EV saqlanadi.",
"k": "th"
},
{
"t": 6,
"q": "Adverse selection (salbiy tanlov) nima?",
"o": [
"Narxning oshib ketishi",
"Sug‘urtalanganlarning ehtiyotsiz bo‘lib qolishi",
"Sherik haqida ma‘lumot asimmetriyasi tufayli yomon sifatlilarning ko‘proq jalb bo‘lishi",
"Ehtimollarning teng bo‘lishi"
],
"c": 2,
"w": "Yuqori riskli mijozlar sug‘urtaga ko‘proq intiladi.",
"k": "th"
},
{
"t": 6,
"q": "Moral hazard (axloqiy tavakkal) nima?",
"o": [
"Narxlarning yagona bo‘lishi",
"Ma‘lumotning ochiq bo‘lishi",
"Sug‘urtalangandan so‘ng shaxsning ehtiyotkorligi kamayishi",
"Sug‘urtaga kirmasdan oldin yomon sifatli mijozning ko‘proq kirishi"
],
"c": 2,
"w": "Harakat yashirin bo‘lganda yuzaga keladi.",
"k": "th"
},
{
"t": 6,
"q": "Diversifikatsiya (turlantirish) portfel riskini qachon kamaytiradi?",
"o": [
"Faqat bitta aktivga qo‘yilganda",
"Hech qachon",
"Faqat korrelyatsiya +1 bo‘lganda",
"Aktivlar daromadlari mukammal musbat korrelyatsiyalanmaganda"
],
"c": 3,
"w": "ρ < 1 bo‘lsa portfel σ o‘rtachadan past.",
"k": "th"
},
{
"t": 6,
"q": "Tizimli (bozor) riskni diversifikatsiya bilan yo‘q qilish mumkinmi?",
"o": [
"Ha, lekin faqat davlat obligatsiyalarida",
"Faqat aktsiyalarda",
"Ha, to‘liq yo‘q qilinadi",
"Yo‘q, u butun bozorga ta‘sir qiladi"
],
"c": 3,
"w": "Diversifikatsiya faqat noyob (idiosinkratik) riskni kamaytiradi.",
"k": "th"
},
{
"t": 6,
"q": "Sug‘urtada deduktsiya (franshiza) nima uchun joriy etiladi?",
"o": [
"Tavakkalchilikni ko‘paytirish uchun",
"Soliq to‘lamaslik uchun",
"Kompaniya foydasini kamaytirish uchun",
"Moral hazardni kamaytirish uchun"
],
"c": 3,
"w": "Mijoz zararning bir qismini o‘zi ko‘taradi.",
"k": "th"
},
{
"t": 6,
"q": "Ma‘lumot asimmetriyasi sharoitida «limon muammosi» nimaga olib keladi?",
"o": [
"Yaxshi sifatli tovarlar bozordan chiqib, yomon sifatlilar qolishiga",
"Sifatning yaxshilanishiga",
"Talabning mukammal elastik bo‘lishiga",
"Narxlarning oshishiga"
],
"c": 0,
"w": "Sotuvchi sifatni biladi, xaridor bilmaydi.",
"k": "th"
},
{
"t": 6,
"q": "Signalizatsiya (signaling) nima?",
"o": [
"Narxni tushirish",
"Yaxshi ma‘lumotga ega tomon uni ishonchli ravishda ochib berishi",
"Ma‘lumotni yashirish",
"Ma‘lumotsiz tomon ma‘lumot to‘plashi"
],
"c": 1,
"w": "Ta‘lim diplomi — mehnat bozorida signal.",
"k": "th"
},
{
"t": 6,
"q": "Screening (saralash) nima?",
"o": [
"Ma‘lumotli tomon signal berishi",
"Davlat narxni belgilashi",
"Ma‘lumotsiz tomon ma‘lumotli tomonni ajratish uchun choralar ko‘rishi",
"Reklama berish"
],
"c": 2,
"w": "Sug‘urta paketlari mijozlarni saralaydi.",
"k": "th"
},
{
"t": 6,
"q": "St. Peterburg paradoksi nimani ko‘rsatadi?",
"o": [
"Odamlar doim EV bo‘yicha qaror qiladi",
"Foydalilik chiziqli",
"Kutilayotgan qiymat cheksiz bo‘lsa ham odamlar cheklangan narx to‘laydi (kamayuvchi MU)",
"Ehtimol doim 0,5"
],
"c": 2,
"w": "Botiq u(W) kutilgan foydalilikni cheklaydi.",
"k": "th"
},
{
"t": 6,
"q": "Foydalilik funksiyasi u(W) = √W bo‘lsa, shaxs qanday tavakkalchilikka ega?",
"o": [
"Tavakkalchilikdan qochuvchi",
"Tavakkalchilikni yaxshi ko‘ruvchi",
"Tavakkalchilikka befarq",
"Hech qanday"
],
"c": 0,
"w": "u'' < 0.",
"k": "th"
},
{
"t": 6,
"q": "Portfel standart og‘ishi σp (ikki aktiv, ρ = −1, teng ulush, σ1 = σ2) qanday?",
"o": [
"σ/2 ga teng",
"σ ga teng",
"2σ ga teng",
"Nolga teng"
],
"c": 3,
"w": "Mukammal manfiy korrelyatsiya riskni yo‘q qiladi.",
"k": "th"
},
{
"t": 6,
"q": "Hedging (xedjirlash) nima?",
"o": [
"Mavjud riskni qarama-qarshi pozitsiya bilan kamaytirish",
"Riskni ko‘paytirish",
"Faqat narxni belgilash",
"Soliq to‘lamaslik"
],
"c": 0,
"w": "Fyuchers shartnomalari orqali narx riskini kamaytirish.",
"k": "th"
},
{
"t": 6,
"q": "Ehtimoli kam, lekin zarari katta hodisalar uchun sug‘urta?",
"o": [
"Pooling (riskni jamlash) tufayli mumkin bo‘ladi",
"Faqat davlat uchun mumkin",
"Faqat bitta mijozda",
"Hech qachon mumkin emas"
],
"c": 0,
"w": "Katta sonlar qonuni: guruh uchun kutilayotgan zarar barqaror.",
"k": "th"
},
{
"t": 6,
"q": "Ma‘lumotning qiymati (value of information) nimani bildiradi?",
"o": [
"Sug‘urta mukofoti",
"Noaniqlikni kamaytiradigan ma‘lumot olish uchun to‘lashga tayyor summa",
"Statistika xarajati",
"Axborot narxi"
],
"c": 1,
"w": "Ma‘lumotli qaror EU ni oshiradi.",
"k": "th"
},
{
"t": 6,
"q": "Prospect (istiqbol) nazariyasining asosiy g‘oyasi?",
"o": [
"Ehtimollar o‘zgarmaydi",
"Odamlar yo‘qotishlarga daromaddan ko‘ra kuchliroq reaksiya qilishadi",
"Odamlar doim rasional",
"Daromad va yo‘qotishga reaksiya bir xil"
],
"c": 1,
"w": "Yo‘qotishdan qochish (loss aversion).",
"k": "th"
},
{
"t": 6,
"q": "Sug‘urtalovchi uchun katta sonlar qonunining ahamiyati?",
"o": [
"Ko‘p mijoz bilan umumiy zarar kutilgan qiymatga yaqinlashadi",
"Foyda oshadi doim",
"Tarif nolga teng bo‘ladi",
"Mijozlar kamayadi"
],
"c": 0,
"w": "Variansi o‘rtachaga nisbatan kamayadi.",
"k": "th"
},
{
"t": 6,
"q": "Tavakkalchilikka moyil shaxsning foydalilik funksiyasi?",
"o": [
"Boylikka nisbatan qavariq",
"Boylikka nisbatan botiq (MU kamayuvchi)",
"Chiziqli",
"Doimiy"
],
"c": 0,
"w": "u'' > 0: lotereyani EV dan ko‘proq baholaydi.",
"k": "th"
},
{
"t": 6,
"q": "Quyidagilardan qaysi biri moral hazardga misol?",
"o": [
"Kasal odamning sug‘urta olishga ko‘proq intilishi",
"Sug‘urta narxining oshishi",
"Kompaniyaning zararli bo‘lishi",
"Sug‘urtalangan haydovchining ehtiyotsiz haydashi"
],
"c": 3,
"w": "Harakat sug‘urtadan keyin o‘zgaradi.",
"k": "th"
},
{
"t": 6,
"q": "Quyidagilardan qaysi biri adverse selectionga misol?",
"o": [
"Davlat soliqlarining ko‘payishi",
"Sug‘urtalangan odamning sug‘urtadan keyin kamroq ehtiyot bo‘lishi",
"Mulk narxining oshishi",
"Kasal odamlarning sog‘liq sug‘urtasini ko‘proq sotib olishi"
],
"c": 3,
"w": "Shartnoma tuzilishidan oldingi asimmetriya.",
"k": "th"
},
{
"t": 6,
"q": "Risk-neytral firma uchun loyiha qaysi mezon bo‘yicha tanlanadi?",
"o": [
"Kutilayotgan sof foyda (EV) maksimal bo‘lgan loyiha",
"Eng yuqori maksimal yutuq imkoniyatiga ega bo‘lgan loyiha",
"Eng kichik dispersiyali loyiha",
"Eng qisqa muddatli loyiha"
],
"c": 0,
"w": "Risk-neytral — faqat EV.",
"k": "th"
},
{
"t": 6,
"q": "Lotereya: 0,3 ehtimol bilan 200 mln, 0,7 ehtimol bilan 40 mln so‘m yutuq. Kutilayotgan qiymat?",
"o": [
"152 mln so‘m",
"88 mln so‘m",
"60 mln so‘m",
"120 mln so‘m"
],
"c": 1,
"w": "EV = 0,3·200 + 0,7·40 = 88.",
"k": "pr"
},
{
"t": 6,
"q": "Lotereya: 0,6 ehtimol bilan 150 mln, 0,4 ehtimol bilan 20 mln so‘m yutuq. Kutilayotgan qiymat?",
"o": [
"98 mln so‘m",
"72 mln so‘m",
"85 mln so‘m",
"90 mln so‘m"
],
"c": 0,
"w": "EV = 0,6·150 + 0,4·20 = 98.",
"k": "pr"
},
{
"t": 6,
"q": "Daromad 100 (ehtimol 0,5) yoki 300 (ehtimol 0,5). Standart og‘ish qancha?",
"o": [
"200",
"10 000",
"100",
"150"
],
"c": 2,
"w": "Mean = 200; dispersiya = 10 000; σ = √10 000 = 100.",
"k": "pr"
},
{
"t": 6,
"q": "Daromad 0 (ehtimol 0,8) yoki 500 (ehtimol 0,2). Standart og‘ish qancha?",
"o": [
"100",
"40 000",
"125",
"200"
],
"c": 3,
"w": "Mean = 100; dispersiya = 40 000; σ = √40 000 = 200.",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W. Boylik 36 yoki 196 (ehtimol 0,5 dan). Kutilayotgan foydalilik (EU)?",
"o": [
"20",
"116",
"10,77",
"10"
],
"c": 3,
"w": "EU = 0,5·√36 + 0,5·√196 = 10 (√EV = 10,77 dan kichik).",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W. Boylik 25 (ehtimol 0,4) yoki 225 (ehtimol 0,6). Aniq ekvivalent (CE) qancha?",
"o": [
"121",
"11",
"145",
"97"
],
"c": 0,
"w": "EU = 11; CE = EU² = 121 < EV = 145 (tavakkalchilikdan qochish).",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W. Boylik 100 yoki 400 (ehtimol 0,5 dan). Tavakkalchilik mukofoti (EV − CE) qancha?",
"o": [
"225",
"25",
"50",
"250"
],
"c": 1,
"w": "EV = 250; CE = (15)² = 225; mukofot = 25.",
"k": "pr"
},
{
"t": 6,
"q": "Mulk qiymati 80 mln so‘m; yong‘in ehtimoli 5%, zarar 60 mln so‘m. Aktuar jihatdan adolatli sug‘urta mukofoti va to‘liq sug‘urtalangan boylik?",
"o": [
"3 mln; 77 mln",
"4 mln; 76 mln",
"60 mln; 20 mln",
"3 mln; 20 mln"
],
"c": 0,
"w": "Adolatli mukofot = p·zarar = 3; sug‘urtadan so‘ng boylik har qanday holatda 80 − 3 = 77.",
"k": "pr"
},
{
"t": 6,
"q": "Mulk qiymati 200 mln so‘m; yong‘in ehtimoli 4%, zarar 90 mln so‘m. Aktuar jihatdan adolatli sug‘urta mukofoti va to‘liq sug‘urtalangan boylik?",
"o": [
"3,6 mln; 196,4 mln",
"8 mln; 192 mln",
"90 mln; 110 mln",
"3,6 mln; 110 mln"
],
"c": 0,
"w": "Adolatli mukofot = p·zarar = 3,6; sug‘urtadan so‘ng boylik har qanday holatda 200 − 3,6 = 196,4.",
"k": "pr"
},
{
"t": 6,
"q": "u(W) = √W, boylik 10 000. 0,1 ehtimol bilan 6 400 yo‘qotadi. Sug‘urta uchun to‘lashga tayyor maksimal mukofot qancha (adolatli mukofot 640)?",
"o": [
"784",
"6 400",
"9 904",
"640"
],
"c": 0,
"w": "EU = 0,9·100 + 0,1·60 = 96; CE = 9 216; maksimal mukofot = 10 000 − 9 216 = 784 > 640.",
"k": "pr"
},
{
"t": 6,
"q": "Ikki aktiv (0,5/0,5), σ1 = 20%, σ2 = 10%, korrelyatsiya 0. Portfel standart og‘ishi?",
"o": [
"11,18%",
"7,5%",
"15%",
"12,5%"
],
"c": 0,
"w": "σp² = 0,25·400 + 0,25·100 = 125 → σp = 11,18% (diversifikatsiya o‘rtacha 15% dan past).",
"k": "pr"
},
{
"t": 6,
"q": "Loyiha 0,6 ehtimol bilan 500 mln, 0,4 ehtimol bilan −200 mln so‘m foyda keltiradi. Boshlang‘ich sarf 150 mln. Kutilayotgan sof foyda?",
"o": [
"−80 mln so‘m",
"220 mln so‘m",
"150 mln so‘m",
"70 mln so‘m"
],
"c": 3,
"w": "EV = 0,6·500 − 0,4·200 = 220; sof foyda = 220 − 150 = 70.",
"k": "pr"
},
{
"t": 7,
"q": "Ishlab chiqarish funksiyasi nimani ifodalaydi?",
"o": [
"Daromad va iste‘mol orasidagi bog‘lanishni",
"Xarajat bilan foyda orasidagi bog‘lanishni",
"Narx bilan miqdor orasidagi bog‘lanishni",
"Resurslar bilan ularning yordamida maksimal chiqarilishi mumkin bo‘lgan mahsulot o‘rtasidagi bog‘lanishni"
],
"c": 3,
"w": "Q = f(K, L).",
"k": "th"
},
{
"t": 7,
"q": "Qisqa va uzoq muddatli davr farqi qaysi javobda to‘g‘ri berilgan?",
"o": [
"Qisqa muddat — bir yil, uzoq — besh yil",
"Qisqa muddatda barcha omillar o‘zgaruvchan",
"Uzoq muddatda texnologiya o‘zgarmaydi",
"Qisqa muddatda kamida bitta omil o‘zgarmas; uzoq muddatda barcha omillar o‘zgaruvchan"
],
"c": 3,
"w": "Davr taqvim vaqtiga emas, omillarning o‘zgaruvchanligiga qarab belgilanadi.",
"k": "th"
},
{
"t": 7,
"q": "Kamayuvchi unumdorlik qonuni nimani ifodalaydi?",
"o": [
"Boshqa omillar o‘zgarmaganda bitta omil ko‘paytirilsa, uning chekli mahsuloti ma‘lum nuqtadan keyin kamayadi",
"Umumiy mahsulot doim kamayadi",
"Barcha omillar ko‘paytirilsa, mahsulot kamayadi",
"Texnologiya yomonlashadi"
],
"c": 0,
"w": "MP_L kamayadi.",
"k": "th"
},
{
"t": 7,
"q": "Chekli mahsulot (MP) nima?",
"o": [
"Umumiy mahsulot",
"Umumiy mahsulotning omil miqdoriga nisbati",
"Omilning o‘rtacha unumdorligi",
"Omilning qo‘shimcha birligi qo‘shilganda umumiy mahsulotning qo‘shimcha o‘sishi"
],
"c": 3,
"w": "MP = ΔQ/ΔL.",
"k": "th"
},
{
"t": 7,
"q": "MP > AP bo‘lsa, AP?",
"o": [
"O‘zgarmaydi",
"Kamayadi",
"Oshadi",
"Nolga teng bo‘ladi"
],
"c": 2,
"w": "Marginal o‘rtachani tortadi.",
"k": "th"
},
{
"t": 7,
"q": "MP ning AP bilan kesishuvi qayerda yuz beradi?",
"o": [
"AP ning minimumida",
"TP ning minimumida",
"AP ning maksimumida",
"MP ning maksimumida"
],
"c": 2,
"w": "MP = AP nuqtasida AP maksimal.",
"k": "th"
},
{
"t": 7,
"q": "TP maksimal bo‘lganda MP?",
"o": [
"Maksimal",
"Manfiy",
"Nolga teng",
"AP ga teng"
],
"c": 2,
"w": "TP maksimumida MP = 0.",
"k": "th"
},
{
"t": 7,
"q": "Izokvanta nimani ifodalaydi?",
"o": [
"Narxlar o‘zgarmaydigan nuqtalar to‘plamini",
"Bir xil xarajatli omillar kombinatsiyalari to‘plamini",
"Bir xil mahsulot beradigan omillar kombinatsiyalari to‘plamini",
"Foydalilik darajasi o‘zgarmaydigan iste‘mol savatlari to‘plamini"
],
"c": 2,
"w": "Izokvanta — Q = const.",
"k": "th"
},
{
"t": 7,
"q": "MRTS_LK nima?",
"o": [
"Chiqarish elastikligi",
"Resurs narxlari nisbati",
"Xarajatlar nisbati",
"Chiqarish o‘zgarmasligi uchun 1 birlik L ni almashtirish mumkin bo‘lgan K miqdori (MPL/MPK)"
],
"c": 3,
"w": "MRTS = −dK/dL = MPL/MPK.",
"k": "th"
},
{
"t": 7,
"q": "Izokosta qiyaligi nimaga teng?",
"o": [
"−w·r",
"−MPL/MPK",
"−w/r",
"−r/w"
],
"c": 2,
"w": "wL + rK = C.",
"k": "th"
},
{
"t": 7,
"q": "Xarajatni minimallashtirish sharti?",
"o": [
"MPL·w = MPK·r, ya‘ni MRTS = r/w bo‘lganda",
"w = r",
"MPL/w = MPK/r, ya‘ni MRTS = w/r",
"MPL = MPK"
],
"c": 2,
"w": "Izokvanta izokostaga urinadi.",
"k": "th"
},
{
"t": 7,
"q": "Masshtabga nisbatan o‘suvchi samara?",
"o": [
"Mahsulot o‘zgarmaydi",
"Mahsulot t marta oshadi",
"Mahsulot t dan kam oshadi",
"Barcha omillar t marta oshganda mahsulot t dan ko‘p marta oshadi"
],
"c": 3,
"w": "f(tK, tL) > t f(K, L).",
"k": "th"
},
{
"t": 7,
"q": "Kobb–Duglas Q = A·K^a·L^b da a + b = 1 bo‘lsa?",
"o": [
"Samara aniqlanmaydi, chunki ma‘lumot yetarli emas",
"O‘suvchi samara",
"Kamayuvchi samara",
"Masshtabga nisbatan doimiy samara"
],
"c": 3,
"w": "Darajalar yig‘indisi masshtab samarasini belgilaydi.",
"k": "th"
},
{
"t": 7,
"q": "Leontyev (qat’iy nisbatli) ishlab chiqarish funksiyasi?",
"o": [
"Izokvantasi giperbolik",
"Izokvantasi to‘g‘ri chiziqli",
"Izokvantasi L-shaklli; omillar to‘ldiruvchi",
"Izokvantasi gorizontal; omillar o‘zaro mustaqil"
],
"c": 2,
"w": "Q = min(aL, bK).",
"k": "th"
},
{
"t": 7,
"q": "Omillar mukammal o‘rinbosar bo‘lsa izokvanta?",
"o": [
"L-shaklli",
"Giperbola",
"To‘g‘ri chiziqli, MRTS doimiy",
"Vertikal"
],
"c": 2,
"w": "Q = aL + bK.",
"k": "th"
},
{
"t": 7,
"q": "Chekli unumdorlik qonuni va masshtab samarasi o‘rtasidagi farq?",
"o": [
"Birinchisi bitta omil o‘zgarishida, ikkinchisi barcha omillar bir vaqtda o‘zgarishida",
"Birinchisi uzoq muddatda, ikkinchisi qisqa muddatda",
"Ikkalasi bir xil",
"Birinchisi barcha omillarda, ikkinchisi bittasida"
],
"c": 0,
"w": "Qisqa muddatli va uzoq muddatli tushunchalar.",
"k": "th"
},
{
"t": 7,
"q": "Texnologik taraqqiyot izokvantaga qanday ta‘sir qiladi?",
"o": [
"Ta‘sir qilmaydi",
"Uzoqlashtiradi",
"Egilishini o‘zgartirmasdan, parallel ravishda koordinata boshidan uzoqlashtiradi",
"Koordinata boshiga yaqinlashtiradi (bir xil Q ga kam resurs)"
],
"c": 3,
"w": "Unumdorlik oshadi.",
"k": "th"
},
{
"t": 7,
"q": "Kengayish yo‘li (expansion path) nima?",
"o": [
"Narxlar o‘zgarmaganda xarajat oshganda optimal omillar kombinatsiyalari chizig‘i",
"Xarajatlar egri chizig‘i",
"Izokosta",
"Narx o‘zgarishida optimal savat"
],
"c": 0,
"w": "Optimal nuqtalar birlashmasi.",
"k": "th"
},
{
"t": 7,
"q": "Ishlab chiqarishning II bosqichi qaysi?",
"o": [
"AP o‘suvchi",
"MP > AP",
"MP < 0",
"MP > 0 va AP kamayuvchi, ya‘ni MP < AP"
],
"c": 3,
"w": "Rasional firma shu bosqichda ishlaydi.",
"k": "th"
},
{
"t": 7,
"q": "Rasional firma nega III bosqichda ishlamaydi?",
"o": [
"MP manfiy: omilni kamaytirib mahsulotni oshirish mumkin",
"MP juda yuqori",
"AP juda yuqori",
"Xarajat nol bo‘lgani uchun"
],
"c": 0,
"w": "TP kamayadi.",
"k": "th"
},
{
"t": 7,
"q": "Mehnat unumdorligining oshishi (MPL ↑) bo‘lsa, mehnat talabi?",
"o": [
"Kamayadi",
"Faqat uzoq muddatda oshadi",
"O‘zgarmaydi",
"Oshadi (MRP = P·MP)"
],
"c": 3,
"w": "Mehnat talabi MRP_L.",
"k": "th"
},
{
"t": 7,
"q": "Izokvantalar kesishmasligining sababi?",
"o": [
"Narxlar o‘zgarmagani uchun",
"Texnologik taqiq mavjud",
"Faqat nazariy shart",
"Kesishsa bir nuqta ikki xil mahsulotga mos kelib, samaradorlik shartiga zid bo‘lardi"
],
"c": 3,
"w": "Texnik samaradorlik.",
"k": "th"
},
{
"t": 7,
"q": "Omillarning almashtirilish elastikligi σ → ∞ bo‘lsa omillar?",
"o": [
"Teskari bog‘liq",
"Mukammal o‘rinbosar",
"Mukammal to‘ldiruvchi",
"Mustaqil"
],
"c": 1,
"w": "σ → ∞: izokvanta to‘g‘ri chiziq.",
"k": "th"
},
{
"t": 7,
"q": "Q = A·K^a·L^b da mehnat bo‘yicha chiqarish elastikligi nimaga teng?",
"o": [
"a",
"1/b",
"Mehnat darajasi (b)",
"a + b (darajalar yig‘indisi)"
],
"c": 2,
"w": "ε_L = b.",
"k": "th"
},
{
"t": 7,
"q": "Agar MP_L/w > MP_K/r bo‘lsa, firma xarajatni minimallashtirish uchun?",
"o": [
"Mehnatni ko‘paytirib, kapitalni kamaytirishi kerak",
"Kapitalni ko‘paytirib, mehnatni kamaytirishi kerak",
"Hech narsani o‘zgartirmasligi kerak",
"Ikkalasini ham kamaytirishi kerak"
],
"c": 0,
"w": "Har so‘mga ko‘proq mahsulot mehnatdan.",
"k": "th"
},
{
"t": 7,
"q": "AP ning kamayishi MP ning nimaga nisbatan holatini ko‘rsatadi?",
"o": [
"MP > AP",
"MP = TP",
"MP < AP",
"MP = 0"
],
"c": 2,
"w": "Marginal o‘rtachadan past bo‘lsa, o‘rtacha kamayadi.",
"k": "th"
},
{
"t": 7,
"q": "Mehnat qo‘shimcha ishchi bilan oshganda TP o‘sishi sekinlashsa?",
"o": [
"MP kamayib bormoqda (kamayuvchi unumdorlik)",
"MP oshmoqda",
"TP kamaymoqda",
"AP oshmoqda doim"
],
"c": 0,
"w": "TP botiq qismi.",
"k": "th"
},
{
"t": 7,
"q": "O‘suvchi masshtab samarasining sababi?",
"o": [
"Yomon boshqaruv",
"Narxning oshishi",
"Resurslarning kamayishi va narxlarning oshishi",
"Mehnat taqsimoti va ixtisoslashuv"
],
"c": 3,
"w": "Ixtisoslashuv unumdorlikni oshiradi.",
"k": "th"
},
{
"t": 7,
"q": "Q = 12L² − L³. O‘rtacha mahsulot (AP) maksimal bo‘ladigan L va shu nuqtadagi MP?",
"o": [
"L = 12; MP = 0",
"L = 6; MP = 72",
"L = 4; MP = 48",
"L = 6; MP = 36"
],
"c": 3,
"w": "AP = 12L − L²; dAP/dL = 0 → L = 6; AP = 36 = MP (MP = 24L − 3L² = 36).",
"k": "pr"
},
{
"t": 7,
"q": "Q = 18L² − L³. O‘rtacha mahsulot (AP) maksimal bo‘ladigan L va shu nuqtadagi MP?",
"o": [
"L = 18; MP = 0",
"L = 9; MP = 81",
"L = 6; MP = 108",
"L = 9; MP = 162"
],
"c": 1,
"w": "AP = 18L − L²; dAP/dL = 0 → L = 9; AP = 81 = MP (MP = 36L − 3L² = 81).",
"k": "pr"
},
{
"t": 7,
"q": "Q = 12L² − L³. MP maksimal bo‘ladigan L va MP ning shu nuqtadagi qiymati?",
"o": [
"L = 4; MP = 48",
"L = 4; MP = 36",
"L = 8; MP = 0",
"L = 6; MP = 36"
],
"c": 0,
"w": "MP = 24L − 3L²; dMP/dL = 24 − 6L = 0 → L = 4; MP = 96 − 48 = 48.",
"k": "pr"
},
{
"t": 7,
"q": "Q = 3·K^0,5·L^0,8. Ikkala resurs 2 baravar oshirilsa, ishlab chiqarish necha marta o‘zgaradi va masshtab samarasi qanday?",
"o": [
"2,6 marta; o‘suvchi",
"2,46 marta; o‘suvchi",
"1,74 marta; kamayuvchi",
"2 marta; o‘zgarmas"
],
"c": 1,
"w": "Darajalar yig‘indisi 1,3 → o‘suvchi samara; Q 2^1,3 = 2,46 marta o‘zgaradi.",
"k": "pr"
},
{
"t": 7,
"q": "Q = 3·K^0,3·L^0,4. Ikkala resurs 3 baravar oshirilsa, ishlab chiqarish necha marta o‘zgaradi va masshtab samarasi qanday?",
"o": [
"2,1 marta; kamayuvchi",
"3 marta; o‘zgarmas",
"2,16 marta; kamayuvchi",
"1,55 marta; o‘suvchi"
],
"c": 2,
"w": "Darajalar yig‘indisi 0,7 → kamayuvchi samara; Q 3^0,7 = 2,16 marta o‘zgaradi.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K^0,5·L^0,5. K = 36, L = 9 nuqtada texnik almashtirishning marginal normasi (MRTS_LK = MPL/MPK) qancha?",
"o": [
"4",
"2",
"0,25",
"9"
],
"c": 0,
"w": "MPL/MPK = K/L = 4.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K·L². K = 15, L = 6 nuqtada texnik almashtirishning marginal normasi (MRTS_LK = MPL/MPK) qancha?",
"o": [
"6",
"2,5",
"5",
"0,4"
],
"c": 2,
"w": "MPL/MPK = 2KL/L² = 2K/L = 5.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K·L, w = 4, r = 16. 100 birlik mahsulotni minimal xarajat bilan ishlab chiqarish uchun L, K va minimal xarajat?",
"o": [
"L = 10, K = 10, C = 200",
"L = 20, K = 5, C = 160",
"L = 20, K = 5, C = 320",
"L = 5, K = 20, C = 340"
],
"c": 1,
"w": "MPL/MPK = K/L = w/r → K = 0,25L; Q = KL = 100 → L = 20, K = 5; C = 4·20 + 16·5 = 160.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K·L, w = 9, r = 4. 225 birlik mahsulotni minimal xarajat bilan ishlab chiqarish uchun L, K va minimal xarajat?",
"o": [
"L = 15, K = 15, C = 195",
"L = 10, K = 22,5, C = 180",
"L = 22,5, K = 10, C = 242,5",
"L = 10, K = 22,5, C = 360"
],
"c": 1,
"w": "MPL/MPK = K/L = w/r → K = 2,25L; Q = KL = 225 → L = 10, K = 22,5; C = 9·10 + 4·22,5 = 180.",
"k": "pr"
},
{
"t": 7,
"q": "Q = 12L² − L³. L = 7 da ishlab chiqarish qaysi bosqichda?",
"o": [
"III bosqich: MP < 0",
"I va II chegarasi: MP = AP",
"I bosqich: AP o‘suvchi",
"II bosqich: MP > 0, AP kamayuvchi"
],
"c": 3,
"w": "MP(7) = 168 − 147 = 21 > 0; AP(7) = 35 < AP(6) = 36 (kamaymoqda) → II bosqich.",
"k": "pr"
},
{
"t": 7,
"q": "Q = K^0,5·L^0,5 izokvantasi Q = 20 da L = 10 bo‘lsa, K qancha va shu nuqtada MRTS?",
"o": [
"K = 40; MRTS = 0,25",
"K = 20; MRTS = 2",
"K = 10; MRTS = 1",
"K = 40; MRTS = 4"
],
"c": 3,
"w": "KL = 400 → K = 40; MRTS = K/L = 4.",
"k": "pr"
},
{
"t": 7,
"q": "Q = min(L; 2K), w = 3, r = 5. Q = 40 ni minimal xarajat bilan ishlab chiqarish xarajati?",
"o": [
"260",
"160",
"320",
"220"
],
"c": 3,
"w": "Resurslar qat’iy nisbatda: L = 40, K = 20; C = 3·40 + 5·20 = 220.",
"k": "pr"
},
{
"t": 8,
"q": "Oshkora va yashirin xarajatlarning farqi nimada?",
"o": [
"Oshkora — muqobil xarajat, yashirin — pul to‘lovi",
"Ikkalasi ham pul to‘lovi",
"Oshkora — haqiqiy to‘lovlar, yashirin — o‘z resurslarining muqobil qiymati",
"Oshkora — sunk, yashirin — marginal"
],
"c": 2,
"w": "Iqtisodiy xarajat = oshkora + yashirin.",
"k": "th"
},
{
"t": 8,
"q": "Iqtisodiy foyda qanday hisoblanadi?",
"o": [
"Tushum − doimiy xarajatlar",
"Tushum − (oshkora + yashirin xarajatlar)",
"Tushum − faqat o‘zgaruvchan xarajatlar yig‘indisi",
"Tushum − oshkora xarajatlar"
],
"c": 1,
"w": "Normal foyda yashirin xarajat sifatida kiradi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajatlar (FC) xususiyati?",
"o": [
"Ishlab chiqarish hajmiga bog‘liq emas",
"Hajm oshgan sari oshadi",
"Faqat uzoq muddatda mavjud bo‘lib, qisqa muddatda yo‘q",
"Hajm oshgan sari kamayadi"
],
"c": 0,
"w": "q = 0 da ham mavjud.",
"k": "th"
},
{
"t": 8,
"q": "MC egri chizig‘i AC minimumidan qanday o‘tadi?",
"o": [
"AC ning maksimumida uni kesib o‘tadi",
"AC dan doim past",
"AC dan doim yuqori",
"AC ning minimumida uni kesib o‘tadi"
],
"c": 3,
"w": "MC < AC bo‘lsa AC kamayadi.",
"k": "th"
},
{
"t": 8,
"q": "AVC va AC o‘rtasidagi masofa ishlab chiqarish ko‘payganda?",
"o": [
"Oshib boradi",
"O‘zgarmaydi",
"Kamayib boradi (AFC kamayishi tufayli)",
"Nolga teng"
],
"c": 2,
"w": "AC − AVC = AFC.",
"k": "th"
},
{
"t": 8,
"q": "AFC egri chizig‘i qanday?",
"o": [
"Oshib boradi",
"U-shaklli",
"Gorizontal",
"Hajm oshgan sari doimiy kamayib boradi"
],
"c": 3,
"w": "FC/q.",
"k": "th"
},
{
"t": 8,
"q": "MC egri chizig‘ining boshlang‘ich qismida pastga tushishining sababi?",
"o": [
"Narxning pasayishi",
"Doimiy xarajatlar kamayishi",
"Texnologiyaning yomonlashishi",
"Mehnat taqsimoti tufayli dastlabki unumdorlik oshishi"
],
"c": 3,
"w": "Keyin kamayuvchi unumdorlik MC ni ko‘taradi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajat oshsa MC egri chizig‘i?",
"o": [
"O‘zgarmaydi",
"Burchak o‘zgaradi",
"Pastga siljiydi",
"Yuqoriga siljiydi"
],
"c": 0,
"w": "MC faqat o‘zgaruvchan xarajatdan hosil bo‘ladi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajat oshsa AC egri chizig‘i?",
"o": [
"Pastga siljiydi",
"Faqat MC o‘zgaradi",
"O‘zgarmaydi",
"Yuqoriga siljiydi, minimum nuqta o‘ngga siljiydi"
],
"c": 3,
"w": "AFC oshadi.",
"k": "th"
},
{
"t": 8,
"q": "Uzoq muddatli o‘rtacha xarajat (LRAC) egri chizig‘i qisqa muddatli AC egri chiziqlariga nisbatan?",
"o": [
"Ulardan mustaqil",
"Ularning pastki o‘rovchisi (envelope)",
"Ustki o‘rovchi chiziq",
"Ular bilan kesishmaydigan alohida egri chiziq"
],
"c": 1,
"w": "LRAC ≤ SRAC.",
"k": "th"
},
{
"t": 8,
"q": "Masshtab iqtisodi (kamayuvchi LRAC) sabablari?",
"o": [
"Texnologiyaning eskirishi",
"Resurs narxlarining oshishi",
"Boshqaruv murakkabligi",
"Ixtisoslashuv, katta uskunalardan samarali foydalanish, ulgurji xaridlar"
],
"c": 3,
"w": "Hajm oshganda AC pasayadi.",
"k": "th"
},
{
"t": 8,
"q": "Masshtab iqtisodsizligi (kamayuvchi samara) sabablari?",
"o": [
"Ixtisoslashuv kuchayishi",
"Boshqaruv murakkablashishi va muvofiqlashtirish xarajatlari",
"Mahsulot sifati oshishi",
"Ulgurji arzonlashuv"
],
"c": 1,
"w": "Katta firmalarda byurokratiya.",
"k": "th"
},
{
"t": 8,
"q": "Minimal samarali masshtab (MES) nima?",
"o": [
"AFC nolga teng hajm",
"LRAC minimal bo‘ladigan eng kichik hajm",
"Umumiy tushum maksimal bo‘ladigan eng katta hajm",
"MC = P bo‘lgan hajm"
],
"c": 1,
"w": "Shu hajmdan keyin masshtab iqtisodi tugaydi.",
"k": "th"
},
{
"t": 8,
"q": "Ko‘lam iqtisodi (economies of scope) nima?",
"o": [
"Doimiy xarajatning kamayishi",
"Bir necha mahsulotni birga ishlab chiqarish alohida-alohida ishlab chiqarishdan arzonroq bo‘lishi",
"Hajm oshganda AC kamayishi",
"Soliq imtiyozi"
],
"c": 1,
"w": "Umumiy resurslardan foydalanish.",
"k": "th"
},
{
"t": 8,
"q": "O‘rganish egri chizig‘i (learning curve) nimani bildiradi?",
"o": [
"Xarajatlarning oshishini",
"Kumulyativ ishlab chiqarish ko‘paygan sari birlik xarajati kamayishini",
"Narx pasayishi",
"Mehnat taqsimoti yo‘qligini"
],
"c": 1,
"w": "Tajriba xarajatni kamaytiradi.",
"k": "th"
},
{
"t": 8,
"q": "MC nima?",
"o": [
"O‘rtacha umumiy xarajat",
"Umumiy xarajat yarmi",
"Mahsulotning qo‘shimcha bir birligini ishlab chiqarish xarajati",
"Doimiy xarajat o‘sishi"
],
"c": 2,
"w": "MC = ΔTC/Δq = ΔVC/Δq.",
"k": "th"
},
{
"t": 8,
"q": "AVC minimumida MC va AVC o‘rtasidagi munosabat?",
"o": [
"MC = AC",
"MC > AVC",
"MC = AVC",
"MC < AVC"
],
"c": 2,
"w": "MC AVC ni minimumda kesadi.",
"k": "th"
},
{
"t": 8,
"q": "Resurs narxlari (ish haqi) oshsa, xarajat egri chiziqlari?",
"o": [
"Faqat FC o‘zgaradi",
"Yuqoriga siljiydi",
"O‘zgarmaydi",
"Pastga siljiydi"
],
"c": 1,
"w": "VC va MC oshadi.",
"k": "th"
},
{
"t": 8,
"q": "Texnologik yangilik xarajat egri chiziqlariga qanday ta‘sir qiladi?",
"o": [
"Yuqoriga siljitadi",
"Pastga siljitadi",
"Ta‘sir qilmaydi",
"Faqat FC oshadi"
],
"c": 1,
"w": "Bir xil Q ga kam resurs.",
"k": "th"
},
{
"t": 8,
"q": "Birlik soliq (har bir mahsulot uchun) firmaga solinsa?",
"o": [
"MC pasayadi",
"MC va AVC miqdoricha yuqoriga siljiydi",
"O‘zgarmaydi",
"Faqat FC oshadi"
],
"c": 1,
"w": "Soliq o‘zgaruvchan xarajat kabi.",
"k": "th"
},
{
"t": 8,
"q": "Bir martalik (lump-sum) soliq firma xarajatlariga qanday ta‘sir qiladi?",
"o": [
"FC ni oshiradi; MC o‘zgarmaydi",
"AVC ni oshiradi",
"Xarajat egri chiziqlariga hech qanday ta‘sir qilmaydi",
"MC ni oshiradi"
],
"c": 0,
"w": "Hajmga bog‘liq emas.",
"k": "th"
},
{
"t": 8,
"q": "Ishlab chiqarish ko‘payishi bilan MC > AC bo‘lsa, AC?",
"o": [
"Kamayadi",
"O‘zgarmaydi",
"Nolga teng",
"Oshadi"
],
"c": 3,
"w": "MC > AC → AC o‘sadi.",
"k": "th"
},
{
"t": 8,
"q": "U-shaklli AC ning chap qismi nimani bildiradi?",
"o": [
"AFC kamayishi va unumdorlikning oshishi hisobiga AC pasayishi",
"Narxlar oshishi",
"Resurslarning kamayishi",
"Doimiy xarajatlar oshishi"
],
"c": 0,
"w": "Katta hajmda AFC ta‘siri susayadi.",
"k": "th"
},
{
"t": 8,
"q": "Doimiy xarajat qisqa muddatda mavjud, uzoq muddatda?",
"o": [
"Hamon doimiy qoladi",
"Nolga teng",
"Hammasi o‘zgaruvchan bo‘ladi",
"Faqat soliq va ijara to‘lovlari doimiy qoladi"
],
"c": 2,
"w": "Uzoq muddatda barcha omillar o‘zgaradi.",
"k": "th"
},
{
"t": 8,
"q": "Oddiy bir uskunaga qilingan, qaytarib bo‘lmaydigan xarajat (sunk)?",
"o": [
"Marginal qaror uchun juda muhim",
"Faqat MC hisobiga qo‘shiladi",
"Marginal qaror uchun ahamiyatsiz",
"O‘rtacha xarajatni nolga tenglaydi"
],
"c": 2,
"w": "Sunk xarajat — o‘tmishdagi.",
"k": "th"
},
{
"t": 8,
"q": "Hajm 2 baravar oshganda LRTC 2 baravardan kam oshsa?",
"o": [
"Doimiy samara",
"Masshtab iqtisodsizligi (LRAC oshadi)",
"Muvozanat",
"Masshtab iqtisodi (LRAC kamayadi)"
],
"c": 3,
"w": "TC o‘sishi Q o‘sishidan sekin.",
"k": "th"
},
{
"t": 8,
"q": "AVC va MC: AVC kamayganda MC?",
"o": [
"AVC dan past",
"AVC dan yuqori",
"AVC ga teng",
"Nolga teng"
],
"c": 0,
"w": "MC < AVC → AVC kamayadi.",
"k": "th"
},
{
"t": 8,
"q": "Agar AC pasayayotgan bo‘lsa, MC haqida nima deyish mumkin?",
"o": [
"MC > AC",
"MC = AC",
"MC < AC",
"MC = 0"
],
"c": 2,
"w": "Marginal o‘rtachani pasaytiradi.",
"k": "th"
},
{
"t": 8,
"q": "TC = 100 + 20q + q². q = 8 da MC va AC (o‘rtacha umumiy xarajat)?",
"o": [
"MC = 36; AC = 28",
"MC = 40,5; AC = 36",
"MC = 36; AC = 40,5",
"MC = 28; AC = 40,5"
],
"c": 2,
"w": "TC = 324; AC = 40,5; MC = 20 + 2q = 36; AVC = 28.",
"k": "pr"
},
{
"t": 8,
"q": "TC = 150 + 12q + 2q². q = 10 da MC va AC (o‘rtacha umumiy xarajat)?",
"o": [
"MC = 52; AC = 47",
"MC = 32; AC = 47",
"MC = 47; AC = 52",
"MC = 52; AC = 32"
],
"c": 0,
"w": "TC = 470; AC = 47; MC = 12 + 4q = 52; AVC = 32.",
"k": "pr"
},
{
"t": 8,
"q": "TC = 200 + 30q + 0,5q². q = 16 da MC va AC (o‘rtacha umumiy xarajat)?",
"o": [
"MC = 46; AC = 38",
"MC = 46; AC = 50,5",
"MC = 38; AC = 50,5",
"MC = 50,5; AC = 46"
],
"c": 1,
"w": "TC = 808; AC = 50,5; MC = 30 + 1q = 46; AVC = 38.",
"k": "pr"
},
{
"t": 8,
"q": "TC = 400 + 4q². O‘rtacha umumiy xarajat (AC) minimal bo‘ladigan q va minimal AC?",
"o": [
"q = 10; AC = 80",
"q = 5; AC = 100",
"q = 50; AC = 80",
"q = 10; AC = 84"
],
"c": 0,
"w": "AC = 400/q + 0 + 4q; dAC/dq = 0 → q = √(400/4) = 10; AC = 80 (shu nuqtada MC = AC).",
"k": "pr"
},
{
"t": 8,
"q": "TC = 900 + 10q + q². O‘rtacha umumiy xarajat (AC) minimal bo‘ladigan q va minimal AC?",
"o": [
"q = 15; AC = 85",
"q = 30; AC = 70",
"q = 30; AC = 71",
"q = 450; AC = 70"
],
"c": 1,
"w": "AC = 900/q + 10 + 1q; dAC/dq = 0 → q = √(900/1) = 30; AC = 70 (shu nuqtada MC = AC).",
"k": "pr"
},
{
"t": 8,
"q": "Umumiy xarajatlar (q = 0,1,2,...): [60, 100, 130, 150, 180, 230]. q = 3 dan q = 5 gacha o‘tishdagi o‘rtacha marginal xarajat?",
"o": [
"50",
"46",
"34",
"40"
],
"c": 3,
"w": "(TC5 − TC3)/2 = (230 − 150)/2 = 40.",
"k": "pr"
},
{
"t": 8,
"q": "Umumiy xarajatlar (q = 0,1,2,...): [80, 130, 170, 210, 270, 350]. q = 2 dan q = 5 gacha o‘tishdagi o‘rtacha marginal xarajat?",
"o": [
"80",
"60",
"70",
"54"
],
"c": 1,
"w": "(TC5 − TC2)/3 = (350 − 170)/3 = 60.",
"k": "pr"
},
{
"t": 8,
"q": "Q = √(K·L), w = 4, r = 9. Uzoq muddatli minimal umumiy xarajat Q = 50 uchun?",
"o": [
"300",
"1 800",
"600",
"650"
],
"c": 2,
"w": "LRTC = 2Q√(wr) = 2·50·6 = 600.",
"k": "pr"
},
{
"t": 8,
"q": "Q = √(K·L), w = 1, r = 16. Uzoq muddatli minimal umumiy xarajat Q = 30 uchun?",
"o": [
"240",
"510",
"480",
"120"
],
"c": 0,
"w": "LRTC = 2Q√(wr) = 2·30·4 = 240.",
"k": "pr"
},
{
"t": 8,
"q": "Barcha omillar 2 baravar oshirilganda ishlab chiqarish 1,6 baravar oshdi (resurs narxlari o‘zgarmagan). Uzoq muddatli o‘rtacha xarajatga ta’siri?",
"o": [
"AC o‘zgarmaydi; o‘zgarmas samara",
"AC 20% ga oshadi; masshtabning o‘suvchi samarasi",
"AC 25% ga kamayadi; masshtab iqtisodi",
"AC 25% ga oshadi; masshtabning kamayuvchi samarasi"
],
"c": 3,
"w": "Xarajat 2 baravar, Q 1,6 baravar → AC 2/1,6 = 1,25 marta (25% o‘sish): masshtab samarasi kamayuvchi.",
"k": "pr"
},
{
"t": 8,
"q": "Q = 15 da ATC = 48, AVC = 36. Doimiy xarajat (FC) qancha?",
"o": [
"180",
"720",
"540",
"12"
],
"c": 0,
"w": "AFC = ATC − AVC = 12; FC = 12·15 = 180.",
"k": "pr"
},
{
"t": 8,
"q": "Firma 50 mln so‘mga qaytarilmaydigan litsenziya sotib oldi. Yillik tushum 120, o‘zgaruvchan xarajat 90, ijara (uzaytirib bo‘lmaydigan shartnoma) 40 mln so‘m. Qisqa muddatda nima qilish to‘g‘ri?",
"o": [
"Ishlashda davom etish: zarar 10, yopilsa zarar 40",
"Yopish: zarar 50 dan oshmasligi uchun",
"Yopish: tushum o‘zgaruvchan xarajatdan kam",
"Ishlash: zarar 60 ni tashkil qiladi"
],
"c": 0,
"w": "Sunk xarajat (50) hisobga olinmaydi. Ishlasa: 120 − 90 − 40 = −10; yopsa ijara bari-bir to‘lanadi: −40 → ishlash afzal.",
"k": "pr"
},
{
"t": 9,
"q": "Mukammal raqobat bozorining belgilari qaysi javobda to‘g‘ri berilgan?",
"o": [
"Bitta yirik sotuvchi va kirish to‘siqlari",
"Differensiatsiyalashgan mahsulot",
"Narxni firma belgilaydi",
"Ko‘p kichik firma, bir jinsli mahsulot, erkin kirish-chiqish, to‘liq ma‘lumot"
],
"c": 3,
"w": "Firmalar narx qabul qiluvchilar.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobatli firmaning talab egri chizig‘i qanday?",
"o": [
"Pastga qiyalikda",
"Bozor narxida gorizontal (mukammal elastik)",
"Yuqoriga qiyalikda",
"Vertikal"
],
"c": 1,
"w": "Firma narxga ta‘sir qilmaydi.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobatda P, AR va MR o‘rtasidagi munosabat?",
"o": [
"MR < AR",
"P < AR",
"P > MR (narx marginal tushumdan katta)",
"P = AR = MR"
],
"c": 3,
"w": "Har qo‘shimcha birlik bir xil narxda sotiladi.",
"k": "th"
},
{
"t": 9,
"q": "Foydani maksimallashtirish sharti (mukammal raqobat)?",
"o": [
"MC = AC",
"P = AVC",
"P = AC",
"P = MC va MC o‘suvchi qismida"
],
"c": 3,
"w": "MR = MC, MR = P.",
"k": "th"
},
{
"t": 9,
"q": "P > AVC lekin P < ATC bo‘lsa firma qisqa muddatda?",
"o": [
"Foyda oladi",
"Zarar FC ga teng",
"Darhol yopiladi",
"Ishlab chiqarishni davom ettiradi, zarar FC dan kam"
],
"c": 3,
"w": "P − AVC doimiy xarajatning bir qismini qoplaydi.",
"k": "th"
},
{
"t": 9,
"q": "Qisqa muddatli yopilish (shutdown) sharti?",
"o": [
"P > MC",
"P = MR",
"P < min ATC",
"P < min AVC"
],
"c": 3,
"w": "Yopilsa zarar = FC.",
"k": "th"
},
{
"t": 9,
"q": "Zararsizlik nuqtasi (break-even) qayerda?",
"o": [
"P = MC = 0",
"P = min AVC",
"P = min ATC",
"P = AFC"
],
"c": 2,
"w": "Iqtisodiy foyda nol.",
"k": "th"
},
{
"t": 9,
"q": "Firmaning qisqa muddatli taklif chizig‘i qaysi?",
"o": [
"ATC egri chizig‘ining butun uzunligi",
"AVC ning pastki qismi",
"MC ning min AVC dan yuqori qismi",
"MC ning to‘liq egri chizig‘i"
],
"c": 2,
"w": "Minimum AVC dan past narxda taklif nol.",
"k": "th"
},
{
"t": 9,
"q": "Bozor taklifi qanday hosil bo‘ladi?",
"o": [
"Eng yirik firma taklifi",
"O‘rtacha firma taklifi",
"Firmalar taklifining vertikal (narxlar bo‘yicha) yig‘indisi",
"Firmalar taklifining gorizontal yig‘indisi"
],
"c": 3,
"w": "Har narxda miqdorlarni qo‘shish.",
"k": "th"
},
{
"t": 9,
"q": "Narx oshganda ishlab chiqaruvchi ortiqcha foydasi?",
"o": [
"Kamayadi",
"Oshadi",
"Nolga teng",
"O‘zgarmaydi"
],
"c": 1,
"w": "PS = TR − VC.",
"k": "th"
},
{
"t": 9,
"q": "Firma doimiy xarajati oshsa, qisqa muddatli optimal hajm?",
"o": [
"Oshadi",
"Nolga teng",
"O‘zgarmaydi (MC o‘zgarmaydi)",
"Kamayadi (MC pasayganligi uchun)"
],
"c": 2,
"w": "Q* P = MC dan aniqlanadi.",
"k": "th"
},
{
"t": 9,
"q": "Birlik soliq firmaga solinsa, optimal hajm?",
"o": [
"Kamayadi, chunki MC ko‘tariladi",
"Oshadi",
"O‘zgarmaydi",
"Nolga teng"
],
"c": 0,
"w": "Yangi MC' = MC + t.",
"k": "th"
},
{
"t": 9,
"q": "Narx pasaysa, mukammal raqobatli firma hajmi?",
"o": [
"Kamayadi (MC egri chizig‘i bo‘ylab)",
"Oshadi",
"Nolga teng",
"O‘zgarmaydi"
],
"c": 0,
"w": "MC o‘suvchi.",
"k": "th"
},
{
"t": 9,
"q": "Foyda maksimal bo‘lganda marginal foyda?",
"o": [
"Maksimal",
"Manfiy",
"Nolga teng",
"TR ga teng"
],
"c": 2,
"w": "MR − MC = 0.",
"k": "th"
},
{
"t": 9,
"q": "Qisqa muddatda firma yopilgan holda zarar?",
"o": [
"O‘zgaruvchan xarajatga teng",
"Doimiy xarajatga teng",
"Nol",
"Tushumga teng"
],
"c": 1,
"w": "TR = 0, VC = 0.",
"k": "th"
},
{
"t": 9,
"q": "Bozor talabi oshsa, qisqa muddatda narx?",
"o": [
"Nolga teng",
"O‘zgarmaydi",
"Oshadi; mavjud firmalar foyda oladi",
"Kamayadi"
],
"c": 2,
"w": "Taklif qisqa muddatda cheklangan.",
"k": "th"
},
{
"t": 9,
"q": "Firma ishlab chiqarish hajmini oshirsa, bozor narxi?",
"o": [
"Pasayadi",
"O‘zgarmaydi, chunki firma narx qabul qiluvchi",
"Nolga teng",
"Oshadi"
],
"c": 1,
"w": "Bozorning kichik ulushi.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobat firmasi uchun MR = P bo‘lishining sababi?",
"o": [
"Talab egri chizig‘i pastga qiyalikda joylashgan",
"Qo‘shimcha sotuv narxni pasaytirmaydi",
"Firma monopol",
"Narx doimiy xarajatga teng"
],
"c": 1,
"w": "Gorizontal talab.",
"k": "th"
},
{
"t": 9,
"q": "Foyda = ?",
"o": [
"(P − AVC) · q",
"MC · q",
"P · q",
"(P − ATC) · q"
],
"c": 3,
"w": "Foyda = TR − TC.",
"k": "th"
},
{
"t": 9,
"q": "P = 30, ATC = 25, AVC = 15, q = 100. Foyda?",
"o": [
"1 500",
"3 000",
"500",
"300"
],
"c": 2,
"w": "(30 − 25)·100.",
"k": "th"
},
{
"t": 9,
"q": "P = 20, ATC = 25, AVC = 15, q = 100. Firma nima qiladi?",
"o": [
"Narxni oshiradi",
"Davom ettiradi: zarar 500, yopilsa zarar FC = 1 000",
"Foyda oladi",
"Yopiladi"
],
"c": 1,
"w": "FC = (25 − 15)·100 = 1 000.",
"k": "th"
},
{
"t": 9,
"q": "Qisqa muddatda ishlab chiqaruvchi ortiqcha foydasi (PS) qaysi maydon?",
"o": [
"Narx chizig‘i ostidagi va MC ustidagi maydon",
"Talab ostidagi maydon",
"MC ostidagi maydon",
"AC ostidagi maydon"
],
"c": 0,
"w": "PS = TR − VC.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobatli firmaga bir martalik (lump-sum) soliq solinsa, qisqa muddatli optimal hajm va foyda?",
"o": [
"Q* ni o‘zgartirmaydi, faqat foydani kamaytiradi",
"Q* ni kamaytiradi",
"MC ni oshiradi",
"Q* ni oshiradi"
],
"c": 0,
"w": "FC kabi.",
"k": "th"
},
{
"t": 9,
"q": "Subsidiya (birlik) berilsa firma hajmi?",
"o": [
"Kamayadi, chunki MC ko‘tariladi",
"O‘zgarmaydi",
"Oshadi, MC pasayadi",
"Nolga teng"
],
"c": 2,
"w": "MC' = MC − s.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobat bozorida har bir firmaning P = MC bo‘lishi qaysi samaradorlikni ta‘minlaydi?",
"o": [
"Hech qaysi",
"Allokatsion samaradorlik (P = MC)",
"Faqat ishlab chiqarish samaradorligi",
"Faqat dinamik"
],
"c": 1,
"w": "Narx marginal qadrni bildiradi.",
"k": "th"
},
{
"t": 9,
"q": "Narx min AVC dan past bo‘lsa taklif miqdori?",
"o": [
"Nolga teng",
"Cheksiz",
"O‘zgarmaydi",
"MC ga teng"
],
"c": 0,
"w": "Firma yopiladi.",
"k": "th"
},
{
"t": 9,
"q": "Bir xil firmalar soni 2 baravar oshsa, qisqa muddatli bozor taklifi?",
"o": [
"Har narxda ikki baravar oshadi (o‘ngga siljiydi)",
"O‘zgarmaydi",
"Kamayadi",
"Nolga teng"
],
"c": 0,
"w": "Gorizontal yig‘indi.",
"k": "th"
},
{
"t": 9,
"q": "Marginal xarajat P dan oshsa firma?",
"o": [
"Oshiradi",
"Ishlab chiqarishni kamaytiradi",
"Yopadi",
"Narxni oshiradi va hajmni saqlaydi"
],
"c": 1,
"w": "MC > MR.",
"k": "th"
},
{
"t": 9,
"q": "Mukammal raqobat firmasi TC = 50 + 10q + q², P = 50. Foydani maksimallashtiruvchi q?",
"o": [
"25",
"20",
"40",
"50"
],
"c": 1,
"w": "P = MC: 50 = 10 + 2q → q = 20.",
"k": "pr"
},
{
"t": 9,
"q": "Mukammal raqobat firmasi: TC = 120 + 8q + 1,5q², P = 62. Maksimal foyda qancha?",
"o": [
"606",
"996",
"366",
"1 116"
],
"c": 2,
"w": "q = (P−a)/(2b) = 18; TR = 1 116; TC = 750; foyda = 366.",
"k": "pr"
},
{
"t": 9,
"q": "Mukammal raqobat firmasi: TC = 80 + 6q + 0,5q², P = 36. Maksimal foyda qancha?",
"o": [
"1 000",
"370",
"1 080",
"530"
],
"c": 1,
"w": "q = (P−a)/(2b) = 30; TR = 1 080; TC = 710; foyda = 370.",
"k": "pr"
},
{
"t": 9,
"q": "Firma: VC = q³ − 12q² + 60q, FC = 100, bozor narxi P = 39. Optimal q va natija?",
"o": [
"q = 8; zarar 12",
"q = 7; zarar 2",
"q = 7; foyda 2",
"q = 6; zarar 10"
],
"c": 1,
"w": "P = MC = 3q² − 24q + 60 = 39 → q = 7; TR = 273; VC = 175; foyda = −2.",
"k": "pr"
},
{
"t": 9,
"q": "Firma: VC = q³ − 12q² + 60q, FC = 100, bozor narxi P = 120. Optimal q va natija?",
"o": [
"q = 10; foyda 700",
"q = 9; foyda 683",
"q = 11; foyda 681",
"q = 10; zarar 700"
],
"c": 0,
"w": "P = MC = 3q² − 24q + 60 = 120 → q = 10; TR = 1200; VC = 400; foyda = 700.",
"k": "pr"
},
{
"t": 9,
"q": "Firma: VC = q³ − 12q² + 60q, FC = 100. P = 21 bo‘lsa firma nima qiladi?",
"o": [
"Ishlaydi; foyda 0",
"To‘xtatadi; zarar 24·q",
"Ishlaydi; zarar 100 dan kam",
"Ishlab chiqarishni to‘xtatadi; zarar 100"
],
"c": 3,
"w": "min AVC = AVC(6) = 36 − 72 + 60 = 24 > 21 → P < AVC: to‘xtash zarari FC = 100.",
"k": "pr"
},
{
"t": 9,
"q": "Firma: VC = q³ − 12q² + 60q, FC = 100. Yopilish nuqtasi narxi va yopilganda zarar?",
"o": [
"P = 36; zarar 100",
"P = 24; zarar 100",
"P = 60; zarar 124",
"P = 24; zarar 0"
],
"c": 1,
"w": "AVC = q² − 12q + 60, min q = 6: AVC = 24 → yopilish narxi 24; zarar FC = 100.",
"k": "pr"
},
{
"t": 9,
"q": "Firma: VC = q³ − 12q² + 60q, FC = 100, P = 120 (q = 10). Ishlab chiqaruvchi ortiqcha foydasi (PS = TR − VC)?",
"o": [
"700",
"800",
"400",
"1 200"
],
"c": 1,
"w": "TR = 1 200; VC = 1000 − 1200 + 600 = 400; PS = 800 (= foyda 700 + FC 100).",
"k": "pr"
},
{
"t": 9,
"q": "Tarmoqda 100 ta bir xil firma, har birining TC = 50 + q². Bozor talabi Qd = 1200 − 10P. Qisqa muddatli muvozanat narxi?",
"o": [
"20",
"30",
"25",
"16"
],
"c": 0,
"w": "Firma taklifi q = P/2; bozor taklifi 50P; Qs = Qd dan P = 20.",
"k": "pr"
},
{
"t": 9,
"q": "Tarmoqda 60 ta bir xil firma, har birining TC = 20 + 5q + 0,5q². Bozor talabi Qd = 1300 − 20P. Qisqa muddatli muvozanat narxi?",
"o": [
"25",
"16",
"30",
"20"
],
"c": 3,
"w": "Firma taklifi q = P − 5; bozor taklifi 60P − 300; Qs = Qd dan P = 20.",
"k": "pr"
},
{
"t": 9,
"q": "TC = 400 + q². Firmaning zararsizlik (break-even) narxi va shu paytdagi q?",
"o": [
"P = 40; q = 20",
"P = 40; q = 40",
"P = 80; q = 20",
"P = 20; q = 40"
],
"c": 0,
"w": "ATC = 400/q + q, min q = 20: ATC = 40 = MC = 2q. P = 40 da foyda 0.",
"k": "pr"
},
{
"t": 9,
"q": "TC = 50 + 10q + q². Narx 50 dan 40 ga tushdi. Foyda qancha o‘zgaradi?",
"o": [
"100 ga kamayadi",
"175 ga kamayadi",
"350 ga kamayadi",
"175 ga oshadi"
],
"c": 1,
"w": "P=50: q=20, foyda 350; P=40: q=15, TR=600, TC=425, foyda 175 → 175 ga kamayadi.",
"k": "pr"
},
{
"t": 10,
"q": "Mukammal raqobatli tarmoqda uzoq muddatli muvozanatda iqtisodiy foyda?",
"o": [
"Nolga teng",
"Manfiy",
"Cheksiz",
"Musbat qiymatga ega bo‘ladi"
],
"c": 0,
"w": "Kirish-chiqish foydani yo‘qotadi.",
"k": "th"
},
{
"t": 10,
"q": "Iqtisodiy foyda musbat bo‘lsa, tarmoq uzoq muddatda qanday o‘zgaradi?",
"o": [
"Yangi firmalar kiradi, taklif oshadi, narx pasayadi",
"O‘zgarmaydi",
"Narx oshadi",
"Firmalar chiqib ketadi"
],
"c": 0,
"w": "Foyda kirishni jalb qiladi.",
"k": "th"
},
{
"t": 10,
"q": "Zarar ko‘rayotgan firmalar uzoq muddatda?",
"o": [
"Kirib keladi",
"Narxni pasaytiradi",
"Tarmoqdan chiqib ketadi, taklif kamayadi, narx oshadi",
"Ko‘paytiradi"
],
"c": 2,
"w": "Zarar chiqishni rag‘batlantiradi.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanat narxi nimaga teng?",
"o": [
"MC ga teng bo‘lmasdan",
"Eng yuqori narxga",
"LRAC minimumiga",
"AVC minimumiga"
],
"c": 2,
"w": "P = MC = min LRAC.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda firma hajmi?",
"o": [
"Nol",
"Bozor talabiga teng",
"LRAC minimal bo‘ladigan hajm (minimal samarali masshtab)",
"Cheksiz"
],
"c": 2,
"w": "Zararsiz ishlash.",
"k": "th"
},
{
"t": 10,
"q": "Doimiy xarajatli tarmoq uzoq muddatli taklif chizig‘i?",
"o": [
"Gorizontal (min LRAC da)",
"Yuqoriga qiyalikda (o‘suvchi taklif)",
"Vertikal",
"Pastga qiyalikda"
],
"c": 0,
"w": "Resurs narxlari o‘zgarmaydi.",
"k": "th"
},
{
"t": 10,
"q": "O‘suvchi xarajatli tarmoq uzoq muddatli taklif chizig‘i?",
"o": [
"Vertikal",
"Gorizontal",
"Pastga qiyalikda (manfiy qiyalikli)",
"Yuqoriga qiyalikda"
],
"c": 3,
"w": "Kirish resurs narxlarini oshiradi.",
"k": "th"
},
{
"t": 10,
"q": "Kamayuvchi xarajatli tarmoq uzoq muddatli taklif chizig‘i?",
"o": [
"Gorizontal",
"Vertikal",
"Pastga qiyalikda",
"Yuqoriga qiyalikda"
],
"c": 2,
"w": "Tashqi iqtisod.",
"k": "th"
},
{
"t": 10,
"q": "Talab oshganda doimiy xarajatli tarmoqda uzoq muddatda narx?",
"o": [
"Doimiy yuqori",
"Dastlabki darajaga qaytadi, miqdor oshadi",
"O‘zgarmaydi",
"Pasayadi"
],
"c": 1,
"w": "Firmalar soni oshadi.",
"k": "th"
},
{
"t": 10,
"q": "Talab pasaysa (doimiy xarajat) uzoq muddatda firmalar soni?",
"o": [
"O‘zgarmaydi",
"Oshadi",
"Kamayadi, narx min LRAC ga qaytadi",
"Nolga teng"
],
"c": 2,
"w": "Zarar → chiqish.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda P = MC = min ATC bo‘lishi nimani bildiradi?",
"o": [
"Ham allokatsion, ham ishlab chiqarish samaradorligi",
"Faqat ishlab chiqarish",
"Hech qaysi",
"Faqat allokatsion"
],
"c": 0,
"w": "P = MC; P = min AC.",
"k": "th"
},
{
"t": 10,
"q": "Texnologik yangilik (arzonlashtiruvchi) kiritilsa, uzoq muddatda narx?",
"o": [
"O‘zgarmaydi",
"Oshadi",
"Pasayadi, firmalar yangi min LRAC ga o‘tadi",
"Nolga teng"
],
"c": 2,
"w": "Innovatorlar vaqtinchalik foyda oladi.",
"k": "th"
},
{
"t": 10,
"q": "Firma bir martalik litsenziya to‘lovi to‘lasa (barcha firmalar), uzoq muddatda narx?",
"o": [
"Nolga teng",
"Oshadi (min LRAC oshadi)",
"Pasayadi (min LRAC pasayadi)",
"O‘zgarmaydi"
],
"c": 1,
"w": "FC oshadi, LRAC ko‘tariladi.",
"k": "th"
},
{
"t": 10,
"q": "Birlik soliq (tarmoq bo‘yicha), doimiy xarajatli, uzoq muddatda narx?",
"o": [
"Soliq miqdoridan kam oshadi",
"Soliq miqdoriga oshadi (xaridorga to‘liq o‘tadi)",
"Pasayadi",
"O‘zgarmaydi"
],
"c": 1,
"w": "Gorizontal taklif.",
"k": "th"
},
{
"t": 10,
"q": "Normal foyda nima?",
"o": [
"Monopol foyda",
"Maksimal foyda",
"Buxgalteriya foydasi",
"Tadbirkorning muqobil daromadini qoplaydigan minimal foyda (iqtisodiy foyda nol)"
],
"c": 3,
"w": "Iqtisodiy foyda = 0.",
"k": "th"
},
{
"t": 10,
"q": "Kirish to‘siqlari bo‘lmasa uzoq muddatda?",
"o": [
"Cheksiz",
"Iqtisodiy foyda nolga intiladi",
"Doim musbat",
"Doim manfiy bo‘lib, tarmoqdan chiqish kuchayadi"
],
"c": 1,
"w": "Erkin kirish.",
"k": "th"
},
{
"t": 10,
"q": "Bir xil firmalar tarmog‘ida uzoq muddatda firmalar soni?",
"o": [
"N = Q* · q* (hajmlar ko‘paytmasi)",
"Q* + q*",
"N = Q* / q*",
"q* / Q*"
],
"c": 2,
"w": "Bozor hajmi / firma hajmi.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda ATC bilan MC?",
"o": [
"Tengdir (ATC minimum)",
"Nolga teng",
"MC > ATC (marginal xarajat yuqori)",
"MC < ATC"
],
"c": 0,
"w": "MC ATC ni minimumda kesadi.",
"k": "th"
},
{
"t": 10,
"q": "Tashqi iqtisod (external economies) nima?",
"o": [
"Narxning oshishi",
"Firma ichidagi tejash",
"Tarmoq hajmi oshganda barcha firmalarning xarajati pasayishi",
"Soliq imtiyozi"
],
"c": 2,
"w": "Tarmoq darajasidagi samara.",
"k": "th"
},
{
"t": 10,
"q": "Mukammal raqobat uzoq muddatda nega samarali hisoblanadi?",
"o": [
"Monopoliya yo‘qligi uchun",
"Narx marginal xarajatga va minimal o‘rtacha xarajatga teng bo‘ladi",
"Foyda maksimal bo‘ladi",
"Narx doim past bo‘lgani uchun"
],
"c": 1,
"w": "Resurslar eng samarali ishlatiladi.",
"k": "th"
},
{
"t": 10,
"q": "Firma uzoq muddatda qisqa muddatli zararga uchrasa nima bo‘ladi?",
"o": [
"Foyda olib, tarmoqda qoladi",
"Kirib keladi",
"Tarmoqdan chiqadi",
"Doim ishlaydi"
],
"c": 2,
"w": "Chiqish.",
"k": "th"
},
{
"t": 10,
"q": "Doimiy xarajatli tarmoqda talab oshgandan keyin yangi muvozanatda har bir firma foydasi?",
"o": [
"Manfiy",
"Cheksiz",
"Musbat qiymatga ega bo‘ladi",
"Nolga teng"
],
"c": 3,
"w": "Kirish foydani yo‘qotadi.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda firmalar soni talab oshganda?",
"o": [
"Kamayadi",
"O‘zgarmaydi",
"Oshadi",
"Nolga teng"
],
"c": 2,
"w": "Q oshadi, q* o‘zgarmaydi.",
"k": "th"
},
{
"t": 10,
"q": "Qisqa muddatli foyda va uzoq muddatli foyda farqi?",
"o": [
"Qisqa muddatda foyda musbat bo‘lishi mumkin, uzoq muddatda nolga intiladi",
"Uzoq muddatda doim musbat",
"Qisqa muddatda doim nol",
"Ikkalasi bir xil"
],
"c": 0,
"w": "Kirish ta‘siri.",
"k": "th"
},
{
"t": 10,
"q": "Qaysi holat uzoq muddatli muvozanat shartiga zid?",
"o": [
"Foyda = 0",
"P = min LRAC",
"P = MC",
"P < min LRAC"
],
"c": 3,
"w": "P < LRAC → zarar.",
"k": "th"
},
{
"t": 10,
"q": "Resurs egalari renta oladigan tarmoq?",
"o": [
"O‘suvchi xarajatli tarmoq",
"Doimiy xarajatli (gorizontal taklifli) tarmoq",
"Hech qaysi",
"Monopol"
],
"c": 0,
"w": "Cheklangan resurs rentasi.",
"k": "th"
},
{
"t": 10,
"q": "Uzoq muddatda talab pasayganda o‘suvchi xarajatli tarmoqda narx?",
"o": [
"Oshadi",
"Boshlang‘ich darajaga qaytadi",
"Pasayadi, lekin boshlang‘ich darajadan yuqoriroq bo‘ladi",
"O‘zgarmaydi"
],
"c": 2,
"w": "Taklif pastga qiyalikda.",
"k": "th"
},
{
"t": 10,
"q": "Iste‘molchi ortiqcha foydasi uzoq muddatli muvozanatda?",
"o": [
"Foydaga teng",
"Talab egri chizig‘i ostida va narx ustidagi maydon",
"Taklif ostidagi maydon",
"Nolga teng"
],
"c": 1,
"w": "CS.",
"k": "th"
},
{
"t": 10,
"q": "Mukammal raqobatli tarmoqda har bir firmada TC = 400 + q²; bozor talabi Q = 2000 − 20P. Uzoq muddatli muvozanatda firmalar soni?",
"o": [
"80",
"90",
"60",
"30"
],
"c": 2,
"w": "P = 40, q = 20, Q = 2000 − 20·40 = 1 200; n = 1 200/20 = 60.",
"k": "pr"
},
{
"t": 10,
"q": "Mukammal raqobatli tarmoqda har bir firmada TC = 900 + q²; bozor talabi Q = 3000 − 25P. Uzoq muddatli muvozanatda narx va firmaning hajmi?",
"o": [
"P = 60; q = 30",
"P = 30; q = 30",
"P = 60; q = 60",
"P = 30; q = 60"
],
"c": 0,
"w": "LRAC min: q = √(900/1) = 30; P = LRACmin = 60.",
"k": "pr"
},
{
"t": 10,
"q": "Mukammal raqobatli tarmoqda har bir firmada TC = 225 + 0,25q²; bozor talabi Q = 1500 − 20P. Uzoq muddatli muvozanatda firmalar soni?",
"o": [
"20",
"60",
"40",
"45"
],
"c": 2,
"w": "P = 15, q = 30, Q = 1500 − 20·15 = 1 200; n = 1 200/30 = 40.",
"k": "pr"
},
{
"t": 10,
"q": "TC = 400 + q², n = 60 firma, Q = 2000 − 20P. Talab Q = 2600 − 20P ga oshdi. Qisqa muddatda har bir firmaning foydasi?",
"o": [
"400",
"276",
"0",
"352"
],
"c": 1,
"w": "Taklif Q = 60·P/2 = 30P; 2600 − 20P = 30P → P = 52; q = 26; foyda = 52·26 − (400 + 676) = 276.",
"k": "pr"
},
{
"t": 10,
"q": "Oldingi vaziyat (TC = 400 + q²): talab Q = 2600 − 20P ga oshgandan keyin uzoq muddatda firmalar soni qancha bo‘ladi?",
"o": [
"130",
"75",
"60",
"90"
],
"c": 3,
"w": "LR narx 40 ga qaytadi; Q = 2600 − 800 = 1800; q = 20 → n = 90.",
"k": "pr"
},
{
"t": 10,
"q": "O‘suvchi xarajatli tarmoq: LR taklif P = 30 + 0,02Q, talab P = 102 − 0,04Q. Uzoq muddatli muvozanat narxi?",
"o": [
"50",
"54",
"66",
"72"
],
"c": 1,
"w": "30 + 0,02Q = 102 − 0,04Q → Q = 1200; P = 54.",
"k": "pr"
},
{
"t": 10,
"q": "TC = 400 + q² bo‘lgan firmalarga yangi 500 mln so‘mlik yillik litsenziya to‘lovi (doimiy) joriy qilindi. Uzoq muddatli narx va hajm?",
"o": [
"P = 40; q = 20",
"P = 60; q = 20",
"P = 60; q = 30",
"P = 50; q = 30"
],
"c": 2,
"w": "FC = 900: q = √900 = 30; LRACmin = 2√900 = 60.",
"k": "pr"
},
{
"t": 10,
"q": "Doimiy xarajatli tarmoqda (TC = 400 + q²; Q = 2000 − 20P) har bir birlikka 6 so‘m soliq joriy etildi. Uzoq muddatda firmalar soni?",
"o": [
"48",
"60",
"66",
"54"
],
"c": 3,
"w": "AC = 400/q + q + 6: q = 20, P = 46; Q = 2000 − 920 = 1080; n = 1080/20 = 54.",
"k": "pr"
},
{
"t": 10,
"q": "TC = 400 + q². Narx 55 (P > min LRAC) bo‘lsa, qisqa muddatda firma foydasi va keyingi voqea?",
"o": [
"356,25; yangi firmalar kiradi",
"0; muvozanat",
"−175; firmalar chiqib ketadi",
"356,25; firmalar chiqib ketadi"
],
"c": 0,
"w": "q = 27,5; TR = 1512,5; TC = 1156,25; foyda 356,25 > 0 → kirish, narx 40 ga tushadi.",
"k": "pr"
},
{
"t": 10,
"q": "TC = 400 + q², P = 30. Firma natijasi va tarmoq dinamikasi?",
"o": [
"zarar 175; firmalar kirib keladi",
"foyda 0; barqaror",
"zarar 175; firmalar chiqib ketadi",
"zarar 625; to‘xtatadi"
],
"c": 2,
"w": "q = 15; TR = 450; TC = 625; zarar 175; AVC = 15 < P → ishlaydi, lekin uzoq muddatda tarmoqdan chiqish bo‘ladi.",
"k": "pr"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda har biri q = 30 ishlab chiqaruvchi 50 firma bor (Q = 1500). Talab 20% oshdi (doimiy xarajatli tarmoq). Uzoq muddatda yangi firmalar soni?",
"o": [
"20 ta kirib keladi",
"10 ta kirib keladi",
"30 ta kirib keladi",
"10 ta chiqib ketadi"
],
"c": 1,
"w": "Yangi Q = 1800; q = 30 (LRACmin o‘zgarmaydi) → n = 60, ya’ni 10 ta yangi firma.",
"k": "pr"
},
{
"t": 10,
"q": "Uzoq muddatli muvozanatda (TC = 400 + q², talab Q = 2000 − 20P) iste‘molchi ortiqcha foydasi (CS) qancha?",
"o": [
"24 000",
"48 000",
"72 000",
"36 000"
],
"c": 3,
"w": "P = 40, Q = 1200; talabning maksimal narxi 100: CS = ½·(100 − 40)·1200 = 36 000.",
"k": "pr"
}
];
