#!/usr/bin/env python3
"""Makroiqtisodiyot 2-oraliq nazorati (1–18-mavzular) savollar bazasi -> server/exam-bank-makro3.mjs
400 ta: 280 nazariy (70%) + 120 murakkab masala (30%).
1–14-mavzular: mavjud tekshirilgan baza (exam-bank-makro2.mjs) dan qayta saralanadi; 15–18-mavzular: yangi (scripts/exam-src/makro3/new15_18.py).
To'g'ri javob o'rni qayta teng taqsimlanadi."""
import sys, os, json, random, re, subprocess
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "exam-src", "makro3"))
import new15_18 as N
old = json.loads(subprocess.check_output(["node", "-e", "import('./server/exam-bank-makro2.mjs').then(m=>console.log(JSON.stringify(m.BANK)))"]))
rnd = random.Random(20261215)
TH_PER = {t: 16 for t in range(1, 15)}; TH_PER[8] = 15; TH_PER[1] = 17
PR_Q = {1: 0, 2: 10, 3: 6, 4: 7, 5: 10, 6: 4, 7: 7, 8: 10, 9: 7, 10: 5, 11: 10, 12: 6, 13: 7, 14: 7}
assert sum(PR_Q.values()) == 96
tk = lambda s: {w[:5] for w in re.findall(r"[\w’']{4,}", s.lower())}
items = []
for t in range(1, 15):
    for k, n in (("th", TH_PER[t]), ("pr", PR_Q[t])):
        pool = [b for b in old if b["t"] == t and b["k"] == k]
        assert len(pool) >= n, (t, k, len(pool), n)
        rnd.shuffle(pool)
        if k == "th": pool.sort(key=lambda b: max(len(x) for i, x in enumerate(b["o"]) if i != b["c"]) and len(b["o"][b["c"]]) / max(len(x) for i, x in enumerate(b["o"]) if i != b["c"]) + rnd.random() * 0.35)  # to'g'ri javobi uzunligi bilan ajralib turmaydiganlarini afzal ko'ramiz
        pick = []
        for b in pool:
            a = tk(b["q"])
            if k == "th" and any(len(a & tk(p["q"])) / max(1, len(a | tk(p["q"]))) > 0.6 for p in pick): continue
            pick.append(b)
            if len(pick) == n: break
        assert len(pick) == n, (t, k)
        for b in pick:
            ok = b["o"][b["c"]]
            items.append({"t": t, "k": k, "q": b["q"], "ok": ok, "bad": [o for i, o in enumerate(b["o"]) if i != b["c"]], "w": b["w"]})
for t in range(15, 19):
    for q, ok, bad, why in N.TH[t]: items.append({"t": t, "k": "th", "q": q.strip(), "ok": ok.strip(), "bad": [x.strip() for x in bad], "w": why.strip()})
    for q, ok, bad, why in N.PR[t]: items.append({"t": t, "k": "pr", "q": q.strip(), "ok": ok.strip(), "bad": [x.strip() for x in bad], "w": why.strip()})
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
