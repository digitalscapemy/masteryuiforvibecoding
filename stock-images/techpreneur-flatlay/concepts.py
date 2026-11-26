"""50 konsep flatlay techpreneur. Setiap konsep unik: tulisan, prop utama, latar, palet, cahaya,
susun atur dan nisbah gambar. Kedudukan 'at' = pecahan bingkai (-0.5..0.5) + sudut darjah.

item = (prop, {opsyen prop}, {letak})
letak: at=(fx, fy, deg)  |  bleed=0.3 (boleh terkeluar bingkai)  |  region=(fx0, fx1, fy0, fy1)
"""
from lib import hexc

PAL = {
    "mint":   dict(bg="#bfe3d6", bg2="#f7f3ea", a1="#ff6b4a", a2="#2f4858", a3="#ffd166"),
    "navy":   dict(bg="#1f2a44", bg2="#e9e4d8", a1="#ff8a3d", a2="#f2c14e", a3="#5bc0be"),
    "peach":  dict(bg="#f6d5c3", bg2="#fbeee6", a1="#e2725b", a2="#3d405b", a3="#81b29a"),
    "pink":   dict(bg="#f5c6cf", bg2="#fde8ec", a1="#7c5cff", a2="#2b2d42", a3="#ffd23f"),
    "lilac":  dict(bg="#d9cff2", bg2="#f3effc", a1="#ff7a59", a2="#3a3363", a3="#7bdff2"),
    "sage":   dict(bg="#c8d5b9", bg2="#eef2e6", a1="#e76f51", a2="#264653", a3="#e9c46a"),
    "yellow": dict(bg="#ffd85a", bg2="#2b2d42", a1="#2b2d42", a2="#ef476f", a3="#118ab2"),
    "terra":  dict(bg="#c96f4a", bg2="#f2e3d5", a1="#f2e3d5", a2="#2d2a32", a3="#e9b44c"),
    "char":   dict(bg="#2b2d31", bg2="#44474d", a1="#5ee6b0", a2="#f5f5f5", a3="#ffb547"),
    "cream":  dict(bg="#efe7da", bg2="#ffffff", a1="#1f7a8c", a2="#bf4e30", a3="#f2c14e"),
    "sky":    dict(bg="#bcdff5", bg2="#ffffff", a1="#ff5d73", a2="#1b3b6f", a3="#ffd166"),
    "mono":   dict(bg="#f2f2f0", bg2="#1b1b1b", a1="#1b1b1b", a2="#ff4f00", a3="#9e9e9e"),
    "black":  dict(bg="#161616", bg2="#262626", a1="#d8b45a", a2="#f5f3ef", a3="#8a8a8a"),
    "blue":   dict(bg="#2f5bea", bg2="#f1f4ff", a1="#ffcf3f", a2="#ffffff", a3="#ff6b6b"),
    "orange": dict(bg="#ff7a2f", bg2="#1a1a1a", a1="#1a1a1a", a2="#ffffff", a3="#ffd23f"),
    "white":  dict(bg="#f7f7f5", bg2="#e9eef2", a1="#3a86ff", a2="#1d2330", a3="#ffbe0b"),
    "forest": dict(bg="#24443a", bg2="#e8e2d4", a1="#f4a259", a2="#f4e9cd", a3="#9bc1bc"),
}


def pal(name, **over):
    p = {k: hexc(v) for k, v in PAL[name].items()}
    p["screen_dark"] = over.pop("screen_dark", True)
    for k, v in over.items():
        p[k] = hexc(v) if isinstance(v, str) else v
    return p


def C(id, slug, title, kw, aspect, W, bg, pl, light, mode, items, keep=(), gap=0.018, **extra):
    return dict(id=id, slug=slug, title=title, kw=kw, aspect=aspect, W=W, bg=bg, pal=pl, light=light,
                mode=mode, items=items, keep=keep, gap=gap, **extra)


CONCEPTS = [
    C(1, "idea-blocks-bulb", "Wooden blocks spelling IDEA next to a light bulb on mint background, startup idea concept",
      "idea, light bulb, wooden blocks, creativity, inspiration, brainstorm", "L", 0.62, "solid", pal("mint"), "soft", "scatter",
      [("blocks", dict(word="IDEA"), dict(at=(-0.08, 0.02, -3))),
       ("bulb", {}, dict(at=(0.22, 0.06, 35))),
       ("pencil", dict(color=hexc("#ff6b4a")), dict(at=(-0.3, -0.3, 12))),
       ("sticky", dict(color=hexc("#ffd166")), dict(at=(0.33, -0.3, -8))),
       ("paperclips", {}, dict(region=(-0.45, -0.2, 0.15, 0.4)))]),

    C(2, "code-laptop-ship", "Laptop with code on screen, black coffee and notebook on dark wood desk with window blind shadows, software startup",
      "coding, programming, laptop, code, developer, software, coffee", "L", 0.95, "wood_dark", pal("char", metal=hexc("#9da1a8")), "blinds", "scatter",
      [("laptop", dict(screen="code", label="ship it today", angle=125), dict(at=(-0.05, 0.1, 0))),
       ("cup", dict(kind="black", color=hexc("#2b2d31")), dict(at=(0.36, -0.22, 0))),
       ("notebook", dict(color=hexc("#3a3d42"), label="v1.0", fkey="mono_b"), dict(at=(-0.35, -0.25, 14))),
       ("pen", dict(color=hexc("#c9ccd1")), dict(at=(-0.12, -0.36, -8)))]),

    C(3, "letterboard-build-ship", "Felt letter board with BUILD SHIP REPEAT message, succulent plant and pen on cream terrazzo, startup mindset",
      "letter board, motivation, build, ship, repeat, quote, terrazzo", "P", 0.62, "terrazzo", pal("cream"), "top", "scatter",
      [("letterboard", dict(label="BUILD\nSHIP\nREPEAT"), dict(at=(0.0, 0.08, 0))),
       ("plant", {}, dict(at=(0.3, -0.33, 0), bleed=0.2)),
       ("pen", dict(color=hexc("#1f7a8c")), dict(at=(-0.25, -0.32, 60))),
       ("coins", dict(layout="scatter", n=3), dict(at=(0.33, 0.38, 0)))]),

    C(4, "launch-rocket-lettering", "Toy rocket and orange 3D LAUNCH lettering on navy background with hard sunlight, product launch concept, copy space",
      "launch, rocket, product launch, start, takeoff, 3d text, copy space", "W", 0.9, "solid", pal("navy"), "sun", "scatter",
      [("lettering", dict(label="LAUNCH", fkey="anton", width=0.4, color=hexc("#ff8a3d")), dict(at=(-0.2, 0.05, 0))),
       ("rocket", dict(accent=hexc("#ff8a3d")), dict(at=(0.22, 0.02, 30)))],
      keep=[(0.33, 0.0, 0.35, 1.0)]),

    C(5, "mvp-phone-sticky", "Smartphone showing MVP on screen with sticky note reminder to test with users, pencil on pink paper",
      "mvp, minimum viable product, smartphone, app, user testing, sticky note", "S", 0.5, "paper", pal("pink", screen_dark=False), "soft", "scatter",
      [("phone", dict(screen="headline", label="MVP", color=hexc("#f2f2f2")), dict(at=(-0.12, 0.05, -8))),
       ("sticky", dict(label="test with\n5 users", color=hexc("#ffd23f")), dict(at=(0.22, 0.18, 6))),
       ("pencil", dict(color=hexc("#7c5cff")), dict(at=(0.2, -0.22, 40)))]),

    C(6, "revenue-coins-report", "Revenue report with bar chart, calculator and stacks of gold coins on white marble, startup finance",
      "revenue, finance, report, calculator, coins, money, growth, chart", "L", 0.75, "marble", pal("white", vein=hexc("#b9bcc2")), "top", "scatter",
      [("report", dict(label="REVENUE", kind="bars"), dict(at=(-0.17, 0.04, -6))),
       ("calculator", {}, dict(at=(0.2, 0.12, 14))),
       ("coins", dict(layout="stacks"), dict(at=(0.22, -0.3, 0))),
       ("pen", dict(color=hexc("#1d2330")), dict(at=(0.38, -0.05, 80))),
       ("glasses", {}, dict(region=(-0.5, -0.25, -0.5, -0.25)))]),

    C(7, "chalkboard-plan-build-launch", "Small chalkboard with Plan Build Launch handwritten, latte coffee and eucalyptus on light wood, warm morning light",
      "chalkboard, plan, build, launch, handwriting, coffee, eucalyptus, morning", "L", 0.8, "wood_light", pal("sage"), "warm", "scatter",
      [("chalkboard", dict(label="Plan.\nBuild.\nLaunch."), dict(at=(-0.12, 0.05, -4))),
       ("cup", dict(kind="latte"), dict(at=(0.27, 0.18, 0))),
       ("sprig", {}, dict(at=(0.28, -0.28, 25), bleed=0.3))]),

    C(8, "pitch-tiles-folder", "Letter tiles spelling PITCH on a pitch deck folder with glasses on beige linen, investor pitch concept",
      "pitch, pitch deck, investor, presentation, folder, letter tiles", "L", 0.78, "linen", pal("peach", bg="#e8dccb"), "soft", "scatter",
      [("folder", dict(label="PITCH DECK", color=hexc("#3d405b")), dict(at=(-0.15, 0.0, -10))),
       ("tiles", dict(word="PITCH"), dict(at=(0.22, 0.25, 4))),
       ("glasses", {}, dict(at=(0.25, -0.15, -20))),
       ("pen", dict(color=hexc("#e2725b")), dict(at=(0.35, -0.38, 70)))]),

    C(9, "workstation-knolling", "Knolling flat lay of tablet dashboard, wireless keyboard, mouse and earbuds on green cutting mat grid",
      "knolling, workspace, tablet, keyboard, mouse, dashboard, tidy, organized", "L", 0.8, "grid", pal("forest", bg="#3e6b5a", gridline=hexc("#5f8c7a")), "top", "knolling",
      [("tablet", dict(screen="dashboard"), dict(at=(-0.2, 0.12, 0))),
       ("keyboard", {}, dict(at=(0.12, -0.28, 0))),
       ("mouse", {}, dict(at=(0.38, -0.27, 0))),
       ("earbuds", {}, dict(at=(0.1, 0.2, 0))),
       ("pencil", {}, dict(at=(0.32, 0.18, 90))),
       ("pen", {}, dict(at=(0.38, 0.18, 90)))]),

    C(10, "goals-target-dart", "Dart in the center of a target board with Q1 GOALS sticky note on split yellow and blue background, business goal",
      "goal, target, dart, bullseye, objective, focus, achievement", "S", 0.5, "split", pal("yellow", bg2="#118ab2", split_angle=0.6), "sun", "scatter",
      [("target", {}, dict(at=(-0.08, 0.08, 0))),
       ("sticky", dict(label="Q1\nGOALS", color=hexc("#ffffff")), dict(at=(0.25, -0.25, -10)))]),

    C(11, "bootstrap-piggy", "Pink piggy bank with scattered coins and a Bootstrap it card on lilac background, startup savings and funding",
      "piggy bank, savings, bootstrap, funding, coins, budget, money", "L", 0.6, "solid", pal("lilac"), "soft", "scatter",
      [("piggy", {}, dict(at=(-0.1, 0.05, 15))),
       ("coins", dict(layout="scatter", n=6), dict(at=(0.2, -0.2, 0))),
       ("card", dict(label="Bootstrap\nit.", fkey="poppins_xb"), dict(at=(0.27, 0.22, -6)))]),

    C(12, "innovate-gears", "Golden gears, light bulb and 3D INNOVATE lettering on grey concrete, innovation and engineering concept",
      "innovation, gears, cogs, engineering, light bulb, technology, 3d text", "W", 0.62, "concrete", pal("mono", bg="#b9b9b6", a1="#d8a93c"), "top", "scatter",
      [("lettering", dict(label="INNOVATE", fkey="mont_bl", width=0.42, color=hexc("#1b1b1b")), dict(at=(0.0, -0.25, 0))),
       ("gear", dict(r=0.06, teeth=14), dict(at=(-0.13, 0.12, 0))),
       ("gear", dict(r=0.038, teeth=10, color=hexc("#ff4f00")), dict(at=(0.03, 0.2, 10))),
       ("bulb", {}, dict(at=(0.2, 0.15, -30)))]),

    C(13, "day-one-notebook", "Open notebook with Day 1 talk to customers note, pen and smartphone on honey wood with leaf shadows",
      "notebook, handwriting, customer, day one, plan, journal, leaf shadow", "L", 0.75, "wood_honey", pal("sage"), "leaf", "scatter",
      [("notebook_open", dict(label="Day 1:\ntalk to\ncustomers"), dict(at=(-0.08, 0.02, -5))),
       ("pen", dict(color=hexc("#264653")), dict(at=(0.25, -0.05, 75))),
       ("phone", dict(back=True, color=hexc("#c8d5b9")), dict(at=(0.36, 0.22, 10)))]),

    C(14, "saas-cloud-laptop", "Soft cloud shape next to laptop with SaaS 3D lettering on sky blue background, cloud software concept",
      "saas, cloud, software as a service, laptop, subscription, web app", "L", 0.85, "solid", pal("sky", screen_dark=False), "soft", "scatter",
      [("laptop", dict(screen="dashboard", angle=130, color=hexc("#e8e8ea")), dict(at=(0.15, 0.08, 0))),
       ("lettering", dict(label="SaaS", fkey="poppins_xb", width=0.2, color=hexc("#1b3b6f")), dict(at=(-0.32, -0.2, 0))),
       ("cloud", {}, dict(at=(-0.32, 0.2, 0)))]),

    C(15, "launch-week-calendar", "Smartphone calendar marking launch week with headphones and earbuds on charcoal felt, product launch planning",
      "calendar, launch, schedule, planning, smartphone, headphones", "P", 0.42, "felt", pal("char"), "soft", "scatter",
      [("phone", dict(screen="calendar", label="Launch week"), dict(at=(0.08, 0.05, 6))),
       ("headphones", dict(color=hexc("#e9e9e9")), dict(at=(-0.12, 0.32, 170), bleed=0.25)),
       ("earbuds", {}, dict(at=(-0.25, -0.25, 20)))]),

    C(16, "early-start-watch", "Smartwatch showing 06:00, black coffee and Early start fast growth card on black marble, founder routine",
      "early morning, routine, smartwatch, coffee, productivity, discipline", "S", 0.48, "marble", pal("black", vein=hexc("#5a5a5a")), "warm", "scatter",
      [("watch", dict(label="06:00", color=hexc("#2b2b2b")), dict(at=(-0.2, 0.15, 25))),
       ("cup", dict(kind="black", color=hexc("#f0ede8")), dict(at=(0.18, 0.2, 0))),
       ("card", dict(label="Early start,\nfast growth.", fkey="mont_b", color=hexc("#efe9df")), dict(at=(0.05, -0.22, -4)))]),

    C(17, "mvp-checklist-clipboard", "Clipboard with MVP checklist, pencil and paperclips on cork board, product development to do list",
      "checklist, to do list, clipboard, mvp, task, plan, cork", "P", 0.6, "cork", pal("mint"), "soft", "scatter",
      [("clipboard", dict(label="MVP CHECKLIST"), dict(at=(-0.05, 0.03, -4))),
       ("pencil", {}, dict(at=(0.3, -0.3, 60))),
       ("paperclips", {}, dict(at=(0.32, 0.3, 0)))]),

    C(18, "founder-cards", "Business cards with FOUNDER title, fountain pen, glasses and notebook on whitewashed wood, entrepreneur identity",
      "business card, founder, ceo, entrepreneur, identity, networking", "L", 0.7, "wood_white", pal("navy", a1="#ff8a3d"), "top", "scatter",
      [("cards", dict(label="FOUNDER"), dict(at=(0.05, 0.02, -8))),
       ("notebook", dict(color=hexc("#1f2a44"), label="IDEAS", fkey="mont_xb"), dict(at=(-0.3, 0.0, 6))),
       ("pen", dict(color=hexc("#1f2a44")), dict(at=(0.12, -0.25, 15))),
       ("glasses", {}, dict(at=(0.3, 0.25, -15)))]),

    C(19, "growth-dashboard-navy", "Laptop with growth dashboard, pie chart report and calculator on navy desk in hard sunlight, startup analytics",
      "analytics, dashboard, growth, kpi, data, report, pie chart", "L", 0.95, "solid", pal("navy", bg="#25324f"), "sun", "scatter",
      [("laptop", dict(screen="dashboard", label="+128%"), dict(at=(-0.12, 0.1, 6))),
       ("report", dict(label="KPI Q2", kind="pie"), dict(at=(0.3, -0.12, -12))),
       ("calculator", dict(color=hexc("#e9e4d8")), dict(at=(-0.3, -0.3, 20)))]),

    C(20, "seed-round-blocks", "Wooden blocks spelling SEED ROUND with stacks of coins on beige paper under window blind shadows, startup funding",
      "seed round, funding, investment, venture capital, coins, wooden blocks", "S", 0.45, "paper", pal("cream", bg="#e7dccb"), "blinds", "scatter",
      [("blocks", dict(rows=["SEED", "ROUND"], color="honey"), dict(at=(-0.05, 0.12, 2))),
       ("coins", dict(layout="stacks"), dict(at=(0.05, -0.27, 0)))]),

    C(21, "b2b-saas-kanban", "Phone with kanban board and B2B 3D lettering on split mint and white background, business software",
      "b2b, saas, kanban, project management, app, business software", "W", 0.75, "split", pal("mint", split_angle=0.0, split_off=0.1, screen_dark=False), "top", "scatter",
      [("lettering", dict(label="B2B", fkey="poppins_xb", width=0.25, color=hexc("#2f4858")), dict(at=(-0.22, 0.0, 0))),
       ("phone", dict(screen="kanban", color=hexc("#2f4858")), dict(at=(0.2, 0.0, -12)))]),

    C(22, "sprint-kanban-tablet", "Tablet kanban board with colourful sticky notes and SPRINT label on grid paper, agile sprint planning",
      "sprint, agile, scrum, kanban, sticky notes, planning, teamwork", "L", 0.7, "grid", pal("white", gridline=hexc("#d5dde6"), screen_dark=False), "soft", "scatter",
      [("tablet", dict(screen="kanban"), dict(at=(-0.15, 0.0, 0))),
       ("sticky", dict(label="SPRINT\n#14", color=hexc("#ffbe0b")), dict(at=(0.22, 0.25, 5))),
       ("sticky", dict(label="review", color=hexc("#7bdff2")), dict(at=(0.33, -0.05, -8))),
       ("sticky", dict(label="demo\nfriday", color=hexc("#ff8fab")), dict(at=(0.2, -0.3, 10)))]),

    C(23, "time-capital-clock", "Alarm clock, gold coins and Time is your capital card on terracotta background with hard shadows",
      "time, clock, money, capital, productivity, deadline, coins", "S", 0.5, "solid", pal("terra"), "sun", "scatter",
      [("clock", dict(color=hexc("#2d2a32")), dict(at=(-0.15, 0.15, 0))),
       ("card", dict(label="Time is\nyour capital.", fkey="poppins_b", color=hexc("#f2e3d5")), dict(at=(0.12, -0.2, 6))),
       ("coins", dict(layout="scatter", n=4), dict(at=(0.27, 0.22, 0)))]),

    C(24, "market-research-magnifier", "Magnifying glass over market research report with pencil on light wood, competitor and market analysis",
      "market research, analysis, magnifying glass, report, data, competitor", "L", 0.65, "wood_light", pal("cream"), "soft", "scatter",
      [("report", dict(label="MARKET RESEARCH", kind="both"), dict(at=(-0.08, 0.0, -8))),
       ("magnifier", {}, dict(at=(0.08, 0.05, -30), z=0.002)),
       ("pencil", {}, dict(at=(0.33, -0.25, 50)))], gap=-0.5),

    C(25, "idea-to-launch-diagonal", "Diagonal flat lay of light bulb, gear and rocket with From idea to launch card on peach background",
      "idea, launch, process, journey, rocket, gear, light bulb, startup", "W", 0.62, "solid", pal("peach"), "top", "diagonal",
      [("bulb", {}, dict(at=(-0.33, -0.22, 45))),
       ("gear", dict(r=0.035), dict(at=(-0.1, -0.05, 0))),
       ("rocket", dict(accent=hexc("#e2725b")), dict(at=(0.12, 0.12, 40))),
       ("card", dict(label="From idea\nto launch", fkey="poppins_b", w=0.16, d=0.1), dict(at=(0.33, -0.2, 0)))]),

    C(26, "agile-tiles-matcha", "Letter tiles spelling AGILE, phone with kanban and matcha latte on grey linen, agile team workflow",
      "agile, workflow, kanban, matcha, letter tiles, team", "L", 0.62, "linen", pal("sage", bg="#cfd1cc", screen_dark=False), "soft", "scatter",
      [("tiles", dict(word="AGILE", color=hexc("#f6f1e6")), dict(at=(-0.1, 0.25, 0))),
       ("phone", dict(screen="kanban", color=hexc("#264653")), dict(at=(-0.15, -0.1, 80))),
       ("cup", dict(kind="matcha"), dict(at=(0.27, -0.05, 0)))]),

    C(27, "go-live-laptop", "Laptop screen reading GO LIVE with wireless charger and earbuds on dark concrete with blind shadows, website launch",
      "go live, launch, website, deploy, release, laptop, tech", "L", 0.9, "concrete", pal("char", bg="#4a4c50", a1="#5ee6b0"), "blinds", "scatter",
      [("laptop", dict(screen="headline", label="GO LIVE", angle=122, color=hexc("#3c3f44")), dict(at=(-0.08, 0.08, -6))),
       ("charger", {}, dict(at=(0.33, -0.2, 0))),
       ("earbuds", {}, dict(at=(0.33, 0.15, -15)))]),

    C(28, "dream-big-letterboard", "Black letter board DREAM BIG START SMALL with eucalyptus and tea on pastel pink background",
      "dream big, start small, quote, motivation, letter board, eucalyptus", "P", 0.58, "solid", pal("pink", bg="#f2b8c3"), "soft", "scatter",
      [("letterboard", dict(label="DREAM BIG\nSTART\nSMALL", frame="white"), dict(at=(0.0, 0.1, 3))),
       ("sprig", dict(color=hexc("#8fae9a")), dict(at=(-0.25, -0.33, -30), bleed=0.3)),
       ("cup", dict(kind="tea", color=hexc("#fde8ec")), dict(at=(0.27, -0.3, 0)))]),

    C(29, "roi-icon-cubes", "Colourful cubes with money, percent and plus icons beside 3D ROI lettering on yellow, return on investment",
      "roi, return on investment, finance, percent, profit, icons, 3d", "S", 0.45, "solid", pal("yellow"), "sun", "scatter",
      [("lettering", dict(label="ROI", fkey="anton", width=0.2, color=hexc("#2b2d42")), dict(at=(0.0, 0.18, 0))),
       ("dice_cube", dict(icons=("$", "%", "+")), dict(at=(0.0, -0.15, 0)))]),

    C(30, "startup-plan-notebook", "Navy notebook with gold STARTUP PLAN foil title, gold pen, glasses and plant on black marble",
      "startup plan, business plan, notebook, luxury, gold, marble", "L", 0.7, "marble", pal("black", vein=hexc("#6b6b6b"), metal=hexc("#d8b45a")), "top", "scatter",
      [("notebook", dict(color=hexc("#1f2a44"), label="STARTUP\nPLAN", fkey="mont_xb"), dict(at=(-0.05, 0.0, -8))),
       ("pen", {}, dict(at=(0.2, 0.0, 85))),
       ("glasses", dict(color=hexc("#8b5a2b")), dict(at=(0.3, 0.3, 20))),
       ("plant", {}, dict(at=(-0.35, 0.33, 0), bleed=0.25))]),

    C(31, "deal-closed-chat", "Smartphone chat reading Deal closed with credit card and coins on split mint background, sales win",
      "deal, sales, chat, smartphone, payment, business, success", "P", 0.42, "split", pal("mint", bg2="#2f4858", split_angle=-0.7), "soft", "scatter",
      [("phone", dict(screen="chat", label="Deal closed!"), dict(at=(-0.05, 0.08, 8))),
       ("bank_card", dict(color=hexc("#ff6b4a")), dict(at=(0.2, -0.3, -20))),
       ("coins", dict(layout="scatter", n=4), dict(at=(-0.22, -0.3, 0)))]),

    C(32, "code-coffee-repeat", "Knolling of white keyboard, mouse, black coffee and sticky note Code Coffee Repeat on light wood",
      "code, coffee, repeat, developer, keyboard, programmer, routine", "W", 0.8, "wood_light", pal("white"), "top", "knolling",
      [("keyboard", {}, dict(at=(-0.08, -0.05, 0))),
       ("mouse", {}, dict(at=(0.22, -0.05, 0))),
       ("cup", dict(kind="black", saucer=False), dict(at=(0.35, 0.2, 0))),
       ("sticky", dict(label="Code.\nCoffee.\nRepeat.", color=hexc("#ffbe0b")), dict(at=(-0.33, 0.25, 0)))]),

    C(33, "pivot-chalkboard", "Chalkboard asking PIVOT with magnifying glass and sticky notes on light concrete in warm light, startup pivot decision",
      "pivot, decision, strategy, change, chalkboard, question", "S", 0.5, "concrete", pal("sky", bg="#d8d6d0"), "warm", "scatter",
      [("chalkboard", dict(label="PIVOT?"), dict(at=(-0.05, 0.12, -6))),
       ("magnifier", {}, dict(at=(0.22, -0.25, -40))),
       ("sticky", dict(label="A or B?", color=hexc("#ff5d73")), dict(at=(-0.25, -0.25, 8)))]),

    C(34, "network-cards-phone", "Stack of business cards, phone face down and NETWORK 3D lettering on cream, networking for founders",
      "networking, business card, connection, contacts, founder, event", "L", 0.6, "solid", pal("cream", bg="#f1e8d9"), "soft", "scatter",
      [("lettering", dict(label="NETWORK", fkey="mont_bl", width=0.3, color=hexc("#bf4e30")), dict(at=(-0.15, 0.25, 0))),
       ("cards", dict(label="CO-FOUNDER"), dict(at=(-0.12, -0.15, 10))),
       ("phone", dict(back=True, color=hexc("#1f7a8c")), dict(at=(0.27, -0.05, -18)))]),

    C(35, "spark-glowing-bulb", "Glowing light bulb and wooden blocks spelling SPARK on dark felt in warm light, creative spark",
      "spark, idea, glowing, light bulb, creativity, wooden blocks, dark", "L", 0.55, "felt", pal("black", bg="#1c1c1e"), "warm", "scatter",
      [("bulb", dict(glow=True), dict(at=(-0.15, 0.1, 20))),
       ("blocks", dict(word="SPARK", color="honey"), dict(at=(0.08, -0.2, -2)))]),

    C(36, "growth-tablet-chart", "Tablet with rising growth chart, coin stacks and latte on cream paper with leaf shadows",
      "growth, chart, tablet, rising, profit, investment, latte", "P", 0.55, "paper", pal("forest", bg="#ece4d4", a1="#2a9d8f"), "leaf", "scatter",
      [("tablet", dict(screen="chart", label="Monthly growth"), dict(at=(0.0, 0.12, -5))),
       ("coins", dict(layout="stacks"), dict(at=(-0.2, -0.33, 0))),
       ("cup", dict(kind="latte"), dict(at=(0.25, -0.3, 0)))]),

    C(37, "deep-work-watch", "Smartwatch, headphones and Deep work sticky note on lilac felt, focus time for founders",
      "deep work, focus, productivity, headphones, smartwatch, time block", "S", 0.5, "felt", pal("lilac", bg="#c9bde8"), "top", "scatter",
      [("headphones", dict(color=hexc("#3a3363")), dict(at=(-0.12, 0.15, 10))),
       ("watch", dict(label="09:00", color=hexc("#3a3363")), dict(at=(0.25, 0.1, -20))),
       ("sticky", dict(label="Deep work\n9-11", color=hexc("#7bdff2")), dict(at=(0.05, -0.25, -6)))]),

    C(38, "hustle-orange", "Bold HUSTLE 3D lettering with smartphone and earbuds on split orange and black background, startup hustle",
      "hustle, ambition, motivation, bold, smartphone, 3d text", "W", 0.8, "split", pal("orange", split_angle=1.2, split_off=0.15), "sun", "scatter",
      [("lettering", dict(label="HUSTLE", fkey="anton", width=0.36, color=hexc("#ffffff")), dict(at=(-0.15, 0.0, 0))),
       ("phone", dict(screen="lock", label="05:30"), dict(at=(0.27, 0.1, 15))),
       ("earbuds", dict(color=hexc("#1a1a1a")), dict(at=(0.3, -0.27, 0)))]),

    C(39, "beta-bug-fixes", "Letter tiles BETA next to laptop with code and bug fixes sticky note on grid paper with blind shadows, beta release",
      "beta, release, bug fix, testing, software, laptop, code", "L", 0.8, "grid", pal("white", bg="#eef1f4", gridline=hexc("#cfd8e3")), "blinds", "scatter",
      [("laptop", dict(screen="code", label="fix: login bug"), dict(at=(0.1, 0.12, 4))),
       ("tiles", dict(word="BETA", color=hexc("#3a86ff"), ink=hexc("#ffffff")), dict(at=(-0.3, -0.3, 0))),
       ("sticky", dict(label="bug fixes\nbefore\nlaunch", color=hexc("#ff8fab")), dict(at=(-0.35, 0.15, -6)))]),

    C(40, "goals-notebook-target", "Target with dart, notebook listing startup goals and GOALS lettering on sage background",
      "goals, target, plan, notebook, list, objectives, milestones", "L", 0.68, "solid", pal("sage"), "soft", "scatter",
      [("notebook_open", dict(label="1. Ship MVP\n2. 100 users\n3. Revenue", doodle=False), dict(at=(0.15, 0.05, 4))),
       ("target", {}, dict(at=(-0.3, 0.2, 0))),
       ("lettering", dict(label="GOALS", fkey="poppins_xb", width=0.2, color=hexc("#264653")), dict(at=(-0.28, -0.25, 0)))]),

    C(41, "automate-gears", "Three interlocking gears in orange and teal with AUTOMATE lettering on dark terrazzo, automation workflow",
      "automation, gears, workflow, process, efficiency, no code, technology", "W", 0.6, "terrazzo", pal("char", bg="#33363b", a1="#ffb547", a2="#5ee6b0", a3="#f5f5f5"), "top", "scatter",
      [("lettering", dict(label="AUTOMATE", fkey="mont_bl", width=0.4, color=hexc("#f5f5f5")), dict(at=(0.0, -0.27, 0))),
       ("gear", dict(r=0.055, teeth=14, color=hexc("#ffb547")), dict(at=(-0.12, 0.12, 0))),
       ("gear", dict(r=0.038, teeth=10, color=hexc("#5ee6b0")), dict(at=(0.05, 0.2, 8))),
       ("gear", dict(r=0.028, teeth=8, color=hexc("#f5f5f5")), dict(at=(0.17, 0.07, 3)))], gap=-0.02),

    C(42, "backup-cloud-ssd", "Cloud shape, external SSD, cable and Back up your ideas card on pastel blue paper, cloud storage",
      "cloud storage, backup, ssd, data, cable, technology, pastel", "S", 0.5, "paper", pal("sky", bg="#c8e3f4"), "soft", "scatter",
      [("cloud", {}, dict(at=(-0.15, 0.2, 0))),
       ("ssd", dict(color=hexc("#1b3b6f")), dict(at=(0.22, 0.15, 20))),
       ("cable", {}, dict(at=(0.25, -0.12, 0))),
       ("card", dict(label="Back up\nyour ideas.", fkey="poppins_b"), dict(at=(-0.1, -0.22, -4)))]),

    C(43, "ceo-blocks-coffee", "Wooden blocks spelling CEO with black coffee, glasses and pen on dark wood in warm light, leadership",
      "ceo, leader, leadership, executive, wooden blocks, coffee", "S", 0.5, "wood_dark", pal("black"), "warm", "scatter",
      [("blocks", dict(word="CEO", color="white"), dict(at=(-0.05, 0.12, 3))),
       ("cup", dict(kind="black"), dict(at=(0.25, -0.2, 0))),
       ("glasses", {}, dict(at=(-0.22, -0.22, -15)))]),

    C(44, "runway-piggy-calculator", "Piggy bank, calculator and Runway 18 months sticky note on split pink background, startup runway",
      "runway, budget, burn rate, piggy bank, calculator, finance, savings", "L", 0.65, "split", pal("pink", bg2="#2b2d42", split_angle=-0.4, split_off=0.05), "top", "scatter",
      [("piggy", dict(color=hexc("#ffd23f")), dict(at=(-0.2, 0.08, -20))),
       ("calculator", dict(label="18"), dict(at=(0.08, 0.05, 8))),
       ("sticky", dict(label="Runway:\n18 months", color=hexc("#ffffff")), dict(at=(0.3, -0.2, 6)))]),

    C(45, "lift-off-radial", "Rocket at centre surrounded by radial arrangement of office supplies with LIFT OFF text on bright blue, startup takeoff",
      "lift off, rocket, takeoff, radial, office supplies, startup, launch", "S", 0.55, "solid", pal("blue"), "sun", "radial",
      [("rocket", dict(accent=hexc("#ff6b6b")), dict(at=(0.0, 0.05, 90))),
       ("lettering", dict(label="LIFT OFF", fkey="mont_bl", width=0.18, color=hexc("#ffcf3f")), dict(at=(0.0, -0.18, 0))),
       ("pencil", {}, dict(region=(-0.45, 0.45, -0.45, 0.45))),
       ("pen", dict(color=hexc("#5bc0be")), dict(region=(-0.45, 0.45, -0.45, 0.45))),
       ("bulb", {}, dict(region=(-0.45, 0.45, -0.45, 0.45))),
       ("paperclips", {}, dict(region=(-0.45, 0.45, -0.45, 0.45))),
       ("coins", dict(layout="scatter", n=3), dict(region=(-0.45, 0.45, -0.45, 0.45)))]),

    C(46, "remote-team-devices", "Laptop, tablet and phone showing chat, calendar and dashboard with Remote team card on linen, remote work",
      "remote work, team, devices, laptop, tablet, smartphone, collaboration", "W", 1.0, "linen", pal("cream", bg="#ded6c8", screen_dark=False), "soft", "scatter",
      [("laptop", dict(screen="chat", label="Standup at 10", angle=130, color=hexc("#d9dadc")), dict(at=(-0.15, 0.08, -4))),
       ("tablet", dict(screen="calendar", label="Team sync"), dict(at=(0.25, 0.1, 10))),
       ("phone", dict(screen="dashboard", color=hexc("#1f7a8c")), dict(at=(0.36, -0.25, -12))),
       ("card", dict(label="Remote\nteam.", fkey="mont_b", w=0.13, d=0.085), dict(at=(-0.36, -0.28, 5)))]),

    C(47, "business-plan-folder", "Business plan folder, calculator, pen and glasses on honey wood desk, startup business planning",
      "business plan, folder, planning, calculator, desk, document", "L", 0.75, "wood_honey", pal("forest", a3="#24443a"), "top", "scatter",
      [("folder", dict(label="BUSINESS PLAN", color=hexc("#24443a")), dict(at=(-0.12, 0.0, 6))),
       ("calculator", dict(color=hexc("#e8e2d4")), dict(at=(0.24, 0.15, -10))),
       ("pen", dict(color=hexc("#f4a259")), dict(at=(0.22, -0.18, 60))),
       ("glasses", {}, dict(at=(0.37, -0.3, 10)))]),

    C(48, "scale-phone-coins", "Smartphone reading SCALE with three rising coin stacks on concrete under leaf shadows, scaling a startup",
      "scale, scaling, growth, coins, smartphone, increase, business", "P", 0.4, "concrete", pal("blue", bg="#c9cbcd"), "leaf", "scatter",
      [("phone", dict(screen="headline", label="SCALE", color=hexc("#2f5bea")), dict(at=(-0.12, 0.15, -10))),
       ("coins", dict(layout="stacks"), dict(at=(0.2, -0.25, 0)))]),

    C(49, "vibe-code-ship", "Letter board VIBE CODE SHIP with laptop code screen and earbuds on white marble in warm light, AI coding concept",
      "vibe coding, code, ai coding, ship, letter board, laptop, developer", "L", 0.95, "marble", pal("lilac", vein=hexc("#bdb6cc")), "warm", "scatter",
      [("letterboard", dict(label="VIBE\nCODE\nSHIP"), dict(at=(-0.25, 0.0, -5))),
       ("laptop", dict(screen="code", label="vibe: on", angle=125, color=hexc("#3a3363")), dict(at=(0.22, 0.1, 6))),
       ("earbuds", {}, dict(at=(0.3, -0.3, 12)))]),

    C(50, "feedback-gold-notebook", "Open notebook with Customer feedback = gold note, sticky notes, pencil and gold coin on white paper with blind shadows",
      "customer feedback, notebook, notes, sticky notes, insight, user research", "S", 0.55, "paper", pal("white", bg="#f4f2ee"), "blinds", "scatter",
      [("notebook_open", dict(label="Customer\nfeedback\n= gold", ink=hexc("#a87a1f")), dict(at=(0.0, 0.12, 0))),
       ("sticky", dict(label="ask\nwhy?", color=hexc("#ffbe0b")), dict(at=(-0.3, -0.27, -10))),
       ("sticky", dict(label="listen", color=hexc("#7bdff2")), dict(at=(-0.05, -0.3, 6))),
       ("pencil", {}, dict(at=(0.28, -0.28, 30))),
       ("coins", dict(layout="scatter", n=1), dict(at=(0.32, -0.08, 0)))]),
]

assert len(CONCEPTS) == 50 and len({c["id"] for c in CONCEPTS}) == 50
assert len({c["slug"] for c in CONCEPTS}) == 50
