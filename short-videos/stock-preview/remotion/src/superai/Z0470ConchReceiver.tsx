import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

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
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** cengkerang kerang dengan litar mendengar laut; gelombang masuk lingkaran, cahaya bergerak. Teknik: ukiran tembaga. */
const K = '#3a2a1e', PP = '#f4ead4', BL = '#2f6a9a';
const BG = (c: any) => { fill(c, PP); grain(c, 9000, '#8a6a40', 0.18, 2); for (let i = 0; i < 20; i++) { const y = 120 + i * 26; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + 3 * Math.sin(x * 0.01 + i)); paint(c, null, al(K, 0.1), 1.4); } rr(c, 40, 40, W - 80, H - 80, 0, null, K, 3); rr(c, 54, 54, W - 108, H - 108, 0, null, al(K, 0.5), 1.4); };
const DR = (c: any, t: number) => {
  // ombak halus di kaki langit + pasir berarsir
  for (let j = 0; j < 6; j++) { const y = 690 + j * 15, p: any[] = []; for (let x = 60; x <= W - 60; x += 14) p.push([x, y + (5 + j) * Math.sin(x * (TAU / 240) + j * 1.7 + (j % 2 ? -1 : 1) * TAU * t * 2)]); line(c, p, al(BL, 0.7), 2.4); } for (let i = 0; i < 420; i++) { const r = mulberry32(i), y = 800 + r() * 220; line(c, [[60 + r() * 1780, y], [60 + r() * 1780 * 0 + 60 + mulberry32(i)() * 1780 + 14, y]], al(K, 0.0), 1); circ(c, 70 + r() * 1780, y, 1.6 + r() * 1.6, al(K, 0.5)); }
  const X = 1210, Y = 560; ell(c, X + 40, 880, 470, 46, 0, al(K, 0.14)); for (let i = 0; i < 26; i++) line(c, [[X - 380 + i * 33, 862 + Math.abs(i - 13) * 1.2], [X - 430 + i * 33, 905 - Math.abs(i - 13) * 1.2]], al(K, 0.5), 2.4);
  // gelombang masuk dari kiri
  for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7), d = 900 * (1 - u) + 60; c.beginPath(); c.arc(X - 190, Y + 110, d, Math.PI - 0.42 + u * 0.1, Math.PI + 0.5 - u * 0.1); paint(c, null, al(BL, 0.9 * ss(0, 0.15, u)), 3 + 4 * u); }
  // kerang: lingkaran mengecil ke puncak
  const WH = [[1556, 318, 26, 20], [1512, 352, 50, 38], [1448, 400, 88, 66], [1348, 474, 146, 112], [1160, 620, 262, 214]];
  WH.forEach(([x, y, a, b], i) => { const r = -0.62; for (let k = 0; k < 7; k++) { const q = -2.35 + k * 0.34, e = [x + Math.cos(q) * a * Math.cos(r) * 1 - Math.sin(q) * b * Math.sin(r), y + Math.cos(q) * a * Math.sin(r) + Math.sin(q) * b * Math.cos(r)], L = a * 0.2; if (i > 1) poly(c, [[e[0] - L * 0.6, e[1] + L * 0.2], [e[0] + Math.cos(q + r) * L * 1.5, e[1] + Math.sin(q + r) * L * 1.5], [e[0] + L * 0.6, e[1] + L * 0.3]], '#faf3e2', K, 4); } ell(c, x, y, a, b, r, '#faf3e2', K, 5); clip(c, () => { c.beginPath(); c.ellipse(x, y, a - 3, b - 3, r, 0, TAU); }, () => at(c, x, y, r, 1, () => { for (let k = -12; k < 13; k++) { const u = k / 12.5; path(c, `M${u * a} ${-b * Math.sqrt(1 - u * u)} Q${u * a + a * 0.24} 0 ${u * a} ${b * Math.sqrt(1 - u * u)}`, null, al(K, k > 3 ? 0.62 : 0.3), k > 3 ? 2.4 : 1.6); } for (let k = -14; k < 15; k++) { const u = k / 14.5; path(c, `M${a * 0.35} ${b * 0.5 + k * b * 0.04} L${a} ${b * 0.34 + k * b * 0.05}`, null, al(K, 0.34), 1.5); void u; } path(c, `M${-a} ${b * 0.16} Q0 ${b * 0.5} ${a} ${b * 0.1}`, null, '#c98a5a', 5 * (a / 200) + 2); })); });
  ell(c, 1020, 706, 176, 92, -0.72, '#e6b9a0', K, 5); ell(c, 1010, 718, 136, 62, -0.72, '#b8705a', K, 3); for (let i = 0; i < 12; i++) { const q = -0.6 + i * 0.24; line(c, [[1010 + Math.cos(q) * 96, 712 - Math.sin(q) * 70], [1020 + Math.cos(q) * 134, 706 - Math.sin(q) * 104]], al(K, 0.5), 2); }
  const full: any[] = bez([1006, 720], [1060, 560], [1260, 800], [1290, 640], 24).concat(bez([1290, 640], [1310, 500], [1230, 420], [1330, 400], 18).slice(1), bez([1330, 400], [1440, 390], [1400, 560], [1462, 480], 18).slice(1), bez([1462, 480], [1500, 420], [1420, 360], [1500, 340], 14).slice(1), [[1556, 312]]); line(c, full, K, 15); line(c, full, '#f2c862', 8); for (let i = 0; i < 6; i++) { const q = along(full, fr(t + i / 6)); glow(c, q[0], q[1], 52, '#3fa0e0', 0.85); circ(c, q[0], q[1], 9, '#ffffff', BL, 4); } for (let i = 0; i < 9; i++) { const q = along(full, 0.1 + i * 0.1), a = q[2] + (i % 2 ? 1.57 : -1.57), e = [q[0] + Math.cos(a) * 46, q[1] + Math.sin(a) * 46]; line(c, [q, e], K, 4); circ(c, e[0], e[1], 9, mix('#f4ead4', '#3fa0e0', pulse(t, 0.1 + i * 0.1, 0.08)), K, 3); } circ(c, 1556, 312, 14, '#f2c862', K, 4);
};
export const Z0470ConchReceiver: React.FC = () => <Scene bg={BG} draw={DR} />;
