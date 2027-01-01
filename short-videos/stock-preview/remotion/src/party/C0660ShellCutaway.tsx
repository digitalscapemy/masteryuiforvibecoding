import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peluru bunga api dalam keratan: bahagian berpisah dan bercantum. */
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#f7efdf', '#efe2c8'); c.fillRect(0, 0, W, H); for (let i = 0; i < 49; i++) ln(c, i * 40, 0, i * 40, H, '#c9b48a22', i % 5 ? 1 : 2); for (let i = 0; i < 28; i++) ln(c, 0, i * 40, W, i * 40, '#c9b48a22', i % 5 ? 1 : 2); nz(c, 0.06, 3, 2); };
const COL = [['#ff8a7a', '#d8402f', '#8a1f18'], ['#8fc8ff', '#2f7fd0', '#123f7a'], ['#ffe08a', '#e8a828', '#8f5c10'], ['#a8e8a0', '#3fa85a', '#1a5a34']];
const draw = (c: C, t: number) => {
  const g = ss(0.12, 0.88, 0.5 - 0.5 * Math.cos(TAU * t * 2)), cx = 640, cy = 540, d = 250 * g; sd(c, cx, 1010, 420 + 180 * g, 34, 0.25, '#5a3a1a'); const fl = 8 * wave(t, 2);
  c.save(); c.setLineDash([10, 12]); ln(c, cx - 190 - d, cy + fl, cx + 190 + d, cy + fl, al('#8a5a2a', g * 0.8), 3); ln(c, cx, cy - 190 - d * 0.55, cx, cy + 190, al('#8a5a2a', g * 0.8), 3); c.restore();
  const half = (s: number) => at(c, cx + s * d * 1.15, cy + fl, 0, [s, 1], () => { c.beginPath(); c.arc(0, 0, 250, -PI / 2, PI / 2); c.closePath(); c.fillStyle = rg(c, 90, -90, 330, '#e8b070', '#b8743a', '#7a4218'); c.fill(); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(0, 0, 246 * Math.cos(i * 0.16), 246, 0, -PI / 2, PI / 2); c.strokeStyle = '#5a2e1033'; c.lineWidth = 3; c.stroke(); ln(c, 0, -230 + i * 57, Math.sqrt(Math.max(0, 250 ** 2 - (-230 + i * 57) ** 2)), -230 + i * 57 + 5, '#5a2e1022', 3); } el(c, 0, 0, 34, 250, '#8a5426', '#5a2e10', 3); el(c, 0, 0, 25, 222, rg(c, 0, 0, 230, '#4a2410', '#6a3a18', '#a8703a')); });
  half(-1);
  const sh = (rx: number, n: number, q: number, sx: number) => { const P2: [number, number, number, number][] = []; for (let i = 0; i < n; i++) { const z = 1 - 2 * (i + 0.5) / n, a = i * 2.39996 + TAU * t * 2 * (q % 2 ? -1 : 1), r = Math.sqrt(1 - z * z); P2.push([Math.cos(a) * r * rx, z * rx, Math.sin(a) * r, i]); } P2.sort((a, b) => a[2] - b[2]); P2.forEach(([x, y, z, i]) => { const s = 17 * (0.85 + 0.2 * z), k = COL[(q + (i % 2)) % 4]; c.globalAlpha = z < -0.2 ? 0.55 : 1; ball(c, cx + x * sx, cy + y + fl, s, k[0], k[1], k[2]); c.globalAlpha = 1; }); };
  c.save(); c.globalAlpha = 1; sh(lp(196, 214, g), 64, 0, 1); c.restore(); sh(lp(132, 128, g), 32, 2, 1); ball(c, cx, cy + fl, 74, '#7a7a86', '#3a3a46', '#16161e'); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 66 * Math.sqrt(fr(i * 0.618)); el(c, cx + Math.cos(a) * r, cy + fl + Math.sin(a) * r, 6, 6, i % 2 ? '#5a5a68' : '#23232c'); } gl(c, cx, cy + fl, 130 + 20 * wave(t, 8), '#ff9a3a', 0.35 * g);
  c.save(); c.globalAlpha = 1 - ss(0.0, 0.35, g) * 1; if (g < 0.4) half(1); c.restore(); if (g >= 0.02) { c.globalAlpha = ss(0.0, 0.35, g); half(1); c.globalAlpha = 1; }
  const fy = cy - 250 - d * 0.5 + fl; P(c, `M${cx} ${fy + 60}V${fy - 20}C${cx} ${fy - 80} ${cx + 70} ${fy - 60} ${cx + 60} ${fy - 110}`, null, '#5a2e10', 15); P(c, `M${cx} ${fy + 60}V${fy - 20}C${cx} ${fy - 80} ${cx + 70} ${fy - 60} ${cx + 60} ${fy - 110}`, null, '#e8c890', 8); rr(c, cx - 26, fy - 10, 52, 46, 8, '#c8402f', '#7a1f18', 4); for (let i = 0; i < 12; i++) { const a = -PI / 2 + (i - 5.5) * 0.3, q = fr(t * 20 + i * 0.37), L = 20 + 46 * q; ln(c, cx + 60 + Math.cos(a) * L * 0.5, fy - 112 + Math.sin(a) * L * 0.5, cx + 60 + Math.cos(a) * L, fy - 112 + Math.sin(a) * L, al('#f08a1f', 1 - q), 4); } gl(c, cx + 60, fy - 112, 60, '#ffb03a', 0.9, false); el(c, cx + 60, fy - 112, 7, 7, '#fff8e0');
  [[cx + 250 + d * 1.15 + 20, 330, 1250, 300, '#b8743a'], [cx + 214, 480, 1250, 480, '#d8402f'], [cx + 74, 560, 1250, 660, '#3a3a46']].forEach(([x, y, X, Y, q], i) => { const o = ss(0.55, 0.9, g); c.globalAlpha = o; const px = i === 0 ? cx + d * 1.15 + 226 : (x as number), py = i === 0 ? 440 : (y as number); P(c, `M${px} ${py}L${1180 - i * 20} ${Y}H${1290}`, null, '#6a4a2a', 4); el(c, px, py, 9, 9, '#f7efdf', '#6a4a2a', 4); el(c, 1322, Y as number, 30, 30, q as string, '#6a4a2a', 4); rr(c, 1372, (Y as number) - 20, 230, 13, 6, '#6a4a2a88'); rr(c, 1372, (Y as number) + 8, 150, 13, 6, '#6a4a2a44'); void X; c.globalAlpha = 1; });
};
export const C0660ShellCutaway: React.FC = stage(bg, draw);
