import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hujan mengalir atas khemah lut sinar, lampu hangat di dalam. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const AX = 760, AY = 190, EL = [190, 430], ER = [1330, 430], GY = 900;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#3a4a5a', '#56687a', '#3f5058', '#222e34'); c.fillRect(0, 0, W, H); const r = mulberry32(8); bl(c, 16, (c) => { for (let i = 0; i < 60; i++) { const x = r() * W, y = 480 + r() * 260, s = 60 + r() * 120; el(c, x, y, s, s * 1.1, mix('#2a3f40', '#4a6a5a', r())); } for (let i = 0; i < 12; i++) el(c, r() * W, 500 + r() * 240, 12, 12, '#ffc46a55'); }); c.fillStyle = lg(c, 0, 780, 0, H, '#3a4f48', '#1c2826'); c.fillRect(0, 800, W, 280); bl(c, 12, (c) => { for (let i = 0; i < 9; i++) el(c, r() * W, 860 + r() * 190, 120 + r() * 160, 12 + r() * 14, '#8aa0b055'); }); bl(c, 40, (c) => { pl(c, [[AX, AY + 40], ER, [ER[0] + 30, GY], [EL[0] - 30, GY], EL], '#ffb85a66'); el(c, AX, GY + 40, 700, 90, '#ffb85a88'); }); pl(c, [[AX, AY], ER, [ER[0], GY], [EL[0], GY], EL], lg(c, 0, AY, 0, GY, '#ffdca044', '#ffc87a66', '#e8a05a55')); };
const draw = (c: C, t: number) => {
  const X = 760; el(c, X, GY + 20, 520, 34, '#1a1410aa'); [[480, 1], [1040, 1], [760, 1.16]].forEach(([x, s], k) => at(c, x, 760 + (k === 2 ? 50 : 0), 0, s, () => { [-1, 1].forEach((d) => { rr(c, d * 150 - 30, -70, 60, 84, 10, null, '#8a5a34', 8); rr(c, d * 150 - 34, 14, 68, 13, 4, '#b87a48'); ln(c, d * 150 - 26, 24, d * 150 - 26, 110, '#8a5a34', 7); ln(c, d * 150 + 26, 24, d * 150 + 26, 110, '#8a5a34', 7); }); P(c, 'M-120 0C-116 60 -124 90 -130 118Q0 142 130 118C124 90 116 60 120 0Z', lg(c, -130, 0, 130, 0, '#c8a888', '#fff4e0', '#b89878')); el(c, 0, 0, 122, 20, '#fffaf0'); for (let i = 0; i < 9; i++) el(c, -26 + (i * 17) % 54, -26 - (i * 11) % 30, 13, 11, ['#ffffff', '#f4b8a8', '#8aa870'][i % 3]); [-60, 60].forEach((d, j) => { const f = 1 + 0.12 * wave(t, 8, k * 0.3 + j * 0.5); gl(c, d, -46, 70 * f, '#ffc45a', 0.7); rr(c, d - 5, -38, 10, 38, 2, '#fffaf0'); P(c, `M${d - 4} -38Q${d - 7} -52 ${d} ${-66 * f}Q${d + 7} -52 ${d + 4} -38Z`, '#ffe08a'); }); })); for (let k = 0; k < 4; k++) { const f = (u: number) => { const x = lp(EL[0] + 20, ER[0] - 20, u), rf = x < AX ? lp(EL[1], AY, (x - EL[0]) / (AX - EL[0])) : lp(AY, ER[1], (x - AX) / (ER[0] - AX)); return [x, rf + 26 + k * 40 + 26 * Math.abs(Math.sin(u * PI * 4 + k)) + 3 * wave(t, 2, u + k * 0.2)]; }; cv(c, Array.from({length: 41}, (_, i) => f(i / 40)), '#3a2a1a99', 2.5); for (let i = 1; i < 14; i++) { const [x, y] = f(i / 14 + k * 0.02), b = 0.85 + 0.15 * wave(t, 3, i * 0.37 + k * 0.2); gl(c, x, y + 12, 56, '#ffb84a', 0.6 * b); el(c, x, y + 11, 6.5, 9, '#fff3c8'); } }
  const fm = (p: number[][], w: number) => { cv(c, p, '#2a3238', w); cv(c, p.map(([x, y]) => [x - 2, y - 2]), '#a8b8c0', w * 0.3); }; [0, 0.25, 0.5, 0.75, 1].forEach((u) => { const x = lp(EL[0], ER[0], u); ln(c, x, 430, x, GY, '#2a3238', 9); ln(c, x - 2, 430, x - 2, GY, '#a8b8c0', 2.5); }); [0.25, 0.75].forEach((u) => { const x = lp(EL[0], ER[0], u); ln(c, x, 430, AX, AY, '#2a323888', 5); void x; }); ln(c, EL[0], EL[1], ER[0], ER[1], '#2a3238', 9); ln(c, EL[0] - 14, EL[1] + 6, AX, AY, '#2a3238', 15); ln(c, AX, AY, ER[0] + 14, ER[1] + 6, '#2a3238', 15); ln(c, EL[0] - 14, EL[1] + 1, AX, AY - 5, '#c8d8e0', 4); ln(c, AX, AY - 5, ER[0] + 14, ER[1] + 1, '#c8d8e0', 4); void fm;
  for (let i = 0; i < 90; i++) { const r = mulberry32(i + 50), s = r() > 0.5 ? 1 : -1, u = fr(t * (2 + Math.floor(r() * 3)) + r()), k = r(), E = s > 0 ? ER : EL, x = lp(AX, E[0], lp(k * 0.8, 1, u)), y = lp(AY, E[1], lp(k * 0.8, 1, u)) - 4; ln(c, x - s * 26, y - 11, x, y, al('#e8f4fa', 0.75 * Math.sin(PI * Math.min(1, u * 1.1))), 4); } for (let i = 0; i < 70; i++) { const r = mulberry32(i + 200), x = EL[0] + 10 + r() * (ER[0] - EL[0] - 20), u = fr(t * (1 + Math.floor(r() * 2)) + r()), y = 436 + u * (GY - 450), w = 3 * Math.sin(u * 20 + i); P(c, `M${x + w * 0.4} ${y - 70}Q${x + w} ${y - 30} ${x} ${y}`, null, al('#eaf6fc', 0.26 * Math.sin(PI * u)), 3); el(c, x, y, 3.4, 5.4, al('#ffffff', 0.7 * Math.sin(PI * u))); } for (let i = 0; i < 40; i++) { const r = mulberry32(i + 320), s = i % 2 ? ER[0] + 12 : EL[0] - 12, u = fr(t * 6 + r()); el(c, s + (r() - 0.5) * 16, 440 + u * u * 460, 3, 9, al('#e8f4fa', 0.8)); }
  for (let i = 0; i < 240; i++) { const r = mulberry32(i + 500), u = fr(t * (9 + Math.floor(r() * 5)) + r()), x = r() * (W + 200) - u * 60, y = -60 + u * 1160, L = 40 + r() * 50, ins = x > EL[0] && x < ER[0] && y > lp(EL[1], AY, 1 - Math.abs(x - AX) / 570); if (ins && i % 3) continue; ln(c, x + 4, y - L, x, y, al('#d8e8f2', 0.16 + 0.24 * r()), 1.4 + r() * 1.6); } for (let i = 0; i < 46; i++) { const r = mulberry32(i + 800), u = fr(t * 5 + r()), x = r() * W, y = 880 + r() * 190; el(c, x, y, 26 * u, 7 * u, null, al('#d8e8f2', (1 - u) * 0.6), 2); } vg(c, 0.42);
};
export const C0748RainClearTent: React.FC = stage(bg, draw);
