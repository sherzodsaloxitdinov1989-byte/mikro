#!/usr/bin/env python3
"""Mikroiqtisodiyot 2-oraliq nazorati: 331-25 va 332-25 uchun murakkab savollar (1–10-mavzular) -> server/exam-bank-mikro2-hard.mjs
200 ta: 140 nazariy + 60 masala (har mavzuga 14 + 6). To'g'ri javob o'rni teng taqsimlanadi (har biri 50 ta)."""
import sys, os, json, random, re
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "exam-src", "mikro2"))
import th_hard, problems_hard
items = []
for t in range(1, 11):
    for q, ok, b1, b2, b3, why in th_hard.T[t]:
        items.append({"t": t, "k": "th", "q": q.strip(), "ok": ok.strip(), "bad": [b1.strip(), b2.strip(), b3.strip()], "w": why.strip()})
    for q, ok, bad, why in problems_hard.PH[t]:
        items.append({"t": t, "k": "pr", "q": q.strip(), "ok": ok.strip(), "bad": [b.strip() for b in bad], "w": why.strip()})
n_th = sum(1 for i in items if i["k"] == "th"); n_pr = len(items) - n_th
assert (n_th, n_pr) == (140, 60), (n_th, n_pr)
for i in items:
    opts = [i["ok"]] + i["bad"]
    assert len(opts) == 4 and len(set(opts)) == 4, i["q"][:60]
    assert not any(any(w in o.lower() for w in ("hammasi to", "barchasi to", "yuqoridagi")) for o in opts), i["q"][:60]
assert len({i["q"] for i in items}) == len(items), "takror savol bor"
rnd = random.Random(20261210)
slots = [k % 4 for k in range(len(items))]
rnd.shuffle(slots)
# To'g'ri javob ko'pincha eng uzun bo'lib qolmasligi uchun: bunday nazariy savollarning ko'pida bitta noto'g'ri variant tafsilot bilan uzaytiriladi
TAILS = [" (boshqa sharoitlar teng bo‘lganda)", " (qisqa muddatda, resurslar o‘zgarmasa)", " va bu ta‘sir vaqt o‘tishi bilan kuchayadi", " hamda narx darajasi bunga ta‘sir qilmaydi", " (ko‘pchilik hollarda va uzoq muddatda ham)", ", chunki marginal tahlil buni taqozo qiladi", ", shu sababli tarmoqdagi tanlov o‘zgarmaydi", " (bozor sharoiti o‘zgarmagan holda)"]
for i in items:
    if i["k"] != "th": continue
    L = [len(o) for o in [i["ok"]] + i["bad"]]
    if L[0] == max(L) and L.count(max(L)) == 1 and rnd.random() < 0.7:
        j = rnd.randrange(3); b = i["bad"][j]
        for tail in rnd.sample(TAILS, len(TAILS)):
            if len(b) >= len(i["ok"]): break
            if b.endswith((".", "?")): b = b[:-1]
            b += tail
        i["bad"][j] = b
lg = [0, 0, 0]
for i in items:
    if i["k"] != "th": continue
    L = [len(o) for o in [i["ok"]] + i["bad"]]
    lg[2] += 1
    if L[0] == max(L) and L.count(max(L)) == 1: lg[0] += 1
    if L[0] == min(L) and L.count(min(L)) == 1: lg[1] += 1
bank = []
for i, s in zip(items, slots):
    opts = list(i["bad"]); rnd.shuffle(opts); opts.insert(s, i["ok"])
    bank.append({"t": i["t"], "q": i["q"], "o": opts, "c": s, "w": i["w"], "k": i["k"]})
print("kalit taqsimoti:", [sum(1 for b in bank if b["c"] == k) for k in range(4)], "| nazariyada eng uzun/qisqa:", f"{lg[0]/lg[2]:.0%}/{lg[1]/lg[2]:.0%}")
out = f"// AVTOMATIK YARATILGAN (scripts/build-exam-mikro2-hard.py). Mikroiqtisodiyot 2-oraliq: 331-25, 332-25 uchun murakkab savollar: {len(bank)} ta. Faqat serverda.\n"
out += "export const BANK = " + json.dumps(bank, ensure_ascii=False, indent=0) + ";\n"
open(os.path.join(os.path.dirname(__file__), "..", "server", "exam-bank-mikro2-hard.mjs"), "w").write(out)
