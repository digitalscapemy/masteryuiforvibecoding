// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
const d = 0.5 - 0.5 * Math.cos(TAU * t), by = 380 + d * 330, turn = d * TAU * 3;
st(c, 'bg', (g) => { re(g, 0, 0, W, 700, lg(g, 0, 0, W, 700, '#f6e9d3', '#eed9ba')); re(g, 0, 700, W, 380, lg(g, 0, 700, 0, 1080, '#d9bd94', '#c4a378')); re(g, 0, 660, W, 44, '#b28d66'); for (let i = 0; i < 70; i++) { const y = 712 + (i % 9) * 46, x = ((i * 217) % 2100) - 90 + (i % 2) * 60; rr(g, x, y, 190 + 60 * hs(i, 1), 38, 10, i % 2 ? 'rgba(255,240,210,.22)' : 'rgba(120,80,45,.1)'); } spk(g, 8000, 5, '#8a6238', 0.16, 2.2); });
c.save(); c.fillStyle = 'rgba(120,76,48,.17)'; for (let i = 0; i < 80; i++) { const b = Math.floor(i / 16), x = 1180 + b * 120 + (i % 16) * 34, y = 60 + b * 105 + (i % 16) * 16, s = wave(t, 1, hs(b, 3) * 0.4) * 20; tr(c, x + s + 40 * hs(i, 1), y + s * 0.5 + 60 * hs(i, 2), 0.5 + hs(i, 3) * 2.4 + s * 0.012, 1, 1, () => { c.beginPath(); c.ellipse(0, 0, 46, 15, 0, 0, TAU); c.fill(); }); } c.restore();
pl(c, [[640, 900], [1180, 860], [1660, 1010], [1120, 1060]], 'rgba(110,66,40,.28)');
el(c, 760, 790, 262, 66, 0, '#8d7a68'); el(c, 760, 790, 210, 48, 0, '#2c1f1b');
const bucket = () => { ln(c, 760, 300, 760, by, '#9c7a4d', 9); c.lineWidth = 6; c.strokeStyle = '#5a4030'; c.beginPath(); c.arc(760, by + 62, 62, Math.PI, 0); c.stroke(); pl(c, [[690, by + 60], [830, by + 60], [814, by + 178], [706, by + 178]], lg(c, 690, 0, 830, 0, '#c08850', '#e0ad72', '#8a5930')); for (const q of [0.22, 0.78]) { const y = by + 60 + q * 118; ln(c, 693 + q * 13, y, 827 - q * 13, y, '#5d4334', 9); } for (let i = 1; i < 6; i++) ln(c, 690 + i * 23, by + 64, 706 + i * 18, by + 176, 'rgba(90,50,25,.4)', 2); el(c, 760, by + 60, 70, 17, 0, '#6d4527'); el(c, 760, by + 63, 62, 13, 0, '#7cc0cf'); el(c, 745 + 8 * wave(t, 3), by + 61, 30, 4, 0, 'rgba(255,255,255,.65)'); };
cp(c, () => { c.rect(0, 0, W, 790); c.ellipse(760, 790, 210, 48, 0, 0, Math.PI); }, bucket);
for (let i = 0; i < 7; i++) { const q = fr(i / 7 + t * 5); op(c, (1 - d) * 0.9, () => el(c, 712 + i * 15, by + 185 + q * 200, 4, 8, 0, by + 185 + q * 200 < 800 ? '#8fd0dc' : 'rgba(0,0,0,0)')); }
st(c, 'well', (g) => { g.beginPath(); g.moveTo(498, 790); g.ellipse(760, 790, 262, 66, 0, Math.PI, 0, true); g.lineTo(1006, 985); g.ellipse(760, 985, 246, 64, 0, 0, Math.PI); g.closePath(); g.fillStyle = lg(g, 498, 0, 1022, 0, '#e9dcc4', '#cdb898', '#8d775f'); g.fill(); g.save(); g.clip(); for (let j = 0; j < 4; j++) for (let i = -5; i < 6; i++) { const a = (i + (j % 2) * 0.5) * 0.33, x = 760 + Math.sin(a) * 262, y = 850 + j * 52 + 62 * Math.cos(a) - 42; ln(g, x, y - 24, x, y + 26, 'rgba(80,55,40,.42)', 4); } for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(760, 785 + j * 52, 262, 64, 0, 0, Math.PI); g.strokeStyle = 'rgba(80,55,40,.42)'; g.lineWidth = 4; g.stroke(); } g.restore(); g.beginPath(); g.ellipse(760, 790, 236, 57, 0, 0, TAU); g.strokeStyle = '#f5ebd8'; g.lineWidth = 48; g.save(); g.beginPath(); g.ellipse(760, 790, 262, 66, 0, 0, TAU); g.ellipse(760, 790, 210, 48, 0, 0, TAU, true); g.fillStyle = lg(g, 498, 720, 1022, 860, '#fff6e4', '#dfcdae'); g.fill(); g.restore();
  for (const x of [455, 1065]) { pl(g, [[x - 20, 925], [x - 15, 210], [x + 15, 210], [x + 20, 925]], lg(g, x - 20, 0, x + 20, 0, '#a86f43', '#6b4229')); } re(g, 400, 205, 720, 30, '#7d4f31'); roof(g, 760, 205, 860, 120, 46, 0.62, '#59656a'); roof(g, 760, 190, 820, 96, 42, 0.64, '#7b8a8e'); for (let i = -7; i <= 7; i++) ln(g, 760 + i * 34, 100, 760 + i * 52, 188, '#4d595e', 5); });
rr(c, 440, 272, 640, 56, 26, lg(c, 0, 272, 0, 328, '#d69a5f', '#8a5730')); for (let i = 0; i < 9; i++) ln(c, 700 + i * 15, 272, 704 + i * 15, 328, '#9c7a4d', 9);
for (let i = 0; i < 5; i++) { const q = fr(i / 5 + turn / TAU); if (q < 0.5) ln(c, 470, 300 - 27 * Math.cos(q * TAU), 660, 300 - 27 * Math.cos(q * TAU), 'rgba(70,35,15,.4)', 3); }
ci(c, 1096, 300, 22, '#5a3a26'); ln(c, 1096, 300, 1096 + 14, 300 - 92 * Math.cos(turn), '#6b4229', 17); ln(c, 1110, 300 - 92 * Math.cos(turn), 1168, 300 - 92 * Math.cos(turn), '#c98b55', 20);
};

/** Timba di perigi batu lama turun dan naik, bayang dahan bergerak. */
export const X0810StoneWellCourt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
