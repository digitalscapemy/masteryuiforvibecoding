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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** perigi menimba cahaya dari lapisan buku bawah tanah; baldi naik turun, takal berputar. Teknik: keratan rentas. */
const ST = [[560, '#7a4a2e'], [660, '#5f3a2a'], [770, '#8a5f3a'], [880, '#3f3040'], [980, '#2a2238']] as any[], BK = ['#1f9a8c', '#e9b53a', '#d9643a', '#f0e2c0', '#4f6ea8'];
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, 560, '#9fdcd6', '#f7edc8')); circ(c, 1560, 180, 74, '#fff6d2'); hills(c, 480, 50, 2, 1, '#8fc7a4', 3, 560); hills(c, 510, 30, 3, 2, '#62a585', 8, 560);
  ST.forEach(([y, h], i) => { c.fillStyle = h; c.fillRect(0, y, W, H - y); const r = mulberry32(i + 1); for (let k = 0; k < 60; k++) circ(c, r() * W, y + 12 + r() * 90, 3 + r() * 7, al(r() > 0.5 ? '#ffffff' : '#000000', 0.09)); });
  const r = mulberry32(21); for (let l = 0; l < 4; l++) { let x = -10; const y = 655 + l * 108; while (x < W) { const w = 16 + r() * 26, h = 40 + r() * 34; if (r() > 0.2) { at(c, x, y, (r() - 0.5) * 0.14, 1, () => { rr(c, 0, -h, w, h, 2, mix(BK[(r() * 5) | 0], '#2a1a22', l * 0.13)); rr(c, 3, -h + 9, w - 6, 5, 1, al('#ffffff', 0.4)); }); } x += w + 2; } }
  c.fillStyle = '#4c8f4a'; c.fillRect(0, 548, W, 20); for (let i = 0; i < 210; i++) { const x = r() * W; poly(c, [[x - 5, 552], [x + 5, 552], [x + (r() - 0.5) * 16, 532 - r() * 14]], r() > 0.5 ? '#4c8f4a' : '#6aaa58'); }
  // aci perigi
  c.fillStyle = '#20182a'; c.fillRect(560, 556, 260, 530); for (let y = 560; y < H; y += 34) for (const x of [532, 820]) rr(c, x, y + (x > 600 ? 10 : 0), 30, 30, 5, '#9a8f8a', '#5a4f54', 2);
};
const DR = (c: any, t: number) => {
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); at(c, -220 + u * 2360, 120 + i * 70, 0, 0.6 + i * 0.2, () => path(c, 'M-130 24 Q-120 -14 -70 -10 Q-50 -52 0 -44 Q50 -60 72 -14 Q130 -16 130 24Z', al('#ffffff', 0.85))); }
  const X = 690, d = 0.5 - 0.5 * Math.cos(TAU * t), by = lerp(455, 930, d), full = t > 0.5 ? 1 - ss(0.96, 1, t) : ss(0.44, 0.5, t);
  c.fillStyle = lin(c, 0, 900, 0, H, al('#ffd84a', 0), al('#ffe27a', 0.95)); c.fillRect(562, 900, 256, 180); for (let k = 0; k < 2; k++) { const p: any[] = [[562, H]]; for (let x = 0; x <= 256; x += 8) p.push([562 + x, 1000 + k * 24 + 9 * Math.sin((x / 256) * TAU * 2 + TAU * t * (k ? -3 : 3))]); p.push([818, H]); poly(c, p, k ? '#ffe88f' : '#f5bd35'); } glow(c, X, 1040, 300, '#ffdc66', 0.5);
  for (let i = 0; i < 12; i++) { const r = mulberry32(i + 5), u = fr(t * 2 + r()); circ(c, 585 + r() * 210, 1010 - u * 260, 5 * Math.sin(u * Math.PI), '#fff2b8'); }
  line(c, [[X, 300], [X, by - 84]], '#e9d3a0', 7); glow(c, X, by, 190 * full, '#ffe07a', 0.95); arc(c, X, by - 40, 46, Math.PI, 0, '#3c3a48', 7); poly(c, [[X - 54, by - 42], [X + 54, by - 42], [X + 40, by + 44], [X - 40, by + 44]], lin(c, X - 54, 0, X + 54, 0, '#a8653a', '#d9935a', '#7c4526')); for (const q of [-22, 22]) rr(c, X - 50 + Math.abs(q) * 0.1, by + q - 5, 100 - Math.abs(q) * 0.2, 9, 3, '#3c3a48'); ell(c, X, by - 42, 54, 13, 0, mix('#3a2418', '#fff0a8', full)); if (full > 0.3) for (let k = 0; k < 3; k++) at(c, X - 26 + k * 26, by - 54 - 6 * Math.abs(wave(t, 4, k / 3)), -0.3 + k * 0.3, full, () => rr(c, -12, -24, 24, 32, 2, ['#1f9a8c', '#d9643a', '#4f6ea8'][k]));
  // tembok + bumbung
  rr(c, 520, 470, 340, 96, 10, '#b3a7a0'); const r = mulberry32(6); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) rr(c, 524 + i * 56 + (j % 2) * 10, 474 + j * 31, 50, 27, 6, mix('#a89c96', '#d6ccc2', r())); rr(c, 506, 456, 368, 24, 10, '#d6ccc2'); for (const x of [540, 826]) rr(c, x, 210, 20, 250, 4, '#7a4a2e'); rr(c, 530, 284, 364, 28, 14, '#a8653a'); for (let k = 0; k < 7; k++) rr(c, 640 + k * 15, 280, 10, 36, 4, '#e9d3a0'); at(c, 882, 298, -Math.sin(TAU * t) * 9, 1, () => { rr(c, -7, -60, 14, 120, 6, '#3c3a48'); circ(c, 0, 56, 12, '#d9643a'); }); poly(c, [[470, 222], [910, 222], [820, 96], [560, 96]], '#d9643a'); for (let k = 1; k < 4; k++) line(c, [[560 - k * 22, 96 + k * 31], [820 + k * 22, 96 + k * 31]], '#a8452a', 5); rr(c, 548, 84, 284, 18, 6, '#a8452a');
};
export const Z0420KnowledgeWell: React.FC = () => <Scene bg={BG} draw={DR} />;
