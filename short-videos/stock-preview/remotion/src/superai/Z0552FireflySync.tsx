import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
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

/** kelip-kelip menyegerakkan kelipan; kelipan dari rawak ke serentak. Teknik: gradient fantasi. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#06121c', [0.5, '#0f2e33'], '#12382c')); const r = mulberry32(3); for (let i = 0; i < 260; i++) circ(c, r() * W, r() * 560, 0.6 + r() * 1.9, al('#dff0ff', 0.3 + r() * 0.6)); c.fillStyle = rad(c, 960, 640, 1000, al('#3f8a6a', 0.3), al('#000000', 0)); c.fillRect(0, 0, W, H); hills(c, 640, 60, 1.5, 1, '#0c2826', 4); for (let i = 0; i < 40; i++) { const x = r() * W, h = 90 + r() * 190, y = 690 + r() * 30; for (let q = 0; q < 4; q++) poly(c, [[x - 15 - q * 12, y - h + q * h * 0.22 + h * 0.28], [x, y - h + q * h * 0.18], [x + 15 + q * 12, y - h + q * h * 0.22 + h * 0.28]], '#091f1f'); c.fillStyle = '#091f1f'; c.fillRect(x - 4, y - 40, 8, 60); } hills(c, 720, 30, 2, 2, '#0a221e', 8); };
const DR = (c: any, t: number) => {
  // gandingan: fasa rawak -> serentak -> rawak
  const k = ss(0.06, 0.46, t) * (1 - ss(0.82, 0.98, t)), N = 130; let tot = 0; const F = Array.from({length: N}, (_, i) => { const r = mulberry32(i + 11), z = r(), x = r() * W + 40 * Math.sin(TAU * (t * (1 + Math.floor(r() * 2)) + r())), y = 430 + z * 560 + 26 * Math.sin(TAU * (t * (1 + Math.floor(r() * 3)) + r())), p = r(), s = 0.45 + z * 0.9, ph = fr(t * 10 + p * (1 - k) + 0.03 * p), f = Math.exp(-(((ph - 0.35) / 0.15) ** 2)); tot += f / N; return [x, y, s, f]; }); const pk = Math.max(0, tot * 2.4 - 0.7); c.fillStyle = al('#d8ff8a', 0.13 * clamp(pk)); c.fillRect(0, 0, W, H); for (let l = 0; l < 3; l++) { const r = mulberry32(l + 30); for (let i = 0; i < 90; i++) { const x = r() * W, h = 90 + r() * 170 - l * 10, y = 860 + l * 110, sw = 12 * wave(t, 1, x / 1900 + r() * 0.1); path(c, `M${x - 6} ${y + 40} Q${x + sw * 0.3} ${y - h * 0.5} ${x + sw + (r() - 0.5) * 60} ${y - h} Q${x + 6 + sw * 0.3} ${y - h * 0.4} ${x + 7} ${y + 40}Z`, mix(['#123a30', '#0e2e26', '#08201c'][l], '#8abf4a', clamp(pk) * 0.34)); } c.fillStyle = mix(['#123a30', '#0e2e26', '#08201c'][l], '#8abf4a', clamp(pk) * 0.2); c.fillRect(0, 880 + l * 110, W, 200); F.forEach(([x, y, s, f], i) => { if (i % 3 !== l) return; glow(c, x, y, 95 * s, '#dcff6a', 0.12 + 0.88 * f); circ(c, x, y, 5.5 * s, mix('#5a6a2a', '#fbffd8', f)); ell(c, x + 6 * s, y - 5 * s, 9 * s, 3.4 * s, -0.5, al('#c8e8d8', 0.35)); }); }
};
export const Z0552FireflySync: React.FC = () => <Scene bg={BG} draw={DR} />;
