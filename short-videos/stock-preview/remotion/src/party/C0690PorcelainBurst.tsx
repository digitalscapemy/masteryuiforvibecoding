import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Piring porselin berputar, corak letupan kobalt mekar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const CX = 700, CY = 540, BL = '#1c4fa8', DB = '#123a86';
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#efe6d6', '#e4d8c2', '#d4c4a8'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 270; i++) { ln(c, 0, i * 4, W, i * 4, r() > 0.5 ? '#ffffff2e' : '#8a74500f', 2); } for (let i = 0; i < 480; i++) ln(c, i * 4, 0, i * 4, H, r() > 0.5 ? '#ffffff28' : '#8a74500f', 2); bl(c, 36, (c) => { P(c, 'M1180 -40Q1240 500 1120 1120', null, '#8a745033', 60); el(c, CX + 46, CY + 60, 480, 480, '#5a46288a'); }); bl(c, 8, (c) => el(c, CX + 12, CY + 16, 474, 474, '#5a462877'));
  el(c, CX, CY, 472, 472, lg(c, CX - 400, CY - 400, CX + 400, CY + 400, '#ffffff', '#f4f7fb', '#d4dde8')); el(c, CX, CY, 330, 330, lg(c, CX + 260, CY + 260, CX - 260, CY - 260, '#ffffff', '#f2f5fa', '#ccd6e4')); el(c, CX, CY, 312, 312, lg(c, CX - 260, CY - 260, CX + 260, CY + 260, '#ffffff', '#f6f9fc', '#e4ebf3')); };
const brush = (c: C, x0: number, y0: number, x1: number, y1: number, w: number, q: string) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; at(c, x0, y0, a, 1, () => { P(c, `M0 0Q${L * 0.55} ${-w * 1.3} ${L} ${-w * 0.5}Q${L + w} 0 ${L} ${w * 0.5}Q${L * 0.55} ${w * 1.3} 0 0Z`, q); }); };
const draw = (c: C, t: number) => {
  at(c, CX, CY, TAU * t, 1, () => { const g0 = (o: number) => ss(0.08, 0.7, 0.5 - 0.5 * Math.cos(TAU * (2 * t - o))); const bst = (x: number, y: number, R: number, n: number, g: number) => { for (let i = 0; i < n; i++) { const a = i * TAU / n, L = R * (i % 2 ? 1 : 0.7) * (0.35 + 0.65 * g); brush(c, x + Math.cos(a) * R * 0.14, y + Math.sin(a) * R * 0.14, x + Math.cos(a) * L, y + Math.sin(a) * L, R * 0.05 + 2, al(i % 2 ? BL : '#4a7fd0', 0.9)); if (i % 2) el(c, x + Math.cos(a) * L * 1.12, y + Math.sin(a) * L * 1.12, R * 0.04 * g + 1, R * 0.04 * g + 1, DB); } el(c, x, y, R * 0.09, R * 0.09, DB); el(c, x, y, R * 0.04, R * 0.04, '#ffffff'); }; bst(0, 0, 196, 32, g0(0)); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.2; bst(Math.cos(a) * 252, Math.sin(a) * 252, 46, 14, g0(0.3 + i / 8)); } el(c, 0, 0, 320, 320, null, BL, 4); el(c, 0, 0, 332, 332, null, al(BL, 0.6), 2); el(c, 0, 0, 458, 458, null, BL, 7); el(c, 0, 0, 445, 445, null, al(BL, 0.6), 2); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; bst(Math.cos(a) * 392, Math.sin(a) * 392, 44, 12, g0(i / 12)); const b = a + TAU / 24; at(c, Math.cos(b) * 392, Math.sin(b) * 392, b + PI / 2, 1, () => { P(c, 'M0 34C-4 10 -40 8 -34 -14C-28 -32 -6 -22 -12 -6M0 34C4 10 40 8 34 -14C28 -32 6 -22 12 -6', null, BL, 4.5); el(c, 0, -26, 6, 9, DB); }); } });
  c.save(); c.beginPath(); c.arc(CX, CY, 470, 0, TAU); c.arc(CX, CY, 318, 0, TAU, true); c.clip(); c.globalAlpha = 0.5; el(c, CX - 120, CY - 330, 300, 90, rg(c, CX - 120, CY - 330, 260, '#ffffff', '#ffffff66', '#ffffff00'), null, 0, -0.35); c.restore(); el(c, CX - 110, CY - 120, 150, 80, '#ffffff33', null, 0, -0.7); 
  for (let k = 0; k < 3; k++) { const a = -0.6 + k * 0.05; void a; } c.save(); c.globalAlpha = 0.14; for (let i = 0; i < 8; i++) at(c, 1960, -20, 2 + i * 0.2 + 0.04 * wave(t, 2, i * 0.1), 2, () => P(c, 'M0 0C80 -40 200 -40 300 0C200 30 80 30 0 0Z', '#5a4628')); c.restore();
};
export const C0690PorcelainBurst: React.FC = stage(bg, draw);
