import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Penangkap mimpi berayun di tingkap pagi. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#e8c8bc', '#dcb4a8', '#cc9c90'); c.fillRect(0, 0, W, H); bl(c, 24, (c) => { rr(c, 700, -60, 1160, 1060, 10, '#ffffff'); rr(c, 760, 0, 1040, 940, 4, lg(c, 0, 0, 0, 940, '#8ab8c4', '#a8ccc4', '#88ac84')); const r = mulberry32(4); for (let i = 0; i < 34; i++) el(c, 760 + r() * 1040, 560 + r() * 400, 60 + r() * 80, 50 + r() * 60, mix('#5f8a62', '#98b888', r())); el(c, 1600, 170, 130, 130, '#f4ecc8'); rr(c, 740, 440, 1080, 32, 0, '#ffffff'); rr(c, 660, 960, 1240, 60, 0, '#ffffff'); rr(c, 660, 1014, 1240, 20, 0, '#e0ccbc'); }); };
const ft = (c: C, L: number, w: number, q: string, tip: string, s: number, bd: number) => { const r = mulberry32(s), mx = (u: number) => bd * u * u; for (const d of [-1, 1]) for (let i = 0; i < 70; i++) { const u = 0.1 + i / 70 * 0.9, y = L * u, x = mx(u), ww = w * Math.sin(Math.min(1, (u - 0.06) * 1.15) ** 0.7 * PI * 0.94) * (0.9 + r() * 0.16), gp = r() > 0.95 ? 0.5 : 1; P(c, `M${x} ${y}Q${x + d * ww * 0.6} ${y + 6} ${x + d * ww * gp} ${y + 30 + w * 0.5}`, null, al(mix(q, tip, cl((u - 0.5) * 2 + (r() - 0.5) * 0.3)), 0.72), 4.2); } for (let i = 0; i < 14; i++) { const d = i % 2 ? 1 : -1, y = L * (0.03 + i * 0.008); P(c, `M0 ${y}q${d * 16} ${4 + r() * 9} ${d * (16 + r() * 15)} ${18 + r() * 20}`, null, al('#ffffff', 0.7), 2.4); } P(c, `M0 0Q${mx(0.5)} ${L * 0.5} ${mx(0.97)} ${L * 0.97}`, null, '#fffaf0', 4.5); P(c, `M1.5 0Q${mx(0.5) + 1.5} ${L * 0.5} ${mx(0.97)} ${L * 0.97}`, null, '#c8a890', 1.6); };
const FC: Record<number, HTMLCanvasElement> = {}; const FS: [number, number, string, string, number][] = [[250, 34, '#fbeee0', '#e8b4a8', 9], [310, 42, '#f4ccc4', '#fff6ee', -12], [360, 46, '#fff8f0', '#d8a898', 8], [300, 40, '#f0d8c8', '#c89484', 14], [250, 34, '#fbe4dc', '#e8b4a8', -9]];
const fc = (k: number) => { if (FC[k]) return FC[k]; const [e, c] = mk(340, 900); c.scale(2, 2); c.translate(85, 10); c.lineCap = 'round'; const [L, w, q, tp, b] = FS[k]; ft(c, L, w, q, tp, k + 4, b); return (FC[k] = e); };
const draw = (c: C, t: number) => {
  [[700, 1], [1880, -1]].forEach(([x, d], i) => { const s = 24 * wave(t, 1, i * 0.2); P(c, `M${x - d * 60} -20H${x + d * 170}C${x + d * (150 + s * 0.4)} 300 ${x + d * (110 + s)} 700 ${x + d * (150 + s * 1.6)} 1100H${x - d * 60}Z`, lg(c, x - d * 60, 0, x + d * 180, 0, '#fffaf4ee', '#f8e4d8dd', '#fffaf4aa')); for (let k = 0; k < 4; k++) P(c, `M${x - d * 20 + d * k * 46} -20C${x - d * 20 + d * k * 44} 300 ${x + d * (k * 34 + s * k * 0.25)} 700 ${x + d * (k * 44 + s * k * 0.4)} 1100`, null, '#e8ccbc66', 9); }); const X = 1250, a = 0.055 * wave(t, 1), yaw = 0.34 * wave(t, 1, 0.2), R = 205; at(c, X, -20, a, 1, () => { ln(c, 0, 0, 0, 160, '#e0ccb4', 7); for (let i = 0; i < 16; i++) ln(c, -4, i * 10, 4, i * 10 + 6, '#ffffff', 2.6); at(c, 0, 370, 0, [Math.cos(yaw), 1], () => { const hang = [[-150, 0, 0.1], [-78, 1, 0.3], [0, 2, 0], [78, 3, 0.55], [150, 4, 0.75]]; hang.forEach(([x, k, p]) => { const y = Math.sqrt(R * R - x * x), h = [50, 92, 120, 88, 54][k]; at(c, x, y, -a * 0.6 + 0.07 * wave(t, 2, p), 1, () => { ln(c, 0, 0, 0, h + 50, '#e8d8c4', 4); [[0.3, 11, '#c89878'], [0.46, 14, '#fffaf0'], [0.64, 12, '#e8a8a0'], [0.8, 15, '#d8b48a'], [0.97, 11, '#fffaf0']].forEach(([u, r, q]) => el(c, 0, (h + 30) * (u as number), r as number, (r as number) * 0.86, rg(c, -4, (h + 30) * (u as number) - 5, (r as number) * 1.7, '#ffffff', q as string, mix(q as string, '#6a4a3a', 0.35)))); at(c, 0, h + 44, 0.05 * wave(t, 2, p + 0.15), [Math.cos(1.1 * wave(t, 1, p + 0.1)) * 0.5 + 0.5, 1], () => c.drawImage(fc(k), -85, -10, 170, 450)); }); }); el(c, 7, 9, R, R, null, '#8a6a5a22', 21); const N = 14; let pv = Array.from({length: N}, (_, i) => [Math.cos(i * TAU / N - 1.57) * (R - 9), Math.sin(i * TAU / N - 1.57) * (R - 9)]); for (let L = 0; L < 8; L++) { const nx = pv.map((p, i) => { const q = pv[(i + 1) % N], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], k = 0.89 - L * 0.012; return [m[0] * k, m[1] * k]; }); pv.forEach((p, i) => { const q = pv[(i + 1) % N], m = nx[i]; P(c, `M${p[0]} ${p[1]}Q${m[0] * 1.03} ${m[1] * 1.03} ${q[0]} ${q[1]}`, null, '#b8a08c55', 4); P(c, `M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[0]} ${q[1]}`, null, '#fffdf8', 2.8); if ((i * 3 + L * 5) % 17 === 0) el(c, m[0], m[1], 7, 7, rg(c, m[0] - 2, m[1] - 2, 11, '#ffffff', i % 2 ? '#e8a8a0' : '#d8b48a')); }); pv = nx; } for (let i = 0; i < 74; i++) at(c, 0, 0, i * TAU / 74, 1, () => { c.beginPath(); c.ellipse(R, 0, 15, 10.5, 0.3, 0, TAU); c.fillStyle = lg(c, R - 15, 0, R + 15, 0, '#d8c0a8', '#fff8ee', '#f4e4d2', '#c8ac94'); c.fill(); ln(c, R - 9, -4, R + 9, 1, '#b89c8444', 2); }); for (let i = 0; i < 7; i++) { const b = -2.5 + i * 0.3, x = Math.cos(b) * R, y = Math.sin(b) * R; at(c, x, y, b + 1.57, 1, () => { for (let k = 0; k < 7; k++) el(c, Math.cos(k * TAU / 7) * 15, Math.sin(k * TAU / 7) * 15, 12, 12, i % 2 ? '#f4c4bc' : '#fff4ea', '#c8988822', 1.5); el(c, 0, 0, 9, 9, i % 2 ? '#fff0c8' : '#e8b46a'); }); } [[-2.72, 2.9], [-0.56, 0.2]].forEach(([b, d]) => at(c, Math.cos(b) * R, Math.sin(b) * R, d, 1, () => [-0.5, 0, 0.5].forEach((e) => at(c, 0, 0, e, 1, () => P(c, 'M0 0Q26 -14 54 0Q26 14 0 0Z', '#a8bc98'))))); }); }); for (let i = 0; i < 46; i++) { const r = mulberry32(i + 20), u = fr(t + r()); gl(c, r() * W + 50 * Math.sin(u * 6 + i), 1000 - u * 900, 6 + r() * 11, '#fffbe8', 0.9 * Math.sin(PI * u), false); } c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) pl(c, [[1500 + i * 90, -20], [1580 + i * 90, -20], [700 + i * 280, H], [420 + i * 280, H]], lg(c, 0, 0, 0, H, al('#fff0c8', 0.07 + 0.03 * wave(t, 1, i * 0.25)), al('#fff0c8', 0))); c.restore();
};
export const C0798DreamcatcherNursery: React.FC = stage(bg, draw);
