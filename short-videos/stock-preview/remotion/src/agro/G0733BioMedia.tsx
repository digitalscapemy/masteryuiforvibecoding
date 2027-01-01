import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: roda media berputar 3D (cincin elips + jejari), orbit konveksi berlapis, gelembung naik. */
const r = mulberry32(33), MD = R(86, (i) => ({x: r() * 1.1 - 0.05, y: r() * 1.1 - 0.05, z: i / 86, p: r(), q: r(), s: r() > 0.5 ? 1 : -1, k: 1 + Math.floor(r() * 2), c: r()})), BB = R(150, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]);
export const G0733BioMedia: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c9f7f2'); g.addColorStop(0.5, '#4fc4c9'); g.addColorStop(1, '#167a8c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(255,255,255,.08)'; const x = i * 320 + 60 * Math.sin(TAU * (t + i * 0.2)); c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 130, 0); c.lineTo(x - 80, H); c.lineTo(x - 330, H); c.fill(); }
    const bub = (a: number, b: number) => { for (let i = a; i < b; i++) { const s = BB[i], u = fr(t * s[3] + s[0]), x = s[1] * W + 30 * Math.sin(TAU * (u * 2 + s[2])), y = H + 60 - u * (H + 120), q = 5 + s[2] * s[2] * 30; c.fillStyle = 'rgba(235,255,253,.28)'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - q * 0.35, y - q * 0.35, q * 0.2, 0, TAU); c.fill(); } };
    bub(0, 60);
    MD.forEach((m, n) => { const S = 34 + 120 * m.z ** 1.5, a = TAU * (t * m.s + m.p), x = m.x * W + (50 + 90 * m.z) * Math.cos(a), y = m.y * H + (40 + 80 * m.z) * Math.sin(a), sp = TAU * (t * m.k * m.s + m.q), tl = 0.9 * Math.sin(TAU * (t + m.q)), az = TAU * m.p + TAU * t * m.s; const nx = Math.sin(tl) * Math.cos(az), ny = Math.sin(tl) * Math.sin(az), nz = Math.cos(tl), ph = Math.atan2(ny, nx), sq = Math.max(0.22, Math.abs(nz)), dp = S * 0.5; const fog = 1 - m.z, mixc = (v: number[]) => `rgb(${v.map((q, i) => Math.round(mix(q, [110, 205, 210][i], fog * 0.72))).join(',')})`; const yl = m.c > 0.82; const A = mixc(yl ? [255, 208, 90] : [255, 255, 255]), B = mixc(yl ? [214, 150, 40] : [176, 214, 220]), D = mixc(yl ? [160, 104, 20] : [104, 160, 172]);
      const dx = nx * dp, dy = ny * dp; const ring = (ox: number, oy: number, rr: number, w: number, col: string, teeth = true) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); const K = teeth ? 72 : 36; for (let k = 0; k <= K; k++) { const q = (k / K) * TAU, rt = rr * (teeth ? (Math.floor(k / 2) % 2 ? 1.1 : 1) : 1), u = Math.cos(q + sp) * rt, v = Math.sin(q + sp) * rt * 1, X = u * Math.cos(-ph) - v * Math.sin(-ph), Y = u * Math.sin(-ph) + v * Math.cos(-ph), XX = X * sq, px = ox + XX * Math.cos(ph) - Y * Math.sin(ph), py = oy + XX * Math.sin(ph) + Y * Math.cos(ph); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); };
      const spoke = (ox: number, oy: number, w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let k = 0; k < 3; k++) { const q = (k / 3) * Math.PI + sp - ph, X = Math.cos(q) * S * 0.95 * sq, Y = Math.sin(q) * S * 0.95, a1 = X * Math.cos(ph) - Y * Math.sin(ph), b1 = X * Math.sin(ph) + Y * Math.cos(ph); c.moveTo(ox - a1, oy - b1); c.lineTo(ox + a1, oy + b1); } c.stroke(); };
      c.lineJoin = 'round'; const L = 7; for (let k = 0; k < L; k++) { const f = k / (L - 1) - 0.5, col = k === L - 1 ? A : k < 2 ? D : B; ring(x + dx * f, y + dy * f, S, S * 0.15, col); ring(x + dx * f, y + dy * f, S * 0.52, S * 0.09, col, false); spoke(x + dx * f, y + dy * f, S * 0.08, col); }
      if (n === 50) bub(60, 110); });
    bub(110, 150);
  }} />;
};
