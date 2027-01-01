import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** semut robot membina jambatan dengan badan; semut berjalan, jambatan melentur. Teknik: papercut. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f8e8b0', '#f0b878')); drop(c, 0.18, 26, 0, 8, '#6a3a10'); circ(c, 960, 360, 210, '#fff4d0'); for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) { const r = mulberry32(l * 11 + i), x = i * 240 + r() * 90 - 60, k = ['#d8cf7a', '#a8bf5a', '#7ba648'][l], h = 560 - l * 110 + r() * 170; path(c, `M${x - 20} ${H + 10} Q${x - 60} ${H - h * 0.6} ${x + 60 + r() * 120} ${H - h} Q${x + 60} ${H - h * 0.5} ${x + 40} ${H + 10}Z`, k); } undrop(c); };
const ant = (c: any, x: number, y: number, a: number, s: number, ph: number, k: string, t: number, load?: string) => at(c, x, y, a, s, () => { for (let i = 0; i < 3; i++) for (const q of [0, 0.5]) { const w = 13 * Math.sin(TAU * (t * 16 + ph + q + i * 0.33)), X = -16 + i * 16; line(c, [[X, -14], [X - 12 + i * 12 + w * 0.4, -24], [X - 20 + i * 20 + w, 2]], q ? mix(k, '#000000', 0.35) : k, 4); } ell(c, -36, -17, 23, 15, -0.14, k); ell(c, -5, -16, 15, 10, 0, k); circ(c, 20, -20, 13, k); ell(c, -40, -22, 11, 5, -0.2, '#ff8a3a'); circ(c, 25, -23, 4, '#fff6d0'); path(c, `M26 -31 q10 -18 24 ${-14 + 4 * Math.sin(TAU * (t * 8 + ph))} M20 -32 q2 -20 14 -26`, null, k, 3); if (load) path(c, 'M-44 -34 Q-20 -84 26 -62 Q10 -34 -44 -34Z', load); });
const DR = (c: any, t: number) => {
  const sg = (x: number) => 560 + 118 * Math.sin(clamp((x - 560) / 800) * Math.PI) + 7 * wave(t, 2, x / 1600) * Math.sin(clamp((x - 560) / 800) * Math.PI), K = '#2a2018'; drop(c, 0.35, 20, 4, 10, '#3a2408'); path(c, 'M-20 520 Q300 470 600 560 Q520 620 420 640 Q200 690 -20 660Z', '#4f8f3f'); path(c, `M${W + 20} 500 Q1640 470 1320 560 Q1420 630 1520 650 Q1740 690 ${W + 20} 650Z`, '#4f8f3f'); undrop(c); path(c, 'M-20 590 Q300 560 590 562', null, '#8fc06a', 7); path(c, `M${W + 20} 570 Q1640 556 1330 562`, null, '#8fc06a', 7); for (let i = 0; i < 6; i++) { path(c, `M${60 + i * 90} ${574 - i * 2} q30 30 70 46`, null, al('#8fc06a', 0.7), 4); path(c, `M${1860 - i * 90} ${568 - i * 1} q-30 30 -70 46`, null, al('#8fc06a', 0.7), 4); }
  // semut jambatan: saling berpaut, dua lapis
  for (let l = 1; l >= 0; l--) for (let i = 0; i < 17; i++) { const x = 572 + i * 48.5 + l * 24, y = sg(x) + 20 + l * 24, a = Math.atan2(sg(x + 20) - sg(x - 20), 40); at(c, x, y, a, 1, () => { const d = i % 2 ? 1 : -1; for (const q of [-1, 1]) line(c, [[q * 8, 0], [q * 24, 13 + 3 * wave(t, 4, i * 0.2)], [q * 38, 2]], K, 5); for (const q of [-1, 1]) line(c, [[q * 6, 0], [q * 22, -12], [q * 34, -2]], K, 4); ell(c, -d * 17, 0, 14, 10, 0, '#3a2c20'); ell(c, 0, 0, 10, 7, 0, '#3a2c20'); circ(c, d * 14, -2, 9, '#3a2c20'); circ(c, d * 17, -4, 2.6, mix('#ff8a3a', '#fff6c0', pulse(t * 2, i / 17, 0.14))); }); }
  for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), x = -90 + u * (W + 180), y = x < 600 ? lerp(562, 560, x / 600) + 14 * Math.sin(x * 0.005) * 0 - 6 : x > 1320 ? 556 : sg(x) - 2, y2 = (X: number) => (X < 600 || X > 1320 ? 558 : sg(X)), a = Math.atan2(y2(x + 16) - y2(x - 16), 32); ant(c, x, y, a, 1.35, i * 0.3, K, t, i % 2 ? ['#e8703a', '#8fc05a', '#f0b43a', '#d8503a'][(i >> 1) % 4] : undefined); }
  for (let i = 0; i < 10; i++) { const r = mulberry32(i + 7), u = fr(t + r()); at(c, 300 + r() * 1300 + 50 * Math.sin(u * 8 + i), -40 + u * 1180, u * 7, 0.8, () => path(c, 'M0 -18 Q18 0 0 20 Q-18 0 0 -18Z', al(i % 2 ? '#e8a03a' : '#a8bf5a', 0.85))); }
};
export const Z0551AntBridge: React.FC = () => <Scene bg={BG} draw={DR} />;
