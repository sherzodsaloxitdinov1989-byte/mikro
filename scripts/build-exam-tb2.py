#!/usr/bin/env python3
"""Tadbirkorlik asoslari 2-oraliq nazorati (1–13-mavzular) savollar bazasi -> server/exam-bank-tb2.mjs
600 ta yangi savol: 420 nazariy (70%) + 180 murakkab masala (30%). Manba: scripts/exam-src/tb2/ (th1..th5.py nazariy, prob.py masala).
To'g'ri javob o'rni teng taqsimlanadi."""
import sys, os, json, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "exam-src", "tb2"))
import th1, th2, th3, th4, th5, prob
rnd = random.Random(20261214)
TH = {}
for m in (th1, th2, th3, th4, th5):
    for t, v in m.T.items(): TH.setdefault(t, []).extend(v)
PRN = {1: 6, 2: 11, 3: 16, 4: 10, 5: 20, 6: 8, 7: 12, 8: 10, 9: 6, 10: 24, 11: 20, 12: 22, 13: 15}
items = []
for t in range(1, 14):
    for q, ok, b1, b2, b3, why in TH[t]:
        items.append({"t": t, "k": "th", "q": q.strip(), "ok": ok.strip(), "bad": [b1.strip(), b2.strip(), b3.strip()], "w": why.strip()})
    assert len(prob.P[t]) >= PRN[t], (t, len(prob.P[t]))
    for q, ok, bad, why in prob.P[t][:PRN[t]]:
        items.append({"t": t, "k": "pr", "q": q.strip(), "ok": ok.strip(), "bad": [x.strip() for x in bad], "w": why.strip()})
n_th = sum(i["k"] == "th" for i in items); n_pr = len(items) - n_th
print("nazariy", n_th, "masala", n_pr)
assert (n_th, n_pr) == (420, 180), (n_th, n_pr)
for i in items:
    o = [i["ok"]] + i["bad"]
    assert len(o) == 4 and len(set(o)) == 4, i["q"][:60]
    assert not any(w in x.lower() for x in o for w in ("hammasi to", "barchasi to", "yuqoridagi")), i["q"][:60]
assert len({i["q"] for i in items}) == len(items)
# to'g'ri javob eng uzun bo'lib qolmasligi uchun ko'pida bitta noto'g'ri variant tafsilot bilan uzaytiriladi
TAILS = [" (boshqa sharoitlar teng bo‘lganda)", " (qisqa muddatda, resurslar o‘zgarmasa)", " va bu ta’sir vaqt o‘tishi bilan kuchayadi", " hamda bozor holati bunga ta’sir qilmaydi", " (ko‘pchilik hollarda va uzoq muddatda ham)", ", chunki bu amaliyotda keng qo‘llanadi", ", shu sababli qaror o‘zgarmaydi", " (amaldagi qoidalar o‘zgarmagan holda)"]
for i in items:
    if i["k"] != "th": continue
    L = [len(o) for o in [i["ok"]] + i["bad"]]
    if L[0] == max(L) and L.count(max(L)) == 1 and rnd.random() < 0.75:
        j = rnd.randrange(3); b = i["bad"][j]
        for tail in rnd.sample(TAILS, len(TAILS)):
            if len(b) >= len(i["ok"]): break
            if b.endswith((".", "?")): b = b[:-1]
            b += tail
        i["bad"][j] = b
slots = [k % 4 for k in range(len(items))]; rnd.shuffle(slots)
bank = []
for i, s in zip(items, slots):
    o = list(i["bad"]); rnd.shuffle(o); o.insert(s, i["ok"])
    bank.append({"t": i["t"], "q": i["q"], "o": o, "c": s, "w": i["w"], "k": i["k"]})
bank.sort(key=lambda b: b["t"])
L = lambda b: [len(x) for x in b["o"]]
th_ = [b for b in bank if b["k"] == "th"]
lg = sum(1 for b in th_ if len(b["o"][b["c"]]) == max(L(b))); sh = sum(1 for b in th_ if len(b["o"][b["c"]]) == min(L(b)))
print("jami", len(bank), "| kalit:", [sum(b["c"] == k for b in bank) for k in range(4)], f"| nazariyda eng uzun {lg/len(th_):.0%}, eng qisqa {sh/len(th_):.0%}")
print("mavzu:", {t: sum(b["t"] == t for b in bank) for t in range(1, 14)})
open("server/exam-bank-tb2.mjs", "w").write(f"// AVTOMATIK YARATILGAN (scripts/build-exam-tb2.py). Tadbirkorlik asoslari 2-oraliq nazorati (1–13-mavzular) savollar bazasi: {len(bank)} ta. Faqat serverda — javob kalitlari brauzerga yuborilmaydi.\nexport const BANK = " + json.dumps(bank, ensure_ascii=False, indent=0) + ";\n")
