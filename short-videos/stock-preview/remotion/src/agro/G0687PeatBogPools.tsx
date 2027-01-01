import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: corak kolam labirin daripada gabungan gelombang (pegun), pantulan awan dan kilau bergerak di air. */
const r = mulberry32(87), GX = 240, GY = 135, K = R(11, () => { const a = r() * TAU, f = 0.021 + r() * 0.006; return [Math.cos(a) * f * 0.75, Math.sin(a) * f * 1.35, r() * TAU]; });
const S = W / GX, F = R(GY + 1, (j) => R(GX + 1, (i) => { const x = i * S + 40 * Math.sin(j / 17), y = j * S + 30 * Math.sin(i / 23); return K.reduce((s, k) => s + Math.cos(k[0] * x + k[1] * y + k[2]), 0) / 3 - 0.14 + 0.35 * Math.sin(x / 520 + 1) * Math.cos(y / 400); }));
const MS = R(2400, () => [r() * W, r() * H, r(), r()]);
const fa = (x: number, y: number) => F[Math.min(GY, Math.round(y / S))][Math.min(GX, Math.round(x / S))];
const PTH = (l: number) => { const p = new Path2D(); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const A = [F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]]; if (A.every((v) => v < l)) continue; if (A.every((v) => v >= l)) { let e = i + 1; while (e < GX && [F[j][e], F[j][e + 1], F[j + 1][e + 1], F[j + 1][e]].every((v) => v >= l)) e++; p.rect(i * S, j * S, (e - i) * S, S); i = e - 1; continue; } const V = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; let m = true; for (let k = 0; k < 4; k++) { const a = A[k] - l, b = A[(k + 1) % 4] - l, u = V[k], v = V[(k + 1) % 4]; if (a >= 0) { m ? p.moveTo(u[0] * S, u[1] * S) : p.lineTo(u[0] * S, u[1] * S); m = false; } if (a * b < 0) { const q = a / (a - b), x = (u[0] + (v[0] - u[0]) * q) * S, y = (u[1] + (v[1] - u[1]) * q) * S; m ? p.moveTo(x, y) : p.lineTo(x, y); m = false; } } p.closePath(); } return p; };
let LV: Path2D[] | null = null;
export const G0687PeatBogPools: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    LV ??= [-0.42, -0.24, -0.08, 0.04, 0.14, 0.5].map(PTH);
    c.fillStyle = '#8f9a3c'; c.fillRect(0, 0, W, H); ['#a8893a', '#b8602c', '#8f3422', '#e0a860'].forEach((f, i) => { c.fillStyle = f; c.fill(LV![i]); });
    for (const m of MS) { const v = fa(m[0], m[1]); if (v > 0.02) continue; c.fillStyle = v < -0.5 ? (m[2] > 0.5 ? '#b9c45c' : '#6f7f30') : v < -0.2 ? (m[2] > 0.5 ? '#d9b35a' : '#8a6a28') : m[2] > 0.5 ? '#e07a4a' : '#6f2418'; c.globalAlpha = 0.55; c.beginPath(); c.arc(m[0], m[1], 2 + m[3] * 5, 0, TAU); c.fill(); } c.globalAlpha = 1;
    // air gelap dengan pantulan
    c.save(); c.clip(LV[4]); const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#16242e'); g.addColorStop(0.5, '#0d161d'); g.addColorStop(1, '#1c2c34'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const u = fr(i / 9 + t), x = -500 + 2900 * u, y = 540 + 430 * Math.sin(i * 2.4), q = c.createRadialGradient(x, y, 10, x, y, 430); q.addColorStop(0, 'rgba(196,216,226,.5)'); q.addColorStop(1, 'rgba(196,216,226,0)'); c.fillStyle = q; c.fillRect(x - 430, y - 430, 860, 860); }
    c.strokeStyle = 'rgba(230,242,248,.55)'; c.lineWidth = 2.4; c.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = (i * 197.3) % W, y = (i * 113.7) % H, k = wave(t, 2 + (i % 2), i * 0.137); if (k < 0) continue; c.globalAlpha = 0.7 * k; c.beginPath(); c.moveTo(x - 14 - 8 * k, y); c.quadraticCurveTo(x, y - 3, x + 14 + 8 * k, y); c.stroke(); } c.globalAlpha = 1; c.fillStyle = 'rgba(4,10,14,.45)'; c.fill(LV[5]); c.restore();
    
    // kabus nipis
    for (let i = 0; i < 7; i++) { const u = fr(i / 7 + t), x = -600 + 3100 * u, y = 200 + ((i * 331) % 760), q = c.createRadialGradient(x, y, 10, x, y, 520); q.addColorStop(0, `rgba(255,244,226,${0.2 * hp(u)})`); q.addColorStop(1, 'rgba(255,244,226,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); }
  }} />;
};
