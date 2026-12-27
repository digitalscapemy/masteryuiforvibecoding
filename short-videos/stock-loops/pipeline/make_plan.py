"""Pelan 1000 video baharu: 20 batch (B2-B21) x 50, setiap batch 5 slot tema x 10 video.
Tema berputar ikut ORDER, jadi setiap batch ada 5 tema berbeza. python -I make_plan.py -> plan.json (jangan jana semula selepas mula)."""
import json, os

ORDER = ["E", "A", "T", "G", "V", "N", "B", "H", "S"]  # EV, AI, Tech, Graduation, Election, Energy, Birthday, Appreciation, Sport
SLUG = {"A": "ai", "E": "ev", "S": "sukan", "B": "birthday", "T": "tech", "G": "graduation", "V": "election", "N": "energy", "H": "appreciation"}
NEXT = {"A": 21, "E": 21, "S": 21, "B": 21, "T": 1, "G": 1, "V": 1, "N": 1, "H": 1}  # A/E/S/B 01-20 dah ada dalam B1
plan = []
for b in range(20):
    slots = []
    for k in range(5 * b, 5 * b + 5):
        p = ORDER[k % len(ORDER)]
        slots.append({"prefix": p, "slug": SLUG[p], "from": NEXT[p], "to": NEXT[p] + 9})
        NEXT[p] += 10
    plan.append({"batch": f"B{b + 2}", "slots": slots})
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "plan.json")
json.dump(plan, open(out, "w"), indent=1)
tot = {}
for bt in plan:
    for s in bt["slots"]:
        tot[s["slug"]] = tot.get(s["slug"], 0) + 10
print(len(plan), "batch", sum(tot.values()), "video", tot)
