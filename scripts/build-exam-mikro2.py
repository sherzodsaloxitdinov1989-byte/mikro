#!/usr/bin/env python3
"""Mikroiqtisodiyot 2-oraliq nazorati (1–10-mavzular) savollar bazasi -> server/exam-bank-mikro2.mjs
400 ta: 280 nazariy (70%) + 120 masala (30%). To'g'ri javob o'rni teng taqsimlanadi (har biri 100 ta)."""
import sys, os, json, random, re, statistics
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "exam-src", "mikro2"))
import th_a, th_b, problems, th_patch

TH = {**th_a.T, **th_b.T}
DROP = ["Kafolatsiz holatda 50/50", "Dispersiyaning kattalashishi", "Ikki loyiha EV bir xil", "Firma uzoq muddatda faqat quyidagi", "Narx qaytadan muvozanatdan yuqori", "Uzoq muddatli muvozanatda producer surplus"]
REPL = {"Soliq: tushumga bir martalik soliq mukammal raqobatli firma uchun?": "Mukammal raqobatli firmaga bir martalik (lump-sum) soliq solinsa, qisqa muddatli optimal hajm va foyda?",
        "Kobb–Duglasda mehnat bo‘yicha chiqarish elastikligi?": "Q = A·K^a·L^b da mehnat bo‘yicha chiqarish elastikligi nimaga teng?"}
def clean(s):
    s = re.sub(r"(?<![\d,])1q²", "q²", s); s = s.replace(" + 0q", ""); s = s.replace("1·", "") if False else s
    return s.strip()
items = []
for t in range(1, 11):
    rows = [r for r in TH[t] if not any(r[0].startswith(d) for d in DROP)]
    for r in rows:
        q, ok, b1, b2, b3, why = r
        b1, b2, b3 = [th_patch.PATCH.get((ok, b), b) for b in (b1, b2, b3)]
        q = REPL.get(q, q)
        items.append({"t": t, "k": "th", "q": clean(q), "ok": clean(ok), "bad": [clean(b1), clean(b2), clean(b3)], "w": why.strip()})
    for q, ok, bad, why in problems.P[t]:
        items.append({"t": t, "k": "pr", "q": clean(q), "ok": clean(ok), "bad": [clean(b) for b in bad], "w": why.strip()})
n_th = sum(1 for i in items if i["k"] == "th"); n_pr = len(items) - n_th
by = {t: (sum(1 for i in items if i["t"] == t and i["k"] == "th"), sum(1 for i in items if i["t"] == t and i["k"] == "pr")) for t in range(1, 11)}
print("mavzu (nazariy, masala):", by)
assert (n_th, n_pr) == (280, 120), (n_th, n_pr)
for i in items:
    opts = [i["ok"]] + i["bad"]
    assert len(opts) == 4 and len(set(opts)) == 4, i["q"][:60]
    assert not any(any(w in o.lower() for w in ("hammasi to", "barchasi to", "yuqoridagi")) for o in opts), i["q"][:60]
assert len({i["q"] for i in items}) == len(items), "takror savol bor"
rnd = random.Random(20261209)
slots = [k % 4 for k in range(len(items))]
rnd.shuffle(slots)
lg = {"th": [0, 0, 0], "pr": [0, 0, 0]}
for i in items:
    L = [len(o) for o in [i["ok"]] + i["bad"]]
    s = lg[i["k"]]; s[2] += 1
    if L[0] == max(L) and L.count(max(L)) == 1: s[0] += 1
    if L[0] == min(L) and L.count(min(L)) == 1: s[1] += 1
bank = []
for i, s in zip(items, slots):
    opts = list(i["bad"]); rnd.shuffle(opts); opts.insert(s, i["ok"])
    bank.append({"t": i["t"], "q": i["q"], "o": opts, "c": s, "w": i["w"], "k": i["k"]})
dist = [sum(1 for b in bank if b["c"] == k) for k in range(4)]
print("kalit taqsimoti:", dist, "| nazariyada eng uzun/qisqa:", f"{lg['th'][0]/lg['th'][2]:.0%}/{lg['th'][1]/lg['th'][2]:.0%}", "| masalada:", f"{lg['pr'][0]/lg['pr'][2]:.0%}/{lg['pr'][1]/lg['pr'][2]:.0%}")
out = f"// AVTOMATIK YARATILGAN (scripts/build-exam-mikro2.py). Mikroiqtisodiyot 2-oraliq nazorati savollar bazasi: {len(bank)} ta. Faqat serverda — javob kalitlari brauzerga yuborilmaydi.\n"
out += "export const BANK = " + json.dumps(bank, ensure_ascii=False, indent=0) + ";\n"
open(os.path.join(os.path.dirname(__file__), "..", "server", "exam-bank-mikro2.mjs"), "w").write(out)
