# Makroiqtisodiyot 2-oraliq nazorati (1–18-mavzular): 2–14-mavzular uchun YANGI hisob-kitob masalalari (96 ta). Javoblar kodda hisoblanadi.
from fractions import Fraction as F

def num(x, nd=2):
    x = F(x)
    s = "−" if x < 0 else ""
    x = abs(x)
    if x.denominator == 1: return s + f"{int(x):,}".replace(",", " ")
    return s + f"{float(x):.{nd}f}".rstrip("0").rstrip(".").replace(".", ",")

P = {t: [] for t in range(2, 15)}
def add(t, q, ok, bad, why):
    ok = num(ok) if not isinstance(ok, str) else ok
    bad = [num(b) if not isinstance(b, str) else b for b in bad]
    bad = [b for b in dict.fromkeys(bad) if b != ok]
    assert len(bad) >= 3, (t, q[:70], ok, bad)
    P[t].append((q, ok, bad[:3], why))

# ---------------- 2-mavzu (10) ----------------
for C, NI, Dep, G, X, M in [(540, 160, 70, 190, 120, 150), (880, 240, 110, 300, 210, 260)]:
    Y = C + NI + Dep + G + X - M
    add(2, f"Iste’mol xarajatlari {C}, sof investitsiyalar {NI}, amortizatsiya {Dep}, davlat xaridlari {G}, eksport {X}, import {M} mlrd so‘m. YaIM qancha?",
        Y, [Y - Dep, Y + Dep, C + NI + G + X - M, Y + 2 * M], f"Yalpi investitsiya = {NI} + {Dep} = {NI+Dep}; YaIM = {C} + {NI+Dep} + {G} + ({X} − {M}) = {Y}.")
for GDP, Dep in [(1250, 140), (760, 85)]:
    add(2, f"YaIM {GDP} mlrd so‘m, asosiy kapital iste’moli (amortizatsiya) {Dep} mlrd so‘m. Sof ichki mahsulot (SIM) qancha?",
        GDP - Dep, [GDP + Dep, GDP, GDP - 2 * Dep], f"SIM = YaIM − amortizatsiya = {GDP} − {Dep} = {GDP-Dep}.")
for n0, n1, d0, d1 in [(500, 624, 100, 120), (840, 1020, 100, 125)]:
    r1 = F(n1 * 100, d1); g = (r1 - n0) / n0 * 100
    add(2, f"Bazis yilda nominal YaIM {n0} mlrd so‘m (deflyator {d0}), joriy yilda {n1} mlrd so‘m (deflyator {d1}). Real YaIM bazis yilga nisbatan necha foizga o‘sdi?",
        g, [F((n1 - n0) * 100, n0), g + 5, F(n1 * 100, n0) - 100 - (d1 - 100), F(d1 - 100)], f"Real YaIM = {n1}/{d1}·100 = {num(r1)}; o‘sish = ({num(r1)} − {n0})/{n0} = {num(g)}%.")
add(2, "YaMD 1 480, amortizatsiya 160, sof bilvosita soliqlar 120 mlrd so‘m. Milliy daromad (MD) qancha?",
    1480 - 160 - 120, [1480 - 160, 1480 - 120, 1480 + 160 + 120, 1480 - 160 + 120], "MD = YaMD − amortizatsiya − sof bilvosita soliqlar = 1 480 − 160 − 120 = 1 200.")
add(2, "Milliy daromad 1 000, korxonalarning taqsimlanmagan foydasi 90, foyda solig‘i 60, ijtimoiy sug‘urta badallari 70, transfert to‘lovlari 110 mlrd so‘m. Shaxsiy daromad (ShD) qancha?",
    1000 - 90 - 60 - 70 + 110, [1000 - 90 - 60 - 70, 1000 + 110, 1000 - 90 - 60 - 70 - 110, 1000 - 220 + 70], "ShD = MD − taqsimlanmagan foyda − foyda solig‘i − ijtimoiy badallar + transfertlar = 1 000 − 90 − 60 − 70 + 110 = 890.")
add(2, "Zanjir: dehqon 60 mln so‘mlik paxta sotdi; to‘qimachilik korxonasi undan 150 mln so‘mlik mato tayyorladi; tikuvchilik firmasi matodan 340 mln so‘mlik kiyim tikib, do‘konga sotdi. Zanjir bo‘yicha YaIMga qo‘shilgan jami qiymat qancha (mln so‘m)?",
    340, [60 + 150 + 340, 340 - 150, 150 + 340, 340 + 60], "Jami qo‘shilgan qiymat = yakuniy mahsulot qiymati = 340 (60 + 90 + 190).")
add(2, "Nominal YaIM 840, real YaIM 700 mlrd so‘m. YaIM deflyatori (bazis yil = 100) qancha?",
    120, [F(700 * 100, 840), 140, 84, 17], "Deflyator = nominal / real × 100 = 840/700 × 100 = 120.")

# ---------------- 3-mavzu (6) ----------------
add(3, "Haqiqiy YaIM 9 200, potensial YaIM 10 000 mlrd so‘m. YaIM uzilishi potensialga nisbatan necha foiz?",
    -8, [8, F(800, 9200) * 100, -F(8, 10), 92], "Uzilish = (9 200 − 10 000)/10 000 = −8% (retsession).")
add(3, "Potensial YaIM 4 500 mlrd so‘m. Iqtisodiyot isitilgan: haqiqiy YaIM potensialdan 4% yuqori. Haqiqiy YaIM qancha?",
    4680, [4320, 4504, 4680 + 180, 4500 + 4], "4 500 × 1,04 = 4 680 mlrd so‘m (inflyatsion uzilish).")
add(3, "Ouken qonuni: tsiklik ishsizlik 1 pp ga oshsa, YaIM potensialdan 2 pp ga past bo‘ladi. Tsiklik ishsizlik 2,5 pp ga teng. Potensial YaIM 3 000 bo‘lsa, haqiqiy YaIM qancha?",
    2850, [2925, 3150, 2500, 3000 - 2.5], "Uzilish = −2 × 2,5 = −5%; Y = 3 000 × 0,95 = 2 850.")
add(3, "Ouken qonuni (β = 2): YaIM uzilishi −6%. Tsiklik ishsizlik necha foiz punktga oshgan?",
    3, [6, 12, F(1, 3), F(3, 2)], "Tsiklik ishsizlik = uzilish / β = 6/2 = 3 pp.")
add(3, "Iqtisodiyotda real YaIM bir yilda 250 dan 235 mlrd so‘mga tushdi. Iqtisodiy faollik necha foizga pasaygan?",
    -6, [-15, -6.38, 6, -F(15, 235) * 100 - 1], "(235 − 250)/250 = −6%.")
add(3, "Potensial YaIM yiliga 3% o‘smoqda va hozir 800 mlrd so‘m. 2 yildan keyin potensial YaIM qancha bo‘ladi (mlrd so‘m)?",
    F(800 * 103 * 103, 10000), [848, 856, 824, 800 + 6], "800 × 1,03² = 848,72.")

# ---------------- 4-mavzu (7) ----------------
add(4, "Ishchi kuchi 3 000 ming kishi, shundan 2 760 ming kishi band. Ishsizlik darajasi qancha (%)?",
    8, [F(240, 2760) * 100, 7.2, 9.2, 92], "Ishsizlar = 3 000 − 2 760 = 240; 240/3 000 = 8%.")
add(4, "Mehnatga layoqatli aholi 4 000 ming kishi; band 2 400 ming, ishsiz 200 ming kishi. Ishchi kuchida ishtirok darajasi qancha (%)?",
    65, [60, F(200, 2600) * 100, 6.5, 56.5], "Ishchi kuchi = 2 400 + 200 = 2 600; 2 600/4 000 = 65%.")
add(4, "Ishsizlar 160 ming, bandlar 1 840 ming kishi. 40 ming ishsiz ish topdi, yana 20 ming ishsiz ish qidirishni to‘xtatdi. Yangi ishsizlik darajasi qancha (%)?",
    F(100, 1980) * 100, [8, 5, 6, 3.1], "Ishsiz = 160 − 40 − 20 = 100; band = 1 880; ishchi kuchi 1 980; 100/1 980 ≈ 5,05%.")
add(4, "Ishchi kuchi 5 000 ming kishi, ishsizlik darajasi 8%. Ishsizlar soni qancha (ming kishi)?",
    400, [4600, 40, 4000, 625], "5 000 × 0,08 = 400 ming.")
add(4, "Potensial YaIM 2 000 mlrd so‘m. Ouken koeffitsiyenti 2,5, haqiqiy ishsizlik 9%, tabiiy daraja 6%. YaIM yo‘qotilishi qancha (mlrd so‘m)?",
    150, [60, 300, 120, 2000 * 0.09], "Uzilish = 2,5 × 3 = 7,5%; 2 000 × 0,075 = 150.")
add(4, "Ouken qonuni (YaIM uzilishi = −2 × tsiklik ishsizlik). Potensial YaIM 600, tabiiy ishsizlik 5%, haqiqiy ishsizlik 8%. Haqiqiy YaIM qancha?",
    564, [576, 600 - 3, 540, 588], "Uzilish = −2 × 3 = −6%; 600 × 0,94 = 564.")
add(4, "Friksion ishsizlik 2,5%, tarkibiy ishsizlik 3,5%, haqiqiy ishsizlik 8,5%. Tsiklik ishsizlik qancha (%)?",
    2.5, [6, 5.5, 8.5, 11.5 - 8.5 + 3], "Tabiiy daraja = 2,5 + 3,5 = 6%; tsiklik = 8,5 − 6 = 2,5%.")

# ---------------- 5-mavzu (10) ----------------
add(5, "ISI bazis yilda 125, joriy yilda 135. Yillik inflyatsiya sur’ati qancha (%)?",
    8, [10, 7.4, 135 - 125, 12.5], "(135 − 125)/125 = 8%.")
add(5, "Bank krediti nominal stavkasi yiliga 20%, kutilayotgan inflyatsiya 12%. Fisher tenglamasiga ko‘ra real foiz stavkasi qancha (%)?",
    8, [32, 12, 20, 1.67], "r = i − π = 20 − 12 = 8%.")
add(5, "Nominal ish haqi 12% ga oshdi, narxlar 8% ga oshdi. Real ish haqi taxminan necha foizga o‘zgardi (aniq hisob)?",
    F(112 * 100, 108) - 100, [4, 20, -4, 0.96], "1,12/1,08 − 1 = 3,70%.")
add(5, "Pul massasi 20% ga, real ishlab chiqarish 5% ga oshdi, aylanish tezligi o‘zgarmadi. Miqdoriy nazariyaga ko‘ra narxlar taxminan necha foizga o‘sadi?",
    15, [25, 5, 20, 100], "%ΔP = %ΔM + %ΔV − %ΔY = 20 + 0 − 5 = 15.")
add(5, "Bazis yilda iste’mol savati 800 ming so‘m turgan, joriy yilda 1 040 ming so‘m. ISI (bazis = 100) nechaga teng?",
    130, [30, 76.9, 104, 140], "1 040/800 × 100 = 130.")
add(5, "Oylik ish haqi 3 000 000 so‘m, ISI 125 (bazis yil = 100). Bazis yil narxlaridagi real ish haqi qancha (so‘m)?",
    2400000, [3750000, 3000000, 2250000, 2999875], "3 000 000/1,25 = 2 400 000.")
add(5, "Narxlar yiliga o‘rtacha 14% ga oshmoqda. «70 qoidasi» bo‘yicha narxlar taxminan necha yilda ikki baravar oshadi?",
    5, [10, 14, 7, 3], "70/14 = 5 yil.")
add(5, "Ish haqi inflyatsiyaga indekslanadi. Joriy ish haqi 2 000 000 so‘m, inflyatsiya 9%. Indekslashdan keyin ish haqi qancha (so‘m)?",
    2180000, [2018000, 2200000, 2090000, 1820000], "2 000 000 × 1,09 = 2 180 000.")
add(5, "Ketma-ket ikki yilda inflyatsiya 10% dan bo‘ldi. Ikki yillik umumiy narx o‘sishi qancha (%)?",
    21, [20, 10, 22, 11], "1,10 × 1,10 = 1,21 ⇒ 21%.")
add(5, "Narxlar darajasi P = 1,6, real ishlab chiqarish Y = 500, pul massasi M = 200. MV = PY ga ko‘ra pulning aylanish tezligi V qancha?",
    4, [0.4, 2.5, 1.6, 6.4], "V = PY/M = 1,6 × 500/200 = 4.")

# ---------------- 6-mavzu (4) ----------------
add(6, "Nominal pul massasi M = 1 800 o‘zgarmay qoldi, narxlar darajasi P = 1,2 dan 1,5 ga oshdi. Real pul qoldiqlari M/P qanchaga o‘zgardi?",
    -300, [300, -600, -150, 1500], "M/P: 1 800/1,2 = 1 500 → 1 800/1,5 = 1 200; o‘zgarish −300.")
add(6, "Aholining nominal boyligi 6 000 so‘mlik aktivlardan iborat. Narxlar darajasi 1,00 dan 1,25 ga oshsa, real boylik qancha bo‘ladi?",
    4800, [6000, 7500, 3750, 1200], "6 000/1,25 = 4 800.")
add(6, "Yalpi talab egri chizig‘i Y = 1 200 − 50P. Narxlar darajasi P = 8 bo‘lganda talab qilinadigan YaIM qancha?",
    800, [1600, 400, 1250, 1150], "Y = 1 200 − 50 × 8 = 800.")
add(6, "Qisqa muddatli yalpi taklif: Y = Y* + 2(P − Pᵉ), Y* = 500, Pᵉ = 110, haqiqiy narx P = 115. Haqiqiy YaIM qancha?",
    510, [500, 505, 520, 490], "Y = 500 + 2 × (115 − 110) = 510.")

# ---------------- 7-mavzu (7) ----------------
add(7, "Iste’mol funksiyasi C = 120 + 0,8·Yd. Tasarrufdagi daromad Yd = 1 000 bo‘lganda iste’mol xarajatlari qancha?",
    920, [800, 1120, 120, 1000], "C = 120 + 0,8 × 1 000 = 920.")
add(7, "Tasarrufdagi daromad 1 000 dan 1 400 ga oshganda iste’mol 900 dan 1 260 ga oshdi. Iste’molga chegaraviy moyillik (MPC) qancha?",
    0.9, [0.1, 0.36, 0.64, 0.9 * 1.4], "MPC = ΔC/ΔYd = 360/400 = 0,9.")
add(7, "C = 200 + 0,75·Yd. Iste’mol daromadga teng bo‘ladigan (C = Yd) tasarrufdagi daromad qancha?",
    800, [200, 600, 1000, 266.67], "Yd = 200 + 0,75Yd ⇒ 0,25Yd = 200 ⇒ Yd = 800.")
add(7, "Investitsiya funksiyasi I = 400 − 25i (i — foiz stavkasi, %). Foiz stavkasi 8% dan 6% ga tushsa, investitsiyalar qanchaga o‘zgaradi?",
    50, [-50, 25, 200, 150], "I = 400 − 200 = 200 → 400 − 150 = 250; o‘zgarish +50.")
add(7, "C = 150 + 0,75·Yd. Yalpi daromad Y = 1 400, soliqlar T = 200. Iste’mol xarajatlari qancha?",
    1050, [1200, 1350, 1200 - 150, 1000], "Yd = 1 400 − 200 = 1 200; C = 150 + 0,75 × 1 200 = 1 050.")
add(7, "C = 80 + 0,6·Yd, Yd = 400. Tasarrufga o‘rtacha moyillik (APS) qancha?",
    F(80, 400), [0.8, 0.4, 0.6, 0.12], "C = 80 + 240 = 320; S = 80; APS = 80/400 = 0,2.")
add(7, "Tasarruf funksiyasi S = −100 + 0,2·Yd. Yd = 1 000 bo‘lsa, iste’mol qancha?",
    900, [700, 800, 100, 1100], "S = 100; C = Yd − S = 900.")

# ---------------- 8-mavzu (10) ----------------
for a, b, T, I, G, X, M in [(100, F(3, 4), 200, 250, 300, 150, 100), (60, F(4, 5), 100, 140, 200, 80, 60)]:
    Y = (a - b * T + I + G + X - M) / (1 - b)
    add(8, f"C = {a} + {num(b)}(Y − T), T = {T}, I = {I}, G = {G}, X = {X}, M = {M}. Muvozanatli YaIM qancha?",
        Y, [(a + I + G + X - M) / (1 - b), Y - (b * T) / (1 - b), (a - b * T + I + G) / (1 - b), Y + T], f"Y = (a − bT + I + G + X − M)/(1 − b) = {num(Y)}.")
for b, t in [(F(4, 5), F(1, 4)), (F(3, 4), F(1, 5))]:
    k = 1 / (1 - b * (1 - t))
    add(8, f"MPC = {num(b)}, daromad solig‘i proporsional stavkasi t = {num(t)}. Avtonom xarajatlar multiplikatori nechaga teng?",
        k, [1 / (1 - b), 1 / (1 - b * t), 1 / (b * (1 - t)), 1 / (1 - b) - t], f"k = 1/(1 − b(1 − t)) = 1/(1 − {num(b*(1-t))}) = {num(k)}.")
add(8, "MPC = 0,8, import qilishga chegaraviy moyillik m = 0,2. Ochiq iqtisodiyotda (soliqsiz) avtonom xarajatlar multiplikatori nechaga teng?",
    F(10, 3), [5, 2.5, 4, 1 / 0.8], "k = 1/(1 − b + m) = 1/(1 − 0,8 + 0,2) = 2,5.")
add(8, "Jamg‘arma S = −100 + 0,2Y, investitsiya I = 140 (yopiq iqtisodiyot, davlatsiz). Muvozanatli YaIM qancha?",
    1200, [700, 200, 1000, 1400], "S = I: −100 + 0,2Y = 140 ⇒ Y = 1 200.")
add(8, "MPC = 0,75, muvozanatli YaIM 3 700, potensial YaIM 4 000. Retsession uzilishni yopish uchun avtonom xarajatlar qanchaga oshishi kerak?",
    75, [300, 225, 100, 1200], "ΔA = ΔY/k = 300/4 = 75.")
add(8, "MPC = 0,9, muvozanatli YaIM 5 400, potensial YaIM 5 000 (inflyatsion uzilish). Uni yopish uchun avtonom xarajatlar qanchaga kamayishi kerak?",
    40, [400, 4, 360, 44], "k = 10; ΔA = −400/10 = −40.")
add(8, "MPC 0,8 edi. Aholi jamg‘arishga moyilligini oshirdi: MPC 0,75 ga tushdi. Multiplikator qanchaga kamaydi (soliqsiz yopiq iqtisodiyot)?",
    1, [5, 4, 0.25, 2], "k: 1/0,2 = 5 → 1/0,25 = 4; kamayish 1.")
add(8, "MPC = 0,8, m = 0,2 (soliqsiz). Eksport 40 birlikka oshdi. Muvozanatli YaIM qanchaga oshadi?",
    100, [200, 160, 40, 80], "k = 1/(1 − 0,8 + 0,2) = 2,5; ΔY = 2,5 × 40 = 100.")

# ---------------- 9-mavzu (7) ----------------
for c, r in [(F(1, 5), F(1, 10)), (F(1, 4), F(3, 20))]:
    m = (1 + c) / (c + r)
    add(9, f"Naqd pul/depozit nisbati c = {num(c)}, zaxira/depozit nisbati r = {num(r)}. Pul multiplikatori (M/MB) nechaga teng?",
        m, [1 / r, 1 / (c + r), (1 + r) / (c + r), (1 + c) / r], f"m = (1 + c)/(c + r) = {num(1+c)}/{num(c+r)} = {num(m)}.")
add(9, "Pul bazasi 200, pul multiplikatori 4. Markaziy bank pul bazasini 50 birlikka oshirdi. Pul massasi qanchaga oshadi?",
    200, [50, 800, 250, 1000], "ΔM = m × ΔMB = 4 × 50 = 200.")
add(9, "Banklarda 200 birlik zaxira bor, majburiy zaxira normasi 10%, naqd pul ushlanmaydi. Depozitlarning maksimal hajmi qancha?",
    2000, [20, 200, 1800, 2200], "D = R/rr = 200/0,1 = 2 000.")
add(9, "Nominal YaIM (PY) 3 600, pul massasi 900. Pulning aylanish tezligi V qancha?",
    4, [0.25, 2.7, 3, 4500], "V = PY/M = 3 600/900 = 4.")
add(9, "Pulga tranzaksion talab nominal YaIMning 20% ini tashkil etadi. Real YaIM 1 500, narxlar darajasi 1,2. Pulga talab qancha?",
    360, [300, 1800, 1500, 450], "Nominal YaIM = 1 500 × 1,2 = 1 800; talab = 0,2 × 1 800 = 360.")
add(9, "Real pul qoldiqlariga talab L = 250 (real birlikda). Narxlar darajasi P = 1,4 bo‘lsa, nominal pulga talab qancha?",
    350, [250, 178.57, 300, 1.4], "Md = P × L = 1,4 × 250 = 350.")

# ---------------- 10-mavzu (5) ----------------
add(10, "Byudjet daromadlari 320, xarajatlari 380 (shundan foiz to‘lovlari 40) mlrd so‘m, YaIM 1 500 mlrd so‘m. Birlamchi byudjet taqchilligi qancha (mlrd so‘m)?",
    20, [60, 40, 100, 80], "Umumiy taqchillik = 380 − 320 = 60; birlamchi = 60 − 40 = 20.")
add(10, "Davlat qarzi 450, YaIM 1 500 mlrd so‘m. Qarzning YaIMga nisbati qancha (%)?",
    30, [3.33, 33.3, 300, 450 / 1.5], "450/1 500 = 30%.")
add(10, "Davlat qarzi 600, YaIM 2 000 mlrd so‘m. Bir yilda taqchillik 80 mlrd so‘m bo‘ldi va nominal YaIM 5% ga o‘sdi. Qarz/YaIM nisbati taxminan qancha (%)?",
    F(680 * 100, 2100), [30, 34, 32.6, 28], "Qarz = 680; YaIM = 2 100; 680/2 100 ≈ 32,4%.")
add(10, "Progressiv soliq: 30 mln so‘mgacha — 10%, 30 dan 80 mln so‘mgacha — 20%, 80 mln so‘mdan yuqori qismiga 30%. Daromad 100 mln so‘m bo‘lsa, o‘rtacha soliq stavkasi qancha (%)?",
    F(3 + 10 + 6, 100) * 100, [30, 20, 25, 15], "Soliq = 3 + 10 + 6 = 19 mln; 19/100 = 19%.")
add(10, "Daromad solig‘i proporsional, stavkasi 20%. YaIM 100 mlrd so‘mga kamaysa, soliq tushumlari qanchaga kamayadi (mlrd so‘m)?",
    20, [100, 80, 5, 120], "ΔT = 0,2 × 100 = 20 mlrd so‘m.")

# ---------------- 11-mavzu (10) ----------------
for b, dG in [(F(3, 4), 120), (F(9, 10), 50)]:
    add(11, f"MPC = {num(b)}. Davlat xaridlari {dG} birlikka oshirilsa (soliqlar o‘zgarmaydi), muvozanatli YaIM qanchaga oshadi?",
        dG / (1 - b), [dG * b / (1 - b), dG, dG / b, dG * (1 + b)], f"ΔY = ΔG/(1 − b) = {dG}/{num(1-b)} = {num(dG/(1-b))}.")
add(11, "MPC = 0,8. Aholiga bir yo‘la 60 birlik transfert to‘lovi oshirildi. Muvozanatli YaIM qanchaga oshadi?",
    240, [300, 60, 48, 192], "ΔY = b/(1 − b) × ΔTR = 4 × 60 = 240.")
add(11, "MPC = 0,75. Soliqlar 80 birlikka kamaytirildi. Muvozanatli YaIM qanchaga oshadi?",
    240, [320, 80, 60, 180], "ΔY = −b/(1 − b) × ΔT = 3 × 80 = 240.")
add(11, "MPC = 0,6. Davlat xaridlari ham, soliqlar ham 150 birlikka oshirildi. Muvozanatli YaIM qanchaga o‘zgaradi?",
    150, [375, 225, 0, 90], "Balanslashgan byudjet multiplikatori 1: ΔY = 150.")
add(11, "MPC = 0,8, retsession uzilish 200 birlik. Uzilishni davlat xaridlarini oshirish orqali yopish uchun ΔG qancha?",
    40, [160, 200, 50, 250], "ΔG = gap/k = 200/5 = 40.")
add(11, "MPC = 0,75, retsession uzilish 240 birlik. Uzilishni faqat soliqlarni kamaytirish orqali yopish uchun soliqlar qanchaga kamayishi kerak?",
    80, [60, 240, 320, 180], "Soliq multiplikatori = 3; ΔT = 240/3 = 80.")
add(11, "MPC = 0,8, proporsional daromad solig‘i t = 0,25. Davlat xaridlari 100 birlikka oshirilsa, YaIM qanchaga oshadi?",
    250, [500, 125, 400, 200], "k = 1/(1 − 0,8 × 0,75) = 2,5; ΔY = 250.")
add(11, "Yuqoridagi shartda (MPC = 0,8, t = 0,25, ΔG = 100, ΔY = 250) soliq tushumlari qanchaga oshadi?",
    62.5, [25, 100, 250, 37.5], "ΔT = t × ΔY = 0,25 × 250 = 62,5.")
add(11, "MPC = 0,75, ΔG = 100. Davlat xaridlari multiplikatori 4. Foiz stavkasining oshishi tufayli investitsiyalarning kamayishi YaIMni (siqib chiqarish) 120 birlikka qisqartiradi. Sof ΔY qancha?",
    280, [400, 120, 520, 100], "ΔY = 4 × 100 − 120 = 280.")
add(11, "MPC = 0,9. Davlat xaridlari 30 birlikka oshirilsa, byudjet xarajatining YaIM o‘sishiga nisbati (1 birlik YaIM o‘sishi uchun xarajat) qancha?",
    0.1, [10, 0.9, 0.3, 1], "ΔY = 10 × 30 = 300; xarajat/ΔY = 30/300 = 0,1.")

# ---------------- 12-mavzu (6) ----------------
add(12, "Tijorat banklarining depozitlari 800 mlrd so‘m, majburiy zaxira normasi 12%. Zaxirada 150 mlrd so‘m turibdi. Ortiqcha zaxira qancha (mlrd so‘m)?",
    54, [96, 150, 654, 12], "Majburiy zaxira = 96; ortiqcha = 150 − 96 = 54.")
add(12, "Markaziy bank ochiq bozorda banklardan 50 mlrd so‘mlik obligatsiya sotib oldi. Majburiy zaxira normasi 10%, naqd pul ushlanmaydi. Pul massasi maksimal qanchaga oshadi (mlrd so‘m)?",
    500, [50, 5, 450, 100], "ΔM = ΔMB/rr = 50/0,1 = 500.")
add(12, "Teylor qoidasi: i = π + r* + 0,5(π − π*) + 0,5·(uzilish, %). π = 8%, π* = 4%, r* = 2%, YaIM uzilishi −2%. Foiz stavkasi qancha (%)?",
    11, [12, 10, 13, 9], "i = 8 + 2 + 0,5·4 + 0,5·(−2) = 11%.")
add(12, "Nominal foiz 16%, haqiqiy (amalga oshgan) inflyatsiya 9%. Ex-post real foiz stavkasi qancha (%)?",
    7, [25, 16, 9, 1.8], "r = 16 − 9 = 7%.")
add(12, "Pul multiplikatori m = (1 + c)/(c + r), c = 0,25, r = 0,15. Markaziy bank pul bazasini 80 birlikka oshirsa, pul massasi qanchaga oshadi?",
    250, [160, 533, 80, 200], "m = 1,25/0,4 = 3,125; ΔM = 3,125 × 80 = 250.")
add(12, "Tijorat banklarida 1 200 mlrd so‘m depozit bor. Markaziy bank majburiy zaxira normasini 8% dan 10% ga oshirdi. Banklar markaziy bankda qo‘shimcha qancha zaxira saqlashi kerak (mlrd so‘m)?",
    24, [120, 96, 12, 2], "1 200 × 0,10 − 1 200 × 0,08 = 120 − 96 = 24.")

# ---------------- 13-mavzu (7) ----------------
for A, a, Mp, k_, h in [(2000, 50, 300, F(1, 2), 25), (1800, 40, 250, F(2, 5), 20)]:
    # LM: M/P = kY - h i  =>  Y = (M/P + h i)/k
    # IS: Y = A - a i
    # (Mp + h i)/k = A - a i  =>  i = (kA - Mp)/(h + k a)
    i = (k_ * A - Mp) / (h + k_ * a); Y = A - a * i
    add(13, f"IS: Y = {A} − {a}i; LM: real pul talabi L = {num(k_)}Y − {h}i, real pul taklifi M/P = {Mp}. Muvozanatli YaIM (Y) qancha?",
        Y, [A, Mp / k_, Y + i, Y - 2 * i], f"LM: Y = ({Mp} + {h}i)/{num(k_)}; IS bilan tenglab i = {num(i)}%, Y = {A} − {a}·{num(i)} = {num(Y)}.")
    if A == 2000:
        add(13, f"Yuqoridagi shartda (IS: Y = {A} − {a}i; L = {num(k_)}Y − {h}i; M/P = {Mp}) muvozanat foiz stavkasi i (%) qancha?",
            i, [Y / 100, a, Mp / h, i + 2], f"i = (kA − M/P)/(h + ka) = ({num(k_*A)} − {Mp})/({h} + {num(k_*a)}) = {num(i)}.")
        # M/P oshdi 50
        Mp2 = Mp + 50; i2 = (k_ * A - Mp2) / (h + k_ * a); Y2 = A - a * i2
        add(13, f"Shu shartlarda markaziy bank real pul taklifini 300 dan 350 gacha oshirdi. Muvozanatli YaIM qancha bo‘ladi?",
            Y2, [Y, Y2 + 100, Y2 - 50, A], f"Yangi muvozanat: i = {num(i2)}, Y = {A} − {a}·{num(i2)} = {num(Y2)}.")
add(13, "IS: Y = 2 400 − 60i; LM: Y = 800 + 40i. Muvozanat foiz stavkasi i (%) qancha?",
    16, [10, 20, 14, 24], "2 400 − 60i = 800 + 40i ⇒ 100i = 1 600 ⇒ i = 16.")
add(13, "IS: Y = 1 600 − 40i, LM: Y = 400 + 80i. Fiskal kengayish IS ni o‘ngga 240 birlikka siljitdi. Yangi muvozanatda foiz stavkasi qanchaga oshadi (punkt)?",
    2, [10, 3, 4, 1.5], "Avval: 1 600 − 40i = 400 + 80i ⇒ i = 10; keyin: 1 840 − 40i = 400 + 80i ⇒ i = 12; farq 2.")
add(13, "IS: Y = 1 600 − 40i, LM: Y = 400 + 80i. IS ni o‘ngga 240 siljitish natijasida muvozanatli YaIM qanchaga oshadi (siqib chiqarish hisobga olinadi)?",
    160, [240, 400, 80, 120], "Avval: i = 10, Y = 1 200; keyin: i = 12, Y = 1 360; farq 160 (< 240).")
add(13, "IS: Y = 1 600 − 40i, LM: Y = 400 + 80i. IS siljishi 240 bo‘lganda siqib chiqarish natijasida yo‘qotilgan ta’sir qancha (240 dan YaIMning haqiqiy o‘sishini ayiring)?",
    80, [240, 160, 120, 0], "Multiplikatorli ta’sir 240, haqiqiy o‘sish 160; siqib chiqarilgan qism 80.")

# ---------------- 14-mavzu (7) ----------------
add(14, "Real YaIM 1 250 mlrd so‘mdan 1 325 mlrd so‘mga o‘zgardi. Iqtisodiy o‘sish sur’ati qancha (%)?",
    6, [75, 5.7, 7.5, 6.5], "(1 325 − 1 250)/1 250 = 6%.")
add(14, "YaIM yiliga 7% o‘smoqda. «70 qoidasi» bo‘yicha YaIM taxminan necha yilda ikki baravar oshadi?",
    10, [7, 14, 5, 49], "70/7 = 10 yil.")
add(14, "Xarrod–Domar: kapital sig‘imi v = 4. Iqtisodiyotda 5% o‘sishga erishish uchun jamg‘arish normasi s qancha bo‘lishi kerak (%)?",
    20, [1.25, 5, 80, 25], "s = g × v = 0,05 × 4 = 0,2 = 20%.")
add(14, "Kapital sig‘imi v = 3. YaIM 800 mlrd so‘m va uni 5% ga oshirish rejalashtirilgan. Zarur sof investitsiyalar qancha (mlrd so‘m)?",
    120, [40, 266.7, 160, 24], "ΔY = 40; I = v × ΔY = 3 × 40 = 120.")
add(14, "Jamg‘arish normasi 18%, kapital sig‘imi 3 (kafolatlangan o‘sish), tabiiy o‘sish sur’ati (mehnat + unumdorlik) 4%. Kafolatlangan o‘sish tabiiy o‘sishdan qancha foiz punktga yuqori?",
    2, [6, 4, 14, 0], "g_w = 0,18/3 = 6%; 6 − 4 = 2 pp (uzoq muddatda ishsizlik-inflyatsiya yoki kapital ortiqchasi xavfi).")
add(14, "YaIM yiliga 5% o‘sdi, aholi 1,5% ga ko‘paydi. Aholi jon boshiga YaIM taxminan necha foizga o‘sdi?",
    3.5, [6.5, 5, 1.5, 7.5], "g_jon boshiga ≈ 5 − 1,5 = 3,5%.")
add(14, "Kobb–Duglas: YaIM 6%, kapital 5%, mehnat 2% ga o‘sdi, α = 0,4. Solou qoldig‘i (umumiy omil unumdorligi o‘sishi) qancha (%)?",
    2.8, [3.2, 4, 1.2, 4.4], "ΔA/A = 6 − 0,4 × 5 − 0,6 × 2 = 6 − 2 − 1,2 = 2,8.")
