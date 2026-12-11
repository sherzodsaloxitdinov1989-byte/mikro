# Makroiqtisodiyot 2-oraliq: bazani 600 taga yetkazish uchun YANGI masalalar (2–14-mavzular, har mavzuga 4 ta = 52). Javoblar kodda hisoblanadi.
from fractions import Fraction as F
from problems3 import num

P = {t: [] for t in range(2, 15)}
def add(t, q, ok, bad, why):
    ok = num(ok) if not isinstance(ok, str) else ok
    bad = [num(b) if not isinstance(b, str) else b for b in bad]
    bad = [b for b in dict.fromkeys(bad) if b != ok]
    assert len(bad) >= 3, (t, q[:70], ok, bad)
    P[t].append((q, ok, bad[:3], why))

# 2-mavzu
C, I, G, X, M = 620, 210, 250, 180, 140
Y = C + I + G + X - M
add(2, f"Iste’mol xarajatlari {C}, yalpi xususiy investitsiyalar {I}, davlat xaridlari {G}, eksport {X}, import {M} mlrd so‘m. YaIM qancha?",
    Y, [C + I + G + X, Y - I, Y + 2 * M, Y - M], f"YaIM = C + I + G + (X − M) = {C} + {I} + {G} + ({X} − {M}) = {Y}.")
n0, n1, d1 = 960, 1134, 105
r1 = F(n1 * 100, d1); g = (r1 - n0) / n0 * 100
add(2, f"Bazis yilda nominal YaIM {n0} mlrd so‘m (deflyator 100), keyingi yilda {n1} mlrd so‘m (deflyator {d1}). Real YaIM necha foizga o‘sdi?",
    g, [F((n1 - n0) * 100, n0), g + 5, F(d1 - 100), g - 5], f"Real YaIM = {n1}/{d1}×100 = {num(r1)}; o‘sish = ({num(r1)} − {n0})/{n0} = {num(g)}%.")
add(2, "YaIM 2 000 mlrd so‘m. Chet eldan olingan birlamchi daromadlar 90, chet elga to‘langan birlamchi daromadlar 130 mlrd so‘m. YaMD qancha?",
    2000 + 90 - 130, [2000 + 130 - 90, 2000, 2000 + 90 + 130, 2000 - 90 - 130 + 40], "YaMD = YaIM + olingan − to‘langan birlamchi daromadlar = 2 000 + 90 − 130 = 1 960.")
g3 = (F(106, 100) / F(102, 100) - 1) * 100
add(2, "Real YaIM yiliga 6% ga, aholi esa 2% ga oshdi. Aholi jon boshiga real YaIM taxminan necha foizga o‘sdi?",
    g3, [4, 8, F(6, 2), 3], f"(1,06/1,02 − 1) × 100 ≈ {num(g3)}%.")
# 3-mavzu
gap = (5700 - 6000) / 6000 * 100
add(3, "Haqiqiy YaIM 5 700, potensial YaIM 6 000 mlrd so‘m. Tabiiy ishsizlik 5%, Ouken koeffitsiyenti β = 2,5. Haqiqiy ishsizlik darajasi (%) qancha?",
    7, [5, 7.5, 12.5, 2], "Uzilish = −5%; tsiklik ishsizlik = 5/2,5 = 2 pp; haqiqiy = 5 + 2 = 7%.")
add(3, "Potensial YaIM bazis yilda 1 000 edi va yiliga 3% o‘sadi. Haqiqiy YaIM shu yilda 1 010 bo‘ldi. YaIM uzilishi (potensialga nisbatan, %) qancha?",
    F(1010 - 1030, 1030) * 100, [-1, -3, F(1010 - 1000, 1000) * 100, F(20, 1010) * 100 * 2], "Potensial = 1 030; uzilish = (1 010 − 1 030)/1 030 × 100 ≈ −1,94%.")
add(3, "Real YaIM chorak bo‘yicha: 400, 396, 392, 388 mlrd so‘m. Cho‘qqidan tubgacha YaIM necha foizga pasaydi?",
    3, [1, 1.5, 4, 3.09], "(388 − 400)/400 = −3%.")
add(3, "Potensial YaIM 2 400, haqiqiy 2 520 mlrd so‘m. Tabiiy ishsizlik 5,5%, β = 2. Haqiqiy ishsizlik darajasi (%) qancha?",
    3, [5.5, 8, 2.5, 8.5], "Uzilish = +5%; tsiklik ishsizlik = −5/2 = −2,5 pp; haqiqiy = 5,5 − 2,5 = 3%.")
# 4-mavzu
add(4, "Band 1 710 ming, ishsiz 190 ming kishi (ishchi kuchi 1 900 ming). 80 ming ishsiz umidsizlanib ishchi kuchidan chiqib ketdi. Yangi ishsizlik darajasi (%) qancha?",
    F(110 * 100, 1820), [10, F(190 - 80, 1900) * 100, 5, 7], "Ishsizlar 110, ishchi kuchi 1 820; daraja = 110/1 820 ≈ 6,04%.")
add(4, "Mehnatga layoqatli aholi 5 000 ming, ishchi kuchi 3 400 ming, band 3 162 ming kishi. Ishsizlik darajasi (%) qancha?",
    7, [6.38, 4.76, 32, 8], "Ishsizlar = 3 400 − 3 162 = 238; daraja = 238/3 400 = 7%.")
add(4, "Potensial YaIM 1 500 mlrd so‘m, tabiiy ishsizlik 5%, haqiqiy 8%, β = 2. Yo‘qotilgan YaIM qancha (mlrd so‘m)?",
    90, [45, 120, 150, 60], "Uzilish = −2 × 3 = −6%; yo‘qotish = 1 500 × 0,06 = 90.")
add(4, "Potensial YaIM 2 400 mlrd so‘m, tabiiy ishsizlik 6%, haqiqiy 9%, β = 2,5. YaIM yo‘qotilishi qancha (mlrd so‘m)?",
    180, [72, 150, 216, 240], "Uzilish = 2,5 × 3 = 7,5%; yo‘qotish = 2 400 × 0,075 = 180.")
# 5-mavzu
add(5, "Iste’mol savati bazis yilda 400 000, o‘tgan yili 430 476 va joriy yilda 452 000 so‘m turdi. Savat narxi o‘tgan yilga nisbatan necha foizga oshdi?",
    F(452000 - 430476, 430476) * 100, [13, 5, 7.62 * 2, F(452000 - 400000, 400000) * 100 - 5], "(452 000 − 430 476)/430 476 × 100 = 5%.")
add(5, "Bank krediti nominal stavkasi 14%, kutilayotgan inflyatsiya 9%. Fisher tenglamasi bo‘yicha taxminiy real foiz (%) qancha?",
    5, [23, 14, 9, 1.5], "r ≈ i − π^e = 14 − 9 = 5%.")
add(5, "Pul bazasi 500 mlrd so‘m, inflyatsiya 12%. Inflyatsion soliq (emissiya orqali yo‘qotish) qancha (mlrd so‘m)?",
    60, [6, 12, 600, 440], "Inflyatsion soliq = π × M = 0,12 × 500 = 60.")
add(5, "Pul massasi 12% ga, real YaIM 4% ga oshdi, aylanish tezligi o‘zgarmadi. MV = PY bo‘yicha narxlar taxminan necha foizga o‘sadi?",
    8, [16, 12, 4, 3], "%ΔP ≈ %ΔM − %ΔY = 12 − 4 = 8.")
# 6-mavzu
add(6, "Yalpi talab Y = MV/P, M = 600, V = 4. Markaziy bank pul massasini 25% ga oshirdi. P = 2 darajasida yangi talab etilgan YaIM qancha bo‘ladi?",
    1500, [1200, 1800, 750, 3000], "Y = 600×1,25×4/2 = 1 500.")
add(6, "SRAS: Y = Y* + 4(P − Pᵉ), Y* = 1 000, kutilgan narx indeksi Pᵉ = 100, haqiqiy P = 108. Qisqa muddatli ishlab chiqarish qancha?",
    1032, [1008, 1000, 1108, 1432], "Y = 1 000 + 4 × 8 = 1 032.")
add(6, "AD: Y = 1 800 − 200P, LRAS: Y* = 1 400. Talab shoki AD ni Y = 2 000 − 200P ga siljitdi. Uzoq muddatda yangi muvozanat narxi (P) qancha?",
    3, [2, 1.5, 4, 1], "Y* = 1 400: 2 000 − 200P = 1 400 → P = 3.")
add(6, "AS: P = 0,5 + 0,001Y; AD: Y = 1 600 − 400P. Muvozanat YaIM qancha?",
    1000, [1200, 800, 1400, 1600], "Y = 1 600 − 400(0,5 + 0,001Y) → 1,4Y = 1 400 → Y = 1 000; P = 1,5.")
# 7-mavzu
add(7, "C = 150 + 0,8·Yd. Tasarrufdagi daromad Yd = 1 000. O‘rtacha iste’mol moyilligi (APC) qancha?",
    F(950, 1000), [0.8, 1.05, 0.15, 0.2], "C = 150 + 800 = 950; APC = 950/1 000 = 0,95.")
add(7, "Kapital sig‘imi (akseleratsiya koeffitsiyenti) v = 2,5. Daromad 60 birlikka oshdi. Induktsiyalangan investitsiya o‘zgarishi qancha?",
    150, [24, 60, 62.5, 250], "ΔI = v × ΔY = 2,5 × 60 = 150.")
add(7, "Investitsiya funksiyasi I = 500 − 40i. Foiz stavkasi 8% dan 6% ga pasaydi. Investitsiya qanchaga o‘zgardi?",
    80, [40, -80, 320, 180], "ΔI = −40 × (6 − 8) = +80.")
add(7, "S = −80 + 0,25·Yd. Tasarrufdagi daromad Yd = 1 200. Iste’mol hajmi qancha?",
    980, [220, 1000, 1280, 1200], "S = −80 + 300 = 220; C = Yd − S = 980.")
# 8-mavzu
add(8, "MPC = 0,8, daromad solig‘ining proporsional stavkasi t = 0,25. Investitsiya 120 birlikka oshdi. Muvozanatli YaIM qanchaga o‘zgaradi?",
    300, [600, 480, 150, 240], "Multiplikator = 1/(1 − 0,8×0,75) = 2,5; ΔY = 2,5 × 120 = 300.")
add(8, "C = 50 + 0,8Y, I = 100, G = 150 (soliqsiz, yopiq iqtisodiyot). Muvozanatli YaIM qancha?",
    1500, [1200, 300, 1000, 1875], "Y = 300/(1 − 0,8) = 1 500.")
add(8, "MPC = 0,75, muvozanatli YaIM 4 900, potensial 4 500. Inflyatsion uzilishni yopish uchun davlat xaridlarini qanchaga o‘zgartirish kerak (soliqsiz)?",
    -100, [100, -400, -300, -75], "Multiplikator 4; ΔG = −(4 900 − 4 500)/4 = −100.")
add(8, "MPC = 0,8, importga chegaraviy moyillik m = 0,1 (soliqsiz). Eksport 60 birlikka oshdi. YaIM qanchaga oshadi?",
    200, [300, 180, 60, 240], "Multiplikator = 1/(1 − 0,8 + 0,1) = 10/3; ΔY = 60 × 10/3 = 200.")
# 9-mavzu
add(9, "Pul bazasi 300, naqd/depozit c = 0,1, zaxira/depozit r = 0,1. Pul massasi qancha?",
    1650, [3000, 300, 1500, 330], "m = (1 + c)/(c + r) = 1,1/0,2 = 5,5; M = 300 × 5,5 = 1 650.")
add(9, "Pul massasi (M2) 1 200, nominal YaIM 6 000. Pul massasi 1 500 ga oshib, aylanish tezligi o‘zgarmasa, nominal YaIM qancha bo‘ladi?",
    7500, [6000, 4800, 6300, 9000], "V = 6 000/1 200 = 5; PY = 1 500 × 5 = 7 500.")
add(9, "Pulga real talab L = 0,5Y − 50i (i — foiz, %), Y = 1 000, real pul taklifi M/P = 300. Muvozanat foiz stavkasi (%) qancha?",
    4, [3, 6, 8, 2], "300 = 500 − 50i → i = 4.")
add(9, "Pul bazasi 600, c = 0,2, r = 0,2. Majburiy zaxira normasi r = 0,1 ga tushirilsa, pul massasi qanchaga oshadi?",
    600, [1800, 2400, 300, 900], "m₁ = 1,2/0,4 = 3, M = 1 800; m₂ = 1,2/0,3 = 4, M = 2 400; ΔM = 600.")
# 10-mavzu
add(10, "Byudjet daromadlari 700, xarajatlari 780 mlrd so‘m (shundan davlat qarzi bo‘yicha foiz to‘lovlari 50). Birlamchi byudjet balansi qancha?",
    -30, [-80, 50, -130, 30], "Birlamchi balans = 700 − (780 − 50) = −30.")
add(10, "Davlat qarzi 900, YaIM 3 000 mlrd so‘m. Kelgusi yili taqchillik 120 mlrd so‘m, nominal YaIM 5% ga o‘sadi. Qarz/YaIM nisbati (%) qancha bo‘ladi?",
    F(1020 * 100, 3150), [30, 34, 36, 28.5], "Qarz = 900 + 120 = 1 020; YaIM = 3 150; nisbat ≈ 32,38%.")
add(10, "Soliq bazasi B = 1 200 − 2 000t (t — stavka). Soliq tushumi eng yuqori bo‘ladigan stavka (%) qancha?",
    30, [20, 40, 50, 60], "R = 1 200t − 2 000t²; R′ = 0 → t = 0,3 (30%).")
add(10, "Progressiv soliq: 20 mln so‘mgacha — 5%, 20 dan 60 mln gacha — 15%, 60 mln dan yuqori — 25%. 100 mln so‘m daromadning o‘rtacha soliq stavkasi (%) qancha?",
    17, [25, 15, 20, 13.5], "Soliq = 1 + 6 + 10 = 17 mln; o‘rtacha = 17/100 = 17%.")
# 11-mavzu
add(11, "MPC = 0,8. Soliqlar 50 birlikka oshirildi. YaIM qanchaga o‘zgaradi?",
    -200, [-250, -50, 200, -160], "ΔY = −MPC/(1 − MPC) × ΔT = −4 × 50 = −200.")
add(11, "MPC = 0,9. Aholiga 100 birlik transfert to‘landi. YaIM qanchaga oshadi?",
    900, [1000, 100, 90, 800], "ΔY = MPC/(1 − MPC) × ΔTR = 9 × 100 = 900.")
add(11, "MPC = 0,75. Davlat xaridlari 200 ga oshdi, lekin siqib chiqarish natijasida investitsiya 50 ga kamaydi. Sof ta’sir (YaIM o‘zgarishi) qancha?",
    600, [800, 200, 1000, 400], "Multiplikator 4: 4 × 200 − 4 × 50 = 600.")
add(11, "MPC = 0,75. Retsession uzilish 300 birlik. Uzilishni faqat soliqlarni kamaytirish orqali yopish uchun soliqlar qanchaga kamaytirilishi kerak?",
    100, [75, 300, 400, 225], "Soliq multiplikatori = 3; ΔT = 300/3 = 100.")
# 12-mavzu
add(12, "Majburiy zaxira normasi 10%. Markaziy bank banklarga 80 birlik qo‘shimcha zaxira berdi (naqd chiqib ketmaydi, ortiqcha zaxira yo‘q). Depozitlar maksimal qanchaga oshadi?",
    800, [80, 8, 720, 400], "ΔD = 80 × (1/0,1) = 800.")
add(12, "Teylor qoidasi: i = π + r* + 0,5(π − π*) + 0,5·(uzilish). π = 6%, π* = 4%, r* = 2%, YaIM uzilishi −2%. Nominal foiz (%) qancha?",
    8, [9, 7, 10, 6], "i = 6 + 2 + 0,5×2 + 0,5×(−2) = 8.")
add(12, "Pul multiplikatori 4. Markaziy bank ochiq bozorda 90 mlrd so‘mlik obligatsiya sotib oldi. Pul massasi qanchaga oshadi?",
    360, [90, 22.5, 450, 180], "ΔM = 4 × 90 = 360.")
add(12, "Qayta moliyalash stavkasi 14%, kutilayotgan inflyatsiya 9,5%. Taxminiy real foiz (%) qancha?",
    4.5, [23.5, 9.5, 14, 1.5], "r ≈ 14 − 9,5 = 4,5.")
# 13-mavzu
add(13, "IS: Y = 2 800 − 80i; LM: Y = 1 200 + 120i. Muvozanatli daromad Y qancha?",
    2160, [1600, 2400, 1920, 2800], "1 600 = 200i → i = 8; Y = 2 800 − 640 = 2 160.")
add(13, "Yuqoridagi shartda (IS: Y = 2 800 − 80i; LM: Y = 1 200 + 120i) pul taklifi oshib LM: Y = 1 600 + 120i bo‘ldi. Yangi muvozanat daromadi qancha?",
    2320, [2160, 2480, 2000, 1840], "1 200 = 200i → i = 6; Y = 2 800 − 480 = 2 320.")
add(13, "Yuqoridagi dastlabki shartda (IS: Y = 2 800 − 80i; LM: Y = 1 200 + 120i) fiskal kengayish IS ni Y = 3 000 − 80i ga siljitdi. Daromad qanchaga oshadi?",
    120, [200, 160, 80, 240], "1 800 = 200i → i = 9; Y = 3 000 − 720 = 2 280; ΔY = 2 280 − 2 160 = 120.")
add(13, "Yuqoridagi fiskal kengayishda foiz 8% dan 9% ga ko‘tarildi. Investitsiya funksiyasi I = 500 − 30i bo‘lsa, siqib chiqarilgan investitsiya qancha?",
    -30, [30, -270, -240, -60], "ΔI = −30 × 1 = −30.")
# 14-mavzu
add(14, "Xarrod–Domar: jamg‘arish normasi 24%, kapital sig‘imi 3. Kafolatlangan o‘sish sur’ati (%) qancha?",
    8, [72, 12, 24, 6], "G_w = s/v = 0,24/3 = 8%.")
add(14, "YaIM 5%, kapital 4%, mehnat 1% ga o‘sdi. Kapital ulushi 0,4 bo‘lsa, Solou qoldig‘i (TFP o‘sishi, %) qancha?",
    2.8, [3, 1.6, 1.0, 5], "A = 5 − 0,4×4 − 0,6×1 = 2,8.")
add(14, "YaIM yiliga 3,5% o‘sadi. «70 qoidasi» bo‘yicha necha yilda ikki baravar oshadi?",
    20, [35, 24.5, 10, 7], "70/3,5 = 20 yil.")
add(14, "Real YaIM 4% ga, aholi 1% ga oshdi. Aholi jon boshiga real YaIM taxminan necha foizga o‘sdi?",
    F(104, 101) * 100 - 100, [3, 5, 4, 1], "(1,04/1,01 − 1) × 100 ≈ 2,97%.")
