import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** robot roda satu belajar imbang di atas tali; badan condong, tali melentur. Teknik: pop art. */
const dt = (c: any, x0: number, y0: number, w: number, h: number, g: number, k: string, f: (u: number, v: number) => number) => { c.fillStyle = k; c.beginPath(); for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) { const r = f((i * g) / w, (j * g) / h) * g * 0.62; if (r > 0.6) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill(); };
const BG = (c: any) => { fill(c, '#ffd23a'); dt(c, 0, 0, W, 620, 26, '#ff8fb8', (u, v) => 1 - v); circ(c, 1390, 420, 230, '#ff4f8f', '#16161c', 9); const r = mulberry32(6); let x = -20; while (x < W) { const w = 110 + r() * 130, h = 180 + r() * 340; c.fillStyle = '#2f6fe0'; c.fillRect(x, 1080 - h, w, h); c.strokeStyle = '#16161c'; c.lineWidth = 8; c.strokeRect(x, 1080 - h, w, h); dt(c, x + 8, 1080 - h + 8, w * 0.42, h, 15, '#173f9a', () => 0.8); for (let a = 0; a < 3; a++) for (let b = 0; b < h / 60 - 1; b++) if (r() > 0.4) { c.fillStyle = '#ffd23a'; c.fillRect(x + w * 0.46 + a * w * 0.17, 1080 - h + 26 + b * 56, w * 0.1, 28); } x += w; } };
const DR = (c: any, t: number) => {
  const X = 960 + 560 * wave(t, 1), vx = Math.cos(TAU * t), ro = (x: number) => 640 + 74 * Math.exp(-(((x - X) / 640) ** 2)) * (1 - ((x - 960) / 1100) ** 2) + 3 * wave(t, 12, x / 700) * Math.exp(-Math.abs(x - X) / 500), K = '#16161c', rp = Array.from({length: 97}, (_, i) => [i * 20, ro(i * 20)]); for (const [x, d] of [[40, 1], [1880, -1]] as any[]) { poly(c, [[x - 50, H], [x - 22, 560], [x + 22, 560], [x + 50, H]], '#ffffff', K, 8); for (let i = 0; i < 5; i++) poly(c, [[x - 28 - i * 4, 640 + i * 90], [x + 28 + i * 4, 610 + i * 90], [x + 30 + i * 4, 650 + i * 90], [x - 30 - i * 4, 680 + i * 90]], '#ff4f8f', K, 5); circ(c, x, 545, 27, '#ffd23a', K, 8); void d; } line(c, rp, K, 19); line(c, rp, '#ffffff', 8);
  const Y = ro(X) - 8, a = -0.3 * vx * 0 + 0.24 * wave(t, 3, 0.1) * 0.7 + 0.1 * wave(t, 7), rl = (X - 960) / 74; at(c, X, Y, a * 0.35, 1, () => { circ(c, 0, -74, 74, '#ffffff', K, 11); circ(c, 0, -74, 52, '#ff4f8f', K, 7); at(c, 0, -74, rl, 1, () => { for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); line(c, [[0, 0], [0, 50]], K, 6); } rr(c, -8, 0, 16, 40, 7, '#ffd23a', K, 5); }); circ(c, 0, -74, 15, '#ffd23a', K, 6); at(c, 0, -74, a, 1, () => { line(c, [[0, 0], [0, -150]], K, 30); line(c, [[0, 0], [0, -150]], '#c8d0dc', 15); rr(c, -74, -290, 148, 146, 34, '#3fd0c0', K, 10); dt(c, -62, -210, 124, 60, 14, '#1f8f88', (u, v) => v * 0.95); circ(c, 0, -190, 22, '#ffd23a', K, 6); rr(c, -62, -392, 124, 92, 30, '#ffffff', K, 10); rr(c, -46, -372, 92, 46, 20, K); const e = 9 * vx; for (const s of [-20, 20]) circ(c, s + e, -349, fr(t * 3) < 0.04 ? 3 : 11, '#3fffe0'); line(c, [[0, -392], [0, -430]], K, 9); circ(c, 0, -438, 15, '#ff4f8f', K, 6);
    const pl = -a * 2.6 + 0.12 * wave(t, 5); for (const s of [-1, 1]) line(c, [[s * 72, -240], [s * 112, -200], [s * 96, -176]], K, 21); for (const s of [-1, 1]) line(c, [[s * 72, -240], [s * 112, -200], [s * 96, -176]], '#c8d0dc', 9); at(c, 0, -172, pl, 1, () => { line(c, [[-330, 10], [0, -4], [330, 10]], K, 19); line(c, [[-330, 10], [0, -4], [330, 10]], '#ffd23a', 8); for (const s of [-1, 1]) { circ(c, s * 336, 12, 28, '#ff4f8f', K, 8); circ(c, s * 336 - 9, 3, 7, '#ffffff'); } }); }); });
  for (let i = 0; i < 3; i++) { const g = Math.max(0, Math.abs(a) - 0.1) * 6; if (g > 0.05) for (const s of [-1, 1]) path(c, `M${X + s * (190 + i * 40)} ${Y - 430 - i * 12} q${s * 20} ${30 + i * 8} ${s * 4} ${64 + i * 14}`, null, al(K, g), 9); }
};
export const Z0531UnicycleBot: React.FC = () => <Scene bg={BG} draw={DR} />;
