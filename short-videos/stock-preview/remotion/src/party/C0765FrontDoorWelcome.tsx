import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu depan biru kobalt terbuka di anjung bata. */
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

const DX = 1100, DY = 250, DW = 320, DH = 620;
const bg = (c: C) => { c.fillStyle = '#b85a44'; c.fillRect(0, 0, W, 870); for (let j = 0; j < 23; j++) for (let i = -1; i < 20; i++) { const r = mulberry32(j * 40 + i + 3); rr(c, i * 102 + (j % 2) * 51, j * 38, 97, 33, 3, mix(['#c4644c', '#ce7058', '#b4543f', '#d47c62'][Math.floor(r() * 4)], '#8a3a2c', r() * 0.2)); } rr(c, 0, 868, W, 60, 0, '#e8e0d4'); rr(c, 0, 868, W, 12, 0, '#fffaf0'); rr(c, 0, 928, W, 160, 0, '#c8beb0'); for (let i = 0; i < 9; i++) ln(c, i * 240 - 40, 928, i * 260 - 120, H, '#a89e90', 5); ln(c, 0, 1004, W, 1004, '#a89e90', 5); rr(c, DX - 90, DY - 150, DW + 180, 40, 6, '#fffaf0'); pl(c, [[DX - 110, DY - 148], [DX + DW / 2, DY - 236], [DX + DW + 110, DY - 148]], '#fffaf0'); pl(c, [[DX - 50, DY - 162], [DX + DW / 2, DY - 216], [DX + DW + 50, DY - 162]], '#e0d6c6'); [DX - 76, DX + DW + 22].forEach((x) => { rr(c, x, DY - 110, 54, DH + 110, 2, lg(c, x, 0, x + 54, 0, '#ffffff', '#efe6d8', '#d8ccba')); [12, 26, 40].forEach((k) => ln(c, x + k, DY - 80, x + k, DY + DH - 20, '#d8ccba', 4)); }); rr(c, DX - 24, DY - 110, DW + 48, 112, 0, '#fffaf0'); c.save(); c.beginPath(); c.rect(DX, DY - 84, DW, 64); c.clip(); c.fillStyle = '#a8d4e8'; c.fillRect(DX, DY - 84, DW, 64); for (let i = 0; i < 5; i++) ln(c, DX + i * 80, DY - 84, DX + i * 80, DY, '#fffaf0', 9); c.restore(); rr(c, DX, DY, DW, DH, 0, lg(c, 0, DY, 0, DY + DH, '#ffdf9a', '#ffe9b8', '#f8c878')); rr(c, DX + 40, DY + 130, 120, 150, 4, '#ffffff', '#c8964a', 8); el(c, DX + 100, DY + 220, 34, 30, '#8ac0a0'); rr(c, DX, DY + DH - 120, DW, 120, 0, '#d8a060'); pl(c, [[DX + 190, DY + 430], [DX + 300, DY + 430], [DX + 300, DY + 446], [DX + 190, DY + 446]], '#a8703c'); [200, 288].forEach((k) => ln(c, DX + k, DY + 446, DX + k, DY + 530, '#a8703c', 9)); rr(c, DX + 226, DY + 380, 38, 50, 6, '#5a9ab0'); for (let i = 0; i < 5; i++) at(c, DX + 245, DY + 382, -1.57 + (i - 2) * 0.4, 1, () => P(c, 'M0 0Q34 -18 66 0Q34 16 0 0Z', '#5aa060')); pl(c, [[DX - 30, 872], [DX + DW + 30, 872], [DX + DW + 70, 926], [DX - 70, 926]], '#8a6a44'); pl(c, [[DX - 8, 880], [DX + DW + 8, 880], [DX + DW + 38, 918], [DX - 38, 918]], null, '#e8d0a0', 5); };
const draw = (c: C, t: number) => {
  const o = 0.16 + 0.68 * (0.5 - 0.5 * Math.cos(TAU * t)), g = o; c.save(); c.globalCompositeOperation = 'lighter'; pl(c, [[DX + 10, 872], [DX + DW * g + 10, 872], [DX + DW * g + 220, H], [DX - 220, H]], lg(c, 0, 872, 0, H, al('#ffb84a', 0.5), al('#ffb84a', 0.05))); c.restore(); gl(c, DX + 120, DY + 320, 620, '#ffc86a', 0.26 * g + 0.04); const w = DW * Math.cos(o * 1.5), sk = 74 * Math.sin(o * 1.5), x1 = DX + DW, x0 = x1 - w, V = (u: number, v: number) => [lp(x0, x1, u), lp(DY - sk * (1 - u) * 0.55, DY + DH + sk * (1 - u), v)], Q = (a: number, b: number, d: number, e: number, q: string, s?: string, lw = 0) => pl(c, [V(a, b), V(d, b), V(d, e), V(a, e)], q, s, lw); Q(0, 0, 1, 1, mix('#1f4fc8', '#0a2a7a', o * 0.5)); [[0.1, 0.07, 0.46, 0.4], [0.54, 0.07, 0.9, 0.4], [0.1, 0.56, 0.46, 0.93], [0.54, 0.56, 0.9, 0.93]].forEach(([a, b, d, e]) => { Q(a, b, d, e, mix('#153c9e', '#081f5c', o * 0.5)); Q(a + 0.03, b + 0.018, d - 0.03, e - 0.018, mix('#2f62dc', '#12389a', o * 0.5)); }); const wr = V(0.5, 0.24), ws = w / DW; at(c, wr[0], wr[1], 0.04 * wave(t, 2), [Math.max(0.05, ws), 1], () => { for (let i = 0; i < 26; i++) { const a = i * TAU / 26; at(c, Math.cos(a) * 74, Math.sin(a) * 74, a + 1.2, 1, () => P(c, 'M-4 0C10 -18 34 -18 48 0C34 16 10 16 -4 0Z', i % 2 ? '#5aa060' : '#3f8a4c')); } for (let i = 0; i < 7; i++) el(c, Math.cos(i * 0.9) * 76, Math.sin(i * 0.9) * 76, 12, 12, i % 2 ? '#ffb03a' : '#f0603f'); [-1, 1].forEach((d) => { P(c, `M0 80C${d * 20} 50 ${d * 60} 54 ${d * 54} 84C${d * 46} 106 ${d * 16} 100 0 80Z`, '#ffffff'); P(c, `M0 80L${d * 34} 140L${d * 12} 130Z`, '#f0e8d8'); }); }); const kn = V(0.08, 0.5); el(c, kn[0], kn[1], Math.max(4, 13 * ws + 4), 14, '#ffd05a', '#a8742a', 3); ln(c, x0, V(0, 0)[1], x0, V(0, 1)[1], '#6a94f4', 5);
  [[DX - 190, 1], [DX + DW + 190, 1.05], [DX - 300, 0.75]].forEach(([x, s], i) => at(c, x, 880, 0, s, () => { el(c, 0, 4, 80, 10, '#5a3a2a55'); for (let k = 0; k < 15; k++) { const a = -PI / 2 + (k - 7) * 0.17 + 0.05 * wave(t, 2, k * 0.07 + i * 0.3); at(c, 0, -100, a, 1, () => { P(c, `M0 0Q${90 + (k % 3) * 26} -24 ${190 + (k % 3) * 40} 0Q${90 + (k % 3) * 26} 22 0 0Z`, ['#3f8a4c', '#5aa860', '#7cc070'][k % 3]); ln(c, 6, 0, 170, 0, '#2f6a3c55', 3); }); } P(c, 'M-62 -110H62L48 0H-48Z', i === 1 ? '#ffc04a' : '#fff4e4'); rr(c, -70, -124, 140, 26, 5, i === 1 ? '#ffd47a' : '#ffffff'); rr(c, -58, -76, 116, 12, 0, i === 1 ? '#fff4e4' : '#1f4fc8'); })); [DX - 130, DX + DW + 130].forEach((x, i) => { const f = 1 + 0.06 * wave(t, 5, i * 0.4); gl(c, x, DY + 90, 190 * f, '#ffc86a', 0.7); rr(c, x - 6, DY + 6, 12, 40, 3, '#2a2a34'); P(c, `M${x - 30} ${DY + 46}H${x + 30}L${x + 22} ${DY + 130}H${x - 22}Z`, '#ffe8a8', '#2a2a34', 7); P(c, `M${x - 38} ${DY + 48}L${x} ${DY + 14}L${x + 38} ${DY + 48}Z`, '#2a2a34'); el(c, x, DY + 92, 9, 18 * f, '#ffffff'); }); for (let i = 0; i < 26; i++) { const u = fr(t * (1 + i % 2) + i * 0.618), x = -60 + u * 2040, y = 120 + fr(i * 0.377) * 760 + 130 * Math.sin(u * 7 + i) + 120 * u; at(c, x, y, i + u * 10, [1, 0.45 + 0.55 * Math.sin(u * 15 + i)], () => { P(c, 'M0 -22C18 -14 20 10 0 24C-20 10 -18 -14 0 -22Z', ['#ffb03a', '#f0803a', '#ffd86a', '#e8503a'][i % 4]); ln(c, 0, -16, 0, 30, '#8a4a1a88', 2.5); }); }
};
export const C0765FrontDoorWelcome: React.FC = stage(bg, draw);
