import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** cermin memfokus cahaya ke menara; cermin menoleh, sinar bergerak. Teknik: poster gradient. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, 620, '#2a6ab8', [0.5, '#8ac0e0'], [0.85, '#ffd8a0'], '#ffb870')); const sx = 330, sy = 190; c.fillStyle = rad(c, sx, sy, 520, al('#fff6d0', 0.9), [0.3, al('#fff0b0', 0.35)], al('#fff0b0', 0)); c.fillRect(0, 0, W, 800); circ(c, sx, sy, 78, '#fffbe8'); hills(c, 560, 50, 1.5, 1, '#d8905a', 4); hills(c, 600, 34, 2, 2, '#c87a48', 8); c.fillStyle = lin(c, 0, 600, 0, H, '#f0a860', '#d87a38'); c.fillRect(0, 610, W, 470); for (let i = 0; i < 40; i++) { const r = mulberry32(i + 3), y = 640 + r() * 430, s = (y - 560) / 500; path(c, `M${r() * W} ${y} q${90 * s} ${-9 * s} ${190 * s} 0 t${170 * s} 0`, null, al(r() > 0.5 ? '#ffd090' : '#b8602a', 0.3), 4 * s + 1); } };
const HF = (() => { const o: any[] = []; for (let r = 0; r < 6; r++) { const y = 690 + r * r * 9 + r * 26, s = 0.42 + r * 0.155, n = 15 - r * 2 + 1; for (let i = 0; i < n; i++) o.push([960 + (i - (n - 1) / 2) * (1950 / n) + (r % 2) * 20, y, s, r, i]); } return o; })();
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const TX = 1180, TY = 190, sl = 0.5 - 0.5 * Math.cos(TAU * t), foc = ss(0.25, 0.85, sl); rr(c, TX - 20, TY + 40, 40, 480, 0, lin(c, TX - 20, 0, TX + 20, 0, '#f4f6fa', '#a8b4c8')); poly(c, [[TX - 20, TY + 200], [TX + 20, TY + 200], [TX + 44, 664], [TX - 44, 664]], lin(c, TX - 40, 0, TX + 40, 0, '#ffffff', '#98a8c0')); ell(c, TX + 30, 666, 150, 12, 0, 'rgba(110,50,20,0.35)'); rr(c, TX - 34, TY - 44, 68, 92, 8, mix('#8a98b0', '#fff2b8', foc)); rr(c, TX - 40, TY - 56, 80, 15, 4, '#4a5a78'); rr(c, TX - 40, TY + 44, 80, 13, 4, '#4a5a78');
  HF.forEach(([x, y, s, r, i]) => { const d = fr((x + y) / 2600), on = ss(d * 0.5, d * 0.5 + 0.5, foc); if (on > 0.02) { const mx = x, my = y - 62 * s; line(c, [[mx, my], [lerp(mx, TX, 1), lerp(my, TY, 1)]], al('#fff2b0', 0.17 * on), 7 * s); const u = fr(t * 4 + d * 3 + i * 0.13); circ(c, lerp(mx, TX, u), lerp(my, TY, u), 4.5 * s * Math.sin(u * Math.PI), al('#ffffff', on)); } void r; });
  glow(c, TX, TY, 360, '#fff0a8', foc); glow(c, TX, TY, 130, '#ffffff', foc); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + TAU * t / 12 * 2; line(c, [[TX + Math.cos(a) * 90, TY + Math.sin(a) * 90], [TX + Math.cos(a) * (110 + 50 * foc), TY + Math.sin(a) * (110 + 50 * foc)]], al('#fff8d0', foc), 6); }
  HF.forEach(([x, y, s, r, i]) => { const d = fr((x + y) / 2600), on = ss(d * 0.5, d * 0.5 + 0.5, foc), yaw = lerp(-0.75 + 0.1 * Math.sin(i + r), clamp((TX - x) / 1400, -0.6, 0.6) * 0.9, on), tl_ = lerp(0.28, 0.72, on), w = 70 * s * Math.cos(yaw), sk = 32 * s * Math.sin(yaw), h = 52 * s * tl_; const cy = y - 62 * s; ell(c, x + 34 * s, y + 5 * s, 84 * s, 13 * s, 0, 'rgba(110,50,20,0.38)'); rr(c, x - 5 * s, cy, 10 * s, 66 * s, 2, '#5a6478'); const q = [[x - w, cy - h + sk], [x + w, cy - h - sk], [x + w * 0.94, cy + h - sk], [x - w * 0.94, cy + h + sk]]; poly(c, q.map((p) => [p[0] + 4 * s, p[1] + 6 * s]), '#3a4a66'); poly(c, q, lin(c, x - w, cy - h, x + w, cy + h, mix('#3f86c8', '#fff6c8', on * 0.5), [0.5, mix('#a8dcf8', '#ffffff', on)], mix('#2f6ab0', '#ffe08a', on * 0.5)), '#f4f8ff', 2.5 * s); line(c, [[(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], [(q[3][0] + q[2][0]) / 2, (q[3][1] + q[2][1]) / 2]], al('#3a4a66', 0.5), 2.5 * s); line(c, [[(q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2], [(q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2]], al('#3a4a66', 0.5), 2.5 * s); });
};
export const Z0591HeliostatField: React.FC = () => <Scene bg={BG} draw={DR} />;
