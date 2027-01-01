import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** menara lingkaran bahasa dengan tingkat berwarna; bola cahaya mendaki lingkaran. Teknik: low-poly. */
const LV = 9, S = 16, COL = ['#c4512f', '#e08a4a', '#f2d3a0', '#3fb5ae', '#257f8c'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#7fd0cc', [0.55, '#f6e3bd'], '#e9b683')); const r = mulberry32(3); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const x = i * 250 - 60 + r() * 90, h = 120 + r() * 170 - k * 40, y = 850 + k * 50; poly(c, [[x - 200, y], [x - 20, y - h], [x + 30, y]], k ? '#d99a6a' : '#e4b184'); poly(c, [[x - 20, y - h], [x + 210, y], [x + 30, y]], k ? '#b9744c' : '#cd8f68'); } poly(c, [[0, 860], [W, 830], [W, H], [0, H]], '#e3b078'); poly(c, [[0, 960], [900, 850], [W, 1000], [W, H], [0, H]], '#d2975f'); sh(c, 1230, 950, 560, 90, 0.4, '#5a2a14'); };
const DR = (c: any, t: number) => {
  const cx = 1230, rot = t * TAU, F: any[] = [], R = (v: number) => 400 - v * 300, Y = (v: number) => 930 - v * 780, P = (a: number, v: number, q = 1) => [cx + Math.cos(a) * R(v) * q, Y(v) + Math.sin(a) * R(v) * q * 0.26];
  for (let l = 0; l < LV; l++) { for (let s = 0; s < S; s++) { const a = (s / S) * TAU + rot, b = a + TAU / S, v0 = (l + s / S) / (LV + 1), v1 = (l + 1 + s / S) / (LV + 1), w0 = (l + (s + 1) / S) / (LV + 1), w1 = (l + 1 + (s + 1) / S) / (LV + 1), m = (a + b) / 2, sn = Math.sin(m); if (sn < -0.12) continue; F.push([l * 100 + sn, () => { const L = clamp(0.5 - 0.5 * Math.cos(m - 0.4)), k = COL[(l + (s >> 2)) % 5]; poly(c, [P(a, v0), P(b, w0), P(b, w1, 0.93), P(a, v1, 0.93)], mix(mix(k, '#ffffff', 0.18), '#5a2238', L * 0.62)); poly(c, [P(a, v0), P(b, w1, 0.93), P(a, v1, 0.93)], al('#ffffff', 0.07)); poly(c, [P(a, v1, 0.93), P(b, w1, 0.93), P(b, w1, 1.07), P(a, v1, 1.07)], mix('#fbeccb', '#a5683f', L)); if (s % 2 === 0) { const q = (u: number, v: number) => { const e = lerp(a, b, u), vv = lerp(lerp(v0, w0, u), lerp(v1, w1, u), v); return P(e, vv, lerp(1, 0.93, v)); }; poly(c, [q(0.3, 0.12), q(0.7, 0.12), q(0.7, 0.55), q(0.5, 0.75), q(0.3, 0.55)], mix('#5a2238', '#ffe08a', 0.3 + 0.7 * pulse(t, fr(l / LV + s / 32), 0.16))); } }]); } }
  poly(c, [[cx - 128, Y(0.84)], [cx + 128, Y(0.84)], [cx + 74, Y(0.95)], [cx - 74, Y(0.95)]], lin(c, cx - 128, 0, cx + 128, 0, '#7a5a5c', '#f2d3a0'));
  F.sort((a, b) => a[0] - b[0]).forEach((f) => f[1]());
  const tp = Y(0.95); poly(c, [[cx - 78, tp + 8], [cx + 78, tp + 8], [cx, tp - 130]], '#257f8c'); poly(c, [[cx + 10, tp + 8], [cx + 78, tp + 8], [cx, tp - 130]], '#1a5c6c'); glow(c, cx, tp - 140, 120, '#fff0b0', 0.9); circ(c, cx, tp - 140, 13, '#fff6d8');
  for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), v = u * 0.96, a = u * LV * TAU * 0.999 + rot; if (Math.sin(a) > -0.05) { const p = P(a, v, 1.05), q = Math.min(1, u * 15, (1 - u) * 15); glow(c, p[0], p[1] - 14, 52 * q, '#fff3b8', 0.95); circ(c, p[0], p[1] - 14, 11 * q, '#ffffff'); } }
  for (let i = 0; i < 4; i++) { const u = fr(t + i * 0.25); at(c, -200 + u * 2300, 190 + i * 62, 0, 0.5 + i * 0.14, () => { poly(c, [[-120, 20], [-60, -26], [10, -8], [50, -44], [110, -10], [150, 20]], al('#ffffff', 0.85)); poly(c, [[-120, 20], [10, -8], [150, 20]], al('#d8efe9', 0.9)); }); }
};
export const Z0410SpiralTower: React.FC = () => <Scene bg={BG} draw={DR} />;
