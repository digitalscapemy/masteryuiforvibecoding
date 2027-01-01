import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kelapa bergolek menjatuhkan pin buluh. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const V = (x: number, z: number, y = 0) => { const k = 820 / (820 + z); return [960 + x * k, 440 + (520 - y) * k, k]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 460, '#5fc8ec', '#c8f0f0'); c.fillRect(0, 0, W, 470); el(c, 420, 150, 70, 70, '#fffbe0'); gl(c, 420, 150, 280, '#fffbe0', 0.5); c.fillStyle = lg(c, 0, 370, 0, 480, '#1f9ac0', '#5fd8dc'); c.fillRect(0, 370, W, 130); P(c, 'M1240 372Q1400 290 1600 330T1920 340V372Z', '#4aa88a'); c.fillStyle = lg(c, 0, 470, 0, H, '#fbe6b8', '#f4d298', '#e4bb7a'); P(c, 'M0 486Q500 464 1000 482T1920 474V1080H0Z', c.fillStyle); const r = mulberry32(4); for (let i = 0; i < 1400; i++) { const [x, y, k] = V((r() - 0.5) * 5000, 3000 * r() ** 2 - 140); if (y > 490) el(c, x, y, 4 * k, 2.4 * k, r() > 0.5 ? '#fff4d8' : '#c89a5a'); } for (const s of [-1, 1]) { const a = V(s * 330, -200), b = V(s * 330, 1000); P(c, `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, null, '#b8864a', 20); P(c, `M${a[0]} ${a[1] - 6}L${b[0]} ${b[1] - 3}`, null, '#e8c080', 9); } };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 12; i++) rr(c, fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 140, 384 + i * 7, 60 + (i % 4) * 30, 3, 2, '#ffffff77'); P(c, `M-20 ${480 + 6 * wave(t, 2)}Q480 ${462 + 8 * wave(t, 2)} 960 ${480 + 6 * wave(t, 2)}T1940 ${474 + 6 * wave(t, 2)}`, null, '#ffffff', 9);
  const u = fr(t * 2 + 0.2), hit = 0.36, zb = lp(-520, 560, u / hit * 0.95), pins: number[][] = []; for (let R = 0; R < 4; R++) for (let i = 0; i <= R; i++) pins.push([(i - R / 2) * 128, 480 + R * 110, R]); const it: [number, () => void][] = []; pins.forEach(([x, z], n) => { const r = mulberry32(n + 3), h0 = hit + 0.02 + (z - 480) / 360 * 0.05, v = (u - h0) / 0.24, up = ss(0.72, 0.92, u); const dir = (x === 0 ? (n % 2 ? 1 : -1) : Math.sign(x)) * (1 + r() * 0.3); let a = 0, dx = 0, dz = 0, hh = 0; if (v > 0) { const f = cl(v); a = dir * (PI / 2) * (1 - (1 - f) ** 2) * (1 + 0.06 * Math.sin(f * 14) * (1 - f)); dx = dir * 90 * f; dz = 60 * f; hh = 120 * 4 * f * (1 - f) * (0.5 + r()); } a *= 1 - up; dx *= 1 - up; dz *= 1 - up; hh += 50 * Math.sin(PI * up); const ov = up > 0 && up < 1 ? 0 : u > 0.92 ? dir * 0.07 * Math.sin((u - 0.92) * 90) * Math.exp(-(u - 0.92) * 50) : 0; it.push([z + dz, () => { const [X, Y, k] = V(x + dx, z + dz), L = V(x + dx, z + dz, hh); sd(c, X + 26 * k, Y + 3 * k, (70 + Math.abs(Math.sin(a)) * 130) * k, 17 * k, 0.4, '#8a5a24'); at(c, L[0], L[1], a + ov, k, () => { const o = Math.abs(a) > 1.2 ? -28 : 0; c.translate(0, o * 0); rr(c, -34, -300, 68, 300, 12, lg(c, -34, 0, 34, 0, '#7a9a3a', '#c8dc7a', '#e0f09a', '#94b048', '#5a7a2a')); [-70, -150, -232].forEach((y) => { rr(c, -37, y, 74, 13, 6, '#e0ecA0'); rr(c, -36, y + 12, 72, 5, 2, '#5a7a2a88'); }); rr(c, -36, -210, 72, 36, 0, ['#ff6f5a', '#ffc83a', '#3fb8c8', '#ff8ab8'][n % 4]); el(c, 0, -300, 34, 11, '#f4f8c8', '#7a9a3a', 5); el(c, 0, -300, 17, 5, '#8aa04a'); }); }]); });
  const zz = Math.min(zb, 2400); if (u < 0.66) it.push([zz, () => { const [X, Y, k] = V(20 * Math.sin(u * 6), zz), r = 104 * k, fd = 1 - ss(0.56, 0.66, u); c.globalAlpha = fd; sd(c, X + 50 * k, Y + 4 * k, r * 1.5, r * 0.3, 0.5, '#8a5a24'); ball(c, X, Y - r, r, '#b88a58', '#7a4e2c', '#3a2010'); c.save(); c.beginPath(); c.arc(X, Y - r, r, 0, TAU); c.clip(); const q = mulberry32(8), rot = zz / 104; for (let i = 0; i < 90; i++) { const la = (q() - 0.5) * 2.6, a = q() * TAU + rot, cz = Math.cos(a); if (cz < 0) continue; const x = Math.sin(la) * r, y = -Math.sin(a) * Math.cos(la) * r; P(c, `M${X + x - 10 * k} ${Y - r + y}q${10 * k} ${-7 * k} ${22 * k} ${2 * k}`, null, q() > 0.5 ? '#d8b08088' : '#2a160a88', 4 * k); } const e = -rot + 0.0; for (let i = 0; i < 3; i++) { const a = rot + 0.9, b = (i - 1) * 0.3 * (i === 1 ? 0 : 1), cz = Math.cos(a + (i === 1 ? -0.3 : 0.2)); if (cz > 0.1) el(c, X + Math.sin(b) * r, Y - r - Math.sin(a + (i === 1 ? -0.3 : 0.2)) * r, 15 * k, 15 * k * cz, '#1f0f06'); } void e; c.restore(); c.globalAlpha = 1; for (let i = 0; i < 8; i++) { const v = fr(t * 20 + i / 8); const d = V(((i * 37) % 160) - 80, zz - 60 - v * 120, 40 * v * (1 - v) * 4); el(c, d[0], d[1], 13 * d[2] * (1 - v), 9 * d[2] * (1 - v), al('#fbe6b8', fd)); } }]); it.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); const h = (u - hit - 0.01) * 7; if (h > 0 && h < 1) { const [X, Y, k] = V(0, 480, 150); star(c, X, Y, 210 * k * (0.5 + h), 80 * k * (0.5 + h), 10, h, al('#fff6c8', (1 - h) * 0.9)); }
  for (let i = 0; i < 7; i++) at(c, 1950, 10, PI - 0.1 - i * 0.24 + 0.05 * wave(t, 2, i * 0.1), 1.1, () => { P(c, 'M0 0C100 -50 270 -40 400 40C270 20 100 20 0 0Z', i % 2 ? '#2f8a5a' : '#3fa86a'); ln(c, 20, 0, 370, 26, '#7ad090', 4); });
};
export const C0726CoconutBowling: React.FC = stage(bg, draw);
