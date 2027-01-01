import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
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
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** hidung elektronik menghidu bunga ros; pita bau mengalir ke sensor. Teknik: botani vintaj. */
const IN = '#4a3a2a';
const BG = (c: any) => { fill(c, '#f7eed9'); grain(c, 14000, '#a8875a', 0.17, 2); rr(c, 46, 46, W - 92, H - 92, 2, null, al(IN, 0.5), 3); rr(c, 60, 60, W - 120, H - 120, 2, null, al(IN, 0.3), 1.5); };
const DR = (c: any, t: number) => {
  const sw = 9 * wave(t, 1), FX = 470 + sw, FY = 400;
  // pita bau
  const RB = [['#e88a9a', 0], ['#f0b87a', 0.3], ['#b88ac0', 0.55], ['#8fb88a', 0.8]] as any[]; RB.forEach(([h, ph], k) => { const P: any[] = [], Q: any[] = []; for (let i = 0; i <= 80; i++) { const u = i / 80, x = lerp(FX + 60, 1390, u), y = lerp(FY - 40 + k * 20, 520 + (k - 1.5) * 22, ss(0.3, 1, u)) + Math.sin(u * 8 + k * 1.3 - TAU * t * 2) * 96 * Math.sin(u * Math.PI) - 90 * Math.sin(u * Math.PI), w = (9 + 17 * Math.abs(Math.sin(u * 7 + k - TAU * t))) * Math.sin(Math.min(1, u * 1.02) * Math.PI) ** 0.5; P.push([x, y - w]); Q.push([x, y + w]); } poly(c, [...P, ...Q.reverse()], al(h, 0.5), al(mix(h, IN, 0.45), 0.7), 1.6); for (let i = 0; i < 7; i++) { const u = fr(t + i / 7 + ph), m = P[Math.floor(u * 80)], n = Q[80 - Math.floor(u * 80)], y = (m[1] + n[1]) / 2; circ(c, m[0], y, 9 * Math.sin(u * Math.PI), h, mix(h, IN, 0.5), 2); if (i % 2) circ(c, m[0] + 13, y - 8, 5 * Math.sin(u * Math.PI), h, mix(h, IN, 0.5), 2); } });
  // mawar
  path(c, `M${440} ${H - 62} Q430 760 ${FX - 8} ${FY + 90}`, null, '#4f7a4a', 15); path(c, `M${444} ${H - 62} Q434 760 ${FX - 4} ${FY + 90}`, null, '#7fa86a', 4); for (const [y, s, a] of [[640, 1, -0.3], [740, -1, -0.5], [850, 1, 0.05]]) at(c, 436, y, (a * s) + 0.03 * wave(t, 1, y / 900), [s, 1], () => { line(c, [[0, 0], [60, -10]], '#4f7a4a', 6); for (const [x, yy, r, L] of [[60, -10, -0.1, 120], [44, -8, -0.9, 84], [50, -8, 0.8, 84]]) at(c, x, yy, r, 1, () => { path(c, `M0 0 Q${L * 0.4} ${-L * 0.42} ${L} 0 Q${L * 0.4} ${L * 0.42} 0 0Z`, '#6f9a5c', IN, 2); line(c, [[0, 0], [L, 0]], IN, 1.6); for (let i = 1; i < 6; i++) for (const q of [-1, 1]) line(c, [[i * L * 0.15, 0], [i * L * 0.15 + 13, q * L * 0.2 * Math.sin((i / 6) * 3)]], al(IN, 0.7), 1.2); }); });
  at(c, FX, FY, 0.03 * wave(t, 1), 1 + 0.02 * wave(t, 2), () => { for (let i = 0; i < 5; i++) at(c, 0, 60, -1.3 + i * 0.65 + Math.PI / 2, 1, () => path(c, 'M0 -14 Q60 -8 88 20 Q40 22 0 14Z', '#6f9a5c', IN, 2)); for (let l = 0; l < 5; l++) { const n = 7 - l, R = 128 - l * 25; for (let i = 0; i < n; i++) at(c, 0, 0, (i / n) * TAU + l * 0.7, 1, () => { path(c, `M${-R * 0.5} ${-R * 0.25} Q${-R * 0.66} ${-R} 0 ${-R * 1.04} Q${R * 0.66} ${-R} ${R * 0.5} ${-R * 0.25} Q0 ${R * 0.1} ${-R * 0.5} ${-R * 0.25}Z`, mix('#f2a8a8', '#b8283f', l / 4.5), IN, 2.2); for (let k = -2; k < 3; k++) line(c, [[k * R * 0.12, -R * 0.5], [k * R * 0.16, -R * 0.86]], al(IN, 0.3), 1.4); }); } path(c, 'M-12 0 Q0 -18 14 -4 Q18 12 2 14 Q-10 12 -4 2', null, IN, 2.5); });
  // hidung elektronik
  sh(c, 1560, 930, 260, 26, 0.3, '#4a3a2a'); rr(c, 1540, 620, 56, 300, 6, '#b88a4a', IN, 3); rr(c, 1440, 906, 256, 26, 8, '#8a6a3a', IN, 3); path(c, 'M1380 430 Q1420 420 1480 440 L1700 400 Q1760 400 1760 460 L1760 600 Q1760 650 1700 650 L1480 610 Q1420 630 1380 620 Q1350 525 1380 430Z', '#e0c48a', IN, 4); ell(c, 1384, 525, 24, 96, 0, '#4a3a2a', IN, 3); for (let i = 0; i < 5; i++) line(c, [[1374, 450 + i * 37], [1396, 450 + i * 37]], '#e0c48a', 3); for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const g = pulse(t * 2, fr((i * 4 + j) / 8), 0.12); rr(c, 1510 + j * 54, 462 + i * 62 - j * 2, 40, 44, 6, mix('#f7eed9', RB[(i * 3 + j) % 4][0], 0.3 + g * 0.7), IN, 2.5); rr(c, 1518 + j * 54, 498 + i * 62 - j * 2 - 26 * g, 24, 4 + 26 * g, 2, al(IN, 0.7)); } circ(c, 1724, 440, 9, mix('#8a3a2a', '#ff6a4a', 0.5 + 0.5 * wave(t, 4))); path(c, 'M1760 540 Q1830 540 1830 620 Q1830 860 1700 900', null, IN, 6);
};
export const Z0458ScentRibbons: React.FC = () => <Scene bg={BG} draw={DR} />;
