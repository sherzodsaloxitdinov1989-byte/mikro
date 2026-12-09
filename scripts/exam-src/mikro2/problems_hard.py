# Mikroiqtisodiyot 2-oraliq: 331-25 va 332-25 guruhlari uchun murakkabroq ko‘p bosqichli masalalar (har mavzuga 6 ta)
import math
from problems import n, mk
def H1():
    L = []
    # A: 4 paxta/12 bug‘doy, B: 6 paxta/9 bug‘doy, har biri 100 soat; avtarkiyada 50/50
    L.append(mk("Bir ish soatida A mamlakat 4 t paxta yoki 12 t bug‘doy, B mamlakat 6 t paxta yoki 9 t bug‘doy yetishtiradi; har birida 100 ish soati bor. Savdosiz har ikkisi vaqtni teng bo‘ladi. B paxtada, A bug‘doyda ixtisoslashib, 300 t paxtani 600 t bug‘doyga almashtirsa, B mamlakat savdodan qo‘shimcha qancha bug‘doy oladi (paxta miqdori o‘zgarmasdan)?",
        "150 t", ["100 t", "300 t", "50 t"], "B savdosiz: 300 t paxta + 450 t bug‘doy. Ixtisoslashuvda: 600 t paxta; 300 t ni 600 t bug‘doyga almashtiradi → 300 t paxta + 600 t bug‘doy: +150 t bug‘doy."))
    L.append(mk("Marginal foyda MB = 90 − 3q, marginal xarajat MC = 10 + 0,5q². Optimal hajm q* va shu hajmdagi umumiy sof foyda (∫MB − ∫MC)?", "q = 10; 483,33", ["q = 10; 750", "q = 30; 1 350", "q = 8; 440"], "90 − 3q = 10 + 0,5q² → q² + 6q − 160 = 0 → q = 10. TB = 90q − 1,5q² = 750; TC = 10q + q³/6 = 266,67; sof foyda 483,33."))
    L.append(mk("Tushum 900, yollangan ishchilar 300, xomashyo 250, buxgalteriya amortizatsiyasi 40 (iqtisodiy eskirish 70). Egasining 400 mln kapitali yiliga 9% bilan bankka qo‘yilishi, o‘z mehnati esa boshqa joyda 120 mln berishi mumkin. Iqtisodiy foyda?", "124", ["154", "310", "280"], "900 − 300 − 250 − 70 − 36 − 120 = 124 (iqtisodiy eskirish, kapital foizi va o‘z mehnati qiymati hisobga olinadi)."))
    L.append(mk("PIC: X² + Y² = 2500. X = 30 nuqtadagi marginal muqobil xarajat (MRT = X/Y) va X ni 30 dan 40 gacha oshirishda o‘rtacha muqobil xarajat?", "0,75; 1", ["0,75; 0,75", "1,33; 0,75", "1,33; 1"], "X=30 → Y=40, MRT = 30/40 = 0,75. X=40 → Y=30: ΔY/ΔX = 10/10 = 1."))
    L.append(mk("Kuniga 6 soat bor. 1,2,..-soatning chekli qiymati: o‘qish [90,70,50,40,20,10], ishlash [30,25,20,15,10,5]. Umumiy qiymatni maksimallashtiradigan taqsimot va qiymat?", "4 soat o‘qish, 2 soat ish; 305", ["3 soat o‘qish, 3 soat ish; 285", "6 soat o‘qish; 280", "5 soat o‘qish, 1 soat ish; 300"], "Eng yuqori 6 chekli qiymat: 90,70,50,40,30,25 → o‘qish 4 (250), ish 2 (55) → 305."))
    L.append(mk("Mehnat resursi 120 soat. 1 X uchun 2 soat, 1 Y uchun 3 soat. X ishlab chiqarishda unumdorlik 1,5 baravar oshdi. X = 30 da Y ning maksimal miqdori qancha o‘sadi?", "6,67", ["10", "13,33", "3,33"], "Avval: 2·30 + 3Y = 120 → Y = 20. Keyin X uchun soat/birlik 4/3: 40 + 3Y = 120 → Y = 26,67; o‘sish 6,67."))
    assert len(L) == 6; return L
def H2():
    L = []
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P. Sotuvchilarga birlik uchun 12 so‘m soliq solindi. Sotuvchi oladigan sof narx va sof yo‘qotish (DWL)?", "76; 96", ["88; 96", "76; 192", "80; 96"], "Xaridor narxi (400+80+48)/6 = 88, Q = 224; sotuvchi 88 − 12 = 76. DWL = ½·12·(240 − 224) = 96."))
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P. Ishlab chiqaruvchilarga birlik uchun 6 so‘m subsidiya berildi. Budjet xarajati va DWL?", "1 488; 24", ["1 440; 24", "1 488; 48", "1 440; 12"], "Qs = −56 + 4P → P = 76, Q = 248. Xarajat = 6·248 = 1 488. DWL = ½·6·(248 − 240) = 24."))
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P. Narx 60 so‘mda cheklandi va qora bozor paydo bo‘ldi (sotuv Q = taklif). Qora bozor narxi va sof yo‘qotish (DWL)?", "120; 2 400", ["60; 2 400", "120; 1 200", "120; 4 800"], "Qs(60) = 160. Qora bozorda xaridor to‘laydigan narx (400 − 160)/2 = 120. DWL = ½·(120 − 60)·(240 − 160) = 2 400."))
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P muvozanatidagi elastikliklar bo‘yicha soliq yukining xaridorga tushadigan ulushi?", "66,7%", ["33,3%", "50%", "75%"], "P = 80, Q = 240. |Ed| = 2·80/240 = 0,67; Es = 4·80/240 = 1,33. Xaridor ulushi = Es/(Es+|Ed|) = 66,7%."))
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P. Davlat kafolatli narx 100 so‘mda ortiqcha mahsulotni sotib oladi. Davlat xarajati?", "12 000", ["32 000", "20 000", "6 000"], "Qd = 200, Qs = 320; davlat 120 birlikni 100 dan oladi = 12 000."))
    L.append(mk("Qd = 400 − 2P, Qs = −80 + 4P. Litsenziya kvotasi Q = 180 ga cheklandi. Litsenziyaning birlikka rentasi va jami renta?", "45; 8 100", ["45; 4 050", "30; 5 400", "65; 11 700"], "Xaridor narxi (400 − 180)/2 = 110; sotuvchi minimal narxi (180 + 80)/4 = 65. Renta 45; jami 45·180 = 8 100."))
    assert len(L) == 6; return L
def H3():
    L = []
    L.append(mk("Q = 300 − 3P, Qs = −60 + 6P. Sotuvchilarga 9 so‘m soliq solindi. Xaridorga tushgan soliq yuki (birlik uchun)?", "6", ["9", "3", "4,5"], "Dastlab P = 40. Soliqdan so‘ng 300 − 3P = −114 + 6P → P = 46. Xaridor 6, sotuvchi 3."))
    L.append(mk("Q = 300 − 3P. |E| = 2 bo‘ladigan narx?", "66,67", ["50", "100", "80"], "3P/(300 − 3P) = 2 → 9P = 600 → P = 66,67."))
    L.append(mk("Narx 20, 25, 30 da talab 120, 90, 70. 20→25 va 25→30 intervallardagi o‘rta nuqta elastikliklari?", "1,29; 1,38", ["1,00; 1,11", "1,67; 1,71", "1,38; 1,29"], "(30/105)/(5/22,5) = 1,29; (20/80)/(5/27,5) = 1,38."))
    L.append(mk("Firma X va Y sotadi (boshlang‘ich tushumlar teng, 100 dan). Px 10% oshdi; Ed_x = −1,5; kesishgan elastiklik e_xy = 0,8. Jami tushum o‘zgarishi?", "+0,75%", ["−6,5%", "+1,5%", "0%"], "X tushumi: 1,1·0,85 = 0,935; Y tushumi: 1,08. Jami 201,5 → +0,75%."))
    L.append(mk("Es = 2, |Ed| = 0,5. Sotuvchilarga 10 so‘m soliq solinsa, xaridor narxi qanchaga oshadi?", "8", ["2", "5", "10"], "Xaridor ulushi 2/(2 + 0,5) = 80% → 8 so‘m."))
    L.append(mk("Xaridor byudjetining 40% i X tovarga ketadi, uning daromad elastikligi 0,5. O‘rtacha daromad elastikligi 1 bo‘lsa, qolgan tovarlar daromad elastikligi?", "1,33", ["0,75", "1,5", "2"], "0,4·0,5 + 0,6·E = 1 → E = 0,8/0,6 = 1,33."))
    assert len(L) == 6; return L
def H4():
    L = []
    L.append(mk("U = x^0,3·y^0,5·z^0,2, M = 1000, Px = 5, Py = 10, Pz = 4. Optimal savat?", "x = 60, y = 50, z = 50", ["x = 40, y = 50, z = 75", "x = 100, y = 50, z = 125", "x = 60, y = 100, z = 50"], "Kobb–Duglas: x = 0,3M/Px = 60; y = 0,5M/Py = 50; z = 0,2M/Pz = 50."))
    L.append(mk("U = x·y, M = 600, Py = 10. X ning dastlabki 20 birligi 10 dan, undan keyingilari 20 dan. Optimal savat va foydalilik?", "x = 20, y = 40; U = 800", ["x = 30, y = 30; U = 900", "x = 25, y = 30; U = 750", "x = 20, y = 30; U = 600"], "Egilgan byudjet: 20 birlikdan keyin qo‘shimcha x qimmat. 20 dan ortiq x ni olish U = 800 − 2x′² ni pasaytiradi → burchak: x = 20, y = 40, U = 800."))
    L.append(mk("U = c1·c2, y1 = 150, y2 = 110, r = 10%. Optimal jamg‘arma (1-davrda)?", "25", ["50", "0", "12,5"], "PV = 150 + 110/1,1 = 250; c1 = 125 → jamg‘arma 150 − 125 = 25."))
    L.append(mk("U = C·L (L — dam olish), T = 16 soat, w = 20, ishlamasdan daromad 80. Optimal ish soatlari?", "6", ["8", "10", "3"], "L = (T·w + N)/(2w) = (320 + 80)/40 = 10; ish = 16 − 10 = 6."))
    L.append(mk("U = √(x·y), M = 400, Py = 8. Px 4 dan 8 ga oshdi. Foydalilik necha foizga o‘zgaradi?", "−29,3%", ["−50%", "−25%", "−41,4%"], "x: 50 → 25; U: √(50·25) = 35,36 → √(25·25) = 25; 25/35,36 = 0,707 → −29,3%."))
    L.append(mk("MUx = 40 − 2x, MUy = 60 − 3y, Px = 2, Py = 3, M = 40. Optimal x va y?", "x = 8, y = 8", ["x = 10, y = 6,67", "x = 5, y = 10", "x = 12, y = 5,33"], "(40 − 2x)/2 = (60 − 3y)/3 → x = y; 2x + 3y = 40 → x = y = 8."))
    assert len(L) == 6; return L
def H5():
    L = []
    x0 = 360 / 12; xh = x0 * math.sqrt(3)
    L.append(mk("U = √(xy), M = 360, Px 6 dan 2 ga tushdi. Xiks (Hicks) bo‘yicha almashtirish samarasi (x ning o‘zgarishi)?", n(xh - x0), ["30", n(90 - xh), "60"], "x0 = 30; Xiks talab x_h = x0·√(P0/P1) = 30·√3 = 51,96 → SE = 21,96 (Slutskiy bo‘yicha 30)."))
    L.append(mk("Oddiy narx elastikligi −1,2, tovarga xarajat ulushi 0,25, daromad elastikligi 1,6. Xiks elastikligi?", "−0,8", ["−1,6", "−1,0", "+0,4"], "e_h = e + s·e_M = −1,2 + 0,25·1,6 = −0,8."))
    L.append(mk("U = √(xy), M0 = 400. Px 4 dan 16 ga oshdi. CV va EV?", "CV = 400; EV = 200", ["CV = 200; EV = 400", "CV = 300; EV = 300", "CV = 400; EV = 400"], "CV = M0(√(P1/P0) − 1) = 400·(2 − 1) = 400; EV = M0(1 − √(P0/P1)) = 400·(1 − 0,5) = 200."))
    L.append(mk("Tovar uchun Xiks elastiklik −0,3, daromad elastikligi −0,6. Giffen bo‘lishi uchun xarajat ulushi kamida?", "50%", ["30%", "60%", "18%"], "e = e_h − s·e_M > 0 → 0,6s > 0,3 → s > 0,5."))
    L.append(mk("Narxlar P0 = (4; 6), P1 = (5; 5); eski savat (30; 20), yangi (28; 22). Laspeyres va Paasche narx indekslari?", "1,042; 1,025", ["1,025; 1,042", "1,042; 1,042", "1,000; 1,025"], "Laspeyres 250/240 = 1,042; Paasche 250/244 = 1,025."))
    L.append(mk("x = 0,6M/Px, M = 300, Px 5 dan 10 ga oshdi. Slutskiy bo‘yicha daromad samarasi?", "−10,8", ["−7,2", "−18", "10,8"], "x0 = 36, x1 = 18; M′ = 300 + 5·36 = 480; xs = 28,8; IE = x1 − xs = −10,8."))
    assert len(L) == 6; return L
def H6():
    L = []
    L.append(mk("u(W) = ln W. Boylik 100 yoki 400 (ehtimol 0,5 dan). Aniq ekvivalent (CE)?", "200", ["250", "225", "150"], "EU = ½(ln100 + ln400) = ln200 → CE = 200 (geometrik o‘rtacha)."))
    L.append(mk("u(W) = √W, W = 1000, 0,2 ehtimol bilan 600 yo‘qotadi. Sug‘urta uchun to‘lashga tayyor maksimal mukofot?", "141,6", ["120", "600", "160"], "EU = 0,8√1000 + 0,2√400 = 29,30; CE = 858,4; maksimal mukofot 1000 − 858,4 = 141,6."))
    L.append(mk("Ikki aktiv: σ1 = 30%, σ2 = 20%, ρ = 0,5; ulushlar 0,6 va 0,4. Portfel standart og‘ishi?", "23,07%", ["26%", "19,7%", "24%"], "σp² = 0,36·900 + 0,16·400 + 2·0,6·0,4·0,5·30·20 = 532 → 23,07."))
    L.append(mk("Loyiha 0,4 ehtimol bilan +500, 0,6 ehtimol bilan −200. Natija oldindan to‘liq ma‘lum bo‘lsa (faqat muvaffaqiyatda sarflanadi), axborotning qiymati?", "120", ["200", "80", "60"], "Axborotsiz EV = 200 − 120 = 80; axborot bilan 0,4·500 = 200; farq 120."))
    L.append(mk("u(W) = √W, W = 400, lotereya dispersiyasi 3600. Arrou–Pratt bo‘yicha taxminiy tavakkalchilik mukofoti?", "2,25", ["4,5", "1,125", "22,5"], "A = −u″/u′ = 1/(2W) = 0,00125; RP ≈ ½·A·σ² = 0,5·0,00125·3600 = 2,25."))
    L.append(mk("u(W) = √W. Boylik 36 (0,25), 100 (0,5), 256 (0,25). Tavakkalchilik mukofoti (EV − CE)?", "12,75", ["10,5", "110,25", "13,5"], "EU = 10,5 → CE = 110,25; EV = 123; mukofot 12,75."))
    assert len(L) == 6; return L
def H7():
    L = []
    k = 0.5 ** 0.4; Lq = 100 / k; Kq = 0.5 * Lq; C = 6 * Lq + 8 * Kq
    L.append(mk("Q = L^0,6·K^0,4, w = 6, r = 8. Q = 100 ni minimal xarajat bilan ishlab chiqarish xarajati?", n(C), [n(C * 1.5), n(6 * 100 + 8 * 100), n(C / 2)], "MPL/MPK = (0,6K)/(0,4L) = w/r → K = 0,5L; Q = 0,758L = 100 → L = 131,9, K = 66,0; C = 1 319,5 (Koeffitsientlar ko‘rsatkichlarga bog‘liq)."))
    L.append(mk("Q = 10·K^0,5·L^0,5, K = 16 (qisqa muddat), w = 5, mahsulot narxi 2. Foydani maksimallashtiruvchi L va Q?", "L = 64; Q = 320", ["L = 8; Q = 113", "L = 16; Q = 160", "L = 100; Q = 400"], "Q = 40√L; MPL = 20/√L; 2·20/√L = 5 → √L = 8 → L = 64; Q = 320."))
    L.append(mk("Q = K·L², Q = 1000: L = 10 da K = 10. L = 20 ga oshganda K qancha kamayadi va o‘rtacha |MRTS| (ΔK/ΔL)?", "7,5; 0,75", ["5; 0,5", "7,5; 1,5", "10; 1"], "K = 1000/400 = 2,5; ΔK = 7,5; ΔK/ΔL = 0,75."))
    L.append(mk("Q = min(2L, K), w = 4, r = 2. r 4 gacha oshsa, birlik mahsulot xarajati necha foizga oshadi?", "50%", ["100%", "25%", "33%"], "Birlikka L = 0,5, K = 1: 0,5·4 + 2 = 4; r = 4: 2 + 4 = 6 → +50%."))
    g = 1.1 * 1.2 ** 0.7 * 1.1 ** 0.3
    L.append(mk("Q = A·K^0,3·L^0,7. A 10% oshdi, L 20%, K 10% oshdi. Q necha foizga o‘sadi?", f"{n((g-1)*100)}%", ["16,9%", "40%", "30%"], f"1,1·1,2^0,7·1,1^0,3 = {n(g)} → {n((g-1)*100)}% o‘sish."))
    L.append(mk("Q = 90L² − L³. Ishlab chiqarishning II bosqichi (rasional hudud) qaysi L oralig‘ida?", "45 ≤ L ≤ 60", ["30 ≤ L ≤ 45", "30 ≤ L ≤ 60", "0 ≤ L ≤ 45"], "AP = 90L − L² maksimumi L = 45; MP = 180L − 3L² = 0 → L = 60. II bosqich: 45–60."))
    assert len(L) == 6; return L
def H8():
    L = []
    q = math.sqrt(500 / 0.02); ac = 500 / q + 6 + 0.02 * q
    L.append(mk("TC = 500 + 6q + 0,02q². AC minimal bo‘ladigan q va minimal AC?", f"q = {n(q)}; AC = {n(ac)}", [f"q = {n(q/2)}; AC = {n(500/(q/2)+6+0.02*q/2)}", f"q = {n(q)}; AC = {n(ac+3)}", f"q = {n(q*2)}; AC = {n(500/(q*2)+6+0.02*q*2)}"], "AC = 500/q + 6 + 0,02q; dAC/dq = 0 → q = √(500/0,02) = 158,11; AC = 12,32 (MC = AC)."))
    A, B = 0.6, 0.4; c = (10 / A) ** A * (20 / B) ** B; cw = (10 / B) ** B * (20 / A) ** A
    L.append(mk("Q = K^0,4·L^0,6, w = 10, r = 20. Uzoq muddatli o‘rtacha xarajat (LRAC)?", n(c), [n(cw), n(30), n(10 * 20 / 0.24 / 10)], "LRAC = (w/0,6)^0,6·(r/0,4)^0,4 = 16,67^0,6 · 50^0,4."))
    L.append(mk("SRTC = 4K + Q²/K. K = 50 da qotgan. Q = 140 ishlab chiqarilsa, qisqa muddatli xarajat LRTC dan qancha ortiq (LRTC = 4Q)?", "32", ["592", "560", "16"], "SRTC = 200 + 19600/50 = 592; LRTC = 4·140 = 560; farq 32."))
    L.append(mk("TC = 1000 + 4q + 0,01q². q = 200 da masshtab samarasi koeffitsienti S = AC/MC va xulosa?", "1,375; masshtab iqtisodi", ["0,73; masshtab iqtisodsizligi", "1,375; masshtab iqtisodsizligi", "0,73; masshtab iqtisodi"], "AC = 5 + 4 + 2 = 11; MC = 4 + 0,02·200 = 8; S = 1,375 > 1: uzoq muddatda AC kamayadi."))
    L.append(mk("Har safar kumulyativ ishlab chiqarish ikki baravar oshganda birlik xarajati 20% kamayadi. 1-birlik 100 bo‘lsa, 8-birlik xarajati?", "51,2", ["60", "40", "64"], "8 = 2³ → 100·0,8³ = 51,2."))
    L.append(mk("A va B ni birga ishlab chiqarish xarajati 500 + 2qa + 3qb, alohida 400 + 2qa va 300 + 3qb. Ko‘lam iqtisodi (tejam)?", "200", ["100", "300", "700"], "Alohida doimiy 700, birga 500 → tejam 200."))
    assert len(L) == 6; return L
def H9():
    L = []
    L.append(mk("TC = 200 + 10q + 0,5q², P = 50. Birlikka 4 so‘m soliq joriy qilindi. Optimal q va foyda?", "q = 36; foyda 448", ["q = 40; foyda 440", "q = 36; foyda 592", "q = 38; foyda 446"], "MC + t = P → 10 + q + 4 = 50 → q = 36; TR = 1 800; soliq 144; TC = 1 208; foyda 448."))
    L.append(mk("40 ta bir xil firma, har birining TC = 100 + q², talab Q = 1500 − 10P. Qisqa muddatli muvozanatda har bir firma foydasi?", "525", ["625", "1 250", "425"], "Firma q = P/2; bozor 20P = 1500 − 10P → P = 50; q = 25; foyda 1 250 − (100 + 625) = 525."))
    L.append(mk("VC = q³ − 9q² + 30q, FC = 50. Qisqa muddatli yopilish narxi?", "9,75", ["9", "10,5", "30"], "AVC = q² − 9q + 30 minimumi q = 4,5: 20,25 − 40,5 + 30 = 9,75."))
    L.append(mk("MC = 10 + 0,5q. P = 30 da firma taklifining narx bo‘yicha elastikligi?", "1,5", ["2", "0,5", "0,75"], "q = 2P − 20 = 40; E = (dq/dP)·P/q = 2·30/40 = 1,5."))
    L.append(mk("40 ta firma, har birining TC = 100 + q² (q = P/2). P = 50 da bozor ishlab chiqaruvchi ortiqcha foydasi (PS = TR − VC)?", "25 000", ["21 000", "20 000", "12 500"], "Har firma: TR = 1 250, VC = 625 → PS = 625; 40 firmada 25 000 (foyda 21 000 + FC 4 000)."))
    L.append(mk("TC = 200 + q², quvvat chegarasi q ≤ 15, P = 40. Optimal q va foyda?", "q = 15; foyda 175", ["q = 20; foyda 200", "q = 15; foyda 375", "q = 20; foyda 0"], "P = MC → q = 20 > 15, shuning uchun q = 15: TR = 600, TC = 425, foyda 175."))
    assert len(L) == 6; return L
def H10():
    L = []
    L.append(mk("TC = 900 + q², talab Q = 4200 − 40P. Har bir firmaga 700 lik bir martalik yillik to‘lov joriy etildi. Uzoq muddatli muvozanatda firmalar soni?", "25", ["60", "40", "30"], "FC = 1 600: q = 40, P = 80; Q = 4 200 − 3 200 = 1 000; n = 25."))
    L.append(mk("O‘suvchi xarajatli tarmoq: LR taklif P = 20 + 0,01Q, talab P = 120 − 0,015Q. Taklif beruvchilarga birlik soliq 10 joriy etilsa, xaridor narxi va hajm?", "66; 3 600", ["70; 3 600", "66; 4 000", "60; 3 600"], "Taklif P = 30 + 0,01Q; 30 + 0,01Q = 120 − 0,015Q → Q = 3 600; xaridor narxi 120 − 54 = 66."))
    L.append(mk("n = 60 firma, TC = 900 + q²; talab Q = 5600 − 40P ga ko‘tarildi. Qisqa muddatda har bir firma foydasi?", "700", ["3 200", "2 500", "350"], "Taklif 30P; 70P = 5 600 → P = 80; q = 40; foyda 3 200 − (900 + 1 600) = 700."))
    L.append(mk("Tarmoqda TC = 900 + q² firmalar, Q = 4200 − 40P. Yangi texnologiya (TC = 400 + q²) joriy etildi. Uzoq muddatda firmalar soni?", "130", ["60", "65", "87"], "P = 2√400 = 40; q = 20; Q = 4 200 − 1 600 = 2 600; n = 130."))
    L.append(mk("O‘suvchi xarajatli tarmoq: LR taklif P = 20 + 0,01Q, muvozanat Q = 4 000, P = 60. Resurs egalari oladigan renta?", "80 000", ["160 000", "240 000", "40 000"], "Renta = ½·(60 − 20)·4 000 = 80 000."))
    pn = 2 * math.sqrt(400 * 2)
    L.append(mk("TC = 400 + q². Ish haqi oshib, marginal xarajat qiyaligi ikki baravar (TC = 400 + 2q²) bo‘ldi. Uzoq muddatli narx necha foizga oshadi?", f"{n((pn/40-1)*100)}%", ["100%", "50%", "25%"], "Eski P = 2√400 = 40; yangi P = 2√(400·2) = 56,57 → +41,4%."))
    assert len(L) == 6; return L
PH = {1: H1(), 2: H2(), 3: H3(), 4: H4(), 5: H5(), 6: H6(), 7: H7(), 8: H8(), 9: H9(), 10: H10()}
