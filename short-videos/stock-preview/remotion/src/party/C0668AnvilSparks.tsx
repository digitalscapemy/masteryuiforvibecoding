import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tukul mengetuk andas, percik emas memancar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const AX = 1230, AY = 690;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#160604', '#2e0d07', '#120403'); c.fillRect(0, 0, W, H); bl(c, 50, (c) => { el(c, 1230, 560, 620, 420, '#b0361455'); el(c, 1700, 700, 180, 220, '#ff7a2a77'); }); for (let i = 0; i < 12; i++) { const x = 60 + i * 74, h = 120 + ((i * 53) % 130); ln(c, x, 130, x, 130 + h, '#0c0302', 11); [(y: number) => rr(c, x - 22, y, 44, 34, 6, '#0c0302'), (y: number) => P(c, `M${x - 20} ${y + 40}L${x} ${y}L${x + 20} ${y + 40}Z`, '#0c0302'), (y: number) => el(c, x, y + 16, 20, 20, null, '#0c0302', 11)][i % 3](130 + h); } rr(c, -10, 116, 1000, 18, 4, '#0c0302'); P(c, 'M1560 1080V560Q1560 430 1710 430T1860 560V1080Z', '#0c0302'); P(c, 'M1610 800V590Q1610 490 1710 490T1810 590V800Z', lg(c, 0, 490, 0, 800, '#7a1f08', '#ffb04a', '#ff5a1f')); P(c, 'M0 960H1920V1080H0Z', '#0a0302'); };
const draw = (c: C, t: number) => {
  const n = 5, f = t * n, u = fr(f), hit = Math.exp(-4.2 * u) * ss(0, 0.04, u); gl(c, 1710, 660, 330, '#ff8a2a', 0.4 + 0.08 * wave(t, 9)); gl(c, AX - 20, AY - 20, 800, '#ff8a2a', 0.2 + 0.6 * hit); rr(c, AX - 170, 850, 340, 240, 10, '#1a0a06', '#5a200e', 4); for (let i = 0; i < 7; i++) ln(c, AX - 140 + i * 46, 866, AX - 146 + i * 46, 1070, '#3a140a', 5);
  const K = lg(c, AX - 300, 0, AX + 300, 0, '#1a0806', '#3a1810', '#1a0806'); P(c, `M${AX - 330} ${AY + 10}C${AX - 250} ${AY + 62} ${AX - 190} ${AY + 76} ${AX - 150} ${AY + 80}V${AY + 96}H${AX - 90}C${AX - 70} ${AY + 130} ${AX - 90} ${AY + 150} ${AX - 150} ${AY + 166}H${AX + 150}C${AX + 90} ${AY + 150} ${AX + 70} ${AY + 130} ${AX + 90} ${AY + 96}H${AX + 210}V${AY}H${AX - 150}V${AY + 10}Z`, K, '#8a3414', 3); ln(c, AX - 320, AY + 10, AX + 208, AY + 1, al('#ffb870', 0.5 + 0.5 * hit), 7);
  const mx = AX - 10; rr(c, mx - 130, AY - 26, 260, 26, 8, lg(c, mx - 130, 0, mx + 130, 0, '#c83a10', '#ffb04a', '#fff3c8', '#ffb04a', '#c83a10')); gl(c, mx, AY - 14, 210, '#ff9a3a', 0.6 + 0.3 * hit);
  const an = u < 0.16 ? lp(0.0, 0.06, u / 0.16) : u < 0.62 ? lp(0.06, 1.05, ss(0.16, 0.62, u)) : lp(1.05, 0, ((u - 0.62) / 0.38) ** 2.6); at(c, mx + 560, AY - 90, an, 1, () => { rr(c, -560, -15, 640, 30, 12, lg(c, 0, -15, 0, 15, '#8a4a22', '#3a1a0c')); rr(c, -640, -76, 130, 140, 12, lg(c, -640, -76, -510, 64, '#8a8078', '#3a3230', '#15100f'), '#0a0504', 4); rr(c, -646, 40, 142, 26, 6, lg(c, 0, 40, 0, 66, '#a89a90', '#4a403c')); rr(c, -634, -70, 12, 104, 5, '#ffb07055'); });
  c.globalCompositeOperation = 'lighter'; for (let b = 0; b < 2; b++) for (let i = 0; i < 260; i++) { const fi = Math.floor(f) - b, w0 = (u + b) / 1.7; if (w0 > 1) continue; const r = mulberry32(i + (((fi % n) + n) % n) * 300), a = -PI * (0.04 + 0.92 * r()), v = 300 + r() * r() * 1300, p = (q: number) => [mx + (r0 - 0.5) * 60 + Math.cos(a) * v * q * (1 - 0.3 * q), AY - 16 + Math.sin(a) * v * 0.8 * q * (1 - 0.3 * q) + 900 * q * q], r0 = r(), A = p(w0), D = p(Math.max(0, w0 - 0.035)); if (A[1] > 960) { A[1] = 960 - Math.abs(Math.sin(w0 * 30)) * 20 * (1 - w0); D[1] = Math.min(D[1], 960); } const o = (1 - w0) ** 1.3 * ss(0, 0.02, w0); ln(c, D[0], D[1], A[0], A[1], al(r() > 0.35 ? '#ffb04a' : '#fff3d0', o), 1.4 + r() * 3); if (i % 9 === 0) star(c, A[0], A[1], 15 * o, 3, 4, a, al('#ffe0a0', o)); } c.globalCompositeOperation = 'source-over'; gl(c, mx, AY - 20, 300, '#fff0c0', hit * 0.9); vg(c, 0.5);
};
export const C0668AnvilSparks: React.FC = stage(bg, draw);
