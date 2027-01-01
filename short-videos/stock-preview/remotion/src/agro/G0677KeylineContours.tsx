import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas op-art: kontur medan bukit diisi jalur berselang, fasa mengalir satu kala. */
const HL = [[430, 360, 300, 1], [1180, 250, 250, 0.8], [1560, 720, 330, 1.15], [800, 860, 270, 0.9], [90, 930, 240, 0.8]], GX = 160, GY = 90, SX = W / GX, SY = H / GY;
const F = R(GY + 1, (j) => R(GX + 1, (i) => { const x = i * SX, y = j * SY; return HL.reduce((s, h) => s + 7.4 * h[3] * Math.exp(-(((x - h[0]) / h[2]) ** 2 + ((y - h[1]) / (h[2] * 0.82)) ** 2)), 0) + (x + y * 0.55) / 430; }));
const COL = ['#14532d', '#f6f1d6', '#3f9142', '#f6f1d6', '#1f6f3a', '#dfe9b0', '#6fb548', '#f6f1d6'];
export const G0677KeylineContours: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#f6f1d6'; c.fillRect(0, 0, W, H); const ph = fr(t) * 8 / 2, st = 0.5; // satu kala palet = 8 jalur x 0.5
    // isi setiap sel ikut jalur (marching squares berisi: poligon level >= l)
    const lo = -1, hi = 13; for (let n = Math.floor((lo + 0) / st); n < hi / st + 9; n++) { const l = n * st - ph; if (l > hi) break; c.fillStyle = COL[((n % 8) + 8) % 8]; c.beginPath(); for (let j = 0; j < GY; j++) { let run = -1; for (let i = 0; i <= GX; i++) { const A = i < GX ? [F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]] : [-9, -9, -9, -9], full = A[0] >= l && A[1] >= l && A[2] >= l && A[3] >= l; if (full) { if (run < 0) run = i; continue; } if (run >= 0) { c.rect(run * SX, j * SY, (i - run) * SX + 0.4, SY + 0.4); run = -1; } if (i === GX || (A[0] < l && A[1] < l && A[2] < l && A[3] < l)) continue; const V = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; let m = true; for (let k = 0; k < 4; k++) { const a = A[k] - l, b = A[(k + 1) % 4] - l, p = V[k], q = V[(k + 1) % 4]; if (a >= 0) { m ? c.moveTo(p[0] * SX, p[1] * SY) : c.lineTo(p[0] * SX, p[1] * SY); m = false; } if (a * b < 0) { const u = a / (a - b), x = (p[0] + (q[0] - p[0]) * u) * SX, y = (p[1] + (q[1] - p[1]) * u) * SY; m ? c.moveTo(x, y) : c.lineTo(x, y); m = false; } } c.closePath(); } } c.fill(); }
    // lorekan cahaya bukit
    for (const h of HL) { const g = c.createRadialGradient(h[0] - h[2] * 0.3, h[1] - h[2] * 0.3, 10, h[0], h[1], h[2] * 1.25); g.addColorStop(0, 'rgba(255,255,230,.34)'); g.addColorStop(0.5, 'rgba(255,255,230,0)'); g.addColorStop(0.8, 'rgba(6,40,20,.24)'); g.addColorStop(1, 'rgba(6,40,20,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  }} />;
};
