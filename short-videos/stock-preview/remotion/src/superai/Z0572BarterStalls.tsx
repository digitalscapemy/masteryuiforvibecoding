import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gerai robot bertukar barang di pasar; barang melompat antara gerai. Teknik: kertas kraf. */
const KF = '#c89a64', KD = '#8a5f34', KL = '#e0bc88', RE = '#c8382f', TL_ = '#1f8a86';
const BG = (c: any) => { fill(c, '#d8b07a'); const r = mulberry32(3); for (let i = 0; i < 1500; i++) { const x = r() * W, y = r() * H, l = 5 + r() * 22, a = r() * 3; line(c, [[x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l]], al(r() > 0.5 ? '#9a6f40' : '#f0d4a4', 0.35), 1.6); } for (let i = 0; i < 24; i++) line(c, [[0, i * 46], [W, i * 46]], al('#b88a54', 0.25), 7); rr(c, 0, 850, W, 240, 0, '#b0824c'); for (let i = 0; i < 90; i++) { const x = r() * W, y = 870 + r() * 200; rr(c, x, y, 40 + r() * 40, 16, 7, al('#8a5f34', 0.25)); } path(c, 'M0 146 Q480 252 960 146 Q1440 252 1920 146', null, KD, 5); for (let i = 0; i < 25; i++) { const x = 20 + i * 78, y = 150 + 50 * Math.abs(Math.sin((x / 960) * Math.PI)); poly(c, [[x, y - 2], [x + 52, y - 2], [x + 26, y + 54]], [RE, TL_, '#f4e4c4'][i % 3]); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .09);
  const X = [360, 960, 1560], K = [RE, TL_, RE], GD_ = ['apple', 'gear', 'fish', 'pot', 'star', 'loaf'], item = (x: number, y: number, k: number, r: number, s: number) => at(c, x, y, r, s, () => { drop(c, 0.3, 10, 4, 7, '#4a2c10'); if (k === 0) { circ(c, -11, 4, 27, RE); circ(c, 11, 4, 27, RE); undrop(c); path(c, 'M0 -16 q2 -22 14 -28', null, KD, 6); ell(c, 20, -32, 15, 7, -0.5, '#6a9a4a'); } else if (k === 1) { poly(c, gear(0, 0, 8, 36, 11), TL_); undrop(c); circ(c, 0, 0, 12, KL); } else if (k === 2) { path(c, 'M40 0 Q10 -32 -22 -4 L-46 -22 L-40 0 L-46 22 L-22 4 Q10 32 40 0Z', '#f4e4c4'); undrop(c); circ(c, 20, -5, 4.5, KD); path(c, 'M4 -13 q-9 13 0 26', null, TL_, 4); } else if (k === 3) { path(c, 'M-26 -26 L26 -26 L18 30 L-18 30Z', KD); undrop(c); rr(c, -31, -33, 62, 15, 5, RE); circ(c, 0, -46, 17, '#6a9a4a'); circ(c, -14, -40, 12, '#7ab05a'); circ(c, 14, -40, 12, '#7ab05a'); } else if (k === 4) { poly(c, star(0, 0, 5, 38, 17), '#f0b43a'); undrop(c); } else { ell(c, 0, 4, 40, 25, 0, '#b8743a'); undrop(c); for (let i = 0; i < 3; i++) path(c, `M${-20 + i * 18} -12 q7 11 0 24`, null, KL, 5); } });
  // 6 langkah: barang di gerai i dipindah (i+1)%3 secara lompatan; 6 barang, 2 setiap gerai
  const q = t * 6, n = Math.floor(q), e = q - n, B = X.map((x, i) => 9 * Math.abs(wave(t, 6, i / 3)));
  X.forEach((x, i) => { const y = B[i]; drop(c, 0.35, 20, 5, 12, '#4a2c10'); for (const s of [-1, 1]) rr(c, x + s * 205 - 11, 380, 22, 490, 3, KD); undrop(c); drop(c, 0.3, 14, 3, 8, '#4a2c10'); rr(c, x - 88, 560 + y, 176, 170, 26, KL); rr(c, x - 64, 436 + y, 128, 104, 24, KF); undrop(c); rr(c, x - 48, 458 + y, 96, 52, 20, '#4a3018'); const lk = 9 * Math.cos(e * TAU); for (const s of [-1, 1]) circ(c, x + s * 20 + lk * 0.7, 484 + y, 10, '#fff0c8'); line(c, [[x, 436 + y], [x, 408 + y]], KD, 6); circ(c, x, 402 + y, 11, K[i]); rr(c, x - 34, 596 + y, 68, 44, 9, K[i]); for (let m = 0; m < 3; m++) circ(c, x - 18 + m * 18, 618 + y, 6.5, mix('#f4e4c4', KD, m === n % 3 ? 0 : 0.5)); const th = ss(0.05, 0.25, e) * (1 - ss(0.35, 0.6, e)), ct_ = ss(0.55, 0.82, e) * (1 - ss(0.86, 1, e)); for (const s of [-1, 1]) { const h = s > 0 ? th : ct_; const ey = 604 + y, hx_ = x + s * (134 + 20 * h), hy = 700 - 200 * h + y; path(c, `M${x + s * 84} ${ey} Q${x + s * 142} ${ey + 20 - 60 * h} ${hx_} ${hy}`, null, KD, 19); circ(c, hx_, hy, 18, K[i]); } });
  const slot = (g: number, s: number) => [X[g] + (s ? 74 : -74), 702]; const fly: any[] = [], stay: any[] = []; for (let m = 0; m < 6; m++) { const s0 = m % 2, g0 = (m >> 1), g = (((g0 + (s0 ? 0 : 0) + Math.floor((n + (s0 ? 0 : 1)) / 2)) % 3) + 3) % 3, mv = (n + s0) % 2 === 0 ? 0 : 1; const mine = s0 ? (n % 2 === 0 ? 1 : 0) : (n % 2 === 1 ? 1 : 0); void mv; const gg = s0 ? (g0 + Math.floor((n + 1) / 2)) % 3 : (g0 + Math.floor(n / 2)) % 3; void g; if (mine) { const a = slot(gg, s0), b = slot((gg + 1) % 3, s0), u = ss(0.16, 0.86, e), wrap = gg === 2; fly.push([a, b, u, m, wrap]); } else stay.push([slot(gg, s0), m]); } stay.forEach(([p, m]) => item(p[0], p[1] + 2 * wave(t, 6), m, 0, 1.15));
  X.forEach((x, i) => { drop(c, 0.35, 18, 4, 9, '#4a2c10'); rr(c, x - 236, 748, 472, 120, 6, KF); undrop(c); rr(c, x - 236, 738, 472, 24, 5, KL); for (let m = 0; m < 6; m++) line(c, [[x - 200 + m * 80, 772], [x - 200 + m * 80, 862]], al(KD, 0.5), 5); drop(c, 0.35, 16, 3, 10, '#4a2c10'); for (let m = 0; m < 8; m++) { const ax = x - 260 + m * 65, sw = 5 * wave(t, 2, m * 0.1 + i * 0.2); path(c, `M${ax + 14} 282 L${ax + 65 - (m === 7 ? 14 : 0)} 282 L${ax + 65} ${384 + sw} a32.5 30 0 0 1 -65 0Z`, m % 2 ? '#f4e4c4' : K[i]); } undrop(c); rr(c, x - 250, 268, 500, 26, 7, KD); });
  fly.forEach(([a, b, u, m, w]) => { const x = lerp(a[0], b[0], u), h = w ? 480 : 380, y = lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h; item(x, y, m, u * TAU * (w ? -1 : 1), 1.15 + 0.25 * Math.sin(u * Math.PI)); for (let i = 1; i < 6; i++) { const v = u - i * 0.045; if (v > 0) circ(c, lerp(a[0], b[0], v), lerp(a[1], b[1], v) - Math.sin(v * Math.PI) * h, 9 - i * 1.3, al('#fff6e0', 0.75 * Math.sin(u * Math.PI))); } });
};
export const Z0572BarterStalls: React.FC = () => <Scene bg={BG} draw={DR} />;
