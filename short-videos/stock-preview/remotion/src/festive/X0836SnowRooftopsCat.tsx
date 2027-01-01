// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };

const BL = '#234a8c', OR = '#f47a45', PP = '#f7f0e2';

const draw = (c, t) => {
re(c, 0, 0, W, H, PP); ci(c, 1380, 340, 180, OR);
st(c, 'ht', (g) => { for (let y = 0; y < 54; y++) for (let x = 0; x < 128; x++) { const r = 6.4 * (1 - y / 46); if (r > 0.5) ci(g, x * 15 + (y % 2) * 7.5, y * 13, r, 'rgba(35,74,140,.34)'); } });
const layer = (sp, y, n, hgt, f, snow, win) => { const w = W / n; for (let i = -1; i <= n + 5; i++) { const id = (i + 4) % 4; { const X = i * w - t * 4 * w; const h = hgt * (0.7 + 0.5 * hs(id, n)), yy = y - h; re(c, X + 6, yy, w - 12, 1080 - yy, f); roof(c, X + w / 2, yy + 8, w * 1.24, w * 0.3, w * 0.1, 0.5, f, PP, 4); roof(c, X + w / 2, yy - w * 0.03, w * 1.16, w * 0.24, w * 0.1, 0.5, snow); rr(c, X + w * 0.2, yy - w * 0.31, w * 0.6, w * 0.06, w * 0.03, '#fffdf7'); if (win) { for (let q = 0; q < 2; q++) { const wx = X + w * (0.2 + q * 0.36), on = hs(id, q) > 0.4; rr(c, wx, yy + w * 0.16, w * 0.22, w * 0.24, 3, on ? OR : '#17356a'); ln(c, wx + w * 0.11, yy + w * 0.16, wx + w * 0.11, yy + w * 0.4, f, 5); ln(c, wx, yy + w * 0.28, wx + w * 0.22, yy + w * 0.28, f, 5); } } if (id % 3 === 1) { const cx = X + w * 0.72, cy = yy - w * 0.3; re(c, cx - 12, cy - 44, 24, 70, f); rr(c, cx - 17, cy - 52, 34, 13, 6, '#fffdf7'); for (let q = 0; q < 6; q++) { const k = fr(q / 6 + t * 2); op(c, 0.7 * Math.sin(k * Math.PI), () => ci(c, cx + k * 70 + 12 * Math.sin(k * 8), cy - 60 - k * 150, 9 + 26 * k, win ? '#fffdf7' : 'rgba(255,253,247,.8)')); } } } } };
layer(3, 700, 12, 150, '#9db4d6', '#fffdf7', 0); layer(4, 830, 8, 170, '#5f83ba', '#fffdf7', 1);
const rt = fr(t * 2) * 960; for (const X of [-960, 0, 960, 1920]) { const x = X - rt; }
re(c, 0, 880, W, 200, BL); for (let i = -2; i < 52; i++) { const x = i * 40 - fr(t * 2 * 24) * 40; pl(c, [[x + 14, 890], [x + 26, 890], [x + 8, 1080], [x - 12, 1080]], '#3c66ab'); } rr(c, -20, 846, W + 40, 50, 24, BL); { const p = []; for (let x = -20; x <= W + 20; x += 20) { const u = ((x + rt) / 960) * TAU; p.push([x, 842 + 7 * Math.sin(u * 3) + 5 * Math.sin(u * 5 + 1)]); } pl(c, [...p, [W + 20, 868], ...p.map(([x, y]) => [x, 872 + 7 * Math.sin(((x + rt) / 960) * TAU * 7)]).reverse()], '#fffdf7'); }
for (let i = 0; i < 9; i++) { const k = i / 9, x = 690 - k * 700, ph = Math.floor(t * 12) * 0; const xx = 720 - ((i * 80 + fr(t * 24) * 80)); el(c, xx, 846 + (i % 2) * 5, 11, 4.4, 0, '#b9c9e2'); }
const g0 = TAU * 6 * t, leg = (x, y, p, f) => { const a = 0.5 * Math.sin(g0 + p), l = Math.max(0, Math.cos(g0 + p)) * 15, kx = x + Math.sin(a) * 34, ky = y + 40, fx = kx + Math.sin(a * 1.1 - 0.15) * 38, fy = 838 - l; cu(c, [[x, y], [kx + 5, ky], [fx, fy]], null, f, 20); el(c, fx + 7, fy, 15, 8, 0, f); };
tr(c, 60, 4 + 3 * Math.sin(g0 * 2), 0, 1, 1, () => { leg(735, 765, Math.PI, '#c65a2a'); leg(885, 765, 0, '#c65a2a'); cu(c, [[720, 740], [650, 730], [620, 660 + 22 * wave(t, 2)], [650, 600 + 30 * wave(t, 2, 0.1)], [630, 560 + 34 * wave(t, 2, 0.2)]], null, OR, 21); c.beginPath(); c.moveTo(706, 772); c.bezierCurveTo(690, 700, 760, 690, 810, 700); c.bezierCurveTo(860, 706, 890, 690, 920, 690); c.bezierCurveTo(950, 720, 930, 780, 890, 786); c.bezierCurveTo(820, 800, 740, 800, 706, 772); fs(c, OR); for (let i = 0; i < 4; i++) cu(c, [[752 + i * 30, 698 + (i % 2) * 2], [758 + i * 30, 718], [752 + i * 30, 738]], null, BL, 8); leg(722, 768, 0.2, OR); leg(898, 768, Math.PI + 0.2, OR); el(c, 952, 672, 50, 43, 0.05, OR); pl(c, [[914, 648], [920, 596], [950, 634]], OR); pl(c, [[960, 632], [988, 596], [994, 650]], OR); pl(c, [[922, 638], [925, 614], [940, 634]], PP); el(c, 980, 688, 20, 14, 0, PP); const bl = pulse(t, 0.3, 0.012); el(c, 970, 668, 6, 8 * (1 - bl) + 1, 0, BL); ci(c, 994, 682, 5, BL); ln(c, 984, 690, 1020, 684, BL, 2.4); ln(c, 984, 694, 1020, 698, BL, 2.4); rr(c, 912, 706, 48, 12, 6, BL); ci(c, 944, 722, 9, PP); });
for (let i = 0; i < 90; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), x = fr(hs(i, 2) - t * 1 + 0.02 * wave(t, 2, hs(i, 3))) * (W + 40) - 20; ci(c, x, q * 1120 - 20, 3 + 4 * hs(i, 4), '#fffdf7'); }
};

/** Kucing berjalan di rabung bumbung bersalji, kota lama bergerak di belakang. */
export const X0836SnowRooftopsCat: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
