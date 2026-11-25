"""Write every hosting-slide-*.html from tools/data.py, then inline the shared assets.
Run from the slides folder:  python -I tools/build.py
The HTML files are generated: edit tools/data.py (text) or this file (layout), not the HTML.
"""
import html, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from data import COURSE, PRICE_NOTE, FAMILIES, TOOLS, COMPARE, CHOOSE, PATH, PROMPT, PERSONAS, FIT  # noqa: E402

ICONS = {
  'branch': '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 7.5v9M18 10.5c0 4.5-7 3.5-11 6.5"/>',
  'cog': '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  'server': '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  'terminal': '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="m6 9 4 3-4 3M12 15h6"/>',
  'grid': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  'upload': '<path d="M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  'cart': '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/>',
  'link': '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  'cloud': '<path d="M17.5 19H7a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8z"/>',
  'boxes': '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 13v8M13 17h8"/>',
  'home': '<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
  'plus': '<path d="M12 5v14M5 12h14"/>',
  'minus': '<path d="M5 12h14"/>',
}
ST = {'ok': ('M20 6 9 17l-5-5', 'Yes'), 'part': ('M12 7v6M12 17h.01', 'Partly'), 'no': ('M18 6 6 18M6 6l12 12', 'No')}

def md(t):
    """escape, then **bold**; strings marked with <b> (taglines) are trusted as-is"""
    if '<b>' in t: return t
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(t, quote=False))

def icon(name, cls=''):
    return '<svg class="%s" viewBox="0 0 24 24">%s</svg>' % (cls, ICONS[name])

NAME2KEY = {t['name']: t['key'] for t in TOOLS}
# slides are numbered straight through, cover = 01 (like the Super Stack deck); ids like '01a' are only internal
ORDER = ['00', '00a', '00b', '00c'] + [t['no'] + x for t in TOOLS for x in ('', 'a', 'b', 'c', 'd')] + ['08', '08a']
SEQ = {k: '%02d' % i for i, k in enumerate(ORDER)}  # cover = 00 (no number shown), road map = 01
# soft accent of each tool (same as html[data-tool] in assets/hosting.css)
TOOL_SOFT = {'netlify': '#8FF3F1', 'vercel': '#D4D4D4', 'cloudflare': '#FBAD41', 'cpanel': '#FFA27A',
             'easypanel': '#5FD4EA', 'coolify': '#C4A6FF', 'dokploy': '#D4D4D4'}

def logo(key, cls='lg'):
    """real tool logo, from assets/logos/<key>.svg (inline.py turns it into a data: URL)"""
    return '<img class="%s" src="assets/logos/%s.svg" alt="">' % (cls, key)

def with_logos(h):
    """put a small logo in front of every tool name in an HTML snippet"""
    return re.sub(r'\b(%s)\b' % '|'.join(map(re.escape, NAME2KEY)), lambda m: '<span class="tn">%s%s</span>' % (logo(NAME2KEY[m[1]]), m[1]), h)

def pill(st, text=None):
    if not st: return '<span class="plain">%s</span>' % md(text)
    path, word = ST[st]
    return '<span class="st %s"><svg viewBox="0 0 24 24"><path d="%s"/></svg>%s</span>' % (st, path, md(text or word))

def table(head, rows, delay=1.1, step=.12, note_col=None):
    th = ''.join('<th>%s</th>' % md(h) for h in head)
    out = []
    for i, r in enumerate(rows):
        tds = ''.join('<td%s>%s</td>' % (' class="note"' if c == note_col else '', cell) for c, cell in enumerate(r))
        out.append('<tr style="animation-delay:%.2fs">%s</tr>' % (delay + i * step, tds))
    return '<table class="tbl"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (th, ''.join(out))

def page(no, title, body, fam=None, hook='', css='', extra='', tool=None):
    fam_attr = (' data-fam="%s"' % fam if fam else '') + (' data-tool="%s"' % tool if tool else '')
    chip = ''
    if fam:
        chip = '<div class="fam"><i></i>%s</div>' % FAMILIES[fam][0]
    hook_html = '<p class="hook">%s</p>' % hook if hook else ''
    return '''<!doctype html>
<html lang="en" data-slide="%(no)s"%(fam)s>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(plain)s</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/base.css">
<link rel="stylesheet" href="assets/hosting.css">
<style>%(css)s</style>
</head>
<body>
<div class="stage" id="stage">
  <div class="label"><span>%(course)s</span></div>
  %(chip)s
  <h1 class="title"><span>%(title)s</span></h1>
  <div class="bar"></div>
  %(hook)s
%(body)s
</div>
%(extra)s<script src="assets/base.js"></script>
<script src="assets/slide-no.js"></script>
<script src="assets/fit.js"></script>
</body>
</html>
''' % dict(no=SEQ[no], fam=fam_attr, plain=html.escape(html.unescape(re.sub('<[^>]+>', '', title))), css=css, course=COURSE,
           chip=chip, title=title, hook=hook_html, body=body, extra=extra)

def write(no, doc):
    fn = os.path.join(ROOT, 'hosting-slide-%s.html' % SEQ[no])
    open(fn, 'w', encoding='utf-8', newline='\n').write(doc)
    return os.path.basename(fn)

def nav(t, on):
    return ''  # no bottom navigation strip
    labels = [(t['no'], 'What is it'), (t['no'] + 'A', 'Pros & cons'), (t['no'] + 'B', 'What runs + scale'), (t['no'] + 'C', 'Cost + resources'), (t['no'] + 'D', 'Who is it for')]
    return '<div class="next">' + ''.join('<span class="%s">%s · %s</span>' % ('on' if i == on else '', n, l) for i, (n, l) in enumerate(labels)) + '</div>'

# ---------- per-tool slides ----------
def s_what(t):
    steps = []
    for i, (ic, label) in enumerate(t['flow']):
        x = 74 + i * 626
        steps.append('<div class="step glass a in-card" style="left:%dpx;animation-delay:%.1fs"><div class="ibox">%s</div><div><b>STEP %d</b><span>%s</span></div></div>'
                     % (x, 1.1 + i * .35, icon(ic), i + 1, md(label)))
        if i < 2:
            steps.append('<div class="arrow in" style="left:%dpx;animation-delay:%.1fs"><svg viewBox="0 0 106 40"><path d="M10 20h82M78 8l14 12-14 12"/></svg></div>'
                         % (x + 520, 1.3 + i * .35))
    pts = ''.join('<li>%s</li>' % md(p) for p in t['points'])
    fam_name, fam_icon = FAMILIES[t['fam']]
    body = '''  %s
  <div class="card glass in-card" data-fit="1.4" style="left:74px;top:500px;width:1080px;height:530px;animation-delay:2s">
    <p class="kick">What it is</p><ul class="big">%s</ul>
  </div>
  <div class="card glass a in-card" data-fit="1.4" style="left:1190px;top:500px;width:656px;height:530px;animation-delay:2.2s">
    <div class="ana">%s<p>%s</p></div>
    <p class="kick" style="margin-top:34px">Best for</p>
    <p class="best">%s</p>
  </div>
  %s''' % (''.join(steps), pts, icon('home'), md(t['analogy']), md(t['bestfor']), nav(t, 0))
    css = ('.big li{font-size:34px;line-height:44px;margin-bottom:30px}'
           '.ana{display:flex;gap:22px;align-items:center}.ana svg{flex:none;width:64px;height:64px;stroke:var(--acc-soft);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
           '.ana p{margin:0;font-size:32px;line-height:40px;font-weight:700;letter-spacing:-.02em}'
           '.best{margin:0;font-size:30px;line-height:40px;font-weight:500;color:var(--body)}')
    return write(t['no'], page(t['no'], '%s: <em>what is it?</em>' % (logo(t['key'], 'tlogo') + t['name']), body, t['fam'], t['tagline'], css, tool=t['key']))

def s_proscons(t):
    def col(items, x, kind, title, ic, d):
        lis = ''.join('<li style="animation-delay:%.2fs">%s</li>' % (d + .3 + i * .18, md(p)) for i, p in enumerate(items))
        return ('<div class="card glass %s in-card pc" data-fit="1.25" style="left:%dpx;top:290px;width:870px;height:740px;animation-delay:%.1fs">'
                '<div class="pch"><span class="dot %s">%s</span>%s</div><ul>%s</ul></div>') % (kind, x, d, kind, icon(ic), title, lis)
    body = col(t['pros'], 74, 'g', 'Pros', 'plus', 1.0) + col(t['cons'], 976, 'r', 'Cons', 'minus', 1.3) + nav(t, 1)
    css = ('.pc li{font-size:33px;line-height:43px;margin-bottom:34px;animation:fadeUp .6s var(--ease) both}'
           '.pc.g li::before{background:var(--green);box-shadow:0 0 8px var(--green-glow)}.pc.r li::before{background:var(--red);box-shadow:0 0 8px var(--red-glow)}'
           '.pch{display:flex;align-items:center;gap:20px;margin-bottom:34px;font-size:44px;font-weight:800;letter-spacing:-.03em}'
           '.dot{width:64px;height:64px;border-radius:50%;display:grid;place-items:center}.dot svg{width:34px;height:34px;fill:none;stroke-width:3.4;stroke-linecap:round}'
           '.dot.g{background:rgba(75,240,60,.14);border:3px solid var(--green)}.dot.g svg{stroke:var(--green)}'
           '.dot.r{background:rgba(240,55,60,.14);border:3px solid var(--red)}.dot.r svg{stroke:#ff8a8d}')
    return write(t['no'] + 'a', page(t['no'] + 'a', '%s: <em>pros &amp; cons</em>' % (logo(t['key'], 'tlogo') + t['name']), body, t['fam'], '', css, tool=t['key']))

def s_runs(t):
    rows = [[md(n), pill(st), md(note)] for n, st, note in t['fw']]
    verdict, bullets, good, warn = t['scale']
    lis = ''.join('<li>%s</li>' % md(b) for b in bullets)
    body = '''  <div class="abs in" data-fit="1.25" style="left:54px;top:290px;width:1120px;height:740px;animation-delay:.9s">%s</div>
  <div class="card glass a in-card" data-fit="1.3" style="left:1210px;top:290px;width:636px;height:740px;animation-delay:1.6s">
    <p class="kick">Long-term scale</p>
    <p class="vd">%s</p>
    <ul class="sc">%s</ul>
    <div class="verdict">%s<span>%s</span></div>
    <div class="verdict">%s<span>%s</span></div>
  </div>
  %s''' % (table(['Framework', 'Support', 'Note'], rows, note_col=2), md(verdict), lis,
           pill('ok', 'Great for'), md(good), pill('part', 'Careful'), md(warn), nav(t, 2))
    css = ('.tbl td:first-child{width:470px}.tbl td:nth-child(2){width:200px}'
           '.vd{margin:0 0 26px;font-size:36px;line-height:44px;font-weight:800;letter-spacing:-.025em}'
           '.sc li{font-size:26px;line-height:34px;margin-bottom:18px}.sc{margin-bottom:22px!important}')
    if len(t['fw']) > 6:
        css += '.tbl td{padding-top:13px;padding-bottom:13px}'
    return write(t['no'] + 'b', page(t['no'] + 'b', '%s: <em>what runs here?</em>' % (logo(t['key'], 'tlogo') + t['name']), body, t['fam'], '', css, tool=t['key']))

def s_cost(t):
    rows = [[('<b>%s</b>' % md(c)) if i == 1 else md(c) for i, c in enumerate(r)] for r in t['cost']]
    bill = ''.join('<li>%s</li>' % md(b) for b in t['bill'])
    body = '''  <div class="abs in" data-fit="1.25" style="left:54px;top:290px;width:1060px;height:580px;animation-delay:.9s">%s<p class="foot">%s</p><p class="foot pn">%s</p></div>
  <div class="card glass a in-card" data-fit="1.25" style="left:1150px;top:290px;width:696px;height:580px;animation-delay:1.6s">
    <p class="kick">What makes the bill go up</p>
    <ul class="bl">%s</ul>
    <div class="tip"><b>Tip</b>%s</div>
  </div>
  <div class="res glass in-card" style="animation-delay:2.1s"><span class="rk">%s Resources</span><p>%s</p></div>''' % (
        table(t['cost_head'], rows), md(t['cost_foot']), PRICE_NOTE, bill, md(t['tip']), icon('server'), md(t['res']))
    css = ('.bl li{font-size:27px;line-height:35px;margin-bottom:20px}'
           '.tip{position:absolute;left:40px;right:40px;bottom:34px;padding:18px 24px;border-radius:18px;background:rgba(255,255,255,.05);'
           'border:1.5px dashed var(--acc);font-size:25px;line-height:32px;font-weight:600}'
           '.tip b{display:inline-block;margin-right:14px;color:var(--acc-soft);text-transform:uppercase;letter-spacing:.08em;font-size:20px}'
           '.pn{font-size:18px;opacity:.75}'
           '.res{position:absolute;left:74px;top:894px;width:1772px;height:140px;display:flex;align-items:center;gap:32px;padding:0 40px}'
           '.rk{flex:none;display:flex;align-items:center;gap:14px;font-size:22px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--acc-soft)}'
           '.rk svg{width:38px;height:38px;stroke:var(--acc-soft);fill:none;stroke-width:2;stroke-linecap:round}'
           '.res p{margin:0;font-size:30px;line-height:39px;font-weight:500;color:var(--body)}.res b{color:#fff;font-weight:800}')
    if len(t['cost']) >= 5:
        css += '.tbl td{padding-top:13px;padding-bottom:13px}'
    return write(t['no'] + 'c', page(t['no'] + 'c', '%s: <em>what does it cost?</em>' % (logo(t['key'], 'tlogo') + t['name']), body, t['fam'], '', css, tool=t['key']))

FIT_WORD = {'ok': 'Great fit', 'part': 'Okay', 'no': 'Not for you'}

def s_fit(t):
    f = FIT[t['key']]
    rows = []
    for i, (k, label) in enumerate(PERSONAS):
        st, note = f['who'][k]
        rows.append('<div class="pr glass in-card" data-fit="1.2" style="top:%dpx;animation-delay:%.2fs"><div class="ph"><h3>%s</h3>%s</div><p>%s</p></div>'
                    % (290 + i * 186, 1 + i * .18, label, pill(st, FIT_WORD[st]), md(note)))
    def box(top, kick, ic, val, d):
        head, detail = val
        return ('<div class="card glass a in-card mm" data-fit="1.3" style="left:1190px;top:%dpx;width:656px;height:358px;animation-delay:%.1fs">'
                '<p class="kick">%s %s</p><h3>%s</h3><p>%s</p></div>') % (top, d, icon(ic), kick, md(head), md(detail))
    body = ''.join(rows) + box(290, 'Smallest app you can build', 'minus', f['min'], 1.8) + box(670, 'Most powerful app', 'plus', f['max'], 2.1) + nav(t, 4)
    css = ('.pr{position:absolute;left:74px;width:1080px;height:168px;padding:22px 34px}'
           '.ph{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}'
           '.ph h3{margin:0;font-size:34px;font-weight:800;letter-spacing:-.025em}'
           '.pr p{margin:0;font-size:27px;line-height:35px;font-weight:500;color:var(--body)}.pr p b{color:#fff}'
           '.mm .kick{display:flex;align-items:center;gap:12px}.mm .kick svg{width:28px;height:28px;stroke:var(--acc-soft);fill:none;stroke-width:3;stroke-linecap:round}'
           '.mm h3{margin:0 0 14px;font-size:36px;line-height:42px;font-weight:800;letter-spacing:-.025em}'
           '.mm p:last-child{margin:0;font-size:26px;line-height:34px;font-weight:500;color:var(--body)}.mm b{color:#fff;font-weight:800}')
    return write(t['no'] + 'd', page(t['no'] + 'd', '%s: <em>who is it for?</em>' % (logo(t['key'], 'tlogo') + t['name']), body, t['fam'], '', css, tool=t['key']))

# ---------- opening & closing ----------
GROUPS = [
  ('managed', 'Furnished condo', 'Push code, it goes live. No server. Pay for usage.', ['Netlify', 'Vercel', 'Cloudflare'], 'Nothing'),
  ('panel', 'Rented room', 'Classic shared hosting. PHP, email, database. Cheap, old-school.', ['cPanel'], 'A little'),
  ('self', 'Your own land + contractor', 'Rent a VPS, install a panel: your own "Vercel". Cheapest at scale.', ['Easypanel', 'Coolify', 'Dokploy'], 'Everything'),
]
FAM_COL = {'managed': ('#4FA8FF', 'rgba(79,168,255,.5)'), 'panel': ('#FF9F3C', 'rgba(255,159,60,.5)'), 'self': ('#4BF03C', 'rgba(75,240,60,.5)')}

def s_families():
    cards = []
    for i, (fam, ana, desc, tools, manage) in enumerate(GROUPS):
        c, g = FAM_COL[fam]
        x = 74 + i * 604
        tl = ''.join('<span>%s%s</span>' % (logo(NAME2KEY[n]), n) for n in tools)
        cards.append('''<div class="fc glass in-card" style="left:%dpx;--c:%s;--g:%s;animation-delay:%.1fs">
    <div class="fh">%s<div><small>%s</small><h3>%s</h3></div></div>
    <p>%s</p><div class="tl">%s</div>
    <div class="mg">You manage: <b>%s</b></div></div>''' % (x, c, g, 1.2 + i * .25, icon(FAMILIES[fam][1]), FAMILIES[fam][0], ana, desc, tl, manage))
    # big "pick ONE, not all" notice under the three families
    dots = ''.join('<img src="assets/logos/%s.svg" alt=""%s>' % (t['key'], ' class="on"' if i == 0 else '') for i, t in enumerate(TOOLS))
    cards.append('''<div class="one" style="animation-delay:2s">
    <div class="one-n">1</div>
    <div class="one-t"><h3>You only need <em>ONE</em>. Not all seven.</h3>
    <p>Pick <b>one</b> hosting tool for your app. We look at all 7 so you can choose the one that fits.</p></div>
    <div class="one-d">%s</div></div>''' % dots)
    css = ('.one{position:absolute;left:74px;top:812px;width:1772px;height:190px;display:flex;align-items:center;gap:36px;padding:0 44px;border-radius:28px;'
           'background:linear-gradient(100deg,rgba(255,210,60,.16),rgba(255,210,60,.04) 60%,rgba(0,0,0,.2));border:3px solid #FFD23C;'
           'box-shadow:0 0 34px rgba(255,210,60,.45),inset 0 0 40px rgba(255,210,60,.08);animation:fadeUp .8s var(--ease) both}'
           '.one-n{flex:none;display:grid;place-items:center;width:118px;height:118px;border-radius:50%;background:#FFD23C;color:#111;font:900 76px Inter,sans-serif;'
           'box-shadow:0 0 30px rgba(255,210,60,.7);animation:pulse1 2.4s 2.8s ease-in-out infinite}'
           '@keyframes pulse1{50%{transform:scale(1.08);box-shadow:0 0 50px rgba(255,210,60,.95)}}'
           '.one-t h3{margin:0 0 8px;font-size:52px;line-height:60px;font-weight:900;letter-spacing:-.035em;white-space:nowrap}.one-t em{font-style:normal;color:#FFD23C}'
           '.one-t p{margin:0;font-size:27px;line-height:36px;font-weight:500;color:var(--body)}.one-t p b{color:#FFD23C}'
           '.one-d{flex:none;margin-left:auto;display:flex;gap:10px}.one-d img{width:40px;height:40px;object-fit:contain;opacity:.22;filter:grayscale(1)}'
           '.one-d img.on{opacity:1;filter:drop-shadow(0 0 10px rgba(255,210,60,.9))}'
           '.fc{position:absolute;top:310px;width:564px;height:476px;padding:34px 40px;border-color:var(--c);box-shadow:0 0 26px var(--g),inset 0 0 30px rgba(255,255,255,.04)}'
           '.fh{display:flex;gap:24px;align-items:center;margin-bottom:20px}.fh svg{flex:none;width:72px;height:72px;stroke:var(--c);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 10px var(--g))}'
           '.fh small{display:block;font-size:20px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--c)}'
           '.fh h3{margin:4px 0 0;font-size:38px;line-height:44px;font-weight:800;letter-spacing:-.025em}'
           '.fc p{margin:0 0 22px;font-size:27px;line-height:36px;font-weight:500;color:var(--body)}'
           '.tl{display:flex;flex-wrap:wrap;gap:14px}.tl span{display:inline-flex;align-items:center;gap:12px;padding:12px 24px;border-radius:999px;border:2px solid var(--c);font-size:28px;font-weight:800}.tl .lg{width:32px;height:32px}'
           '.mg{position:absolute;left:40px;bottom:28px;font-size:26px;font-weight:600;color:var(--soft)}.mg b{color:#fff}'
           '.hook{font-size:40px}')
    return write('00b', page('00b', 'Where should my app <em>live?</em>', '\n'.join(cards),
                            hook='Seven hosting tools, <b>three families</b>, one question.', css=css))

# ---------- opening: cover + road map ----------
GO_JS = '''<script>
document.querySelectorAll('[data-go]').forEach(function(b){
  b.addEventListener('click', function(){ if(window.top !== window) parent.postMessage({deck:'goto', slide:b.dataset.go}, '*'); });
});
</script>
'''

def s_title():
    """full cover: the course title on the left, the seven real logos grouped by family on the right"""
    rows = []
    for r, (fam, _, _, tools, _) in enumerate(GROUPS):
        c, g = FAM_COL[fam]
        tiles = ''.join('<div class="tile" style="--t:%s;animation-delay:%.2fs,%.2fs"><img src="assets/logos/%s.svg" alt=""><span>%s</span></div>'
                        % (TOOL_SOFT[NAME2KEY[n]], .9 + (r * 3 + i) * .12, 2 + (r * 3 + i) * .4, NAME2KEY[n], n) for i, n in enumerate(tools))
        rows.append('<div class="row" style="top:%dpx;--c:%s;--g:%s"><small style="animation-delay:%.1fs"><i></i>%s</small><div class="tiles">%s</div></div>'
                    % (150 + r * 280, c, g, .7 + r * .3, FAMILIES[fam][0], tiles))
    body = '''  <div class="glow"></div>
  <div class="hero">
    <div class="eyebrow"><i></i>E-course for beginners</div>
    <h2><span class="l1"><b class="seven">7</b> Hosting Tools</span><span class="l2">Every Vibe Coder</span><span class="l3">Should <em>Know</em></span></h2>
    <div class="ul"></div>
    <p>From <b>push-to-deploy</b> to <b>your own VPS</b>: pick the right home for your app.</p>
  </div>
  <div class="logos">%s</div>''' % ''.join(rows)
    css = ('.label,.title,.bar{display:none}'
           '.glow{position:absolute;inset:0;background:radial-gradient(700px 500px at 78% 30%,rgba(79,168,255,.13),transparent 70%),'
           'radial-gradient(600px 420px at 78% 58%,rgba(255,159,60,.11),transparent 70%),radial-gradient(700px 460px at 78% 86%,rgba(75,240,60,.12),transparent 70%),'
           'radial-gradient(800px 600px at 20% 50%,rgba(75,240,60,.07),transparent 70%)}'
           '.hero{position:absolute;left:110px;top:0;height:1080px;width:960px;display:flex;flex-direction:column;justify-content:center}'
           '.eyebrow{display:inline-flex;align-self:flex-start;align-items:center;gap:14px;padding:12px 26px;border-radius:999px;border:2px solid var(--green);'
           'box-shadow:0 0 18px var(--green-glow);font-size:26px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--green-soft);animation:fadeRight .7s .2s var(--ease) both}'
           '.eyebrow i{width:14px;height:14px;border-radius:50%;background:var(--green);box-shadow:0 0 10px var(--green)}'
           '.hero h2{margin:40px 0 0;font-weight:900;letter-spacing:-.045em;line-height:1}'
           '.hero h2 > span{display:block;overflow:hidden;padding-bottom:8px}'
           '.l1{font-size:118px;animation:fadeUp .9s .35s var(--ease) both}.l2{font-size:104px;animation:fadeUp .9s .5s var(--ease) both}.l3{font-size:104px;animation:fadeUp .9s .65s var(--ease) both}'
           '.seven{font-size:1.32em;margin-right:12px;background:linear-gradient(135deg,#9BF56B,#32E6E2 55%,#4FA8FF);-webkit-background-clip:text;background-clip:text;color:transparent;'
           'filter:drop-shadow(0 0 24px rgba(75,240,60,.45))}'
           '.hero em{font-style:normal;color:var(--green)}'
           '.ul{width:260px;height:14px;border-radius:7px;margin:30px 0 34px;background:var(--green);box-shadow:0 0 20px var(--green-glow);transform-origin:left;animation:growX .8s 1s var(--ease) both}'
           '.hero p{margin:0;font-size:38px;line-height:50px;font-weight:500;color:var(--body);letter-spacing:-.02em;animation:fadeUp .8s 1.2s var(--ease) both}.hero p b{color:#fff}'
           '.logos{position:absolute;left:1150px;top:0;width:700px;height:1080px}'
           '.row{position:absolute;left:0;width:700px}'
           '.row small{display:flex;align-items:center;gap:12px;margin-bottom:18px;font-size:22px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--c);animation:fadeIn .6s both}'
           '.row small i{width:12px;height:12px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}'
           '.tiles{display:flex;gap:30px}'
           '.tile{width:200px;height:200px;border-radius:36px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;'
           'background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.02) 50%,rgba(0,0,0,.45));border:2.5px solid var(--c);'
           'box-shadow:0 0 26px var(--g),inset 0 0 30px rgba(255,255,255,.05);animation:pop .7s var(--pop) both,float 5s ease-in-out infinite}'
           '.tile img{width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 0 14px rgba(255,255,255,.15))}'
           '.tile span{font-size:24px;font-weight:800;letter-spacing:-.01em;color:var(--t)}'
           '@keyframes float{50%{transform:translateY(-10px)}}')
    if os.path.exists(os.path.join(ROOT, 'assets', 'cover.png')):  # ready-made cover image wins
        body = '  <img class="cover" src="assets/cover.png" alt="%s">' % COURSE
        css = '.label,.title,.bar{display:none}.cover{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;animation:fadeIn .8s both}'
    return write('00', page('00', COURSE, body, css=css))

SHORT = {'netlify': 'Frontends, drag &amp; drop', 'vercel': 'Home of Next.js', 'cloudflare': 'Hosting + CDN + storage',
         'cpanel': 'PHP, WordPress, email', 'easypanel': 'Pretty panel on your VPS', 'coolify': 'Open-source Vercel', 'dokploy': 'Lighter Coolify'}

ROUTE = [
  ('START HERE', 'The map', 'Before the trip: how the tools are grouped and how we judge them.', None,
   [('00b', 'Three families'), ('00c', 'Same 9 questions')]),
  ('PART ONE', 'Managed platform', 'Push code, it goes live. No server to look after.', 'managed', None),
  ('PART TWO', 'Control panel', 'Classic shared hosting. PHP, email, database.', 'panel', None),
  ('PART THREE', 'Self-hosted', 'Rent a VPS, install a panel, run it yourself.', 'self', None),
  ('FINISH', 'Decide', 'Put them side by side, then pick yours.', None,
   [('08', 'All seven, side by side'), ('08a', 'Which one to choose?')]),
]

def s_route():
    """road map of the class (like the Cloudflare deck's slide 02): five stops, each card's lessons jump to the slide"""
    by_fam = {}
    for t in TOOLS: by_fam.setdefault(t['fam'], []).append(t)
    stations, cards = [], []
    for i, (kick, name, desc, fam, links) in enumerate(ROUTE):
        x = 66 + i * 362
        c, g = FAM_COL[fam] if fam else ('#FFFFFF', 'rgba(255,255,255,.35)')
        stations.append('<span class="stn" style="left:%dpx;--c:%s;--g:%s;animation-delay:%.1fs">%s</span>' % (x + 170, c, g, 1.4 + i * .2, i if fam else ('&#9873;' if i else '&#9654;')))
        if fam:
            btns = ''.join('<button class="l t" data-go="%s"><img src="assets/logos/%s.svg" alt=""><span class="nm">%s<small>%s</small></span><span class="no">%s</span></button>'
                           % (SEQ[t['no']], t['key'], t['name'], SHORT[t['key']], '%s&ndash;%s' % (SEQ[t['no']], SEQ[t['no'] + 'd'])) for t in by_fam[fam])
            grp = [x for x in GROUPS if x[0] == fam][0]
            btns += '<div class="mgf"><span class="an">%s%s</span>You manage: <b>%s</b></div>' % (icon('home'), grp[1].replace(' + contractor', ''), grp[4])
        else:
            btns = ''.join('<button class="l" data-go="%s"><span class="no">%s</span>%s</button>' % (SEQ[n], SEQ[n], md(l)) for n, l in links)
            btns += '<div class="mgf">%s</div>' % ('5 slides per tool: what, pros &amp; cons, runs, cost, who' if i == 0 else 'Your pick: <b>one</b> tool, not all seven')
        cards.append('<div class="rc glass" style="left:%dpx;--c:%s;--g:%s;animation-delay:%.1fs"><small>%s</small><h2>%s</h2><p>%s</p>%s</div>'
                     % (x, c, g, 1.5 + i * .2, kick, name, desc, btns))
    body = '  <i class="road"></i><i class="runner"></i>\n  %s\n  %s' % (''.join(stations), '\n  '.join(cards))
    css = ('.road{position:absolute;left:110px;top:352px;width:1700px;height:10px;border-radius:5px;'
           'background:linear-gradient(90deg,#fff 0 12%,#4FA8FF 22% 34%,#FF9F3C 44% 56%,#4BF03C 66% 78%,#fff 88%);box-shadow:0 0 18px rgba(255,255,255,.3);'
           'transform-origin:left;animation:growX 1.3s 1s cubic-bezier(.6,0,.3,1) both}'
           '.runner{position:absolute;left:100px;top:345px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 0 18px 8px rgba(255,255,255,.45);opacity:0;animation:run 7s 2.6s linear infinite}'
           '@keyframes run{0%{transform:none;opacity:0}4%{opacity:1}90%{opacity:1;transform:translateX(1700px)}100%{opacity:0;transform:translateX(1700px)}}'
           '.stn{position:absolute;top:322px;width:70px;height:70px;margin-left:-35px;border-radius:50%;display:grid;place-items:center;background:#0b0b0c;border:4px solid var(--c);'
           'font:900 30px Inter,sans-serif;color:var(--c);box-shadow:0 0 18px var(--g);animation:pop .6s var(--pop) both}'
           '.rc{position:absolute;top:420px;width:340px;height:624px;padding:30px 22px 22px;display:flex;flex-direction:column;border-color:var(--c);box-shadow:0 0 22px var(--g),inset 0 0 30px rgba(255,255,255,.04);animation:cardIn .8s var(--ease) both}'
           '.rc::before{content:"";position:absolute;left:50%;top:-30px;width:3px;height:30px;margin-left:-1.5px;background:linear-gradient(var(--c),transparent)}'
           '.rc small{font-size:17px;font-weight:900;letter-spacing:.12em;color:var(--c)}'
           '.rc h2{margin:6px 0 12px;font-size:33px;line-height:42px;white-space:nowrap;font-weight:900;letter-spacing:-.025em}'
           '.rc p{margin:0 0 10px;font-size:21px;line-height:28px;font-weight:500;color:var(--soft);min-height:84px}.rc .l{padding:18px 14px}'
           '.l{display:flex;align-items:center;gap:14px;width:100%;margin-top:14px;padding:15px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:2px solid transparent;'
           'color:#fff;font:800 25px/1.2 Inter,sans-serif;letter-spacing:-.015em;text-align:left;cursor:pointer;transition:background .2s,border-color .2s,transform .2s var(--ease)}'
           '.l:hover{background:rgba(255,255,255,.08);border-color:var(--c);transform:translateX(5px)}'
           '.l img{flex:none;width:34px;height:34px;object-fit:contain}'
           '.l .no{flex:none;min-width:52px;padding:4px 8px;border-radius:8px;text-align:center;font:800 16px Inter,sans-serif;letter-spacing:.02em;background:#1b1c20;border:1.5px solid rgba(255,255,255,.4)}'
           '.l img ~ .no{margin-left:auto}'
           '.l img ~ .no{color:var(--soft)}'
           '.rc .l{flex:1 1 auto;max-height:150px}.rc .l.t{padding:10px 14px;margin-top:10px}.nm{display:flex;flex-direction:column;gap:4px;min-width:0}'
           '.nm small{font:600 17px/1.25 Inter,sans-serif;letter-spacing:0;color:var(--soft);white-space:normal}'
           '.an{display:flex;align-items:center;gap:10px;margin-bottom:6px;font-size:22px;font-weight:800;color:#fff}.an svg{flex:none;width:28px;height:28px;stroke:var(--c);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
           '.mgf{flex:none;margin-top:auto;padding-top:12px;border-top:1.5px solid rgba(255,255,255,.14);font-size:20px;line-height:27px;font-weight:600;color:var(--soft)}.mgf b{color:var(--c)}')
    return write('00a', page('00a', 'Your hosting <em>road map</em>', body,
                             hook='Seven tools, <b>three families</b>, one road. Tap any stop to jump to it.', css=css, extra=GO_JS))

QUESTIONS = [('What is it?', 'Plain words + the idea'), ('Pros', 'Why people love it'), ('Cons', 'Where it hurts'),
             ('Long-term scale', 'Still OK when you grow?'), ('PHP & JS support', 'Laravel, WordPress, Next.js…'),
             ('Subscription cost', 'The monthly plan'), ('Usage cost', 'What makes the bill go up'), ('Resources', 'RAM, CPU, quota'),
             ('Who is it for?', 'Free, student, pro, SaaS')]

def s_questions():
    cells = []
    for i, (q, d) in enumerate(QUESTIONS):
        x = 74 + (i % 3) * 598; y = 296 + (i // 3) * 200
        cells.append('<div class="q glass in-card" style="left:%dpx;top:%dpx;animation-delay:%.2fs"><span class="n">%d</span><h3>%s</h3><p>%s</p></div>'
                     % (x, y, 1 + i * .12, i + 1, q, d))
    maps = [('1', 'What is it', 'Q1'), ('2', 'Pros & cons', 'Q2&ndash;3'), ('3', 'What runs + scale', 'Q4&ndash;5'), ('4', 'Cost + resources', 'Q6&ndash;8'), ('5', 'Who is it for', 'Q9')]
    strip = ''.join('<span><b>%s</b> %s <i>(%s)</i></span>' % m for m in maps)
    css = ('.q{position:absolute;width:574px;height:178px;padding:0 30px;display:grid;grid-template-columns:52px 1fr;column-gap:24px;align-content:center}'
           '.q .n{grid-row:span 2;align-self:center;margin:0!important}'
           '.q .n{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;border:2px solid var(--green);color:var(--green-soft);font-size:26px;font-weight:800;margin-bottom:18px}'
           '.q h3{margin:0 0 6px;font-size:36px;font-weight:800;letter-spacing:-.025em}.q p{margin:0;font-size:28px;color:var(--soft);font-weight:500}'
           '.map{position:absolute;left:74px;top:924px;width:1772px;display:flex;align-items:center;gap:12px;font-size:22px;white-space:nowrap;font-weight:600;color:var(--body);animation:fadeUp .7s 2.3s var(--ease) both}'
           '.map > b{font-size:19px;letter-spacing:.1em;text-transform:uppercase;color:var(--soft);margin-right:8px}'
           '.map span{padding:12px 16px;border-radius:18px;border:2px solid rgba(255,255,255,.4)}.map span b{color:var(--green-soft);margin-right:6px}.map i{font-style:normal;color:var(--soft);font-size:19px}')
    body = '\n'.join(cells) + '\n  <div class="map"><b>Every tool = 5 slides</b>%s</div>' % strip
    return write('00c', page('00c', 'Same <em>9 questions</em>, every tool', body,
                             hook='So you can compare them side by side.', css=css))

def s_compare():
    head = ['']
    for t in TOOLS:
        c = FAM_COL[t['fam']][0]
        head.append('%s<span style="color:%s">%s</span>' % (logo(t['key'], 'lg hl'), TOOL_SOFT[t['key']], t['name']))
    th = ''.join('<th>%s</th>' % h for h in head)
    trs = []
    for i, (q, cells) in enumerate(COMPARE):
        tds = '<td class="q">%s</td>' % q + ''.join('<td>%s</td>' % pill(st, txt) for st, txt in cells)
        trs.append('<tr style="animation-delay:%.2fs">%s</tr>' % (1 + i * .12, tds))
    body = '  <div class="abs in" style="left:54px;top:280px;width:1812px;animation-delay:.8s"><table class="tbl cmp"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (th, ''.join(trs))
    css = ('.cmp th .hl{display:block;margin:0 auto 10px;width:46px;height:46px}.cmp th{font-size:26px;letter-spacing:-.01em;text-transform:none;font-weight:800;text-align:center}'
           '.cmp td{text-align:center;padding:24px 10px}.cmp td.q{text-align:left;font-size:27px;width:290px;padding-left:20px}'
           '.cmp .st{font-size:20px;padding:7px 14px;gap:7px}.cmp .st svg{width:18px;height:18px}'
           '.plain{font-size:22px;font-weight:700;color:var(--body)}')
    return write('08', page('08', 'All seven, <em>side by side</em>', body, css=css))

def s_choose():
    qs = ''.join('<div class="cq glass in-card" style="top:%dpx;animation-delay:%.2fs"><span class="n">%d</span><div><h3>%s</h3><p>%s</p></div></div>'
                 % (290 + i * 196, 1 + i * .2, i + 1, md(q), with_logos(md(a))) for i, (q, a) in enumerate(CHOOSE))
    steps = ''.join('<li><b>%s</b><span>%s</span></li>' % (md(a), with_logos(md(b))) for a, b in PATH)
    body = '''  %s
  <div class="card glass g in-card" data-fit="1.25" style="left:1180px;top:290px;width:666px;height:568px;animation-delay:1.8s">
    <p class="kick" style="color:var(--green-soft)">My path for beginners</p><ol class="path">%s</ol>
  </div>
  <div class="ask abs" style="left:74px;top:896px;width:1772px;animation:fadeUp .8s 2.4s var(--ease) both">
    <div class="term"><svg viewBox="0 0 60 40"><path d="M6 6l16 14L6 34"/><path class="cur" d="M30 34h24"/></svg></div>
    <div class="q"><small>Ask your AI</small><p id="p1">%s</p></div>
    <button class="btn copy" data-copy="#p1">Copy</button>
  </div>''' % (qs, steps, html.escape(PROMPT))
    css = ('.cq{position:absolute;left:74px;width:1070px;height:176px;display:flex;align-items:center;gap:28px;padding:0 36px}'
           '.cq .n{flex:none;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;border:3px solid #fff;font-size:30px;font-weight:800}'
           '.cq h3{margin:0 0 6px;font-size:34px;font-weight:800;letter-spacing:-.025em}.cq p{margin:0;font-size:26px;line-height:33px;color:var(--body);font-weight:500}'
           '.path{margin:0;padding:0;list-style:none;counter-reset:p}.path li{counter-increment:p;position:relative;padding:0 0 16px 70px;margin-bottom:0}'
           '.path li::before{content:counter(p);position:absolute;left:0;top:0;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:rgba(75,240,60,.14);border:2px solid var(--green);font-size:22px;font-weight:800}'
           '.path b{display:block;font-size:29px;font-weight:800;letter-spacing:-.02em}.path span{font-size:25px;color:var(--body);font-weight:500}'
           '.ask .q p{font-size:25px;line-height:32px}')
    return write('08a', page('08a', 'Which one should I <em>choose?</em>', body, css=css))

if __name__ == '__main__':
    for old in os.listdir(ROOT):  # generated files: clear them so renumbered ones don't linger
        if re.match(r'hosting-slide-.+\.html$', old): os.remove(os.path.join(ROOT, old))
    made = [s_title(), s_route(), s_families(), s_questions()]
    for t in TOOLS:
        made += [s_what(t), s_proscons(t), s_runs(t), s_cost(t), s_fit(t)]
    made += [s_compare(), s_choose()]
    print('wrote %d slides' % len(made))
    # keep the deck order in sync
    deck = os.path.join(ROOT, 'hosting-deck.html')
    if os.path.exists(deck):
        s = open(deck, encoding='utf-8').read()
        s = re.sub(r"const SLIDES = \[.*?\];", 'const SLIDES = [%s];' % ','.join("'%s'" % m for m in made), s, flags=re.S)
        open(deck, 'w', encoding='utf-8', newline='\n').write(s)
    subprocess.run([sys.executable, '-I', os.path.join(HERE, 'inline.py')], check=True, stdout=subprocess.DEVNULL)
    print('assets inlined')
