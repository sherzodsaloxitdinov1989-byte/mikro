# Mikroiqtisodiyot 2-oraliq (1–10-mavzular): murakkab hisob-kitob masalalari. Javoblar parametrlardan hisoblanadi.
import math
def n(x):
    x = float(x)
    if abs(x - round(x)) < 1e-9:
        s = f"{int(round(abs(x))):,}".replace(",", " ")
    else:
        s = f"{abs(x):,.2f}".rstrip("0").rstrip(".").replace(",", " ").replace(".", ",")
    return ("−" if x < 0 and s != "0" else "") + s

def mk(q, ok, cands, why):
    seen = {ok}; bad = []
    for c in cands:
        if c not in seen:
            seen.add(c); bad.append(c)
    assert len(bad) >= 3, (q[:60], ok, cands)
    return (q, ok, bad[:3], why)

def p1():
    L = []
    for ac, aw, bc, bw in [(6, 18, 5, 10), (8, 12, 9, 27), (10, 40, 12, 24)]:
        ca, cb = aw / ac, bw / bc
        lo, hi = min(ca, cb), max(ca, cb)
        who, oth = ("A", "B") if ca < cb else ("B", "A")
        q = f"Bir ish kunida A mamlakat {ac} t paxta yoki {aw} t bug‘doy, B mamlakat {bc} t paxta yoki {bw} t bug‘doy yetishtira oladi (texnologiya chiziqli, resurslar to‘liq band). Paxta bo‘yicha taqqosiy ustunlik kimda va ikkala tomonga foydali savdo uchun 1 t paxtaning bug‘doydagi narxi qaysi oraliqda bo‘lishi kerak?"
        ok = f"{who} mamlakatda; 1 t paxta narxi {n(lo)} va {n(hi)} t bug‘doy oralig‘ida"
        L.append(mk(q, ok, [f"{oth} mamlakatda; 1 t paxta narxi {n(lo)} va {n(hi)} t bug‘doy oralig‘ida", f"{who} mamlakatda; 1 t paxta narxi {n(lo)} t bug‘doydan past bo‘lishi kerak", f"{oth} mamlakatda; 1 t paxta narxi {n(hi)} t bug‘doydan yuqori bo‘lishi kerak"],
            f"Muqobil xarajat: A da 1 paxta = {n(ca)} bug‘doy, B da {n(cb)}. Muqobil xarajati kam mamlakat ({who}) ustun; savdo narxi ikkala muqobil xarajat orasida bo‘ladi."))
    for T, B, W, R in [(14, 3, 36, 12), (9, 2, 24, 10)]:
        q = f"Talaba bir yilda o‘qish uchun {T} mln, darsliklarga {B} mln so‘m sarflaydi. O‘qimaganda yiliga {W} mln so‘m maosh ishlay olardi. Yashash xarajatlari ({R} mln so‘m) o‘qishdan qat’i nazar bir xil. Bir yillik o‘qishning iqtisodiy (muqobil) xarajati qancha?"
        L.append(mk(q, f"{n(T+B+W)} mln so‘m", [f"{n(T+B)} mln so‘m", f"{n(T+B+W+R)} mln so‘m", f"{n(W+R)} mln so‘m"],
            "Iqtisodiy xarajat = oshkora xarajatlar (to‘lov + kitoblar) + imkoniyat xarajati (boy berilgan maosh). Baribir qilinadigan yashash xarajati hisobga olinmaydi."))
    for tab, a, b in [([(0, 100), (20, 95), (40, 80), (60, 55), (80, 20)], 40, 60), ([(0, 120), (10, 118), (20, 110), (30, 96), (40, 72)], 20, 40)]:
        d = dict(tab); dx = b - a; dy = d[a] - d[b]; oc = dy / dx
        q = f"Mamlakat ishlab chiqarish imkoniyatlari chizig‘ining nuqtalari (tank; traktor): " + ", ".join(f"({x}; {y})" for x, y in tab) + f". Tank ishlab chiqarish {a} dan {b} gacha oshirilganda 1 qo‘shimcha tankning muqobil xarajati (traktorda) qancha?"
        L.append(mk(q, n(oc), [n(1 / oc), n(d[a] / a if a else 0), n(dy)],
            f"Muqobil xarajat = Δtraktor/Δtank = {dy}/{dx} = {n(oc)}. PIChning botiq ekanligi sababli u oshib boradi."))
    for a, b, c, d in [(120, 4, 30, 2), (200, 3, 50, 2)]:
        qq = (a - c) / (b + d)
        q = f"Firmaning reklama hajmi q (mln so‘m) uchun marginal foyda MB = {a} − {b}q, marginal xarajat MC = {c} + {d}q. Marginal tahlil bo‘yicha optimal reklama hajmi qancha?"
        L.append(mk(q, n(qq), [n((a - c) / b), n((a - c) / d), n(a / (b + d))], f"Optimum: MB = MC → {a} − {b}q = {c} + {d}q → q = {a-c}/{b+d} = {n(qq)}."))
    for Rv, C, K, r, w in [(500, 320, 200, 8, 60), (800, 540, 300, 10, 90)]:
        cap = K * r / 100
        q = f"Fermer yillik {Rv} mln so‘m tushum oldi, oshkora xarajati {C} mln so‘m. U o‘zining {K} mln so‘mlik mablag‘ini yillik {r}% bilan bankka qo‘ya olardi va o‘z mehnatini boshqa joyda yiliga {w} mln so‘mga sota olardi. Iqtisodiy foyda qancha?"
        L.append(mk(q, f"{n(Rv-C-cap-w)} mln so‘m", [f"{n(Rv-C)} mln so‘m", f"{n(Rv-C-w)} mln so‘m", f"{n(Rv-C-cap)} mln so‘m"],
            f"Iqtisodiy foyda = {Rv} − {C} − {n(cap)} (kapitalning muqobil daromadi) − {w} (o‘z mehnati) = {n(Rv-C-cap-w)}. Buxgalteriya foydasi {Rv-C}."))
    q = "Mamlakat PIChi 3X + 2Y = 120 ko‘rinishida (X, Y — ming dona). X = 16 ming ishlab chiqarilganda Y ning maksimal miqdori va 1 ta X ning muqobil xarajati qancha?"
    L.append(mk(q, "Y = 36 ming; muqobil xarajat 1,5 Y", ["Y = 72 ming; muqobil xarajat 1,5 Y", "Y = 36 ming; muqobil xarajat 0,67 Y", "Y = 24 ming; muqobil xarajat 0,67 Y"], "2Y = 120 − 48 = 72 → Y = 36. Muqobil xarajat = 3/2 = 1,5 Y."))
    assert len(L) == 12, len(L); return L

def p2():
    L = []
    E = [(240, 4, 60, 6), (500, 5, 100, 10), (900, 12, 300, 8)]
    for a, b, c, d in E:
        P = (a + c) / (b + d); Q = a - b * P
        q = f"Bozor talabi Qd = {a} − {b}P, taklifi Qs = −{c} + {d}P. Muvozanat narxi va hajmini toping."
        P1 = (a - c) / (b + d)
        L.append(mk(q, f"P = {n(P)}; Q = {n(Q)}", [f"P = {n(P1)}; Q = {n(a-b*P1)}", f"P = {n(P)}; Q = {n(d*P)}", f"P = {n(a/(b+d))}; Q = {n(a-b*a/(b+d))}"], f"Qd = Qs: {a} − {b}P = −{c} + {d}P → P = {a+c}/{b+d} = {n(P)}; Q = {n(Q)}."))
    a, b, c, d = E[0]; Pc = 20
    qd, qs = a - b * Pc, -c + d * Pc
    L.append(mk(f"Qd = {a} − {b}P, Qs = −{c} + {d}P. Hukumat narxning yuqori chegarasini {Pc} so‘mda belgiladi. Tanqislik va real sotiladigan hajm qancha?", f"tanqislik {n(qd-qs)}; sotuv {n(qs)}", [f"tanqislik {n(qd-qs)}; sotuv {n(qd)}", f"tanqislik {n(qd)}; sotuv {n(qs)}", f"tanqislik {n(120-qs)}; sotuv {n(120)}"],
        f"Narx muvozanatdan past: Qd = {qd}, Qs = {qs}. Tanqislik = {qd-qs}. Sotuv qisqa tomon — taklif bilan cheklanadi: {qs}."))
    a, b, c, d = E[2]; Pf = 70
    qd, qs = a - b * Pf, -c + d * Pf
    L.append(mk(f"Qd = {a} − {b}P, Qs = −{c} + {d}P. Davlat kafolatli (quyi) narxni {Pf} so‘mda belgiladi. Ortiqcha taklif va real sotiladigan hajm qancha?", f"ortiqcha {n(qs-qd)}; sotuv {n(qd)}", [f"ortiqcha {n(qs-qd)}; sotuv {n(qs)}", f"ortiqcha {n(qd)}; sotuv {n(qd)}", f"ortiqcha {n(qs)}; sotuv {n(qs-qd)}"],
        f"Narx muvozanatdan yuqori: Qd = {qd}, Qs = {qs}; ortiqcha {qs-qd}. Sotuv talab bilan cheklanadi: {qd}."))
    for (a, b, c, d), t in zip(E, [5, 6, 10]):
        P = (a + c) / (b + d); Q0 = a - b * P
        Pb = (a + c + d * t) / (b + d); Q1 = a - b * Pb; rev = t * Q1; sh = Pb - P
        L.append(mk(f"Qd = {a} − {b}P, Qs = −{c} + {d}P. Sotuvchilardan har bir birlik uchun {t} so‘m soliq olinadi. Soliq tushumi va xaridor to‘laydigan narxning oshishi (birlik uchun) qancha?", f"tushum {n(rev)}; xaridor narxi {n(sh)} so‘mga oshadi",
            [f"tushum {n(t*Q0)}; xaridor narxi {n(sh)} so‘mga oshadi", f"tushum {n(rev)}; xaridor narxi {t} so‘mga oshadi", f"tushum {n(rev)}; xaridor narxi {n(t-sh)} so‘mga oshadi"],
            f"Yangi muvozanat: xaridor narxi {n(Pb)} (oldin {n(P)}), Q = {n(Q1)}. Tushum = {t}×{n(Q1)} = {n(rev)}. Soliq yukining xaridorga tushgan ulushi {n(sh)}."))
    for (a, b, c, d), t in [(E[0], 5), (E[1], 6)]:
        P = (a + c) / (b + d); Q0 = a - b * P; Pb = (a + c + d * t) / (b + d); Q1 = a - b * Pb; dwl = 0.5 * t * (Q0 - Q1)
        L.append(mk(f"Qd = {a} − {b}P, Qs = −{c} + {d}P. Sotuvchilarga birlik uchun {t} so‘m soliq joriy etildi. Soliqdan kelib chiqqan sof yo‘qotish (DWL) qancha?", n(dwl), [n(2 * dwl), n(0.5 * t * Q0), n(t * Q1)],
            f"DWL = ½·t·(Q0 − Q1) = ½·{t}·({n(Q0)} − {n(Q1)}) = {n(dwl)}."))
    for a, b, c, d, which in [(240, 4, 60, 6, "w"), (900, 12, 300, 8, "w")]:
        P = (a + c) / (b + d); Q = a - b * P; cs = 0.5 * (a / b - P) * Q; ps = 0.5 * (P - c / d) * Q
        L.append(mk(f"Qd = {a} − {b}P, Qs = −{c} + {d}P. Muvozanatda iste‘molchi va ishlab chiqaruvchi ortiqcha foydasining yig‘indisi (umumiy farovonlik) qancha?", n(cs + ps), [n(2 * (cs + ps)), n(cs), n(ps)],
            f"CS = ½({n(a/b)} − {n(P)})·{n(Q)} = {n(cs)}; PS = ½({n(P)} − {n(c/d)})·{n(Q)} = {n(ps)}. Yig‘indi {n(cs+ps)}."))
    assert len(L) == 12, len(L); return L

def p3():
    L = []
    for (p1_, p2_, q1, q2) in [(10, 14, 120, 80), (50, 70, 100, 60)]:
        e = abs(((q2 - q1) / ((q1 + q2) / 2)) / ((p2_ - p1_) / ((p1_ + p2_) / 2)))
        e_init = abs(((q2 - q1) / q1) / ((p2_ - p1_) / p1_)); e_fin = abs(((q2 - q1) / q2) / ((p2_ - p1_) / p2_))
        L.append(mk(f"Narx {p1_} dan {p2_} so‘mga oshganda talab miqdori {q1} dan {q2} gacha kamaydi. O‘rta nuqta (arc) formulasi bo‘yicha talab elastikligi moduli qancha?", n(e), [n(e_init), n(e_fin), n(abs((q2 - q1) / (p2_ - p1_)))],
            f"E = [ΔQ/Qo‘rt]/[ΔP/Po‘rt] = [{abs(q2-q1)}/{n((q1+q2)/2)}]/[{p2_-p1_}/{n((p1_+p2_)/2)}] = {n(e)}."))
    for a, b, P in [(240, 4, 40), (500, 5, 60)]:
        Q = a - b * P; e = b * P / Q
        L.append(mk(f"Talab Qd = {a} − {b}P. P = {P} nuqtadagi talab elastikligi moduli va tushumni oshirish uchun narx siyosati qanday bo‘lishi kerak?", f"|E| = {n(e)}; narxni pasaytirish tushumni oshiradi",
            [f"|E| = {n(e)}; narxni oshirish tushumni oshiradi", f"|E| = {n(1/e)}; narxni pasaytirish tushumni oshiradi", f"|E| = {n(1/e)}; narxni oshirish tushumni oshiradi"],
            f"Q = {Q}; |E| = bP/Q = {b}·{P}/{Q} = {n(e)} > 1 → talab elastik, narx pasaysa tushum o‘sadi."))
    for E_, dp, dq in [(1.6, 5, -8), (0.6, -10, 6)]:
        tr = dp + dq
        txt = lambda v: f"taxminan {n(abs(v))}% {'oshadi' if v > 0 else 'kamayadi'}"
        L.append(mk(f"Talabning narx bo‘yicha elastikligi modul bo‘yicha {n(E_)}. Narx {'oshsa' if dp>0 else 'tushsa'} ({abs(dp)}% ga), sotuvchining tushumi qanday o‘zgaradi (taxminiy hisob)?", txt(tr), [txt(-tr), txt(abs(dp) + abs(dq)), txt(-(abs(dp) + abs(dq)))],
            f"ΔQ% ≈ {n(dq)}%; ΔTR% ≈ ΔP% + ΔQ% = {dp} {dq:+d} = {n(tr)}%."))
    for dx, dy in [(10, 15), (20, -8)]:
        e = dy / dx
        kind = "o‘rinbosar" if e > 0 else "to‘ldiruvchi"
        L.append(mk(f"X tovar narxi {dx}% oshganda Y tovarga talab miqdori {abs(dy)}% {'oshdi' if dy>0 else 'kamaydi'}. Kesishgan elastiklik koeffitsienti va tovarlar turi?", f"{n(e)}; {kind}", [f"{n(-e)}; {'to‘ldiruvchi' if e>0 else 'o‘rinbosar'}", f"{n(e)}; {'to‘ldiruvchi' if e>0 else 'o‘rinbosar'}", f"{n(-e)}; {kind}"],
            f"E_xy = %ΔQy/%ΔPx = {dy}/{dx} = {n(e)}; ishorasi {'musbat → o‘rinbosar' if e>0 else 'manfiy → to‘ldiruvchi'}."))
    L.append(mk("Daromad 20% oshganda tovarga talab 30% oshdi. Daromad bo‘yicha elastiklik va tovar turi?", "1,5; yuqori sifatli (hashamatli) tovar", ["1,5; zaruriy tovar", "0,67; hashamatli tovar", "0,67; past sifatli tovar"], "E_M = 30/20 = 1,5 > 1 → talab daromaddan tezroq o‘sadi: hashamatli tovar."))
    L.append(mk("Soliq yuki taqsimlanishi: taklif elastikligi 1,5, talab elastikligi moduli 0,5. Soliq yukining qancha qismini iste‘molchi ko‘taradi?", "75%", ["25%", "50%", "33%"], "Iste‘molchi ulushi = Es/(Es+|Ed|) = 1,5/(1,5+0,5) = 75%: talab noelastik bo‘lgani uchun yuk asosan iste‘molchida."))
    L.append(mk("Talab Qd = 240 − 4P. Sotuvchi tushumini maksimallashtiradigan narx va maksimal tushum qancha?", "P = 30; TR = 3600", ["P = 60; TR = 3600", "P = 30; TR = 7200", "P = 15; TR = 2700"], "TR = P(240 − 4P), dTR/dP = 240 − 8P = 0 → P = 30; Q = 120; TR = 3600 (|E| = 1)."))
    L.append(mk("Narx 8 dan 12 so‘mga oshganda taklif miqdori 70 dan 130 gacha oshdi. Taklif elastikligi (o‘rta nuqta usuli)?", "1,5", ["1,2", "2,14", "0,67"], "Es = (60/100)/(4/10) = 1,5."))
    assert len(L) == 12, len(L); return L

def p4():
    L = []
    for a, M, Px, Py in [(0.4, 600, 8, 10), (0.25, 480, 6, 4)]:
        x, y = a * M / Px, (1 - a) * M / Py
        xs, ys = (1 - a) * M / Px, a * M / Py
        L.append(mk(f"Iste‘molchi foydaliligi U = x^{n(a)}·y^{n(1-a)}, daromadi M = {M}, Px = {Px}, Py = {Py}. Optimal savatni toping.", f"x = {n(x)}, y = {n(y)}", [f"x = {n(xs)}, y = {n(ys)}", f"x = {n(M/(2*Px))}, y = {n(M/(2*Py))}", f"x = {n(M/Px)}, y = {n(M/Py)}"],
            f"Kobb–Duglas: x = aM/Px = {n(a)}·{M}/{Px} = {n(x)}; y = (1−a)M/Py = {n(y)}."))
    for M, Px, Py in [(240, 4, 6), (360, 3, 12)]:
        x, y = M / (2 * Px), M / (2 * Py)
        L.append(mk(f"U = x·y, M = {M}, Px = {Px}, Py = {Py}. Optimal tanlovdagi umumiy foydalilik (U) qancha?", n(x * y), [n(M / Px * M / Py), n(x + y), n(M * M / (2 * Px * Py))], f"x = {n(x)}, y = {n(y)}, U = {n(x*y)}."))
    for form, a, Px, Py, M, xe, ye in [("x²y", 2 / 3, 5, 10, 300, 40, 10), ("xy²", 1 / 3, 4, 8, 240, 20, 20)]:
        x = a * M / Px; y = (1 - a) * M / Py; assert abs(x - xe) < 1e-9 and abs(y - ye) < 1e-9
        mrs = Px / Py
        L.append(mk(f"U = {form}, M = {M}, Px = {Px}, Py = {Py}. Optimal nuqtada x = {n(x)} bo‘lsa, y miqdori va MRS_xy qancha?", f"y = {n(y)}; MRS = {n(mrs)}", [f"y = {n(y)}; MRS = {n(1/mrs)}", f"y = {n(M/Py)}; MRS = {n(mrs)}", f"y = {n(M/(2*Py))}; MRS = {n(1/mrs)}"],
            f"Optimumda MRS = Px/Py = {n(mrs)}; y = (butun daromadning mos ulushi)/Py = {n(y)}."))
    L.append(mk("Daromad M = 600, Px = 20, Py = 30. Px 25% ga arzonlashdi. Yangi budjet chizig‘ining x va y o‘qlaridagi kesishmalari?", "x: 40; y: 20 (o‘zgarmaydi)", ["x: 30; y: 26,67", "x: 40; y: 26,67", "x: 50; y: 20"], "Px = 15 → x-kesishma 600/15 = 40; y-kesishma 600/30 = 20 (Py o‘zgarmagan)."))
    tabs = [([40, 32, 26, 20, 14], [30, 24, 18, 12, 6], 4, 3, 14), ([60, 44, 30, 18, 8], [50, 36, 24, 14, 6], 5, 4, 22)]
    for mx, my, Px, Py, M in tabs:
        best = None
        for x in range(0, 6):
            for y in range(0, 6):
                if x * Px + y * Py <= M:
                    u = sum(mx[:x]) + sum(my[:y])
                    if best is None or u > best[0]: best = (u, x, y)
        u, x, y = best
        alts = [(5, 0), (0, 5), (3, 1), (1, 3), (2, 3), (3, 2), (4, 1), (1, 4)]
        cand = [f"x = {a_}, y = {b_}" for a_, b_ in alts if (a_, b_) != (x, y)]
        L.append(mk(f"Iste‘molchining i-birlikdagi marginal foydaliligi: MUx = {mx}, MUy = {my} (1,2,3,... birliklar uchun). Px = {Px}, Py = {Py}, M = {M}. Foydalilikni maksimallashtiradigan savat qaysi?", f"x = {x}, y = {y}", cand,
            f"Har bir qo‘shimcha so‘mga MU/P ni solishtirib, byudjet ({M}) to‘lguncha eng yuqori MU/P li birliklar olinadi → x = {x}, y = {y} (jami foydalilik {u})."))
    L.append(mk("U = 2x + 3y (mukammal o‘rinbosarlar), Px = 4, Py = 5, M = 100. Optimal tanlov?", "x = 0, y = 20", ["x = 25, y = 0", "x = 10, y = 12", "x = 12,5, y = 10"], "MUx/Px = 2/4 = 0,5; MUy/Py = 3/5 = 0,6 → y arzonroq foydali: burchak yechim, butun daromad y ga: 100/5 = 20."))
    for Px, Py, M, ratio, ok in [(3, 6, 120, "x = 2y", "x = 20, y = 10"), (5, 2, 180, "y = 2x", "x = 20, y = 40")]:
        if ratio == "x = 2y":
            cand = ["x = 40, y = 20", "x = 10, y = 20", "x = 24, y = 8"]; ut = "min(x; 2y)"
        else:
            cand = ["x = 40, y = 20", "x = 30, y = 15", "x = 18, y = 36"]; ut = "min(2x; y)"
        L.append(mk(f"U = {ut} (mukammal to‘ldiruvchilar), Px = {Px}, Py = {Py}, M = {M}. Optimal savat?", ok, cand, f"Optimumda {ratio}. Byudjet: {Px}x + {Py}y = {M} dan {ok}."))
    assert len(L) == 12, len(L); return L

def p5():
    L = []
    for a, M, P0, P1 in [(0.3, 600, 10, 6), (0.4, 500, 10, 5), (0.6, 360, 6, 9)]:
        x0, x1 = a * M / P0, a * M / P1
        Mc = M + (P1 - P0) * x0; xs = a * Mc / P1; se, ie = xs - x0, x1 - xs
        assert abs(se - ie) > 1e-6
        base = f"x = {n(a)}M/Px talab funksiyasi, M = {M}, Px {P0} dan {P1} ga {'tushdi' if P1<P0 else 'oshdi'}. Slutskiy usuli bo‘yicha "
        L.append(mk(base + "almashtirish samarasi (x ning o‘zgarishi) qancha?", n(se), [n(ie), n(x1 - x0), n(xs)], f"x0 = {n(x0)}; kompensatsiyalangan daromad M' = M + (P1−P0)x0 = {n(Mc)}; xs = {n(xs)}; SE = xs − x0 = {n(se)}."))
        L.append(mk(base + "daromad samarasi qancha?", n(ie), [n(se), n(x1 - x0), n(xs - x1)], f"x1 = {n(x1)}; IE = x1 − xs = {n(x1)} − {n(xs)} = {n(ie)}; umumiy samara {n(x1-x0)}."))
    for k, c, M, ans in [(5, 0.1, 200, 0.8), (50, -0.05, 400, -0.667)]:
        x = k + c * M; e = c * M / x
        ok = n(round(e, 2))
        L.append(mk(f"Talab funksiyasi x = {k} {'+' if c>0 else '−'} {n(abs(c))}M. M = {M} dagi daromad bo‘yicha elastiklik va tovar turi?", f"{ok}; {'normal (zaruriy)' if e>0 else 'past sifatli'} tovar", [f"{n(round(-e,2))}; {'past sifatli' if e>0 else 'normal (zaruriy)'} tovar", f"{ok}; {'past sifatli' if e>0 else 'normal (zaruriy)'} tovar", f"{n(round(c,2))}; {'normal (zaruriy)' if e>0 else 'past sifatli'} tovar"],
            f"x = {n(x)}; E_M = c·M/x = {n(c)}·{M}/{n(x)} = {ok}."))
    L.append(mk("Daromad 200 dan 300 ga oshganda tovar iste‘moli 40 dan 34 ga tushdi. Daromad bo‘yicha elastiklik (o‘rta nuqta) va xulosa?", "−0,41; past sifatli tovar", ["0,41; normal tovar", "−0,41; Giffen tovari albatta", "−2,47; hashamatli tovar"], "E = (−6/37)/(100/250) = −0,41 < 0 → past sifatli tovar (Giffen deyish uchun narx effekti ham tekshiriladi)."))
    for M0, P0, P1 in [(300, 9, 4), (480, 16, 4)]:
        cv = M0 * (1 - math.sqrt(P1 / P0)); x0 = M0 / (2 * P0); x1 = M0 / (2 * P1)
        L.append(mk(f"U = √(xy), Py ixtiyoriy, M = {M0}. Px {P0} dan {P1} gacha tushdi. Kompensatsion o‘zgarish (CV: iste‘molchidan qancha daromad olinganda foydalilik eski darajada qoladi)?", n(cv), [n(x0 * (P0 - P1)), n(x1 * (P0 - P1)), n(M0 * (1 - P1 / P0))],
            f"Yangi narxda eski foydalilik uchun M' = M0·√(P1/P0) = {n(M0*math.sqrt(P1/P0))}; CV = {M0} − {n(M0*math.sqrt(P1/P0))} = {n(cv)}."))
    L.append(mk("x tovar uchun Xiks bo‘yicha narx elastikligi −0,3, daromad elastikligi −0,8, tovarga xarajat ulushi 0,6. Slutskiy tenglamasi bo‘yicha to‘liq narx elastikligi va tovar turi?", "+0,18; Giffen tovari", ["−0,78; oddiy tovar", "−0,18; oddiy past sifatli tovar", "+0,78; Giffen tovari"], "e_p = e_h − s·e_M = −0,3 − 0,6·(−0,8) = +0,18 > 0: daromad samarasi almashtirish samarasidan kuchli → Giffen tovari."))
    assert len(L) == 12, len(L); return L

def p6():
    L = []
    for p, a, b in [(0.3, 200, 40), (0.6, 150, 20)]:
        ev = p * a + (1 - p) * b
        L.append(mk(f"Lotereya: {n(p)} ehtimol bilan {a} mln, {n(1-p)} ehtimol bilan {b} mln so‘m yutuq. Kutilayotgan qiymat?", f"{n(ev)} mln so‘m", [f"{n((a+b)/2)} mln so‘m", f"{n((1-p)*a+p*b)} mln so‘m", f"{n(a*p)} mln so‘m"], f"EV = {n(p)}·{a} + {n(1-p)}·{b} = {n(ev)}."))
    for p, a, b in [(0.5, 100, 300), (0.8, 0, 500)]:
        m = p * a + (1 - p) * b; v = p * (a - m) ** 2 + (1 - p) * (b - m) ** 2; s = math.sqrt(v)
        L.append(mk(f"Daromad {a} (ehtimol {n(p)}) yoki {b} (ehtimol {n(1-p)}). Standart og‘ish qancha?", n(s), [n(v), n(abs(b - a) / 2 if p == 0.5 else abs(b - a) / 4), n(m), n(b - a), n(s * 2), n(s * 1.5), n(s / 2)], f"Mean = {n(m)}; dispersiya = {n(v)}; σ = √{n(v)} = {n(s)}."))
    for p, a, b, what in [(0.5, 36, 196, "EU"), (0.4, 25, 225, "CE"), (0.5, 100, 400, "RP")]:
        eu = p * math.sqrt(a) + (1 - p) * math.sqrt(b); ev = p * a + (1 - p) * b; ce = eu ** 2; rp = ev - ce
        if what == "EU":
            L.append(mk(f"u(W) = √W. Boylik {a} yoki {b} (ehtimol {n(p)} dan). Kutilayotgan foydalilik (EU)?", n(eu), [n(math.sqrt(ev)), n(ev), n(eu * 2)], f"EU = {n(p)}·√{a} + {n(1-p)}·√{b} = {n(eu)} (√EV = {n(math.sqrt(ev))} dan kichik)."))
        elif what == "CE":
            L.append(mk(f"u(W) = √W. Boylik {a} (ehtimol {n(p)}) yoki {b} (ehtimol {n(1-p)}). Aniq ekvivalent (CE) qancha?", n(ce), [n(eu), n(ev), n(ev - rp * 2 if rp else ev)], f"EU = {n(eu)}; CE = EU² = {n(ce)} < EV = {n(ev)} (tavakkalchilikdan qochish)."))
        else:
            L.append(mk(f"u(W) = √W. Boylik {a} yoki {b} (ehtimol {n(p)} dan). Tavakkalchilik mukofoti (EV − CE) qancha?", n(rp), [n(ce), n(ev), n(rp * 2)], f"EV = {n(ev)}; CE = ({n(eu)})² = {n(ce)}; mukofot = {n(rp)}."))
    for A, p, l in [(80, 0.05, 60), (200, 0.04, 90)]:
        prem = p * l
        L.append(mk(f"Mulk qiymati {A} mln so‘m; yong‘in ehtimoli {n(p*100)}%, zarar {l} mln so‘m. Aktuar jihatdan adolatli sug‘urta mukofoti va to‘liq sug‘urtalangan boylik?", f"{n(prem)} mln; {n(A-prem)} mln", [f"{n(prem)} mln; {n(A-l)} mln", f"{n(l)} mln; {n(A-l)} mln", f"{n(p*A)} mln; {n(A-p*A)} mln"], f"Adolatli mukofot = p·zarar = {n(prem)}; sug‘urtadan so‘ng boylik har qanday holatda {A} − {n(prem)} = {n(A-prem)}."))
    W, p, l = 10000, 0.1, 6400
    eu = (1 - p) * math.sqrt(W) + p * math.sqrt(W - l); ce = eu ** 2; mx = W - ce
    L.append(mk("u(W) = √W, boylik 10 000. 0,1 ehtimol bilan 6 400 yo‘qotadi. Sug‘urta uchun to‘lashga tayyor maksimal mukofot qancha (adolatli mukofot 640)?", n(mx), ["640", n(l), n(W - eu)], f"EU = 0,9·100 + 0,1·60 = {n(eu)}; CE = {n(ce)}; maksimal mukofot = 10 000 − {n(ce)} = {n(mx)} > 640."))
    L.append(mk("Ikki aktiv (0,5/0,5), σ1 = 20%, σ2 = 10%, korrelyatsiya 0. Portfel standart og‘ishi?", "11,18%", ["15%", "7,5%", "12,5%"], "σp² = 0,25·400 + 0,25·100 = 125 → σp = 11,18% (diversifikatsiya o‘rtacha 15% dan past)."))
    L.append(mk("Loyiha 0,6 ehtimol bilan 500 mln, 0,4 ehtimol bilan −200 mln so‘m foyda keltiradi. Boshlang‘ich sarf 150 mln. Kutilayotgan sof foyda?", "70 mln so‘m", ["150 mln so‘m", "220 mln so‘m", "−80 mln so‘m"], "EV = 0,6·500 − 0,4·200 = 220; sof foyda = 220 − 150 = 70."))
    assert len(L) == 12, len(L); return L

def p7():
    L = []
    for c, t in [(12, 6), (18, 9)]:
        ap = lambda l: c * l - l * l; mp = lambda l: 2 * c * l - 3 * l * l
        L.append(mk(f"Q = {c}L² − L³. O‘rtacha mahsulot (AP) maksimal bo‘ladigan L va shu nuqtadagi MP?", f"L = {t}; MP = {ap(t)}", [f"L = {c//3}; MP = {mp(c//3)}", f"L = {t}; MP = {mp(t)+ap(t)}" if mp(t) + ap(t) != ap(t) else f"L = {t}; MP = {ap(t)+t}", f"L = {c}; MP = 0"], f"AP = {c}L − L²; dAP/dL = 0 → L = {t}; AP = {ap(t)} = MP (MP = {2*c}L − 3L² = {mp(t)})."))
    L.append(mk("Q = 12L² − L³. MP maksimal bo‘ladigan L va MP ning shu nuqtadagi qiymati?", "L = 4; MP = 48", ["L = 6; MP = 36", "L = 8; MP = 0", "L = 4; MP = 36"], "MP = 24L − 3L²; dMP/dL = 24 − 6L = 0 → L = 4; MP = 96 − 48 = 48."))
    for a, b, k in [(0.5, 0.8, 2), (0.3, 0.4, 3)]:
        r = k ** (a + b)
        L.append(mk(f"Q = 3·K^{n(a)}·L^{n(b)}. Ikkala resurs {k} baravar oshirilsa, ishlab chiqarish necha marta o‘zgaradi va masshtab samarasi qanday?", f"{n(r)} marta; {'o‘suvchi' if a+b>1 else 'kamayuvchi'}", [f"{k} marta; o‘zgarmas", f"{n(k*(a+b))} marta; {'o‘suvchi' if a+b>1 else 'kamayuvchi'}", f"{n(k**max(a,b))} marta; {'kamayuvchi' if a+b>1 else 'o‘suvchi'}"],
            f"Darajalar yig‘indisi {n(a+b)} → {'o‘suvchi' if a+b>1 else 'kamayuvchi'} samara; Q {k}^{n(a+b)} = {n(r)} marta o‘zgaradi."))
    for form, K, Lb, m, ok, cand in [("K^0,5·L^0,5", 36, 9, 4, "4", ["0,25", "2", "9"]), ("K·L²", 15, 6, 5, "5", ["0,4", "2,5", "6"])]:
        L.append(mk(f"Q = {form}. K = {K}, L = {Lb} nuqtada texnik almashtirishning marginal normasi (MRTS_LK = MPL/MPK) qancha?", ok, cand, f"{'MPL/MPK = K/L' if m==4 else 'MPL/MPK = 2KL/L² = 2K/L'} = {ok}."))
    for Q, w, r, K_, L_, C in [(100, 4, 16, 5, 20, 160), (225, 9, 4, 22.5, 10, 180)]:
        wrong = (Q * r / w) ** 0.5
        Lw = (Q * w / r) ** 0.5; Kw = Lw * r / w
        L.append(mk(f"Q = K·L, w = {w}, r = {r}. {Q} birlik mahsulotni minimal xarajat bilan ishlab chiqarish uchun L, K va minimal xarajat?", f"L = {n(L_)}, K = {n(K_)}, C = {n(C)}", [f"L = {n(Lw)}, K = {n(Kw)}, C = {n(w*Lw+r*Kw)}", f"L = {n(L_)}, K = {n(K_)}, C = {n(C*2)}", f"L = {n(K_)}, K = {n(L_)}, C = {n(w*K_+r*L_)}", f"L = {n(Q**0.5)}, K = {n(Q**0.5)}, C = {n((w+r)*Q**0.5)}"],
            f"MPL/MPK = K/L = w/r → K = {n(w/r)}L; Q = KL = {Q} → L = {n(L_)}, K = {n(K_)}; C = {w}·{n(L_)} + {r}·{n(K_)} = {n(C)}."))
    L.append(mk("Q = 12L² − L³. L = 7 da ishlab chiqarish qaysi bosqichda?", "II bosqich: MP > 0, AP kamayuvchi", ["I bosqich: AP o‘suvchi", "III bosqich: MP < 0", "I va II chegarasi: MP = AP"], "MP(7) = 168 − 147 = 21 > 0; AP(7) = 35 < AP(6) = 36 (kamaymoqda) → II bosqich."))
    L.append(mk("Q = K^0,5·L^0,5 izokvantasi Q = 20 da L = 10 bo‘lsa, K qancha va shu nuqtada MRTS?", "K = 40; MRTS = 4", ["K = 40; MRTS = 0,25", "K = 20; MRTS = 2", "K = 10; MRTS = 1"], "KL = 400 → K = 40; MRTS = K/L = 4."))
    L.append(mk("Q = min(L; 2K), w = 3, r = 5. Q = 40 ni minimal xarajat bilan ishlab chiqarish xarajati?", "220", ["320", "160", "260"], "Resurslar qat’iy nisbatda: L = 40, K = 20; C = 3·40 + 5·20 = 220."))
    assert len(L) == 12, len(L); return L

def p8():
    L = []
    for FC, a, b, q in [(100, 20, 1, 8), (150, 12, 2, 10), (200, 30, 0.5, 16)]:
        TC = FC + a * q + b * q * q; AC = TC / q; AVC = a + b * q; MC = a + 2 * b * q
        L.append(mk(f"TC = {FC} + {a}q + {n(b)}q². q = {q} da MC va AC (o‘rtacha umumiy xarajat)?", f"MC = {n(MC)}; AC = {n(AC)}", [f"MC = {n(MC)}; AC = {n(AVC)}", f"MC = {n(AC)}; AC = {n(MC)}", f"MC = {n(a+b*q)}; AC = {n(AC)}", f"MC = {n(MC)}; AC = {n(AC+FC/q)}"],
            f"TC = {n(TC)}; AC = {n(AC)}; MC = {a} + {n(2*b)}q = {n(MC)}; AVC = {n(AVC)}."))
    for FC, a, b in [(400, 0, 4), (900, 10, 1)]:
        q = math.sqrt(FC / b); ac = FC / q + a + b * q
        L.append(mk(f"TC = {FC} + {a}q + {b}q². O‘rtacha umumiy xarajat (AC) minimal bo‘ladigan q va minimal AC?", f"q = {n(q)}; AC = {n(ac)}", [f"q = {n(q)}; AC = {n(a+2*b*q)+'' if a+2*b*q!=ac else n(ac+b)}", f"q = {n(FC/(2*b)) if FC/(2*b)!=q else n(q/2)}; AC = {n(ac)}", f"q = {n(q/2)}; AC = {n(FC/(q/2)+a+b*q/2)}"],
            f"AC = {FC}/q + {a} + {b}q; dAC/dq = 0 → q = √({FC}/{b}) = {n(q)}; AC = {n(ac)} (shu nuqtada MC = AC)."))
    for tcs, q1, q2 in [([60, 100, 130, 150, 180, 230], 3, 5), ([80, 130, 170, 210, 270, 350], 2, 5)]:
        mc = (tcs[q2] - tcs[q1]) / (q2 - q1)
        L.append(mk(f"Umumiy xarajatlar (q = 0,1,2,...): {tcs}. q = {q1} dan q = {q2} gacha o‘tishdagi o‘rtacha marginal xarajat?", n(mc), [n(tcs[q2] / q2), n((tcs[q2] - tcs[0]) / q2), n(tcs[q2] - tcs[q2 - 1])], f"(TC{q2} − TC{q1})/{q2-q1} = ({tcs[q2]} − {tcs[q1]})/{q2-q1} = {n(mc)}."))
    for w, r, Q in [(4, 9, 50), (1, 16, 30)]:
        c = 2 * Q * math.sqrt(w * r)
        L.append(mk(f"Q = √(K·L), w = {w}, r = {r}. Uzoq muddatli minimal umumiy xarajat Q = {Q} uchun?", n(c), [n(Q * (w + r)), n(Q * math.sqrt(w * r)), n(Q * w * r)], f"LRTC = 2Q√(wr) = 2·{Q}·{n(math.sqrt(w*r))} = {n(c)}."))
    L.append(mk("Barcha omillar 2 baravar oshirilganda ishlab chiqarish 1,6 baravar oshdi (resurs narxlari o‘zgarmagan). Uzoq muddatli o‘rtacha xarajatga ta’siri?", "AC 25% ga oshadi; masshtabning kamayuvchi samarasi", ["AC 25% ga kamayadi; masshtab iqtisodi", "AC o‘zgarmaydi; o‘zgarmas samara", "AC 20% ga oshadi; masshtabning o‘suvchi samarasi"], "Xarajat 2 baravar, Q 1,6 baravar → AC 2/1,6 = 1,25 marta (25% o‘sish): masshtab samarasi kamayuvchi."))
    L.append(mk("Q = 15 da ATC = 48, AVC = 36. Doimiy xarajat (FC) qancha?", "180", ["12", "540", "720"], "AFC = ATC − AVC = 12; FC = 12·15 = 180."))
    L.append(mk("Firma 50 mln so‘mga qaytarilmaydigan litsenziya sotib oldi. Yillik tushum 120, o‘zgaruvchan xarajat 90, ijara (uzaytirib bo‘lmaydigan shartnoma) 40 mln so‘m. Qisqa muddatda nima qilish to‘g‘ri?", "Ishlashda davom etish: zarar 10, yopilsa zarar 40", ["Yopish: zarar 50 dan oshmasligi uchun", "Yopish: tushum o‘zgaruvchan xarajatdan kam", "Ishlash: zarar 60 ni tashkil qiladi"], "Sunk xarajat (50) hisobga olinmaydi. Ishlasa: 120 − 90 − 40 = −10; yopsa ijara bari-bir to‘lanadi: −40 → ishlash afzal."))
    assert len(L) == 12, len(L); return L

def p9():
    L = []
    cfg = [(50, 50, 10, 1), (62, 120, 8, 1.5), (36, 80, 6, 0.5)]
    for P, FC, a, b in cfg:
        q = (P - a) / (2 * b); pr = P * q - (FC + a * q + b * q * q)
        pass
    P, FC, a, b = cfg[0]; q = (P - a) / (2 * b)
    L.append(mk(f"Mukammal raqobat firmasi TC = {FC} + {a}q + {b}q², P = {P}. Foydani maksimallashtiruvchi q?", n(q), [n(P / b), n((P - a) / b), n(P / (2 * b))], f"P = MC: {P} = {a} + 2q → q = {n(q)}."))
    for P, FC, a, b in cfg[1:]:
        q = (P - a) / (2 * b); pr = P * q - (FC + a * q + b * q * q)
        L.append(mk(f"Mukammal raqobat firmasi: TC = {FC} + {a}q + {n(b)}q², P = {P}. Maksimal foyda qancha?", n(pr), [n(P * q), n(P * q - FC), n(P * q - a * q - b * q * q + FC)], f"q = (P−a)/(2b) = {n(q)}; TR = {n(P*q)}; TC = {n(FC+a*q+b*q*q)}; foyda = {n(pr)}."))
    vc = lambda q: q ** 3 - 12 * q * q + 60 * q
    mc = lambda q: 3 * q * q - 24 * q + 60
    for P, q, kind in [(39, 7, "zarar"), (120, 10, "foyda")]:
        pr = P * q - vc(q) - 100
        L.append(mk(f"Firma: VC = q³ − 12q² + 60q, FC = 100, bozor narxi P = {P}. Optimal q va natija?", f"q = {q}; {kind} {n(abs(pr))}", [f"q = {q}; {'foyda' if pr<0 else 'zarar'} {n(abs(pr))}", f"q = {q+1}; {kind} {n(abs(P*(q+1)-vc(q+1)-100))}", f"q = {q-1}; {kind} {n(abs(P*(q-1)-vc(q-1)-100))}"],
            f"P = MC = 3q² − 24q + 60 = {P} → q = {q}; TR = {P*q}; VC = {vc(q)}; foyda = {n(pr)}."))
    L.append(mk("Firma: VC = q³ − 12q² + 60q, FC = 100. P = 21 bo‘lsa firma nima qiladi?", "Ishlab chiqarishni to‘xtatadi; zarar 100", ["Ishlaydi; zarar 100 dan kam", "Ishlaydi; foyda 0", "To‘xtatadi; zarar 24·q"], "min AVC = AVC(6) = 36 − 72 + 60 = 24 > 21 → P < AVC: to‘xtash zarari FC = 100."))
    L.append(mk("Firma: VC = q³ − 12q² + 60q, FC = 100. Yopilish nuqtasi narxi va yopilganda zarar?", "P = 24; zarar 100", ["P = 36; zarar 100", "P = 24; zarar 0", "P = 60; zarar 124"], "AVC = q² − 12q + 60, min q = 6: AVC = 24 → yopilish narxi 24; zarar FC = 100."))
    L.append(mk("Firma: VC = q³ − 12q² + 60q, FC = 100, P = 120 (q = 10). Ishlab chiqaruvchi ortiqcha foydasi (PS = TR − VC)?", "800", ["700", "1 200", "400"], "TR = 1 200; VC = 1000 − 1200 + 600 = 400; PS = 800 (= foyda 700 + FC 100)."))
    for tc, n_f, a, b, ans, mcs, qs in [("TC = 50 + q²", 100, 1200, 10, 20, "q = P/2", "50P"), ("TC = 20 + 5q + 0,5q²", 60, 1300, 20, 20, "q = P − 5", "60P − 300")]:
        L.append(mk(f"Tarmoqda {n_f} ta bir xil firma, har birining {tc}. Bozor talabi Qd = {a} − {b}P. Qisqa muddatli muvozanat narxi?", str(ans), [n(ans * 0.8), n(ans * 1.25), n(ans * 1.5)], f"Firma taklifi {mcs}; bozor taklifi {qs}; Qs = Qd dan P = {ans}."))
    L.append(mk("TC = 400 + q². Firmaning zararsizlik (break-even) narxi va shu paytdagi q?", "P = 40; q = 20", ["P = 20; q = 40", "P = 40; q = 40", "P = 80; q = 20"], "ATC = 400/q + q, min q = 20: ATC = 40 = MC = 2q. P = 40 da foyda 0."))
    L.append(mk("TC = 50 + 10q + q². Narx 50 dan 40 ga tushdi. Foyda qancha o‘zgaradi?", "175 ga kamayadi", ["350 ga kamayadi", "100 ga kamayadi", "175 ga oshadi"], "P=50: q=20, foyda 350; P=40: q=15, TR=600, TC=425, foyda 175 → 175 ga kamayadi."))
    assert len(L) == 12, len(L); return L

def p10():
    L = []
    cfgs = [(400, 1, 0, 2000, 20), (900, 1, 0, 3000, 25), (225, 0.25, 0, 1500, 20)]
    for i, (FC, b, a, A, B) in enumerate(cfgs):
        q = math.sqrt(FC / b); P = 2 * math.sqrt(FC * b); D = A - B * P; nf = D / q
        tc = f"TC = {FC} + {n(b)}q²" if b != 1 else f"TC = {FC} + q²"
        base = f"Mukammal raqobatli tarmoqda har bir firmada {tc}; bozor talabi Q = {A} − {B}P. Uzoq muddatli muvozanatda "
        if i == 1:
            L.append(mk(base + "narx va firmaning hajmi?", f"P = {n(P)}; q = {n(q)}", [f"P = {n(q)}; q = {n(P)}", f"P = {n(P/2)}; q = {n(q)}", f"P = {n(P)}; q = {n(q*2)}"], f"LRAC min: q = √({FC}/{n(b)}) = {n(q)}; P = LRACmin = {n(P)}."))
        else:
            L.append(mk(base + "firmalar soni?", n(nf), [n(nf * 1.5), n(nf / 2), n((A - B * P / 2) / q)], f"P = {n(P)}, q = {n(q)}, Q = {A} − {B}·{n(P)} = {n(D)}; n = {n(D)}/{n(q)} = {n(nf)}."))
    L.append(mk("TC = 400 + q², n = 60 firma, Q = 2000 − 20P. Talab Q = 2600 − 20P ga oshdi. Qisqa muddatda har bir firmaning foydasi?", "276", ["0", "352", "400"], "Taklif Q = 60·P/2 = 30P; 2600 − 20P = 30P → P = 52; q = 26; foyda = 52·26 − (400 + 676) = 276."))
    L.append(mk("Oldingi vaziyat (TC = 400 + q²): talab Q = 2600 − 20P ga oshgandan keyin uzoq muddatda firmalar soni qancha bo‘ladi?", "90", ["60", "75", "130"], "LR narx 40 ga qaytadi; Q = 2600 − 800 = 1800; q = 20 → n = 90."))
    L.append(mk("O‘suvchi xarajatli tarmoq: LR taklif P = 30 + 0,02Q, talab P = 102 − 0,04Q. Uzoq muddatli muvozanat narxi?", "54", ["50", "66", "72"], "30 + 0,02Q = 102 − 0,04Q → Q = 1200; P = 54."))
    L.append(mk("TC = 400 + q² bo‘lgan firmalarga yangi 500 mln so‘mlik yillik litsenziya to‘lovi (doimiy) joriy qilindi. Uzoq muddatli narx va hajm?", "P = 60; q = 30", ["P = 40; q = 20", "P = 60; q = 20", "P = 50; q = 30"], "FC = 900: q = √900 = 30; LRACmin = 2√900 = 60."))
    L.append(mk("Doimiy xarajatli tarmoqda (TC = 400 + q²; Q = 2000 − 20P) har bir birlikka 6 so‘m soliq joriy etildi. Uzoq muddatda firmalar soni?", "54", ["60", "48", "66"], "AC = 400/q + q + 6: q = 20, P = 46; Q = 2000 − 920 = 1080; n = 1080/20 = 54."))
    L.append(mk("TC = 400 + q². Narx 55 (P > min LRAC) bo‘lsa, qisqa muddatda firma foydasi va keyingi voqea?", "356,25; yangi firmalar kiradi", ["356,25; firmalar chiqib ketadi", "0; muvozanat", "−175; firmalar chiqib ketadi"], "q = 27,5; TR = 1512,5; TC = 1156,25; foyda 356,25 > 0 → kirish, narx 40 ga tushadi."))
    L.append(mk("TC = 400 + q², P = 30. Firma natijasi va tarmoq dinamikasi?", "zarar 175; firmalar chiqib ketadi", ["zarar 175; firmalar kirib keladi", "zarar 625; to‘xtatadi", "foyda 0; barqaror"], "q = 15; TR = 450; TC = 625; zarar 175; AVC = 15 < P → ishlaydi, lekin uzoq muddatda tarmoqdan chiqish bo‘ladi."))
    L.append(mk("Uzoq muddatli muvozanatda har biri q = 30 ishlab chiqaruvchi 50 firma bor (Q = 1500). Talab 20% oshdi (doimiy xarajatli tarmoq). Uzoq muddatda yangi firmalar soni?", "10 ta kirib keladi", ["10 ta chiqib ketadi", "20 ta kirib keladi", "30 ta kirib keladi"], "Yangi Q = 1800; q = 30 (LRACmin o‘zgarmaydi) → n = 60, ya’ni 10 ta yangi firma."))
    L.append(mk("Uzoq muddatli muvozanatda (TC = 400 + q², talab Q = 2000 − 20P) iste‘molchi ortiqcha foydasi (CS) qancha?", "36 000", ["72 000", "48 000", "24 000"], "P = 40, Q = 1200; talabning maksimal narxi 100: CS = ½·(100 − 40)·1200 = 36 000."))
    assert len(L) == 12, len(L); return L

P = {1: p1(), 2: p2(), 3: p3(), 4: p4(), 5: p5(), 6: p6(), 7: p7(), 8: p8(), 9: p9(), 10: p10()}
if __name__ == "__main__":
    print({t: len(v) for t, v in P.items()})
