#!/usr/bin/env python3
"""Makroiqtisodiyot 2-oraliq nazorati (1–18-mavzular) savollar bazasi -> server/exam-bank-makro3.mjs
400 ta: 280 nazariy (70%) + 120 murakkab masala (30%).
Hammasi yangi: 1–14-mavzular — th_a/b/c/d.py (nazariy) va problems3.py (masala); 15–18-mavzular — new15_18.py.
To'g'ri javob o'rni qayta teng taqsimlanadi."""
import sys, os, json, random, re, subprocess
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "exam-src", "makro3"))
import new15_18 as N
old = json.loads(subprocess.check_output(["node", "-e", "import('./server/exam-bank-makro2.mjs').then(m=>console.log(JSON.stringify(m.BANK)))"]))
rnd = random.Random(20261215)
import th_a, th_b, th_c, th_d, th_fix, problems3
TH = {}
for _m in (th_a, th_b, th_c, th_d):
    for _t, _v in _m.T.items(): TH.setdefault(_t, []).extend(_v)
# to'g'ri javob uzunligi bo'yicha tuzatishlar (th_fix.py)
for (_t, _j), _ok in th_fix.OK.items():
    _q, _o, _b1, _b2, _b3, _w = TH[_t][_j]
    _b = th_fix.BAD.get((_t, _j), [_b1, _b2, _b3])
    TH[_t][_j] = (th_fix.Q.get((_t, _j), _q), _ok, _b[0], _b[1], _b[2], _w)
PRQ = {2: 10, 3: 6, 4: 7, 5: 10, 6: 4, 7: 7, 8: 10, 9: 7, 10: 5, 11: 10, 12: 6, 13: 7, 14: 7}
tk = lambda s: {w[:5] for w in re.findall(r"[\w’']{4,}", s.lower())}
items = []
oldq = {x["q"] for x in old}
_th_all = [(t, x) for t in range(1, 15) for x in TH[t]]
# nazariy savollar: har mavzudan bir xil sonda (16), ortiqchasi tasodifiy olib tashlanadi
for t in range(1, 15):
    pool = TH[t][:]
    while len(pool) > 16: pool.pop(rnd.randrange(len(pool)))
    for q, ok, b1, b2, b3, why in pool:
        items.append({"t": t, "k": "th", "q": q, "ok": ok, "bad": [b1, b2, b3], "w": why})
for t in range(2, 15):
    for q, ok, bad, why in problems3.P[t][:PRQ[t]]:
        items.append({"t": t, "k": "pr", "q": q, "ok": ok, "bad": bad, "w": why})
for t in range(15, 19):
    for q, ok, bad, why in N.TH[t]: items.append({"t": t, "k": "th", "q": q.strip(), "ok": ok.strip(), "bad": [x.strip() for x in bad], "w": why.strip()})
    for q, ok, bad, why in N.PR[t]: items.append({"t": t, "k": "pr", "q": q.strip(), "ok": ok.strip(), "bad": [x.strip() for x in bad], "w": why.strip()})
# eski bazadagi savollarga o'xshashlik
oldt = [(x["q"], tk(x["q"])) for x in old]
dups = [(i["q"][:60], q[:60]) for i in items if i["k"] == "th" for q, b in oldt if (lambda a: a and b and len(a & b) / len(a | b) > 0.6)(tk(i["q"]))]
print("eski baza bilan o'xshash nazariy savollar:", len(dups)); [print("  ", d) for d in dups[:15]]
n_th = sum(i["k"] == "th" for i in items); n_pr = len(items) - n_th
print("nazariy", n_th, "masala", n_pr)
for i in items:
    o = [i["ok"]] + i["bad"]
    assert len(o) == 4 and len(set(o)) == 4, i["q"][:60]
    assert not any(w in x.lower() for x in o for w in ("hammasi to", "barchasi to", "yuqoridagi")), i["q"][:60]
assert len({i["q"] for i in items}) == len(items)
slots = [k % 4 for k in range(len(items))]; rnd.shuffle(slots)
bank = []
for i, s in zip(items, slots):
    o = list(i["bad"]); rnd.shuffle(o); o.insert(s, i["ok"])
    bank.append({"t": i["t"], "q": i["q"], "o": o, "c": s, "w": i["w"], "k": i["k"]})
bank.sort(key=lambda b: b["t"])
L = lambda b: [len(x) for x in b["o"]]
lg = sum(1 for b in bank if len(b["o"][b["c"]]) == max(L(b))); sh = sum(1 for b in bank if len(b["o"][b["c"]]) == min(L(b)))
print("jami", len(bank), "| kalit:", [sum(b["c"] == k for b in bank) for k in range(4)], f"| eng uzun {lg/len(bank):.0%}, eng qisqa {sh/len(bank):.0%}")
print("mavzu:", {t: sum(b["t"] == t for b in bank) for t in range(1, 19)})
open("server/exam-bank-makro3.mjs", "w").write(f"// AVTOMATIK YARATILGAN (scripts/build-exam-makro3.py). Makroiqtisodiyot 2-oraliq nazorati (1–18-mavzular) savollar bazasi: {len(bank)} ta. Faqat serverda — javob kalitlari brauzerga yuborilmaydi.\nexport const BANK = " + json.dumps(bank, ensure_ascii=False, indent=0) + ";\n")
