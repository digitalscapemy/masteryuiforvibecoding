import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lokomotif wap memancut bunga api dari cerobong. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const N1 = '#0c2b3a';
const bg = (c: C) => { ['#123f52', '#1a5566', '#2a7078', '#4a9088', '#8ab89a', '#e8cf9a'].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 128, W, 130); }); const r = mulberry32(5); for (let i = 0; i < 46; i++) star(c, r() * W, r() * 330, 6, 2, 4, 0, '#f6e6c0aa'); P(c, 'M0 760L240 560L420 680L700 480L960 700L1260 540L1520 690L1760 560L1920 660V900H0Z', '#2a6a72'); P(c, 'M700 480L760 560L700 590L650 545ZM240 560L290 620L230 640L200 606ZM1260 540L1320 600L1250 620L1210 580Z', '#f6e6c0'); P(c, 'M0 840Q400 740 900 800T1920 780V1080H0Z', '#1a4a56'); nz(c, 0.09, 3, 3); };
const draw = (c: C, t: number) => {
  const Y = 800, mv = 14; c.save(); c.translate(-((t * mv) % 1) * 320, 0); for (let i = -1; i < 9; i++) { const x = i * 320; P(c, `M${x} ${Y}H${x + 320}V1090H${x + 280}V${Y + 190}A120 120 0 0 0 ${x + 40} ${Y + 190}V1090H${x}Z`, '#c87a4a'); P(c, `M${x + 280} 1090V${Y + 190}A120 120 0 0 0 ${x + 40} ${Y + 190}`, null, '#8a4a30', 13); for (let k = 0; k < 7; k++) rr(c, x + 12 + ((k * 97) % 270), Y + 24 + ((k * 31) % 50), 40, 13, 3, k % 2 ? '#b0653c' : '#dc9460'); } c.restore(); rr(c, 0, Y - 16, W, 32, 0, '#e8a870'); rr(c, 0, Y + 16, W, 10, 0, '#8a4a30'); rr(c, 0, Y - 26, W, 10, 0, N1);
  const X = 1330, sh = 2.5 * wave(t, 40), bx = X + 208, by = Y - 330; const CO = ['#ffd25a', '#ff8a3a', '#fff0c8', '#ff5a4a'];
  for (let i = 0; i < 7; i++) { const u = fr(t * 3 + i / 7), s = 46 + 150 * u; el(c, bx - u * 1250, by - 30 - 210 * Math.sqrt(u), s * 1.2, s * 0.72, al('#f6e6c0', 0.4 * (1 - u))); el(c, bx - u * 1250 - s * 0.6, by - 210 * Math.sqrt(u), s * 0.9, s * 0.6, al('#f6e6c0', 0.34 * (1 - u))); }
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9); const x = bx - u * 1350 + 20, y = by - 40 - 330 * Math.sqrt(u) + 70 * Math.sin(i * 2.4), v = (u - 0.07) / 0.6; if (v > 0 && v < 1) { const e = 1 - (1 - v) ** 3, R = 110 + (i % 3) * 40, fd = 1 - ss(0.5, 1, v), q = CO[i % 4]; for (let L = 0; L < 2; L++) for (let j = 0; j < 12; j++) { const a = j * TAU / 12 + L * 0.26 + i, d = R * e * (L ? 0.6 : 1); at(c, x + Math.cos(a) * d, y + Math.sin(a) * d + 30 * v * v, a, 1, () => P(c, 'M-22 0Q0 -7 22 0Q0 7 -22 0Z', al(L ? '#fff0c8' : q, fd))); } } } for (let i = 0; i < 70; i++) { const u = fr(t * 6 + i * 0.618), a = -1.9 + ((i * 37) % 20) / 20 * 0.9, d = u * (160 + (i % 7) * 30); star(c, bx + Math.cos(a) * d - u * 200, by - 14 + Math.sin(a) * d + 90 * u * u, 10 * (1 - u) + 2, 3, 4, i, al(CO[i % 4], 1 - u)); } gl(c, bx, by - 20, 150, '#ffb04a', 0.8);
  c.save(); c.translate(0, sh); const coach = (x: number) => { rr(c, x, Y - 246, 420, 190, 10, '#a8342a', N1, 6); rr(c, x - 6, Y - 268, 432, 30, 12, '#f0dcb0', N1, 6); rr(c, x + 6, Y - 96, 408, 12, 0, '#f0dcb0'); for (let i = 0; i < 5; i++) { rr(c, x + 28 + i * 76, Y - 214, 54, 74, 8, '#ffd98a', N1, 5); } [90, 330].forEach((d) => [-36, 36].forEach((k) => wheel(x + d + k, 30))); ln(c, x - 22, Y - 74, x, Y - 74, N1, 12); }; const wheel = (x: number, r: number) => { el(c, x, Y - 26 - r, r, r, '#a8342a', N1, 7); at(c, x, Y - 26 - r, TAU * (r > 50 ? 12 : 24) * t, 1, () => { for (let i = 0; i < 4; i++) { ln(c, -r + 6, 0, r - 6, 0, N1, 5); c.rotate(PI / 4); } }); el(c, x, Y - 26 - r, r * 0.25, r * 0.25, '#f0dcb0', N1, 4); }; coach(X - 1420); coach(X - 980); 
  rr(c, X - 540, Y - 210, 210, 150, 8, N1); P(c, `M${X - 540} ${Y - 210}q50 -46 100 -20t110 20Z`, '#05161f'); [-490, -400].forEach((d) => wheel(X + d, 30)); rr(c, X - 320, Y - 300, 190, 240, 8, N1); rr(c, X - 340, Y - 326, 230, 28, 10, '#a8342a', N1, 5); rr(c, X - 290, Y - 270, 60, 70, 6, '#ffd98a'); rr(c, X - 216, Y - 270, 56, 70, 6, '#ffd98a'); rr(c, X - 140, Y - 242, 420, 130, [0, 60, 60, 0], lg(c, 0, Y - 242, 0, Y - 112, '#3a8a8a', '#1a5560', '#0c2b3a'), N1, 6); [-60, 40, 140, 230].forEach((d) => rr(c, X + d, Y - 244, 12, 134, 3, '#e8b04a')); rr(c, X - 150, Y - 116, 420, 28, 4, '#a8342a', N1, 5); P(c, `M${X + 180} ${Y - 240}L${X + 172} ${Y - 318}H${X + 244}L${X + 236} ${Y - 240}Z`, N1); rr(c, X + 160, Y - 334, 96, 20, 8, '#e8b04a', N1, 5); P(c, `M${X - 20} ${Y - 240}C${X - 20} ${Y - 290} ${X + 50} ${Y - 290} ${X + 50} ${Y - 240}Z`, '#e8b04a', N1, 5); el(c, X + 290, Y - 178, 20, 42, '#e8b04a', N1, 5); gl(c, X + 316, Y - 178, 200, '#ffe0a0', 0.55); pl(c, [[X + 300, Y - 200], [W + 20, Y - 290], [W + 20, Y - 60], [X + 300, Y - 156]], lg(c, X + 300, 0, W, 0, '#ffe0a066', '#ffe0a000')); pl(c, [[X + 262, Y - 88], [X + 350, Y - 30], [X + 240, Y - 30]], '#a8342a', N1, 5);
  [-90, 60, 190].forEach((d, i) => wheel(X + d, i < 2 ? 58 : 34)); wheel(X + 250, 26); const th = TAU * 12 * t, rx = Math.cos(th) * 30, ry = Math.sin(th) * 30; ln(c, X - 90 + rx, Y - 84 + ry, X + 60 + rx, Y - 84 + ry, '#f0dcb0', 13); ln(c, X + 60 + rx, Y - 84 + ry, X + 236 + rx * 0.6, Y - 92, '#e8b04a', 10); rr(c, X + 206, Y - 110, 66, 36, 6, '#e8b04a', N1, 5); c.restore();
};
export const C0683SteamTrainSparks: React.FC = stage(bg, draw);
