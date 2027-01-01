import {C, GL2, LX, N, PI, R, TAU, W, H, YS, circ, gear, glow, gp, grain, lazy, lg, line, mk, poly, rg, ring58, sh, sky, vig} from './kit58';
/** 2028 berongga berisi gear loyang yang bersambung gigi. */
const h = 560, X = LX(h, 0.62, 0.17).map((x) => x + W / 2), y0 = 330;
const P = lazy(() => YS.map((d, i) => gp(GL2(d, 0.25, 0.62, true), X[i], y0, h)));
const pitch = 74, r = 41, rr2 = R(4), G = N(26 * 11, (i) => ({i: i % 26, j: Math.floor(i / 26), c: ['#d9a441', '#b87a2b', '#e8c06a', '#9a6a34', '#c9c2b4'][Math.floor(rr2() * 5)], k: Math.floor(rr2() * 3)}));
export const N0201GearboxYear = mk((c: C, t) => {
  P().forEach((p) => { c.save(); c.clip(p, 'evenodd'); c.fillStyle = '#0a0d14'; c.fillRect(0, 0, W, H);
    for (const g of G) { const x = 30 + g.i * pitch, y = y0 + 20 + g.j * pitch; if (!c.isPointInPath) break; const s = (g.i + g.j) % 2 ? 1 : -1, a = s * (t * (TAU / 12) * 4) + ((g.i + g.j) % 2 ? PI / 12 : 0), q = gear(r, 12, 9, a).map(([u, v]) => [x + u, y + v] as [number, number]);
      poly(c, q.map(([u, v]) => [u + 4, v + 6] as [number, number]), '#00000088'); poly(c, q, lg(c, x - r, y - r, x + r, y + r, [sh(g.c, 1.45), g.c, sh(g.c, 0.45)]), true, sh(g.c, 0.35), 1.2);
      circ(c, x, y, r * 0.66, null, sh(g.c, 0.5), 2.5); if (g.k) for (let m = 0; m < 3 * g.k; m++) { const b = a + (m * TAU) / (3 * g.k); circ(c, x + Math.cos(b) * r * 0.44, y + Math.sin(b) * r * 0.44, 5.5, '#0c0f18'); }
      circ(c, x, y, 8, rg(c, x - 2, y - 3, 9, ['#fff4d0', '#b0752c', '#4a2d10'])); circ(c, x, y, 2.6, '#22150a'); }
    c.shadowColor = '#000'; c.restore();
    c.lineWidth = 15; c.strokeStyle = '#3a2408'; c.stroke(p); c.lineWidth = 10; c.strokeStyle = '#c48a35'; c.stroke(p); c.lineWidth = 3; c.strokeStyle = '#ffe3a0'; c.stroke(p); });
  const sx = -300 + t * (W + 600); glow(c, sx, 240, 300, '#ffd98a', 0.25 * Math.sin(PI * t)); glow(c, W - sx * 0.9, 900, 380, '#4f86c9', 0.25 * Math.sin(PI * t));
}, (c) => { sky(c, ['#26344a', '#141c2b', '#0b0f19']); const q = R(3); c.globalAlpha = 0.07; for (let i = 0; i < 900; i++) { const y = q() * H, x = q() * W; line(c, [[x, y], [x + 200 + q() * 500, y]], q() > 0.5 ? '#9fb7dd' : '#000000', 1); } c.globalAlpha = 1;
  [[70, 70], [W - 70, 70], [70, H - 70], [W - 70, H - 70], [W / 2, 70], [W / 2, H - 50]].forEach(([x, y], i) => { ring58(c, x, y, 22, '#6d7f9c'); line(c, [[x - 12, y - 6 + i], [x + 12, y + 6 - i]], '#121826', 5); });
  c.save(); c.translate(10, 26); c.filter = 'blur(16px)'; c.globalAlpha = 0.7; P().forEach((p) => { c.fillStyle = '#000'; c.fill(p, 'evenodd'); c.lineWidth = 18; c.stroke(p); }); c.restore(); grain(c, 0.05); vig(c, 0.5); });
