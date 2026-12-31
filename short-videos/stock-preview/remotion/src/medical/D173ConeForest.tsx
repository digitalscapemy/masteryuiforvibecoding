import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Hutan fotoreseptor: rod tinggi pucat dan kon merah, hijau, biru melentur seperti taman laut; foton jatuh dan sel menyala. */
const R = mulberry32(173);
type C = {x: number; d: number; k: number; h: number; p: number}; const CE: C[] = [];
for (let l = 0; l < 4; l++) { const n = [30, 23, 17, 12][l]; for (let i = 0; i < n; i++) CE.push({x: ((i + 0.2 + R() * 0.6) / n) * (W + 160) - 80, d: l, k: R() < 0.36 ? 1 + Math.floor(R() * 3) : 0, h: 0.86 + R() * 0.26, p: R()}); }
const COL = [[150, 176, 226], [255, 96, 92], [96, 220, 130], [92, 132, 255]];
const PH = Array.from({length: 26}, (_, i) => { const tg = CE.filter((c) => c.d > 0); const c = tg[Math.floor(R() * tg.length)]; return {c, o: i / 26, col: c.k || 1 + Math.floor(R() * 3), dx: (R() - 0.5) * 300}; });
const BAS = [820, 890, 980, 1110], SCL = [0.56, 0.74, 1, 1.4];
export const D173ConeForest: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#2a5a86'); q.addColorStop(0.35, '#1b3f6c'); q.addColorStop(1, '#0a1330'); g.fillStyle = q; g.fillRect(0, 0, W, H); q = g.createRadialGradient(980, -120, 40, 980, -120, 1100); q.addColorStop(0, 'rgba(210,240,255,0.75)'); q.addColorStop(0.4, 'rgba(140,196,240,0.26)'); q.addColorStop(1, 'rgba(140,196,240,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) { const x = 300 + i * 220 + 30 * Math.sin(TAU * (t + i * 0.2)), o = 0.07 + 0.04 * Math.sin(TAU * (2 * t + i * 0.3)); q = g.createLinearGradient(0, 0, 0, 900); q.addColorStop(0, `rgba(226,246,255,${o * 2})`); q.addColorStop(1, 'rgba(226,246,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(980 + (x - 980) * 0.3 - 30, -10); g.lineTo(980 + (x - 980) * 0.3 + 30, -10); g.lineTo(x + (x - 980) * 0.5 + 90, 960); g.lineTo(x + (x - 980) * 0.5 - 60, 960); g.fill(); }
    const hit = (c: C) => { let m = 0; for (const p of PH) if (p.c === c) { const u = (((t * 2 + p.o) % 1) - 0.62 + 1) % 1; m = Math.max(m, u < 0.5 ? Math.exp(-u * 9) : 0); } return m; };
    const L = (c: C) => { const s = SCL[c.d], by = BAS[c.d], len = (c.k ? 330 : 430) * s * c.h, sw = (18 * Math.sin(TAU * (t + c.p * 0.4 + c.x / 1900)) + 7 * Math.sin(TAU * (2 * t + c.p))) * s; return {s, by, len, sw}; };
    const draw = (c: C) => {
      const {s, by, len, sw} = L(c), h = hit(c), dim = [0.34, 0.55, 0.8, 1][c.d], col = COL[c.k].map((v) => v * dim + [24, 50, 90][0] * (1 - dim)), lit = (f: number, a = 1) => `rgba(${col.map((v, j) => Math.round(Math.min(255, v * f + h * [150, 150, 150][j]))).join()},${a})`;
      const P = (u: number) => [c.x + sw * u * u, by - len * u], w = c.k ? 46 * s : 25 * s;
      if (h > 0.03) { const [x, y] = P(0.8); q = g.createRadialGradient(x, y, 0, x, y, 190 * s); q.addColorStop(0, `rgba(${COL[c.k || 3].map((v) => Math.min(255, v + 60)).join()},${0.6 * h})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - 200 * s, y - 200 * s, 400 * s, 400 * s); }
      // tangkai + nukleus
      g.strokeStyle = lit(0.62); g.lineWidth = 9 * s; g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(...(P((i / 8) * 0.46) as [number, number])); g.stroke(); const [nx, ny] = P(0.24); q = g.createRadialGradient(nx - 7 * s, ny - 8 * s, 2, nx, ny, 27 * s); q.addColorStop(0, lit(1.25)); q.addColorStop(1, lit(0.5)); g.fillStyle = q; g.beginPath(); g.ellipse(nx, ny, 21 * s, 27 * s, 0, 0, TAU); g.fill(); g.fillStyle = lit(0.4); g.beginPath(); g.arc(nx, ny, 9 * s, 0, TAU); g.fill();
      // segmen luar: rod silinder bercakera, kon meruncing
      const N = 16; for (let i = 0; i <= N; i++) { const u = 0.44 + (i / N) * 0.56, [x, y] = P(u), f = i / N, ww = c.k ? w * (1 - 0.74 * f ** 1.3) : w * (0.94 + 0.06 * Math.sin(f * 3)), r = Math.max(4 * s, ww), hh = (len * 0.56) / N; q = g.createLinearGradient(x - r, 0, x + r, 0); q.addColorStop(0, lit(0.62)); q.addColorStop(0.35, lit(1.3)); q.addColorStop(1, lit(0.46)); g.fillStyle = q; g.beginPath(); g.roundRect(x - r, y - hh * 0.62, r * 2, hh * 0.98, Math.min(r, hh * 0.45)); g.fill(); }
      if (c.k) { const [x, y] = P(0.42); q = g.createRadialGradient(x - w * 0.3, y - w * 0.3, 2, x, y, w * 1.02); q.addColorStop(0, lit(1.35)); q.addColorStop(1, lit(0.55)); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, w, w * 0.86, 0, 0, TAU); g.fill(); }
    };
    for (let l = 0; l < 4; l++) { CE.filter((c) => c.d === l).forEach(draw); q = g.createLinearGradient(0, BAS[l] - 80, 0, BAS[l] + 60); q.addColorStop(0, 'rgba(10,22,54,0)'); q.addColorStop(1, `rgba(10,22,54,${[0.55, 0.5, 0.45, 0.5][l]})`); g.fillStyle = q; g.fillRect(0, BAS[l] - 80, W, 400);
      g.fillStyle = ['#1a2f5e', '#182a56', '#14224a', '#0d1736'][l]; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 30) g.lineTo(x, BAS[l] - 6 + 9 * Math.sin(x / 74 + l * 2)); g.lineTo(W, H); g.fill(); }
    // foton: titisan cahaya dengan ekor
    for (const p of PH) { const u = (t * 2 + p.o) % 1; if (u > 0.62) continue; const f = u / 0.62, {by, len, sw} = L(p.c), tx = p.c.x + sw, ty = by - len, pos = (v: number) => [tx + p.dx * (1 - v), -60 + (ty + 60) * v]; for (let k = 0; k < 9; k++) { const v = f - k * 0.02; if (v < 0) break; const [x, y] = pos(v); g.fillStyle = `rgba(${COL[p.col].map((c) => Math.min(255, c + 70)).join()},${0.7 * (1 - k / 9)})`; g.beginPath(); g.arc(x, y, 9 - k * 0.8, 0, TAU); g.fill(); } const [x, y] = pos(f); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); }
    for (let i = 0; i < 40; i++) { const u = (i * 0.618 + t) % 1; g.fillStyle = `rgba(200,230,255,${0.45 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc((i * 293) % W, 1000 - u * 900, 1.6 + (i % 3), 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0a1330'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
