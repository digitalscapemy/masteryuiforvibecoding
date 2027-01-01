import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Set dram: serbuk warna melompat dari kulit dram pada setiap pukulan. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const D = [[690, 560, 130, 120, 0, '#ff3d7f'], [930, 540, 130, 120, 0.25, '#ffb21e'], [520, 770, 140, 80, 0.5, '#1fc8b4'], [1190, 740, 165, 190, 0.75, '#5b6bff']] as [number, number, number, number, number, string][];
const shell = (c: C, x: number, y: number, r: number, h: number, a: string, b: string) => { const e = r * 0.28; P(c, `M${x - r} ${y}V${y + h}A${r} ${e} 0 0 0 ${x + r} ${y + h}V${y}Z`, lg(c, x - r, 0, x + r, 0, b, a, '#ffffff', a, b)); for (let i = 0; i < 5; i++) { const q = 0.35 + i * 0.6, X = x + Math.cos(q) * r, Y = y + Math.sin(q) * e; rr(c, X - 5, Y + 12, 10, h - 20, 5, lg(c, X - 5, 0, X + 5, 0, '#8f97a6', '#ffffff', '#6a7280')); } P(c, `M${x - r - 4} ${y + h - 10}A${r + 4} ${e} 0 0 0 ${x + r + 4} ${y + h - 10}V${y + h + 8}A${r + 4} ${e} 0 0 1 ${x - r - 4} ${y + h + 8}Z`, '#aab2c0'); el(c, x, y, r + 5, e + 3, '#a4acbb'); el(c, x, y, r - 4, e - 3, lg(c, x - r, y, x + r, y, '#ffffff', '#eceff5', '#d5dae4')); };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#ffffff', '#f3f5fa', '#dfe4ee'); c.fillRect(0, 0, W, H); sd(c, 850, 985, 760, 60, 0.35, '#33405f'); [[330, 300, 400, 985], [1300, 250, 1290, 985], [1420, 520, 1440, 985]].forEach(([x, y, X, Y]) => { ln(c, x, y, X, Y - 120, '#9aa3b4', 9); ln(c, X, Y - 130, X - 70, Y, '#8a93a5', 8); ln(c, X, Y - 130, X + 70, Y, '#8a93a5', 8); });
  const g = lg(c, 620, 620, 1040, 980, '#ff6a5a', '#e0303f', '#9d1630'); el(c, 830, 800, 190, 190, '#b9c0cd'); el(c, 830, 800, 180, 180, g); el(c, 830, 800, 158, 158, rg(c, 790, 740, 220, '#ffffff', '#f2f3f8', '#cfd5e2')); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.3; at(c, 830 + Math.cos(a) * 180, 800 + Math.sin(a) * 180, a, 1, () => rr(c, -16, -9, 32, 18, 5, '#dfe4ec', '#8d96a8', 2)); } ln(c, 690, 940, 650, 990, '#8a93a5', 12); ln(c, 970, 940, 1010, 990, '#8a93a5', 12);
  D.forEach(([x, y, r, h]) => shell(c, x, y, r, h, '#ff5a58', '#8f1230')); [[1060, 930, 1030, 990], [1320, 930, 1350, 990], [410, 850, 380, 990], [620, 850, 650, 990]].forEach(([a, b, d, e]) => ln(c, a, b - 20, d, e, '#98a1b3', 9)); };
const draw = (c: C, t: number) => {
  const hit = (o: number) => fr(t * 5 - o);
  const cym = (x: number, y: number, r: number, o: number) => { const u = hit(o), a = 0.22 * Math.exp(-3 * u) * Math.sin(u * 26); at(c, x, y, a - 0.08, 1, () => { el(c, 0, 0, r, r * 0.17, lg(c, -r, 0, r, 0, '#b5781c', '#ffe59a', '#d9a036', '#fff3c4', '#a0661a'), '#8a5a14', 2); el(c, 0, 0, r * 0.7, r * 0.11, null, '#9a661a66', 2); el(c, 0, -6, r * 0.2, r * 0.09, '#ffe9ae', '#9a661a', 2); ln(c, 0, -10, 0, -28, '#8a93a5', 8); }); };
  cym(330, 300, 190, 0.1); cym(1300, 250, 210, 0.6); cym(1420, 520, 130, 0.35); cym(1420, 542, 130, 0.35);
  D.forEach(([x, y, r, , o, col], k) => { const u = hit(o), e = r * 0.28, rp = Math.exp(-4 * u); el(c, x, y, (r - 10) * u, (e - 4) * u, null, al(col, rp), 5); const ra = mulberry32(k + 40), co = [col, mix(col, '#ffffff', 0.45), mix(col, '#200030', 0.15)];
    for (let i = 0; i < 26; i++) { const a = ra() * TAU, q = ra(), vv = 0.5 + ra() * 0.9, h = (360 * vv) * (1 - (2 * u * 1.02 - 1) ** 2), X = x + Math.cos(a) * r * (0.5 * q + u * 1.1 * q), Y = y + Math.sin(a) * e * q - h, R = (26 + ra() * 54) * (0.35 + u * 1.3), A = (1 - u) ** 1.3 * ss(0, 0.05, u); gl(c, X, Y, R * 1.5, col, A * 0.55, false); }
    for (let i = 0; i < 90; i++) { const a = ra() * TAU, q = Math.sqrt(ra()), vv = 0.35 + ra() * 1.15, h = 430 * vv * (1 - (2 * u - 1) ** 2), X = x + Math.cos(a) * r * q * (0.7 + u * 1.2), Y = y + Math.sin(a) * e * q - h, s = 2 + ra() * 6; c.globalAlpha = cl((1 - u) * 1.6) * ss(0, 0.04, u); el(c, X, Y, s, s, co[i % 3]); } c.globalAlpha = 1; });
  const b = Math.exp(-5 * fr(t * 10)); el(c, 830, 800, 120 + 26 * (1 - b), 120 + 26 * (1 - b), null, al('#ff3d7f', b * 0.5), 8);
};
export const C0608DrumKitPowder: React.FC = stage(bg, draw);
