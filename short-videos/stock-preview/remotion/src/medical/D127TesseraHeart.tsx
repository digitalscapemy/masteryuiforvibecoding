import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lantai mozek Rom: tesera mengikut kontur hati berlapis, gelombang warna turquoise dan terakota merebak dari pusat. */
const R = mulberry32(127);
const hp = (a: number, s: number) => [16 * Math.sin(a) ** 3 * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2.4) * s];
type T = {x: number; y: number; a: number; w: number; h: number; ring: number; n: number; j: number};
const TS: T[] = []; const TH = 25;
for (let k = 0; k < 84; k++) { const s = 0.9 + k * 1.72; const pts: number[][] = []; for (let i = 0; i <= 1600; i++) pts.push(hp((i / 1600) * TAU, s)); let acc = 0; for (let i = 1; i < pts.length; i++) { const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1]; acc += Math.hypot(dx, dy); if (acc >= TH + 3.4) { acc = 0; const x = pts[i][0] + W / 2, y = pts[i][1] + 520; if (x > -30 && x < W + 30 && y > -30 && y < H + 30) TS.push({x, y, a: Math.atan2(dy, dx), w: TH - 1 + R() * 2.6, h: 21 + R() * 2.4, ring: k, n: R(), j: R()}); } } }
// buang tesera yang bertindih (sudut hati)
const KEEP: T[] = []; const grid = new Map<string, T[]>(); for (const q of TS) { const gx = Math.floor(q.x / 30), gy = Math.floor(q.y / 30); let ok = true; for (let i = -1; i <= 1 && ok; i++) for (let j = -1; j <= 1 && ok; j++) for (const o of grid.get(`${gx + i},${gy + j}`) ?? []) if (Math.hypot(o.x - q.x, o.y - q.y) < 18.5) { ok = false; break; } if (ok) { KEEP.push(q); const k = `${gx},${gy}`; grid.set(k, [...(grid.get(k) ?? []), q]); } }
const PAL = [[178, 58, 46], [206, 88, 56], [228, 138, 84], [242, 206, 150], [250, 238, 214], [120, 200, 190], [36, 146, 148], [18, 88, 104]];
export const D127TesseraHeart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#b9a88c'; g.fillRect(0, 0, W, H);
    for (const q of KEEP) {
      const out = q.ring >= 15, u = (((q.ring / 15 - t * 2) % 1) + 1) % 1 * 8, i = Math.floor(u), f = u - i, sm = f < 0.7 ? 0 : (f - 0.7) / 0.3, A = PAL[i % 8], B = PAL[(i + 1) % 8];
      let c = A.map((v, k) => v + (B[k] - v) * sm);
      if (out) { const e = Math.min(1, (q.ring - 15) / 30); const p = (((q.ring / 30 - t * 2) % 1) + 1) % 1, g2 = Math.exp(-(((p - 0.5) / 0.1) ** 2)), base = q.ring === 15 || q.ring === 16 ? [74, 46, 44] : q.ring === 19 ? [196, 128, 84] : [236 - 14 * e, 224 - 18 * e, 200 - 20 * e]; c = base.map((v, k) => v + ([150, 206, 196][k] - v) * g2 * (q.ring > 16 ? 0.5 : 0)); }
      const li = 0.88 + 0.2 * q.n + 0.13 * Math.max(0, Math.sin(TAU * (2 * t + q.j)) - 0.7) * 3, col = (k: number) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v * li * k)))).join()})`;
      g.save(); g.translate(q.x, q.y); g.rotate(q.a + (q.n - 0.5) * 0.14); const w = q.w / 2, h = q.h / 2;
      g.fillStyle = 'rgba(60,40,30,0.5)'; g.fillRect(-w + 1.5, -h + 2.2, q.w, q.h); g.fillStyle = col(1); g.fillRect(-w, -h, q.w, q.h);
      const s = Math.sin(q.a), k = Math.cos(q.a); g.fillStyle = col(k > 0 ? 1.22 : 0.76); g.fillRect(-w, -h, q.w, 2.6); g.fillStyle = col(k > 0 ? 0.72 : 1.2); g.fillRect(-w, h - 2.6, q.w, 2.6); g.fillStyle = col(s < 0 ? 0.8 : 1.14); g.fillRect(-w, -h, 2.4, q.h); if (q.j > 0.72) { g.fillStyle = col(0.86); g.fillRect(-w + q.w * q.n * 0.6 + 3, -h + 6, 3.5, 3.5); } g.restore();
    }
    const q = g.createRadialGradient(660, 260, 80, W / 2, H / 2, 1150); q.addColorStop(0, 'rgba(255,240,205,0.26)'); q.addColorStop(0.5, 'rgba(255,240,205,0)'); q.addColorStop(1, 'rgba(60,34,24,0.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#b9a88c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
