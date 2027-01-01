import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Van pantai retro berlampu dengan papan luncur. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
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

const N1 = '#2a3a4a';
const bg = (c: C) => { ['#2f9a9a', '#5ab8a8', '#a0d0a8', '#f4dca0', '#ffbe82', '#ff9878'].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 102, W, 104); }); el(c, 1480, 520, 170, 170, '#fff3d0'); for (let i = 0; i < 5; i++) rr(c, 1300, 440 + i * 34, 360, 8 + i * 2, 0, i < 1 ? '#f4dca0' : i < 3 ? '#ffbe82' : '#ff9878'); nz(c, 0.07, 3, 3); };
const draw = (c: C, t: number) => {
  c.fillStyle = '#1f7f8a'; c.fillRect(0, 610, W, 200); for (let L = 0; L < 5; L++) { const y = 630 + L * 32, w = 220 + L * 40, off = fr(t * (L % 2 ? 2 : 1)) * w; let d = `M-300 ${y + 60}V${y}`; for (let x = -300; x < W + 300; x += w) d += `M${x + off} ${y + 20}q${w * 0.25} ${-30 - L * 4} ${w * 0.5} -4q${-w * 0.06} 12 ${-w * 0.16} 6q${w * 0.2} 30 ${w * 0.66} -2`; P(c, d, null, ['#8fd8c8', '#fff3d0', '#8fd8c8', '#fff3d0', '#ffffff'][L], 6 + L); } const s = 14 * wave(t, 2); P(c, `M-20 ${800 + s}Q300 ${770 + s} 700 ${800 + s}T1400 ${796 + s}T1940 ${806 + s}V1100H-20Z`, '#ffffffcc'); P(c, `M-20 ${816 + s}Q300 ${786 + s} 700 ${816 + s}T1400 ${812 + s}T1940 ${822 + s}V1100H-20Z`, '#e8b878'); P(c, 'M-20 860Q500 820 1000 856T1940 850V1100H-20Z', '#f4cf96');
  const X = 740, Y = 960, j = 2.4 * Math.abs(wave(t, 10)); el(c, X + 20, Y + 6, 500, 24, '#b8804a77'); c.save(); c.translate(0, -j); [[-250, -0.02, '#ff6f5a', '#fff3d0'], [-70, 0.02, '#ffd25a', '#2f9a9a']].forEach(([d, a, q, l], i) => at(c, X + 40, Y - 492 - i * 34, a as number, 1, () => { P(c, 'M-400 0Q-300 -28 0 -28T410 0Q300 28 0 28T-400 0Z', q as string, N1, 7); ln(c, -380, 0, 390, 0, l as string, 7); P(c, 'M-340 20L-380 60L-320 26Z', N1); void d; })); [-280, 260].forEach((d) => { rr(c, X + d - 8, Y - 540, 16, 90, 4, N1); });
  rr(c, X - 440, Y - 450, 880, 400, [90, 90, 40, 40], '#fff3d0', N1, 10); P(c, `M${X - 440} ${Y - 220}H${X + 440}V${Y - 90}Q${X + 440} ${Y - 50} ${X + 400} ${Y - 50}H${X - 400}Q${X - 440} ${Y - 50} ${X - 440} ${Y - 90}Z`, '#ff7f66', N1, 10); rr(c, X - 440, Y - 238, 880, 20, 0, '#ffffff', N1, 6); for (let i = 0; i < 5; i++) { const x = X - 396 + i * 160, last = i === 4; rr(c, x, Y - 394, last ? 130 : 138, 124, 22, '#8fd8d0', N1, 9); pl(c, [[x + 24, Y - 282], [x + 74, Y - 384], [x + 102, Y - 384], [x + 52, Y - 282]], '#ffffff77'); if (i && !last) { const sw = 5 * wave(t, 2, i * 0.2); P(c, `M${x + 8} ${Y - 386}Q${x + 44 + sw} ${Y - 330} ${x + 8} ${Y - 300}ZM${x + 130} ${Y - 386}Q${x + 94 + sw} ${Y - 330} ${x + 130} ${Y - 300}Z`, '#ffbe82'); } } ln(c, X - 70, Y - 218, X - 70, Y - 56, N1, 6); ln(c, X + 120, Y - 218, X + 120, Y - 56, N1, 6); rr(c, X - 50, Y - 180, 40, 13, 6, N1); rr(c, X + 140, Y - 180, 40, 13, 6, N1); [[-250, -140], [30, -130]].forEach(([dx, dy]) => { for (let k = 0; k < 6; k++) el(c, X + dx + Math.cos(k * TAU / 6) * 22, Y + dy + Math.sin(k * TAU / 6) * 22, 15, 15, '#fff3d0'); el(c, X + dx, Y + dy, 14, 14, '#ffd25a'); }); el(c, X + 404, Y - 152, 32, 36, '#fff6d8', N1, 9); gl(c, X + 420, Y - 152, 150, '#ffe8a0', 0.55 + 0.1 * wave(t, 5)); rr(c, X - 470, Y - 82, 940, 30, 14, '#d8dfe4', N1, 7); rr(c, X - 452, Y - 180, 22, 44, 8, '#ff3a3a', N1, 6);
  for (let i = 0; i < 17; i++) { const x = X - 424 + i * 53, y = Y - 452 + (i === 0 || i === 16 ? 24 : 0) + 15 * Math.abs(Math.sin(i * PI / 4)), on = (i + Math.floor(t * 16)) % 3 === 0, q = ['#ff5a5a', '#ffd25a', '#5ad8c8', '#ffffff'][i % 4]; if (on) gl(c, x, y, 54, q, 0.9); el(c, x, y, 11, 13, on ? q : mix(q, N1, 0.4), N1, 4); } c.restore();
  [X - 290, X + 290].forEach((x) => { P(c, `M${x - 92} ${Y - 52 - j}A92 92 0 0 1 ${x + 92} ${Y - 52 - j}Z`, N1); el(c, x, Y - 60, 70, 70, N1); el(c, x, Y - 60, 46, 46, '#fff3d0'); el(c, x, Y - 60, 34, 34, '#d8dfe4', N1, 5); for (let k = 0; k < 8; k++) el(c, x + Math.cos(k * TAU / 8) * 22, Y - 60 + Math.sin(k * TAU / 8) * 22, 4, 4, N1); });
  const sb = (x: number, a: number, q: string, l: string) => at(c, x, 1010, a, 1, () => { el(c, 30, -4, 60, 12, '#b8804a66'); P(c, 'M0 6C-56 -60 -64 -330 0 -460C64 -330 56 -60 0 6Z', q, N1, 8); ln(c, 0, -440, 0, -6, l, 7); P(c, 'M-52 -240Q0 -200 52 -240L54 -190Q0 -150 -54 -190Z', l); }); sb(1560, 0.13, '#5ad0c0', '#fff3d0'); sb(1680, 0.2, '#ffd25a', '#ff7f66'); [1, 0].forEach((k) => { const a = 0.04 * wave(t, 2, k * 0.2); void a; }); at(c, 1400, 1000, 0, 1, () => { rr(c, -70, -76, 140, 76, 10, '#fff3d0', N1, 7); rr(c, -76, -94, 152, 26, 10, '#ff7f66', N1, 7); ln(c, -40, -94, -40, -116, N1, 7); ln(c, 40, -94, 40, -116, N1, 7); ln(c, -40, -116, 40, -116, N1, 7); });
};
export const C0710SurfVan: React.FC = stage(bg, draw);
