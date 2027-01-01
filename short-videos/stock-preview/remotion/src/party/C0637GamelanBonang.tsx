import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bonang gamelan dipukul bergilir atas rak ukir, latar batik kawung. */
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

const bg = (c: C) => { c.fillStyle = '#16244a'; c.fillRect(0, 0, W, H); for (let y = -1; y < 10; y++) for (let x = -1; x < 16; x++) { const X = x * 132, Y = y * 132; for (let k = 0; k < 4; k++) at(c, X, Y, k * PI / 2 + PI / 4, 1, () => { P(c, 'M0 -14C-34 -36 -34 -70 0 -86C34 -70 34 -36 0 -14Z', '#22366a', '#8a5a2c', 3); ln(c, 0, -34, 0, -66, '#c98f4a', 3); el(c, 0, -50, 3, 3, '#f0d9a8'); }); el(c, X, Y, 7, 7, '#c98f4a'); el(c, X + 66, Y + 66, 5, 5, '#f0d9a866'); } c.fillStyle = lg(c, 0, 0, 0, H, '#101a38e0', '#16244a77', '#0c132af0'); c.fillRect(0, 0, W, H); bl(c, 50, (c) => el(c, 960, 620, 800, 200, '#c9803a55'));
  sd(c, 960, 1040, 960, 50, 0.8); P(c, 'M150 690H1770L1820 1000H100Z', '#2b140a'); P(c, 'M110 860H1810V1000Q1700 1050 1600 1000Q1480 960 1360 1010Q1160 1060 960 1000Q760 1060 560 1010Q440 960 320 1000Q220 1050 110 1000Z', lg(c, 0, 860, 0, 1040, '#9a4f20', '#5a2a10', '#3a180a'), '#e0a54a', 4); rr(c, 96, 840, 1728, 34, 10, lg(c, 0, 840, 0, 874, '#d99a4a', '#7a3a16'), '#f0c36a', 2); for (let i = 0; i < 13; i++) { const x = 180 + i * 130; P(c, `M${x} 900C${x - 46} 900 ${x - 46} 960 ${x} 960C${x + 30} 960 ${x + 30} 924 ${x + 4} 924C${x - 14} 924 ${x - 14} 944 ${x} 944`, null, '#f0c36a', 6); el(c, x + 62, 926, 9, 9, '#c8402c', '#f0c36a', 3); } rr(c, 150, 680, 1620, 20, 8, '#7a3a16', '#e0a54a', 2); };
const pot = (c: C, x: number, y: number, r: number, h: number) => { const e = r * 0.42; el(c, x, y + 46, r * 0.95, e * 0.8, '#00000088'); P(c, `M${x - r} ${y}C${x - r} ${y + 60} ${x - r * 0.7} ${y + 74} ${x} ${y + 76}C${x + r * 0.7} ${y + 74} ${x + r} ${y + 60} ${x + r} ${y}Z`, lg(c, x - r, 0, x + r, 0, '#5a2c0c', '#c8842e', '#ffe2a0', '#a8641e', '#4a220a')); el(c, x, y, r, e, lg(c, x - r, y - e, x + r, y + e, '#ffe9b0', '#c98a34', '#7a4414'), '#4a220a', 2); el(c, x, y - 2, r * 0.72, e * 0.72, lg(c, x - r, y - e, x + r, y + e, '#a8682a', '#e8b65a')); el(c, x, y - 12, r * 0.3, e * 0.5, '#6a3a10'); el(c, x, y - 20, r * 0.29, e * 0.5, rg(c, x - 10, y - 30, r * 0.5, '#fffbe0', '#f0c060', '#9a5a1c')); if (h > 0.01) { gl(c, x, y - 10, r * 1.9, '#ffc45a', h * 0.8); } };
const draw = (c: C, t: number) => {
  const pos = [...Array.from({length: 6}, (_, i) => [300 + i * 264, 690, 112]), ...Array.from({length: 6}, (_, i) => [260 + i * 280, 800, 126])], seq = [0, 7, 2, 9, 4, 11, 3, 8, 1, 10, 5, 6, 2, 9, 0, 7]; const hit = (i: number) => { let m = 1; seq.forEach((s, j) => { if (s === i) m = Math.min(m, fr(t * 2 - j / 16) * 3); }); return m; };
  pos.forEach(([x, y, r], i) => { const u = hit(i), h = u < 1 ? Math.exp(-3.5 * u) * ss(0, 0.05, u) : 0; for (let k = 0; k < 3; k++) { const v = u * 1.1 - k * 0.14; if (v > 0 && v < 1) el(c, x, y - 20 - v * 160, r * (0.5 + v * 1.2), r * 0.42 * (0.5 + v * 1.2), null, al('#ffd98a', (1 - v) * 0.8), 5 * (1 - v) + 1); } pot(c, x, y + 3 * h * Math.sin(u * 60), r, h); });
  [0, 1].forEach((m) => { const f = t * 32, i = Math.floor(f), v = f - i, own = i % 2 === m, g = (j: number) => pos[seq[((j % 16) + 16) % 16]], A = own ? g(i) : g(i - 1), B = own ? g(i) : g(i + 1), e = ss(0.1, 0.9, v), x = lp(A[0], B[0], e), y = lp(A[1], B[1], e), li = own ? 90 * ss(0.1, 1, v) : 90 * (1 - ss(0.55, 1, v)) + 40 * Math.sin(PI * v); const X = x, Y = y - 52 - li, hx = X + (m ? 190 : -190), hy = Y - 220; ln(c, X + (m ? 30 : -30), Y - 36, hx, hy, lg(c, X, Y, hx, hy, '#f0c98a', '#9a5a24'), 14); at(c, X, Y, m ? 0.7 : -0.7, 1, () => { rr(c, -18, -56, 36, 74, 14, lg(c, -18, 0, 18, 0, '#8a1f1c', '#e04a38', '#7a1614'), '#3a0a08', 2); for (let k = 0; k < 6; k++) ln(c, -17, -46 + k * 11, 17, -42 + k * 11, '#ffd9a055', 3); }); });
  for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); gl(c, ((i * 283) % W) + 30 * wave(t, 1, i * 0.2), 700 - u * 640, 5 + (i % 4) * 4, '#ffd98a', Math.sin(PI * u) * 0.5); } vg(c, 0.45);
};
export const C0637GamelanBonang: React.FC = stage(bg, draw);
