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
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bentuk bulat menyeberang jambatan jadi bentuk segi; bentuk bergerak dan bertukar. Teknik: papercut. */
const SH = (c: any, u: number, k: number, h: string, h2: string) => { const n = 24, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = [4, 3, 6, 4, 5][k], sq = Math.cos(Math.PI / q) / Math.cos(((a + (k === 3 ? 0.785 : 0) + Math.PI / 2 + Math.PI * 9) % (TAU / q)) - Math.PI / q), r = lerp(1, Math.min(1.5, sq * 1.3), u); return [Math.cos(a) * 46 * r, Math.sin(a) * 46 * r]; }); u < 0.5 ? smooth(c, p, mix(h, h2, u)) : poly(c, p, mix(h, h2, u)); circ(c, 0, 0, 13 * (1 - u), '#fff4e6'); if (u > 0.5) rr(c, -12 * u, -12 * u, 24 * u, 24 * u, 2, '#fff4e6'); };
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#f9e7d6', '#f6c3bd')); drop(c, 0.2, 22, 0, 8, '#5a2030');
  for (let i = 0; i < 4; i++) { const r = mulberry32(i + 2), p: any[] = [[0, H]]; for (let x = 0; x <= W; x += 120) p.push([x, 520 + i * 110 + (r() - 0.5) * 150 - Math.abs(x - 960) * 0.1 * (3 - i)]); p.push([W, H]); smooth(c, [[-200, H + 200], ...p, [W + 200, H + 200]], ['#f2b3ae', '#e88f92', '#9cc3b0', '#5f9a86'][i]); }
};
const DR = (c: any, t: number) => {
  drop(c, 0.35, 16, 4, 8, '#1a2a22');
  const Yb = (x: number) => 690 - 90 * Math.sin(clamp((x - 560) / 800) * Math.PI);
  // lengkung jambatan
  for (let i = 0; i <= 10; i++) { const x = 560 + i * 80; rr(c, x - 9, Yb(x), 18, 60 + 170 * (Math.abs(i - 5) / 5) ** 2 + 20, 4, '#c94f66'); }
  c.beginPath(); c.moveTo(540, 960); c.quadraticCurveTo(960, 560, 1380, 960); paint(c, null, '#c94f66', 26);
  const p: any[] = []; for (let x = 480; x <= 1440; x += 20) p.push([x, Yb(x) + 8]); line(c, p, '#fff4e6', 30); line(c, p, '#e9738a', 10);
  smooth(c, [[-120, 740], [200, 690], [470, 690], [610, 720], [560, 830], [620, 930], [520, 1030], [560, 1200], [-120, 1200]], '#2c5e4e'); smooth(c, [[-120, 850], [260, 800], [460, 840], [420, 960], [470, 1200], [-120, 1200]], '#3f7f69');
  poly(c, [[1360, 698], [1500, 690], [1700, 704], [W + 40, 690], [W + 40, H + 20], [1400, H + 20], [1440, 960], [1350, 900], [1400, 800]], '#1f4a3d'); poly(c, [[1500, 850], [1680, 800], [W + 40, 840], [W + 40, H + 20], [1560, H + 20], [1590, 960]], '#2c5e4e');
  const HC = ['#e9556f', '#f5a14b', '#f7ead9', '#c94f66', '#f0c04f'], HD = ['#14564a', '#f0c04f', '#fff4e6', '#2f8f78', '#e9738a'];
  for (let i = 0; i < 10; i++) { const u = fr(t + i / 10), x = -80 + u * (W + 160), y = (x > 560 && x < 1360 ? Yb(x) : 690) - 58 - 24 * Math.abs(Math.sin(TAU * (u * 10))), m = ss(0.4, 0.6, u); at(c, x, y, m < 0.5 ? u * TAU * 6 * (1 - m) * 0 : 0, 1, () => SH(c, m, i % 5, HC[i % 5], HD[i % 5])); }
  // pokok bulat kiri, segi kanan
  for (const [x, y, s] of [[130, 700, 1], [320, 690, 0.7]]) { rr(c, x - 8, y - 150 * s, 16, 160 * s, 4, '#1c3b32'); circ(c, x + 5 * wave(t, 1, x), y - 190 * s, 80 * s, '#7fb39d'); circ(c, x - 26 + 6 * wave(t, 1, x), y - 160 * s, 46 * s, '#a9cfbd'); } for (const [x, y, s] of [[1800, 700, 1], [1610, 700, 0.7]]) { rr(c, x - 8, y - 150 * s, 16, 160 * s, 0, '#1c3b32'); for (let k = 0; k < 3; k++) at(c, x + 4 * wave(t, 1, k * 0.1), y - (110 + k * 60) * s, 0, s, () => poly(c, [[-80 + k * 18, 30], [80 - k * 18, 30], [0, -66]], ['#3f7f69', '#5f9a86', '#7fb39d'][k])); }
};
export const Z0411TranslationBridge: React.FC = () => <Scene bg={BG} draw={DR} />;
