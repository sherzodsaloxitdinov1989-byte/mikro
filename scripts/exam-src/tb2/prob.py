# Tadbirkorlik asoslari 2-oraliq: hisob-kitob masalalari (180 ta). Javoblar kodda hisoblanadi. P[t] = [(savol, to'g'ri, [3 xato], izoh)]
from fractions import Fraction as F
import math

def num(x, nd=2):
    x = F(x).limit_denominator(10**6) if not isinstance(x, F) else x
    s = "−" if x < 0 else ""
    x = abs(x)
    if x.denominator == 1: return s + f"{int(x):,}".replace(",", " ")
    return s + f"{float(x):.{nd}f}".rstrip("0").rstrip(".").replace(".", ",")

P = {t: [] for t in range(1, 14)}
def add(t, q, ok, bad, why, unit=""):
    f = lambda v: (num(v) + unit) if not isinstance(v, str) else v
    numeric = not isinstance(ok, str)
    okf = f(ok); badf = [x for x in dict.fromkeys(f(b) for b in bad) if x != okf]
    if numeric:
        for k in (F(3, 2), F(1, 2), F(2), F(3, 4), F(5, 4), F(4, 3), F(1, 3), F(7, 5), F(9, 10)):
            if len(badf) >= 3: break
            c = f(F(ok) * k)
            if c != okf and c not in badf: badf.append(c)
    assert len(badf) >= 3, (t, q[:70], okf, badf)
    P[t].append((q, okf, badf[:3], why))
M = " mln so‘m"; S = " so‘m"; PC = "%"

def annuity(P_, ann_rate, n):
    r = F(ann_rate, 1200)
    return P_ * r / (1 - (1 + r) ** (-n)) if False else None
def pmt(P_, yr, n):
    r = yr / 12 / 100
    return P_ * r / (1 - (1 + r) ** (-n))

# ---------------- 1-mavzu (6) ----------------
for rev, vc, fc, alt, cap, rate in [(24, 9, 6, 5, 80, 1), (36, 14, 8, 7, 120, 1)]:
    acc = rev - vc - fc; imp = alt + cap * F(rate, 100); eco = acc - imp
    add(1, f"Tadbirkor oylik ish haqi {alt} mln so‘m bo‘lgan ishidan voz kechib, o‘z biznesini ochdi: oylik tushum {rev} mln, o‘zgaruvchan xarajat {vc} mln, doimiy xarajat {fc} mln so‘m. Biznesga {cap} mln so‘m o‘z kapitalini kiritdi (bankda oyiga {rate}% daromad keltirardi). Oylik iqtisodiy foyda qancha?",
        eco, [acc, acc - alt, acc - cap * F(rate, 100), eco + alt], f"Buxgalteriya foydasi = {rev} − {vc} − {fc} = {acc}; yashirin xarajat = {alt} + {num(cap*F(rate,100))} = {num(imp)}; iqtisodiy foyda = {num(eco)}.", M)
for vis, orders, new in [(1200, 54, 3500), (800, 36, 2000)]:
    cv = F(orders * 100, vis); exp = F(new * orders, vis)
    add(1, f"Landing page sinovida {vis} kishi sahifaga kirdi va {orders} kishi oldindan buyurtma berdi. Konversiya qancha va shu konversiya saqlansa, {new} kishi kirganda necha buyurtma kutiladi?",
        f"{num(cv)}% va {num(exp)} ta", [f"{num(cv/10)}% va {num(exp/10)} ta", f"{num(cv)}% va {num(new - orders)} ta", f"{num(cv*2)}% va {num(exp*2)} ta"], f"Konversiya = {orders}/{vis}×100 = {num(cv)}%; kutiladigan buyurtma = {new}×{num(cv)}% = {num(exp)}.")
for inv, mon in [(90, 7.5), (150, 6)]:
    add(1, f"Boshlang‘ich investitsiya {inv} mln so‘m, biznes oyiga o‘rtacha {num(F(mon).limit_denominator(100))} mln so‘m sof foyda keltiradi. Investitsiya necha oyda qoplanadi?",
        F(inv) / F(mon).limit_denominator(100), [F(inv) / F(mon).limit_denominator(100) * 2, F(inv) / F(mon).limit_denominator(100) / 2, F(inv) - F(mon).limit_denominator(100)], f"{inv} / {mon} = {num(F(inv)/F(mon).limit_denominator(100))} oy.", " oy")
# ---------------- 2-mavzu (10) ----------------
for n_vis, conv, price, cost_ad in [(2000, 3, 150000, 4000000), (3500, 2, 90000, 3000000), (1500, 4, 220000, 5000000)]:
    buyers = F(n_vis * conv, 100); rev = buyers * price; cac = F(cost_ad) / buyers
    add(2, f"MVP sinovida reklamaga {num(cost_ad)} so‘m sarflandi, {n_vis} kishi saytga kirdi, konversiya {conv}% bo‘ldi. Bitta mijozni jalb qilish xarajati (CAC) qancha?",
        cac, [F(cost_ad, n_vis), cac / 2, cac * 2], f"Xaridorlar = {n_vis}×{conv}% = {num(buyers)}; CAC = {num(cost_ad)}/{num(buyers)} = {num(cac)}.", S)
for a_v, a_o, b_v, b_o in [(500, 20, 480, 29), (800, 24, 760, 38)]:
    ca = F(a_o * 100, a_v); cb = F(b_o * 100, b_v); d = cb - ca
    add(2, f"A/B sinovda A variantda {a_v} kishidan {a_o} tasi, B variantda {b_v} kishidan {b_o} tasi buyurtma berdi. B ning konversiyasi A dan necha foiz punktga yuqori?",
        d, [F(b_o - a_o), d * 2, cb], f"A: {num(ca)}%, B: {num(cb)}%; farq = {num(d)} pp.", " pp")
for ints, share, need in [(24, 50, 6), (30, 40, 8)]:
    ok = F(ints * share, 100)
    add(2, f"Mijoz intervyularida {ints} nafar respondentdan {share}% i bir xil muammoni aytdi. Shu muammoni aytganlar soni nechta, va g‘oyani «tasdiqlangan» deb hisoblash uchun kamida {need} nafar kerak bo‘lsa, mezon bajarildimi?",
        f"{num(ok)} nafar; ha" if ok >= need else f"{num(ok)} nafar; yo‘q", [f"{num(ok)} nafar; yo‘q" if ok >= need else f"{num(ok)} nafar; ha", f"{num(ok*2)} nafar; ha", f"{num(ok*2)} nafar; yo‘q"], f"{ints}×{share}% = {num(ok)}; {num(ok)} {'≥' if ok>=need else '<'} {need}.")
for pre, price_, cost_ in [(40, 180000, 120000), (25, 300000, 210000)]:
    prof = pre * (price_ - cost_)
    add(2, f"Oldindan buyurtma sinovida {pre} ta mahsulot sotildi: narxi {num(price_)} so‘m, bitta tannarx {num(cost_)} so‘m. Sinovdan olingan yalpi foyda qancha?",
        prof, [pre * price_, pre * cost_, prof / 2], f"{pre} × ({num(price_)} − {num(cost_)}) = {num(prof)}.", S)
for mvp_cost, learn in [(6000000, 4), (9000000, 6)]:
    add(2, f"MVP sinovga {num(mvp_cost)} so‘m sarflandi va {learn} ta muhim faraz tekshirildi. Bitta farazni tekshirish o‘rtacha qancha turdi?",
        F(mvp_cost, learn), [mvp_cost * learn, F(mvp_cost, learn) / 2, mvp_cost - learn], f"{num(mvp_cost)} / {learn} = {num(F(mvp_cost,learn))}.", S)
# ---------------- 3-mavzu (16) ----------------
for Pm, yr, n in [(60, 24, 12), (100, 15, 24), (40, 18, 12), (80, 20, 18)]:
    r = F(yr, 1200); a = F(Pm) * r / (1 - (1 + r) ** (-n)) if False else None
    pm = pmt(Pm, yr, n)
    tot = pm * n; interest = tot - Pm
    add(3, f"{Pm} mln so‘m kredit yillik {yr}% bilan {n} oyga annuitet to‘lov bilan olindi. Jami to‘lanadigan foiz taxminan qancha?",
        f"{interest:.2f}".replace(".", ",") + M,
        [f"{Pm * yr / 100 * n / 12:.2f}".replace(".", ",") + M, f"{interest/2:.2f}".replace(".", ",") + M, f"{interest*1.5:.2f}".replace(".", ",") + M], f"Oylik to‘lov ≈ {pm:.3f}; jami = {tot:.2f}; foiz = {tot:.2f} − {Pm} ≈ {interest:.2f} mln.")
for Pm, yr, n in [(60, 24, 12), (120, 18, 24), (90, 12, 18), (48, 30, 12)]:
    first = F(Pm, n) + F(Pm) * F(yr, 1200)
    add(3, f"{Pm} mln so‘m kredit yillik {yr}% bilan {n} oyga differensial to‘lov bilan olindi. Birinchi oy to‘lovi qancha?",
        first, [F(Pm, n), F(Pm) * F(yr, 1200), first * 2], f"Asosiy qarz bo‘lagi {num(F(Pm,n))} + foiz {num(F(Pm)*F(yr,1200))} = {num(first)}.", M)
for cfo, pay in [(15, 12), (9.6, 8), (21, 15)]:
    d = F(cfo).limit_denominator(100) / F(pay).limit_denominator(100)
    add(3, f"Biznesning oylik operatsion pul oqimi {cfo} mln so‘m, oylik kredit to‘lovi {pay} mln so‘m. DSCR qancha va bank (1,25 mezon) uchun yetarlimi?",
        f"{num(d)}; " + ("ha" if d >= F(5, 4) else "yo‘q"), [f"{num(d)}; " + ("yo‘q" if d >= F(5, 4) else "ha"), f"{num(1/d)}; ha", f"{num(d+F(1,2))}; " + ("yo‘q" if d >= F(5, 4) else "ha")], f"DSCR = {cfo}/{pay} = {num(d)}; {'≥' if d>=F(5,4) else '<'} 1,25.")
for inv, yld, cr, own in [(200, 30, 15, 100), (300, 24, 16, 100), (150, 28, 14, 75)]:
    loan = inv - own
    prof = F(inv * yld, 100) - F(loan * cr, 100); roe = prof * 100 / own
    add(3, f"Loyiha uchun {inv} mln so‘m kerak: {own} mln o‘z mablag‘i, qolgani yillik {cr}% li kredit. Loyihaning operatsion daromadliligi {yld}%. O‘z kapitali daromadliligi (ROE) qancha?",
        roe, [F(yld), roe - cr, F(inv * yld, 100) * 100 / own], f"Daromad = {num(F(inv*yld,100))} − foiz {num(F(loan*cr,100))} = {num(prof)}; ROE = {num(prof)}/{own} = {num(roe)}%.", PC)
for amt, com, ins in [(100, 2, 1), (60, 1.5, 1)]:
    pass
for amt, nom, comm, ins in [(100, 15, 2, 1), (60, 18, 1.5, 1)]:
    year_cost = F(amt * nom, 100) + F(amt * F(comm).limit_denominator(100), 100) + F(amt * ins, 100)
    eff = year_cost * 100 / amt
    add(3, f"{amt} mln so‘m kredit bir yilga (bir martalik to‘lov, oraliq to‘lovlarsiz) nominal {nom}% foiz, {comm}% komissiya va {ins}% sug‘urta bilan berildi. Bir yillik umumiy narx qaysi foizga yaqin?",
        eff, [F(nom), F(nom + comm), eff + 3], f"{nom} + {comm} + {ins} = {num(eff)}%.", PC)
# ---------------- 4-mavzu (8) ----------------
for rev, own in [(900, 3), (600, 4)]:
    pass
for parts, fund in [((50, 30, 20), 100), ((40, 40, 20), 60)]:
    tot_profit = 120
    add(4, f"MChJ ta’sischilarining ulushlari {parts[0]}%, {parts[1]}%, {parts[2]}%. Yil yakunida taqsimlanadigan foyda 120 mln so‘m bo‘lsa, birinchi ta’sischiga qancha tegadi (ulushga mutanosib)?",
        F(120 * parts[0], 100), [F(120, 3), F(120 * parts[1], 100), F(120 * parts[2], 100)], f"120 × {parts[0]}% = {num(F(120*parts[0],100))}.", M)
for fee, roy, sales in [(30, 5, 400), (50, 6, 600), (20, 4, 250)]:
    tot = fee + F(sales * roy, 100)
    add(4, f"Franshiza uchun boshlang‘ich haq {fee} mln so‘m, royalti yillik tushumning {roy}% i. Yillik tushum {sales} mln so‘m bo‘lsa, birinchi yil franshiza uchun jami to‘lov qancha?",
        tot, [F(sales * roy, 100), fee, tot + fee], f"{fee} + {sales}×{roy}% = {num(tot)}.", M)
for turn in [(480, 4, 1), (700, 4, 1)]:
    t, a, b = turn
    add(4, f"Yillik tushumi {t} mln so‘m bo‘lgan biznes MChJ sifatida 4% aylanma soliq, YaTT sifatida (1 mlrd so‘mgacha) 1% to‘laydi. YaTT shakli soliq bo‘yicha necha mln so‘m tejaydi?",
        F(t * (a - b), 100), [F(t * a, 100), F(t * b, 100), F(t * (a + b), 100)], f"{t}×4% − {t}×1% = {num(F(t*(a-b),100))}.", M)
for days, fine_pct, amount in [(15, 0.4, 50), (10, 0.4, 80), (20, 0.2, 100)]:
    pen = F(amount) * F(fine_pct).limit_denominator(100) / 100 * days
    add(4, f"Shartnomada to‘lov kechiqsa kuniga {fine_pct}% penya belgilangan (to‘lovning o‘ziga nisbatan). {amount} mln so‘mlik to‘lov {days} kun kechiksa, penya qancha?",
        pen, [pen * 10, F(amount) * F(fine_pct).limit_denominator(100) / 100, pen / 2], f"{amount} × {fine_pct}% × {days} = {num(pen)}.", M)
# ---------------- 5-mavzu (18) ----------------
for gross in [4000000, 6500000, 8200000]:
    net = gross * F(88, 100); cost = gross * F(112, 100)
    add(5, f"Xodimga {num(gross)} so‘m ish haqi hisoblandi. JShDS 12%, ish beruvchi ijtimoiy soliq 12% bo‘lsa, ish beruvchi uchun xodimning umumiy xarajati qancha?",
        cost, [net, gross * F(124, 100), gross], f"{num(gross)} × 1,12 = {num(cost)}.", S)
    add(5, f"Xodimga {num(gross)} so‘m ish haqi hisoblandi. JShDS 12% ushlansa, xodim qo‘liga qancha oladi (boshqa ushlanmalarsiz)?",
        net, [cost, gross - gross * F(12, 1000), gross * F(112, 100)], f"{num(gross)} × 0,88 = {num(net)}.", S)
for rev in [300, 1200, 600]:
    add(5, f"Yillik tushumi {rev} mln so‘m (QQSsiz) bo‘lgan YaTT 1% aylanma soliq to‘laydi. Yillik soliq qancha?",
        F(rev, 100), [F(rev * 4, 100), F(rev * 12, 100), F(rev * 15, 100)], f"{rev}×1% = {num(F(rev,100))}." if rev <= 1000 else "", M) if rev <= 1000 else None
for rev, exp in [(800, 746), (600, 480), (1000, 940)]:
    t4 = F(rev * 4, 100); t15 = F((rev - exp) * 15, 100)
    add(5, f"MChJ yillik tushumi {rev} mln so‘m, xarajati {exp} mln so‘m (QQSsiz). Qaysi rejim arzon va farq qancha: 4% aylanma soliq yoki 15% foyda solig‘i?",
        (f"15% foyda solig‘i, {num(t4 - t15)} mln so‘m arzon" if t15 < t4 else f"4% aylanma soliq, {num(t15 - t4)} mln so‘m arzon"),
        [(f"4% aylanma soliq, {num(t4 - t15)} mln so‘m arzon" if t15 < t4 else f"15% foyda solig‘i, {num(t15 - t4)} mln so‘m arzon"), f"Farq yo‘q, ikkalasi {num(t4)} mln", f"15% foyda solig‘i, {num(t15)} mln so‘m arzon"], f"4%: {num(t4)}; 15%: {num((rev-exp)*F(15,100))}.")
for sale, buy in [(240, 150), (360, 210), (120, 80)]:
    qs = F(sale * 12, 100); qb = F(buy * 12, 100); pay = qs - qb
    add(5, f"Firma QQSsiz {sale} mln so‘mlik tovar sotdi va QQSsiz {buy} mln so‘mlik tovar xarid qildi (QQS 12%). Byudjetga to‘lanadigan QQS qancha?",
        pay, [qs, qb, F((sale - buy) * 12, 100) * 2], f"Chiqish QQS {num(qs)} − kirish QQS {num(qb)} = {num(pay)}.", M)
for turn, n in [(100, 6), (250, 12), (180, 9)]:
    simp = F(turn * 6, 100); gen = F(turn * 12, 100)
    add(5, f"Soddalashtirilgan 6% li QQS rejimida aylanma {turn} mln so‘m bo‘lsa, QQS 12% li umumiy rejimga nisbatan (kirish QQSsiz) necha mln so‘m kam to‘lanadi?",
        gen - simp, [gen, simp * 2, gen + simp], f"{turn}×12% − {turn}×6% = {num(gen-simp)}.", M)
for n, w in [(5, 3500000), (8, 4200000)]:
    tot = n * w * F(112, 100)
    add(5, f"Kafe {n} nafar xodimga har biriga {num(w)} so‘m ish haqi hisoblaydi. Ish beruvchi ijtimoiy soliq (12%) bilan birga oylik umumiy xarajati qancha?",
        tot, [n * w, n * w * F(88, 100), n * w * F(124, 100)], f"{n}×{num(w)}×1,12 = {num(tot)}.", S)
for bhm, k in [(440000, 12000), (440000, 100)]:
    add(5, f"BHM 440 000 so‘m. {num(k)} BHMga teng chegara qancha so‘mni tashkil qiladi?",
        bhm * k, [bhm * k // 10, bhm + k, bhm * k * 10], f"440 000 × {num(k)} = {num(bhm*k)}.", S)
for price, comm, tax in [(100000, 15, 4), (250000, 12, 4)]:
    left = F(price) * (1 - F(comm + tax, 100))
    add(5, f"Marketpleysda mahsulot {num(price)} so‘mga sotildi. Platforma komissiyasi {comm}% va aylanmadan olinadigan soliq {tax}% (ikkalasi ham sotuv narxidan) bo‘lsa, sotuvchiga sof qancha qoladi (tannarxsiz)?",
        left, [F(price) * (1 - F(comm, 100)), F(price) * (1 - F(tax, 100)), F(price) * (1 - F(comm * tax, 100))], f"{num(price)} × (1 − {comm+tax}%) = {num(left)}.", S)
# ---------------- 6-mavzu (8) ----------------
for price, vc, ch in [(120000, 70000, 5), (90000, 50000, 8)]:
    life = F(100, ch); ltv = (price - vc) * life
    add(6, f"Obuna biznesida oylik to‘lov {num(price)} so‘m, bir mijozga o‘zgaruvchan xarajat {num(vc)} so‘m, oylik churn {ch}%. Mijoz hayotiy qiymati (LTV, foyda asosida) taxminan qancha?",
        ltv, [price * life, (price - vc), ltv / 2], f"Mijoz umri = 100/{ch} = {num(life)} oy; LTV = ({num(price)} − {num(vc)}) × {num(life)} = {num(ltv)}.", S)
for gmv, take, cost in [(500, 8, 25), (900, 10, 60)]:
    rev = F(gmv * take, 100)
    add(6, f"Marketpleysda oylik tovar aylanmasi (GMV) {gmv} mln so‘m, platforma komissiyasi {take}%, oylik platforma xarajatlari {cost} mln so‘m. Oylik foyda qancha?",
        rev - cost, [rev, gmv - cost, rev + cost], f"Daromad {num(rev)} − xarajat {cost} = {num(rev-cost)}.", M)
for users, conv, price in [(4000, 5, 60000), (10000, 3, 45000)]:
    paid = F(users * conv, 100)
    add(6, f"Freemium modelda {num(users)} foydalanuvchi bor, ularning {conv}% i oylik {num(price)} so‘mlik pullik tarifga o‘tdi. Oylik daromad qancha?",
        paid * price, [users * price, paid * price / 10, paid + price], f"{num(users)}×{conv}% = {num(paid)} to‘lovchi × {num(price)} = {num(paid*price)}.", S)
for subs, p, fix in [(300, 80000, 12000000), (500, 60000, 18000000)]:
    mrr = subs * p
    add(6, f"Obunachilar soni {subs}, oylik to‘lov {num(p)} so‘m, doimiy oylik xarajat {num(fix)} so‘m. Oylik foyda (o‘zgaruvchan xarajatsiz) qancha?",
        mrr - fix, [mrr, fix, mrr + fix], f"{subs}×{num(p)} − {num(fix)} = {num(mrr-fix)}.", S)
# ---------------- 7-mavzu (12) ----------------
for tam, samp, share in [(80000, 25, 4), (120000, 30, 5), (50000, 40, 3)]:
    sam = F(tam * samp, 100); som = sam * share / 100
    add(7, f"Shaharda {num(tam)} potensial mijoz (TAM). Ulardan {samp}% xizmat hududida va maqbul toifada (SAM). Birinchi yilda SAMning {share}% ini egallash mumkin. SOM qancha?",
        som, [sam, F(tam * share, 100), som * 10], f"SAM = {num(sam)}; SOM = {num(sam)}×{share}% = {num(som)}.", " kishi")
for per_day, chek, days in [(60, 38000, 26), (110, 25000, 28), (45, 52000, 24)]:
    rev = per_day * chek * days
    add(7, f"Do‘konga kuniga o‘rtacha {per_day} mijoz keladi, o‘rtacha chek {num(chek)} so‘m, oyiga {days} kun ishlaydi. Oylik tushum qancha?",
        rev, [per_day * chek, rev / days, rev * 12], f"{per_day}×{num(chek)}×{days} = {num(rev)}.", S)
for seg, size, price, buy in [(3, 20000, 80000, 6), (4, 15000, 120000, 4)]:
    ok = F(size * buy, 100) * price
    add(7, f"Maqsadli segment {num(size)} kishi, ularning {buy}% i yiliga bir marta {num(price)} so‘mlik mahsulot sotib oladi. Segment yillik bozor hajmi qancha?",
        ok, [size * price, ok / 10, F(size * buy, 100)], f"{num(size)}×{buy}% × {num(price)} = {num(ok)}.", S)
for cust, rep, tot in [(240, 90, 1000), (180, 60, 900)]:
    add(7, f"Mijozlar bazasi {tot} kishi. Shundan {cust} nafari oxirgi 30 kunda xarid qilgan, ulardan {rep} nafari takroriy xaridor. Takroriy xaridorlar umumiy bazaning necha foizi?",
        F(rep * 100, tot), [F(rep * 100, cust), F(cust * 100, tot), F(rep, tot)], f"{rep}/{tot} = {num(F(rep*100,tot))}%.", PC)
for mkt, my, comp in [(500, 60, 40), (800, 120, 200)]:
    share = F(my * 100, mkt)
    add(7, f"Bozor yiliga {mkt} mln so‘m. Sizning tushumingiz {my} mln so‘m, eng yirik raqobatchi {comp} mln so‘m. Bozor ulushingiz qancha?",
        share, [F(comp * 100, mkt), F(my * 100, my + comp), share * 2], f"{my}/{mkt} = {num(share)}%.", PC)
# ---------------- 8-mavzu (12) ----------------
for imp, clk, spend in [(50000, 1000, 2000000), (80000, 1600, 3200000), (30000, 450, 900000)]:
    ctr = F(clk * 100, imp); cpc = F(spend, clk)
    add(8, f"Reklama {num(imp)} marta ko‘rsatildi, {num(clk)} marta bosildi, {num(spend)} so‘m sarflandi. CTR va bir bosish narxi (CPC) qancha?",
        f"CTR {num(ctr)}%, CPC {num(cpc)} so‘m", [f"CTR {num(ctr*10)}%, CPC {num(cpc)} so‘m", f"CTR {num(ctr)}%, CPC {num(cpc*10)} so‘m", f"CTR {num(F(clk,imp))}%, CPC {num(F(spend,imp))} so‘m"], f"CTR = {clk}/{imp} = {num(ctr)}%; CPC = {num(spend)}/{clk} = {num(cpc)}.")
for spend, clicks, conv, aov, margin in [(4000000, 800, 5, 150000, 40), (6000000, 1200, 4, 120000, 35)]:
    orders = F(clicks * conv, 100); rev = orders * aov; profit = rev * margin / 100 - spend
    add(8, f"Reklamaga {num(spend)} so‘m sarflandi, {num(clicks)} bosish bo‘ldi, {conv}% i buyurtma berdi, o‘rtacha chek {num(aov)} so‘m, yalpi marja {margin}%. Kampaniyaning sof natijasi (yalpi foyda − reklama xarajati) qancha?",
        profit, [rev - spend, rev * margin / 100, profit + spend * 2], f"Buyurtma {num(orders)}; tushum {num(rev)}; yalpi foyda {num(rev*margin/100)}; natija = {num(profit)}.", S)
for spend, revn in [(3000000, 12000000), (5000000, 11000000), (2500000, 10000000)]:
    roas = F(revn, spend)
    add(8, f"Reklamaga {num(spend)} so‘m sarflandi va undan {num(revn)} so‘m tushum olindi. ROAS qancha?",
        roas, [F(spend, revn), roas * 100, roas - 1 + F(1, 2)], f"{num(revn)}/{num(spend)} = {num(roas)}.")
for spend, newc, ltv in [(4500000, 30, 600000), (3000000, 40, 300000)]:
    cac = F(spend, newc)
    add(8, f"Marketing xarajati {num(spend)} so‘m, {newc} yangi mijoz keldi, bir mijozning LTV {num(ltv)} so‘m. LTV/CAC nisbati qancha?",
        F(ltv) / cac, [cac / ltv, F(ltv * newc, spend) * 2, F(ltv, spend)], f"CAC = {num(cac)}; LTV/CAC = {num(F(ltv)/cac)}.")
# ---------------- 9-mavzu (6) ----------------
for leads, q, prop, deal in [(400, 50, 40, 25), (600, 30, 50, 20)]:
    qual = leads * F(q, 100); pr = qual * F(prop, 100); dl = pr * F(deal, 100)
    add(9, f"Savdo voronkasida {leads} lid keldi: {q}% i sifatli, sifatlilarning {prop}% iga taklif berildi, takliflarning {deal}% i bitimga aylandi. Necha bitim tuziladi?",
        dl, [pr, qual * deal / 100, F(leads * deal, 100)], f"{leads}×{q}%×{prop}%×{deal}% = {num(dl)}.", " ta")
for base, churn, avg in [(500, 6, 300000), (800, 4, 250000)]:
    lost = F(base * churn, 100)
    add(9, f"Mijoz bazasi {base} kishi, oylik churn {churn}%, o‘rtacha oylik to‘lov {num(avg)} so‘m. Bir oyda yo‘qotilgan tushum qancha?",
        lost * avg, [base * avg, lost, lost * avg * 12], f"{num(lost)} mijoz × {num(avg)} = {num(lost*avg)}.", S)
for prom, pas, det in [(55, 30, 15), (40, 35, 25)]:
    add(9, f"So‘rovda mijozlarning {prom}% i promouter, {pas}% i passiv, {det}% i tanqidchi. NPS qancha?",
        prom - det, [prom + det, prom - pas, prom], f"NPS = {prom} − {det} = {prom-det}.")
# ---------------- 10-mavzu (22) ----------------
for cost, price in [(80000, 100000), (60000, 90000), (150000, 210000)]:
    mu = F((price - cost) * 100, cost); mg = F((price - cost) * 100, price)
    add(10, f"Tannarxi {num(cost)} so‘m mahsulot {num(price)} so‘mga sotilmoqda. Ustama (markup) va marja (margin) qancha?",
        f"Ustama {num(mu)}%, marja {num(mg)}%", [f"Ustama {num(mg)}%, marja {num(mu)}%", f"Ustama {num(mu)}%, marja {num(mu)}%", f"Ustama {num(mg)}%, marja {num(mg)}%"], f"Ustama = ({num(price)}−{num(cost)})/{num(cost)} = {num(mu)}%; marja = .../{num(price)} = {num(mg)}%.")
for fc, p, vc in [(6000000, 50000, 20000), (9000000, 80000, 35000), (4500000, 30000, 12000), (12000000, 120000, 70000)]:
    bep = F(fc, p - vc)
    add(10, f"Oylik doimiy xarajat {num(fc)} so‘m, mahsulot narxi {num(p)} so‘m, birlik o‘zgaruvchan xarajati {num(vc)} so‘m. Oylik zararsizlik nuqtasi (dona) qancha?",
        bep, [F(fc, p), F(fc, vc), bep * 2], f"{num(fc)} / ({num(p)} − {num(vc)}) = {num(bep)}.", " dona")
    add(10, f"Doimiy xarajat {num(fc)} so‘m, narx {num(p)}, o‘zgaruvchan xarajat {num(vc)} so‘m. Zararsizlik nuqtasidagi oylik tushum (so‘mda) qancha?",
        bep * p, [bep * vc, fc, bep * (p - vc)], f"{num(bep)} dona × {num(p)} = {num(bep*p)}.", S)
for fc, p, vc, target in [(6000000, 50000, 20000, 3000000), (9000000, 80000, 35000, 4500000)]:
    q = F(fc + target, p - vc)
    add(10, f"Doimiy xarajat {num(fc)} so‘m, narx {num(p)}, o‘zgaruvchan xarajat {num(vc)} so‘m. Oyiga {num(target)} so‘m foyda olish uchun nechta mahsulot sotish kerak?",
        q, [F(fc, p - vc), F(target, p - vc), F(fc + target, p)], f"({num(fc)} + {num(target)}) / {num(p-vc)} = {num(q)}.", " dona")
for cost, mg in [(70000, 30), (120000, 40), (45000, 25)]:
    price = F(cost * 100, 100 - mg)
    add(10, f"Tannarxi {num(cost)} so‘m bo‘lgan mahsulotdan narxga nisbatan {mg}% marja olish uchun narx qancha bo‘lishi kerak?",
        price, [F(cost) * (100 + mg) / 100, F(cost) / mg * 100 - cost, cost + mg], f"Narx = {num(cost)} / (1 − {mg}%) = {num(price)}.", S)
for p, d, vc in [(100000, 20, 60000), (80000, 15, 50000)]:
    new = F(p) * (100 - d) / 100; prof = new - vc; old = p - vc; need = F(old, 1) / prof
    add(10, f"Narx {num(p)} so‘m, o‘zgaruvchan xarajat {num(vc)} so‘m. {d}% chegirma berilsa, avvalgi umumiy foydani saqlash uchun sotuv hajmi necha marta oshishi kerak?",
        need, [F(100, 100 - d), need * 2, F(d)], f"Eski birlik foyda {num(old)}; yangi {num(prof)}; nisbat = {num(need)}.", " marta")
for p, qqs in [(200000, 12), (350000, 12)]:
    add(10, f"QQSsiz narx {num(p)} so‘m. QQS {qqs}% bo‘lsa, mijoz to‘laydigan narx va byudjetga o‘tadigan QQS summasi qancha?",
        f"{num(F(p)*(100+qqs)/100)} so‘m va {num(F(p)*qqs/100)} so‘m", [f"{num(F(p)*(100-qqs)/100)} so‘m va {num(F(p)*qqs/100)} so‘m", f"{num(p)} so‘m va {num(F(p)*qqs/100)} so‘m", f"{num(F(p)*(100+qqs)/100)} so‘m va {num(F(p)*qqs*2/100)} so‘m"], f"{num(p)}×1,12 = {num(F(p)*112/100)}; QQS = {num(F(p)*qqs/100)}.")
for fc, p, vc, sold in [(6000000, 50000, 20000, 320), (9000000, 80000, 35000, 260)]:
    bep = F(fc, p - vc); ms = F((sold - bep) * 100, sold)
    add(10, f"Zararsizlik nuqtasi {num(bep)} dona, haqiqiy sotuv {sold} dona. Xavfsizlik zaxirasi (sotuvga nisbatan, %) qancha?",
        ms, [F(sold * 100, bep), F(bep * 100, sold), ms * 2], f"({sold} − {num(bep)})/{sold} = {num(ms)}%.", PC)
for fc, p, vc in [(6000000, 50000, 20000), (9000000, 80000, 35000)]:
    cm = F(p - vc, p) * 100
    add(10, f"Narx {num(p)} so‘m, birlik o‘zgaruvchan xarajati {num(vc)} so‘m. Qo‘shimcha hissa koeffitsiyenti (CM, narxga nisbatan) qancha?",
        cm, [F(vc, p) * 100, F(p - vc), F(vc, p - vc) * 100], f"({num(p)}−{num(vc)})/{num(p)} = {num(cm)}%.", PC)
for fc, p, vc, newfc in [(6000000, 50000, 20000, 4800000), (9000000, 80000, 35000, 7200000)]:
    b0 = F(fc, p - vc); b1 = F(newfc, p - vc)
    add(10, f"Doimiy xarajat {num(fc)} dan {num(newfc)} so‘mgacha kamaytirilsa (narx {num(p)}, VC {num(vc)}), zararsizlik nuqtasi necha donaga pasayadi?",
        b0 - b1, [b1, b0, F(fc - newfc)], f"{num(b0)} − {num(b1)} = {num(b0-b1)}.", " dona")
# ---------------- 11-mavzu (22) ----------------
for open_, inn, out in [(20, 55, 62), (35, 80, 91), (12, 48, 40), (50, 120, 135)]:
    add(11, f"Oy boshida pul qoldig‘i {open_} mln so‘m, oy davomida kirim {inn} mln, chiqim {out} mln so‘m. Oy oxiridagi qoldiq qancha?",
        open_ + inn - out, [inn - out, open_ + out - inn, open_ + inn + out], f"{open_} + {inn} − {out} = {open_+inn-out}.", M)
for sale, cogs, days, buy_days in [(120, 80, 30, 0), (200, 140, 45, 15), (90, 60, 60, 20)]:
    gap_days = days - buy_days
    need = F(cogs) * gap_days / 30
    add(11, f"Oylik sotuv {sale} mln so‘m (tannarx {cogs} mln). Mijozlar sotuvdan {days} kun keyin to‘laydi, yetkazib beruvchiga {buy_days} kun keyin to‘lanadi. Aylanma mablag‘ning taxminiy ehtiyoji (tannarx asosida, {days}-{buy_days} kunlik uzilish) qancha?",
        need, [F(sale) * gap_days / 30, F(cogs), need * 2], f"Uzilish {gap_days} kun = {num(F(gap_days,30))} oy; {cogs} × {num(F(gap_days,30))} = {num(need)}.", M)
for cash, burn in [(84, 14), (120, 24), (66, 11)]:
    add(11, f"Kassada {cash} mln so‘m, oylik sof sarf (burn rate) {burn} mln so‘m. Runway qancha?",
        F(cash, burn), [F(burn, cash), cash - burn, F(cash, burn) * 2], f"{cash}/{burn} = {num(F(cash,burn))} oy.", " oy")
for fix_one, mon_fix, months, wc in [(60, 8, 3, 25), (45, 6, 4, 30), (90, 10, 6, 40)]:
    tot = fix_one + mon_fix * months + wc
    add(11, f"Biznesni boshlash uchun bir martalik xarajat {fix_one} mln so‘m (ro‘yxat, uskuna), dastlabki {months} oy doimiy xarajat oyiga {mon_fix} mln so‘m, aylanma mablag‘ {wc} mln so‘m. Boshlang‘ich kapital ehtiyoji qancha?",
        tot, [fix_one + wc, fix_one + mon_fix * months, fix_one + mon_fix + wc], f"{fix_one} + {mon_fix}×{months} + {wc} = {tot}.", M)
for amt, pct, term in [(120, 3, 1), (200, 2, 1), (80, 4, 1)]:
    fee = F(amt * pct, 100); recv = amt - fee
    add(11, f"Debitor qarz {amt} mln so‘m, 60 kunda to‘lanadi. Faktoring kompaniyasi darhol {100-pct}% ini beradi. Tadbirkor darhol qancha oladi va faktoring xarajati qancha?",
        f"{num(recv)} mln va {num(fee)} mln", [f"{amt} mln va 0", f"{num(fee)} mln va {num(recv)} mln", f"{num(recv)} mln va {num(fee*2)} mln"], f"{amt}×{100-pct}% = {num(recv)}; xarajat {num(fee)}.")
for loan, rate, term, pay_start in [(240, 24, 12, 3), (120, 18, 12, 2)]:
    monthly = F(loan) * F(rate, 1200)
    add(11, f"{loan} mln so‘m kredit yillik {rate}% bilan olindi; dastlabki {pay_start} oy faqat foiz to‘lanadi. Imtiyozli davrdagi oylik to‘lov qancha?",
        monthly, [F(loan, term), monthly * 12, monthly + F(loan, term)], f"{loan} × {rate}%/12 = {num(monthly)}.", M)
for maint, tickets in [(5, 12), (8, 6)]:
    pass
for cap, yr in [(180, 4), (240, 6)]:
    add(11, f"Uskuna {cap} mln so‘m turadi va {yr} yil xizmat qiladi. Yillik amortizatsiya (to‘g‘ri chiziqli) va oylik taxminiy amortizatsiya qancha?",
        f"{num(F(cap, yr))} mln va {num(F(cap, yr * 12))} mln", [f"{num(F(cap, yr * 12))} mln va {num(F(cap, yr))} mln", f"{cap} mln va {num(F(cap, 12))} mln", f"{num(F(cap, yr))} mln va {num(F(cap, yr))} mln"], f"{cap}/{yr} = {num(F(cap,yr))}; oylik {num(F(cap,yr*12))}.")
# ---------------- 12-mavzu (22) ----------------
for rev, cogs, opex, int_, tax in [(500, 300, 120, 10, 15), (800, 480, 200, 16, 15), (420, 250, 100, 8, 15)]:
    gp = rev - cogs; ebit = gp - opex; ebt = ebit - int_; tx = F(ebt * tax, 100); net = ebt - tx
    add(12, f"Tushum {rev}, tannarx {cogs}, operatsion xarajat {opex}, foiz xarajati {int_} mln so‘m, foyda solig‘i {tax}%. Sof foyda qancha?",
        net, [ebt, ebit - tx, gp - tx], f"Yalpi {gp}; operatsion {ebit}; soliqqacha {ebt}; soliq {num(tx)}; sof {num(net)}.", M)
    add(12, f"Tushum {rev}, tannarx {cogs}, operatsion xarajat {opex} mln so‘m. Yalpi foyda marjasi va operatsion foyda marjasi qancha?",
        f"{num(F(gp*100,rev))}% va {num(F(ebit*100,rev))}%", [f"{num(F(ebit*100,rev))}% va {num(F(gp*100,rev))}%", f"{num(F(gp*100,cogs))}% va {num(F(ebit*100,opex))}%", f"{num(F(gp*100,rev))}% va {num(F(gp*100,rev))}%"], f"Yalpi = {gp}/{rev}; operatsion = {ebit}/{rev}.")
for inv, prof in [(100, 25), (180, 27), (60, 21)]:
    roi = F(prof * 100, inv); pb = F(inv, prof)
    add(12, f"Investitsiya {inv} mln so‘m, yillik sof foyda {prof} mln so‘m. ROI va qoplash muddati qancha?",
        f"ROI {num(roi)}%, qoplash {num(pb)} yil", [f"ROI {num(pb)}%, qoplash {num(roi)} yil", f"ROI {num(roi)}%, qoplash {num(roi/10)} yil", f"ROI {num(roi*2)}%, qoplash {num(pb*2)} yil"], f"ROI = {prof}/{inv}; payback = {inv}/{prof}.")
for assets, liab in [(500, 180), (320, 140), (900, 350)]:
    add(12, f"Aktivlar {assets} mln so‘m, majburiyatlar {liab} mln so‘m. O‘z kapitali qancha?",
        assets - liab, [assets + liab, liab, assets - 2 * liab], f"{assets} − {liab} = {assets-liab}.", M)
for ca, cl in [(60, 100), (150, 100), (84, 70)]:
    r = F(ca, cl)
    add(12, f"Joriy aktivlar {ca} mln so‘m, joriy majburiyatlar {cl} mln so‘m. Likvidlik koeffitsiyenti qancha va bu nimani bildiradi?",
        f"{num(r)}; " + ("qisqa muddatli qarzlarni qoplash yetarli emas" if r < 1 else "qisqa muddatli qarzlarni qoplash mumkin"), [f"{num(r)}; " + ("qisqa muddatli qarzlarni qoplash mumkin" if r < 1 else "qisqa muddatli qarzlarni qoplash yetarli emas"), f"{num(1/r)}; qarz yo‘q", f"{num(r)}; foyda yuqori"], f"{ca}/{cl} = {num(r)}.")
for ltv, cac in [(900000, 300000), (600000, 400000), (1200000, 300000)]:
    r = F(ltv, cac)
    add(12, f"LTV {num(ltv)} so‘m, CAC {num(cac)} so‘m. LTV/CAC va birlik iqtisodiyoti (3 mezonda) baholash qanday?",
        f"{num(r)}; " + ("mezonga mos" if r >= 3 else "mezondan past"), [f"{num(r)}; " + ("mezondan past" if r >= 3 else "mezonga mos"), f"{num(1/r)}; mezonga mos", f"{num(r*2)}; mezondan past"], f"{num(ltv)}/{num(cac)} = {num(r)}.")
for fc, vcr, rev0, up in [(200, 60, 800, 10), (150, 55, 600, 20)]:
    p0 = F(rev0 * (100 - vcr), 100) - fc; rev1 = F(rev0 * (100 + up), 100); p1 = rev1 * (100 - vcr) / 100 - fc
    ch = F((p1 - p0) * 100, p0) if p0 else 0
    add(12, f"Tushum {rev0} mln so‘m, o‘zgaruvchan xarajat tushumning {vcr}% i, doimiy xarajat {fc} mln so‘m. Tushum {up}% oshsa, foyda necha foizga o‘sadi?",
        ch, [F(up), F(p1 - p0), ch / 2], f"Foyda {num(p0)} → {num(p1)}; o‘sish {num(ch)}%.", PC)
for price, cost, infl in [(100000, 70000, 10), (200000, 130000, 8)]:
    newc = F(cost) * (100 + infl) / 100; m = F(price - newc) * 100 / price
    add(12, f"Tannarx {num(cost)} so‘mdan inflyatsiya tufayli {infl}% ga oshdi, sotuv narxi {num(price)} so‘m o‘zgarmadi. Yangi birlik foydasi marjasi (narxga nisbatan) qancha?",
        m, [F((price - cost) * 100, price), m + infl, F(price - newc)], f"Yangi tannarx {num(newc)}; marja = {num(m)}%.", PC)
for rev, vc, fc in [(900, 520, 240), (600, 350, 150)]:
    add(12, f"Tushum {rev} mln so‘m, o‘zgaruvchan xarajat {vc} mln, doimiy xarajat {fc} mln so‘m. Operatsion foyda va xavfsizlik zaxirasi (tushumga nisbatan %) qancha?",
        f"{rev-vc-fc} mln; {num(F((rev-vc-fc)*100, rev-vc))}%", [f"{rev-vc} mln; {num(F((rev-vc-fc)*100, rev))}%", f"{rev-vc-fc} mln; {num(F((rev-vc-fc)*100, rev))}%", f"{rev-fc} mln; {num(F((rev-vc-fc)*100, rev-vc))}%"], f"Foyda {rev-vc-fc}; CM = {rev-vc}; zaxira = foyda/CM.")
# ---------------- 13-mavzu (18) ----------------
for per_day, chek, days, share in [(60, 40000, 26, 70), (90, 30000, 28, 80), (45, 55000, 24, 65)]:
    rev = per_day * chek * days
    add(13, f"Biznes-rejada kuniga {per_day} mijoz, o‘rtacha chek {num(chek)} so‘m, oyiga {days} kun ishlash prognoz qilindi. Birinchi 3 oyda faqat quvvatning {share}% ishlatilsa, 3 oylik tushum qancha?",
        rev * 3 * F(share, 100), [rev * 3, rev * F(share, 100), rev * 12 * F(share, 100)], f"{num(rev)}×3×{share}% = {num(rev*3*F(share,100))}.", S)
for need, own, grant, loan_rate in [(300, 90, 60, 18), (450, 150, 80, 20)]:
    loan = need - own - grant
    add(13, f"Biznes-rejada loyiha uchun jami {need} mln so‘m kerak: o‘z mablag‘i {own} mln, grant {grant} mln so‘m. Qolgan qismi {loan_rate}% li kredit bilan qoplansa, birinchi yilgi foiz xarajati qancha (qoldiq o‘zgarmaydi deb)?",
        F(loan * loan_rate, 100), [F(loan), F(need * loan_rate, 100), loan_rate], f"Kredit = {need}−{own}−{grant} = {loan}; foiz = {loan}×{loan_rate}% = {num(F(loan*loan_rate,100))}.", M)
for fob, freight, ins, duty in [(10000, 900, 100, 5), (24000, 1800, 200, 8)]:
    cif = fob + freight + ins; dut = F(cif * duty, 100)
    add(13, f"Eksport partiyasi FOB narxi {num(fob)} USD, dengiz yuki {num(freight)} USD, sug‘urta {num(ins)} USD. CIF narxi qancha va importyor mamlakatda CIF ga {duty}% bojxona boji bo‘lsa, boj summasi qancha?",
        f"CIF {num(cif)} USD, boj {num(dut)} USD", [f"CIF {num(fob + freight)} USD, boj {num(F((fob + freight) * duty, 100))} USD", f"CIF {num(fob)} USD, boj {num(F(fob * duty, 100))} USD", f"CIF {num(cif)} USD, boj {num(F(fob * duty, 100))} USD"], f"CIF = FOB + yuk + sug‘urta = {cif}; boj = {cif}×{duty}% = {num(dut)}.")
for usd, rate_a, rate_b in [(20000, 12500, 12800), (35000, 12600, 12300)]:
    d = usd * (rate_b - rate_a)
    add(13, f"Eksport shartnomasi {num(usd)} USD ga tuzilganda kurs {num(rate_a)} so‘m, to‘lov kelganda {num(rate_b)} so‘m bo‘ldi. Kurs farqi tufayli so‘mdagi tushum qanday o‘zgardi?",
        f"{num(abs(d))} so‘mga {'oshdi' if d > 0 else 'kamaydi'}", [f"{num(abs(d))} so‘mga {'kamaydi' if d > 0 else 'oshdi'}", f"{num(abs(rate_b - rate_a))} so‘mga {'oshdi' if d > 0 else 'kamaydi'}", "o‘zgarmadi"], f"{num(usd)}×({num(rate_b)}−{num(rate_a)}) = {num(d)}.")
for cost, ship, markup, qty in [(60000, 6000, 30, 500), (45000, 9000, 25, 800)]:
    land = cost + ship; price = F(land * (100 + markup), 100); prof = (price - land) * qty
    add(13, f"Mahsulot birligining ishlab chiqarish xarajati {num(cost)} so‘m, eksport logistikasi va hujjatlar {num(ship)} so‘m. Tannarxga {markup}% ustama bilan sotilsa, {qty} dona partiyadan foyda qancha?",
        prof, [price * qty, (price - cost) * qty, prof / 2], f"Tannarx {num(land)}; narx {num(price)}; foyda = {num(price-land)} × {qty} = {num(prof)}.", S)
for sales_yr, bep_ratio in [(960, 62), (720, 75)]:
    bep = F(sales_yr * bep_ratio, 100)
    add(13, f"Biznes-reja bo‘yicha yillik tushum prognozi {sales_yr} mln so‘m, zararsizlik nuqtasi tushumning {bep_ratio}% ida. Xavfsizlik zaxirasi (so‘mda) qancha?",
        sales_yr - bep, [bep, sales_yr, sales_yr + bep], f"{sales_yr} − {num(bep)} = {num(sales_yr-bep)}.", M)
for inv, y1, y2, y3 in [(150, 40, 60, 80), (200, 50, 70, 110)]:
    cum = [y1, y1 + y2, y1 + y2 + y3]
    yr = 3 if cum[1] < inv <= cum[2] else (2 if cum[0] < inv <= cum[1] else 1)
    add(13, f"Investitsiya {inv} mln so‘m. Yillik sof pul oqimi: 1-yil {y1}, 2-yil {y2}, 3-yil {y3} mln so‘m. Investitsiya qaysi yilda to‘liq qoplanadi (yig‘ma bo‘yicha)?",
        f"{yr}-yilda", [f"{yr % 3 + 1}-yilda", f"{(yr + 1) % 3 + 1}-yilda", "Qoplanmaydi"], f"Yig‘ma: {cum}; {inv} dan oshgan yil — {yr}.")
