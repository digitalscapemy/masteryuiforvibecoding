// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 420, 1300, '#22406e', '#122448', '#070f24')); ci(g, 1420, 300, 130, null, 'rgba(215,225,245,.5)', 4); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; spi(g, 1420 + Math.cos(a) * 92, 300 + Math.sin(a) * 92, 24, 1.5, i % 2 ? 1 : -1, 'rgba(215,225,245,.45)', 3, a); } for (let i = 0; i < 160; i++) ci(g, hs(i, 1) * W, hs(i, 2) * 620, 0.8 + 1.6 * hs(i, 3) ** 2, 'rgba(225,235,255,.55)'); });
const S1 = '#f2f6fc', S2 = '#8fa0bc', wr = (p, w = 4) => { cu(c, p.map(([x, y]) => [x + 2, y + 3]), null, 'rgba(3,8,22,.6)', w + 1); cu(c, p, null, S2, w); cu(c, p.map(([x, y]) => [x - 0.6, y - 1]), null, S1, w * 0.45); }, sw = (x, y, r, tn, d, w, a = 0) => { spi(c, x + 2, y + 3, r, tn, d, 'rgba(3,8,22,.6)', w + 1, a); spi(c, x, y, r, tn, d, S2, w, a); spi(c, x - 0.6, y - 1, r, tn, d, S1, w * 0.45, a); };
const waves = (y, n, sp, am, r) => { const L = W / n; for (let i = -2; i < n + 3; i++) { const x = (i + fr(t * sp)) * L, yy = y + am * wave(t, 1, ((i + fr(t * sp)) / n) * 2 + y); wr([[x - L * 0.5, yy + r * 0.9], [x - L * 0.3, yy + r * 0.3], [x - L * 0.05, yy - r * 0.6], [x + L * 0.2, yy - r * 0.6]], 5); sw(x + L * 0.1, yy - r * 0.05, r * 0.66, 2, 1, 4.5, -1.6); wr([[x + L * 0.2, yy - r * 0.6], [x + L * 0.42, yy + r * 0.1], [x + L * 0.5, yy + r * 0.9]], 5); for (let q = 1; q < 3; q++) wr([[x - L * 0.5, yy + r * (0.9 + q * 0.3)], [x, yy + r * (0.35 + q * 0.34)], [x + L * 0.5, yy + r * (0.9 + q * 0.3)]], 3); } };
waves(790, 9, 1, 8, 66); const by = 10 * wave(t, 2), ro = 0.026 * wave(t, 2, 0.15); tr(c, 900, 690 + by, ro, 1, 1, () => {
  const hull = [[-470, -40], [-380, 70], [-200, 120], [150, 122], [340, 80], [430, -60]], deck = [[-470, -40], [-300, 10], [0, 26], [260, 6], [430, -60]]; c.beginPath(); c.moveTo(-470, -40); c.bezierCurveTo(-380, 110, -200, 124, 0, 124); c.bezierCurveTo(250, 124, 360, 90, 430, -60); c.quadraticCurveTo(0, 90, -470, -40); c.fillStyle = 'rgba(150,170,205,.13)'; c.fill(); wr([[-470, -40], [-400, 60], [-240, 118], [0, 124], [240, 116], [370, 50], [430, -60]], 8); wr(deck, 8); wr(deck.map(([x, y]) => [x * 0.95, y + 15]), 4); for (let i = 0; i < 17; i++) { const x = -350 + i * 43, u = (x + 20) / 450, y = 66 - 32 * u * u, r = 22 - 9 * Math.abs(u); sw(x, y, r, 1.7, i % 2 ? 1 : -1, 3.6, i % 2 ? 1.5 : -1.5); ci(c, x + 21, y + 26, 4, S1); ci(c, x + 21, y - 22, 4, S1); }
  for (let i = 0; i < 23; i++) { const x = -430 + i * 38, y = -2 + 22 * (1 - ((x + 20) / 450) ** 2) - 14; ci(c, x, y, 5.5, rg(c, x - 1.5, y - 2, 7, '#fff', S2)); }
  wr([[430, -60], [480, -150], [450, -230], [520, -290]], 16); wr([[452, -70], [505, -150], [480, -226], [540, -270]], 4); wr([[520, -300], [590, -310], [640, -276], [596, -262], [650, -246], [560, -232], [512, -250]], 8); ci(c, 566, -284, 9, S1); sw(600, -292, 15, 1.4, 1, 3.5); for (let i = 0; i < 3; i++) wr([[520, -300 + i * 6], [470, -340 - i * 14], [430 - i * 14, -330 - i * 24]], 5); for (const s of [0, 1]) { const q = []; for (let i = 0; i <= 10; i++) q.push([640 + i * 13, -270 + s * 16 + 14 * Math.sin(i * 0.8 - TAU * 2 * t + s) * (i / 10)]); wr(q, 3.4); } for (let i = 0; i < 7; i++) sw(468 + (i % 2) * 14, -90 - i * 26, 12, 1.5, i % 2 ? 1 : -1, 3); wr([[-470, -40], [-540, -130], [-500, -230], [-570, -280]], 11); for (let i = 0; i < 4; i++) sw(-560 - (i % 2) * 34, -270 + i * 30, 26, 1.7, i % 2 ? 1 : -1, 4, 2);
  const pv = (x, w, y0, h) => { for (const d of [-1, -0.33, 0.33, 1]) wr([[x + d * w, y0], [x + d * w, y0 - h / 2], [x + d * w, y0 - h]], 5); for (let i = 0; i < 6; i++) { const a = x - w + (i + 0.5) * (w / 3); sw(a, y0 - 20, 12, 1.5, i % 2 ? 1 : -1, 3); } wr([[x - w, y0 - 38], [x, y0 - 38], [x + w, y0 - 38]], 3.5); for (const m of [0, 1]) { const e = w * 1.5 - m * w * 0.4; wr([[x - e, y0 - h - 12 - m * 20], [x - e * 0.6, y0 - h - 16 - m * 20], [x - w * 0.3, y0 - h - 62], [x, y0 - h - 78], [x + w * 0.3, y0 - h - 62], [x + e * 0.6, y0 - h - 16 - m * 20], [x + e, y0 - h - 12 - m * 20]], m ? 4 : 7); } for (let i = -3; i < 4; i++) wr([[x + i * w * 0.1, y0 - h - 66], [x + i * w * 0.25, y0 - h - 34], [x + i * w * 0.4, y0 - h - 8]], 2.6); for (const s of [-1, 1]) { ci(c, x + s * w * 1.5, y0 - h - 2 + 3 * wave(t, 4, x * 0.01), 6, S1); } }; pv(-60, 130, 12, 130); pv(-60, 84, -190 + 0, 84); ci(c, -60, -368, 13, rg(c, -64, -373, 16, '#fff', S2)); for (const [x, h] of [[200, 250], [-300, 220]]) { wr([[x, 0], [x, -h / 2], [x, -h]], 5); const f0 = [], f1 = []; for (let i = 0; i <= 10; i++) { const k = i / 10, y = 14 * k * Math.sin(k * 6 - TAU * (3 * t) + x); f0.push([x - k * 120, -h + 6 + y]); f1.push([x - k * 120, -h + 66 + y - k * 10]); } pl(c, [...f0, ...[...f1].reverse()], 'rgba(200,215,240,.16)'); wr(f0, 4); wr(f1, 4); wr([f0[10], [(f0[10][0] + f1[10][0]) / 2 + 20, (f0[10][1] + f1[10][1]) / 2], f1[10]], 4); for (let i = 2; i < 10; i += 3) sw((f0[i][0] + f1[i][0]) / 2, (f0[i][1] + f1[i][1]) / 2, 15, 1.5, 1, 3); } });
waves(905, 7, 2, 10, 84); for (let i = 0; i < 20; i++) { const a = pulse(t, hs(i, 11), 0.02); if (a > 0.05) { const x = 400 + 1100 * hs(i, 12), y = 380 + 560 * hs(i, 13); op(c, a, () => { ln(c, x - 24 * a, y, x + 24 * a, y, '#fff', 2.5); ln(c, x, y - 24 * a, x, y + 24 * a, '#fff', 2.5); ci(c, x, y, 4, '#fff'); }); } }
};

/** Perahu naga perak dawai halus belayar atas ombak dawai. */
export const X0899SilverFiligreeBoat: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
