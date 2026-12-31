import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kompas bintang 32 mata sebagai mozek lantai: gelang tesera berputar berlawanan, kilau cahaya menyapu. */
const CX = 640, CY = 540, SEC = 32;
type Tile = {r0: number; r1: number; a0: number; a1: number; c: number[]; j: number; ring: number};
const LAP = [28, 66, 150], TUR = [40, 158, 160], GOL = [232, 178, 72], CRE = [246, 234, 208], TER = [196, 82, 50], NAV = [16, 32, 74];
const rn = mulberry32(61);
const TILES: Tile[] = [];
const add = (ring: number, r0: number, r1: number, per: number, col: (i: number) => number[]) => { const row = Array.from({length: per}, () => rn()); for (let s = 0; s < SEC; s++) for (let i = 0; i < per; i++) { const w = TAU / (SEC * per), a = (s * per + i) * w; TILES.push({r0: r0 + 1.6, r1: r1 - 1.6, a0: a + 1.7 / r1, a1: a + w - 1.7 / r1, c: col(i), j: row[i], ring}); } };
for (let k = 0; k < 2; k++) add(0, 492 + k * 18, 510 + k * 18, 4, (i) => k ? TER : i % 2 ? GOL : TER);
// gelang mata bintang: segi tiga dibina ikut baris
for (let k = 0; k < 6; k++) add(1, 384 + k * 18, 402 + k * 18, 6, (i) => Math.abs(i - 2.5) < (6 - k) * 0.52 ? (k < 1 ? TER : GOL) : LAP);
for (let k = 0; k < 2; k++) add(2, 348 + k * 18, 366 + k * 18, 4, (i) => (i + k) % 2 ? TUR : CRE);
for (let k = 0; k < 5; k++) add(3, 258 + k * 18, 276 + k * 18, 4, (i) => { const u = Math.abs(i - 1.5), v = Math.abs(k - 2); return u + v < 1.6 ? CRE : u + v < 2.6 ? TUR : NAV; });
for (let k = 0; k < 2; k++) add(4, 222 + k * 18, 240 + k * 18, 3, (i) => k ? GOL : i === 1 ? TER : GOL);
const ST: {x: number; y: number; c: number[]; j: number; a: number}[] = [];
// pusat bintang 8 dari tesera segi empat pada gelang sepusat
for (let r = 12; r < 216; r += 17) { const n = Math.max(8, Math.round((TAU * r) / 17 / 8) * 8), jj = Array.from({length: n / 8}, () => rn()); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = Math.abs((((a / (TAU / 8) + 0.5) % 1) - 0.5) * 2), lim = 205 - q * 118; ST.push({x: r * Math.cos(a), y: r * Math.sin(a), a, j: jj[i % (n / 8)], c: r < 40 ? GOL : r < lim * 0.62 ? TER : r < lim ? CRE : LAP}); } }
const BG: {x: number; y: number; s: number; j: number; a: number; e: boolean}[] = [];
for (let y = 9; y < H + 18; y += 19) for (let x = 9; x < W + 18; x += 19) { const d = Math.hypot(x - CX, y - CY); if (d > 540) BG.push({x: x + (rn() - 0.5) * 3, y: y + (rn() - 0.5) * 3, s: 15 + rn() * 2, j: rn(), a: (rn() - 0.5) * 0.22, e: x > W - 70 && x < W - 26 || y < 60 && y > 20 || y > H - 60 && y < H - 20}); }

export const M279SiderealMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), {width} = useVideoConfig(), S = 2 * (width / W);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(S, 0, 0, S, 0, 0); c.fillStyle = '#8d7a62'; c.fillRect(0, 0, W, H);
    const lx = (t * 2 - 0.5) * 1; // sapuan cahaya
    const sheen = (x: number, y: number, j: number) => { const u = ((x + y * 0.5) / (W + H * 0.5) - t + 2) % 1, g = Math.exp(-(((u - 0.5) / 0.09) ** 2)); return 0.88 + 0.24 * j + g * (0.12 + (j > 0.72 ? 0.65 : 0.1)) + (j > 0.9 ? 0.12 * wave(t, 3, j * 9) : 0); };
    const col = (q: number[], k: number) => `rgb(${q.map((v) => Math.min(255, Math.round(v * k + (k > 1.15 ? (k - 1.15) * 150 : 0)))).join()})`;
    void lx;
    for (const b of BG) { c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.fillStyle = col(b.e ? [92, 166, 164] : b.j > 0.93 ? [226, 196, 140] : [240, 229, 206], sheen(b.x, b.y, b.j) * (0.98 - 0.1 * (1 - b.j))); c.fillRect(-b.s / 2, -b.s / 2, b.s, b.s); c.restore(); }
    c.fillStyle = 'rgba(60,40,22,.3)'; c.beginPath(); c.arc(CX + 5, CY + 8, 540, 0, TAU); c.fill(); c.fillStyle = '#3a2d22'; c.beginPath(); c.arc(CX, CY, 532, 0, TAU); c.fill();
    const sec = TAU / SEC, rot = [0, sec * 2 * t, -sec * 3 * t, sec * 2 * t, -sec * 4 * t];
    for (const q of TILES) { const o = rot[q.ring], a0 = q.a0 + o, a1 = q.a1 + o, m = (a0 + a1) / 2, r = (q.r0 + q.r1) / 2, x = CX + r * Math.cos(m), y = CY + r * Math.sin(m); c.fillStyle = col(q.c, sheen(x, y, q.j)); c.beginPath(); c.moveTo(CX + q.r0 * Math.cos(a0), CY + q.r0 * Math.sin(a0)); c.lineTo(CX + q.r1 * Math.cos(a0), CY + q.r1 * Math.sin(a0)); c.lineTo(CX + q.r1 * Math.cos(a1), CY + q.r1 * Math.sin(a1)); c.lineTo(CX + q.r0 * Math.cos(a1), CY + q.r0 * Math.sin(a1)); c.fill(); }
    const cr = (TAU / 8) * t; for (const q of ST) { const a = q.a + cr, r = Math.hypot(q.x, q.y), x = CX + r * Math.cos(a), y = CY + r * Math.sin(a); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col(q.c, sheen(x, y, q.j)); c.fillRect(-7, -7, 14, 14); c.restore(); }
    const v = c.createRadialGradient(W * 0.42, H * 0.45, 420, W * 0.5, H * 0.5, 1240); v.addColorStop(0, 'rgba(255,240,205,.10)'); v.addColorStop(1, 'rgba(40,20,8,.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t, S]);
  return <AbsoluteFill><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} /></AbsoluteFill>;
};
