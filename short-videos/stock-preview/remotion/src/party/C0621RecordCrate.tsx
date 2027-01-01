import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Sampul piring hitam diselak satu demi satu dalam kotak kayu isometrik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
/** Kotak isometrik: x,y tapak, z bawah, saiz, warna atas/kiri/kanan. */
const box = (c: C, I: (x: number, y: number, z?: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, t: string, l: string, r: string) => { pl(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], l, l, 0.8); pl(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], r, r, 0.8); pl(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], t, t, 0.8); };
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

const I = iso(1240, 330, 62), N = 12;
const bg = (c: C) => { c.fillStyle = '#e6ad3c'; c.fillRect(0, 0, W, H); for (let i = -14; i < 16; i++) for (let j = -14; j < 16; j++) if ((i + j) % 2 === 0) pl(c, [I(i * 2, j * 2, -2), I(i * 2 + 2, j * 2, -2), I(i * 2 + 2, j * 2 + 2, -2), I(i * 2, j * 2 + 2, -2)], '#dda132'); pl(c, [I(-1, 12, -2), I(6, 12, -2), I(11, 12, -2), I(11, 1, -2), I(6, -1, -2)], '#a9701d55'); };
const art = (c: C, k: number, q: (u: number, v: number) => number[]) => { const A = ['#157a7c', '#f2e6cb', '#d9532f', '#1f3d4d', '#f4c95d', '#7fb7a8'], a = A[k % 6], b = A[(k * 2 + 1) % 6], d = A[(k * 3 + 2) % 6]; pl(c, [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], a, '#10282f', 2); const cir = (x: number, y: number, r: number, f: string) => pl(c, Array.from({length: 28}, (_, i) => q(x + Math.cos(i * TAU / 28) * r, y + Math.sin(i * TAU / 28) * r)), f); const b2 = b === a ? '#fff7e4' : b, d2 = d === a || d === b2 ? '#10282f' : d;
  if (k % 4 === 0) { cir(0.5, 0.5, 0.36, b2); cir(0.5, 0.5, 0.22, d2); cir(0.5, 0.5, 0.08, a); } else if (k % 4 === 1) { for (let i = 0; i < 5; i++) pl(c, [q(0.08 + i * 0.175, 0.1), q(0.19 + i * 0.175, 0.1), q(0.19 + i * 0.175, 0.3 + 0.12 * ((i * 3 + k) % 5)), q(0.08 + i * 0.175, 0.3 + 0.12 * ((i * 3 + k) % 5))], i % 2 ? b2 : d2); } else if (k % 4 === 2) { pl(c, [q(0.1, 0.1), q(0.9, 0.1), q(0.5, 0.75)], b2); cir(0.66, 0.72, 0.15, d2); } else { for (let i = 0; i < 4; i++) pl(c, [q(0, 0.12 + i * 0.22), q(1, 0.24 + i * 0.22), q(1, 0.34 + i * 0.22), q(0, 0.22 + i * 0.22)], i % 2 ? b2 : d2); } };
const draw = (c: C, t: number) => {
  const D = 9, WW = 6.4, HH = 6.2, z0 = 0.2; box(c, I, 0, 0, -2, WW + 0.6, D + 0.8, 0.3, '#8c5426', '#8c5426', '#74431c'); [0, 1, 2].forEach((k) => { pl(c, [I(0, 0, -1.7 + k * 1.3), I(WW + 0.6, 0, -1.7 + k * 1.3), I(WW + 0.6, 0, -0.6 + k * 1.3), I(0, 0, -0.6 + k * 1.3)], '#6a3c18'); pl(c, [I(0, 0, -1.7 + k * 1.3), I(0, D + 0.8, -1.7 + k * 1.3), I(0, D + 0.8, -0.6 + k * 1.3), I(0, 0, -0.6 + k * 1.3)], '#7d4a20'); }); void z0;
  const ph = t * 6, fl = Math.floor(ph), f = ph - fl, e = ss(0.12, 0.88, f);
  const rec = (pos: number, lean: number, k: number, dz = 0) => { const y = 0.5 + pos, q = (u: number, v: number) => { const h = (1 - v) * HH; return I(0.35 + u * WW, y + Math.sin(lean) * h, -1.7 + dz + Math.cos(lean) * h); }; c.save(); pl(c, [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => { const p = q(u, v); return [p[0] + 9, p[1] - 5]; }), '#10282f'); art(c, k, q); c.restore(); };
  const S = 0.66; for (let i = 0; i < N; i++) { const k = ((i - 0) % 6 + 6) % 6; void k; }
  c.save(); pl(c, [[0, 0], [I(WW + 0.6, 0)[0], 0], I(WW + 0.6, 0, -1.7), I(WW + 0.6, D + 0.8, -1.7), I(0, D + 0.8, -1.7), [0, H]], null); c.clip(); const split = 6; for (let i = 0; i < split; i++) { const id = ((i - fl) % 6 + 6) % 6, p = (i + e) * S; if (i === split - 1) continue; rec(p * 0.95, -0.2, id, i ? 0 : -7 * (1 - e)); } { const id = ((split - 1 - fl) % 6 + 6) % 6; rec(lp(split - 1, split + 0.6, e) * S * 0.95, lp(-0.2, 0.34, e), id); } { const id = ((-1 - fl) % 6 + 6) % 6; void id; }
  for (let i = 0; i < 5; i++) { const id = ((split + i - fl) % 6 + 6) % 6; rec((split + 0.6 + (i + e) * 1.1) * S * 0.95 + 0.2 * 0, 0.34, id, i === 4 ? -7 * e : 0); } c.restore();
  [0, 1, 2].forEach((k) => { const z = -1.7 + k * 1.3; pl(c, [I(0, D + 0.8, z), I(WW + 0.6, D + 0.8, z), I(WW + 0.6, D + 0.8, z + 1.08), I(0, D + 0.8, z + 1.08)], lg(c, I(0, D, 0)[0], 0, I(WW, D, 0)[0], 0, '#c98443', '#b06f33'), '#6a3c18', 3); pl(c, [I(WW + 0.6, 0, z), I(WW + 0.6, D + 0.8, z), I(WW + 0.6, D + 0.8, z + 1.08), I(WW + 0.6, 0, z + 1.08)], '#96591f', '#6a3c18', 3); for (let j = 0; j < 2; j++) { const a = I(0.3 + j * (WW), D + 0.8, z + 0.5), b = I(WW + 0.6, 0.4 + j * D, z + 0.5); el(c, a[0], a[1], 5, 5, '#5a3212'); el(c, b[0], b[1], 5, 5, '#5a3212'); } });
  for (let i = 0; i < 3; i++) { const x = 330 + i * 190, y = 860 + (i % 2) * 60; void x; void y; } const [rx, ry] = I(-3.4, 11.6, -2); el(c, rx + 8, ry + 14, 190, 110, '#a9701d77'); el(c, rx, ry, 186, 107, '#15242b'); for (let i = 1; i < 6; i++) el(c, rx, ry, 186 - i * 20, 107 - i * 11.5, null, '#35505a', 2); el(c, rx, ry, 64, 37, '#d9532f'); at(c, rx, ry, 0, [1, 0.575], () => at(c, 0, 0, TAU * 4 * t, 1, () => { pl(c, [[0, 0], [178, -26], [178, 26]], '#ffffff22'); pl(c, [[0, 0], [-178, -26], [-178, 26]], '#ffffff22'); ln(c, 18, 0, 50, 0, '#f2e6cb', 9); })); el(c, rx, ry, 8, 5, '#f2e6cb');
  for (let i = 0; i < 8; i++) { const u = fr(t * 2 + i * 0.618), k = Math.sin(PI * u), x = rx + Math.sin(i * 2.4) * 130 + 20 * wave(t, 2, i * 0.3), y = ry - 40 - u * 330; c.globalAlpha = k; at(c, x, y, 0.2 * wave(t, 2, i * 0.2), k, () => { const q = i % 2 ? '#157a7c' : '#d9532f'; el(c, -10, 22, 15, 11, q, null, 0, -0.4); ln(c, 4, 18, 4, -36, q, 6); P(c, 'M4 -36Q30 -26 26 4', null, q, 6); }); } c.globalAlpha = 1;
};
export const C0621RecordCrate: React.FC = stage(bg, draw);
