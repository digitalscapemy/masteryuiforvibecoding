import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0304CoffeeWashChannel: React.FC = () => {
  const t = useT();
  const M = useMemo(() => { const p: number[][] = []; const X0 = 190, X1 = 1730, rows = 4, hh = 130; const y = (k: number) => 150 + k * hh * 2 * 1; for (let x = -160; x < X1; x += 8) p.push([x, y(0)]); for (let k = 0; k < rows - 1; k++) { const rt = k % 2 === 0, cx = rt ? X1 : X0, cy = y(k) + hh; for (let a = 0; a <= 52; a++) { const q = -Math.PI / 2 + (a / 52) * Math.PI; p.push([cx + (rt ? 1 : -1) * Math.cos(q) * hh, cy + Math.sin(q) * hh]); } const a0 = rt ? X1 : X0, b0 = k === rows - 2 ? (rt ? -170 : W + 170) : rt ? X0 : X1; const st = rt ? -8 : 8; for (let x = a0; rt ? x > b0 : x < b0; x += st) p.push([x, y(k + 1)]); } const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const r = mulberry32(38); return {p, L, T: L[L.length - 1], b: R(1000).map((i) => [i / 1000 + r() * 0.001, (r() + r() - 1) * 56, r() * 6, r(), 0.85 + r() * 0.3])}; }, []);
  const at = (d: number) => { let lo = 0, hi = M.L.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; M.L[m] <= d ? (lo = m) : (hi = m); } const f = (d - M.L[lo]) / (M.L[lo + 1] - M.L[lo]), a = M.p[lo], b = M.p[lo + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#c3beb2'; g.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.22)' : 'rgba(104,98,86,.18)'; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 4, 0, TAU); g.fill(); }
    g.lineJoin = 'round'; g.lineCap = 'butt'; const ln = (w: number, c: string, ox = 0, oy = 0) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); M.p.forEach((q, i) => (i ? g.lineTo(q[0] + ox, q[1] + oy) : g.moveTo(q[0] + ox, q[1] + oy))); g.stroke(); };
    ln(224, 'rgba(70,64,54,.28)', 7, 9); ln(216, '#e2ddd0'); ln(196, '#a9a497'); ln(184, '#2f8f96'); ln(160, '#4fb0b3'); ln(110, '#6fc6c4');
    g.lineCap = 'round'; for (let i = 0; i < 170; i++) { const d = fr(i / 170 + t * 2 / 1 * (1 / 17) * 17 / 2) * (M.T - 2), o = ((i * 37) % 160) - 80, [x, y, a] = at(d), [x2, y2, a2] = at(Math.min(M.T - 1, d + 50)); g.strokeStyle = 'rgba(232,255,250,.5)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x - Math.sin(a) * o, y + Math.cos(a) * o); g.lineTo(x2 - Math.sin(a2) * o, y2 + Math.cos(a2) * o); g.stroke(); }
    for (const [u, o0, ro, k, s] of M.b) { const d = fr(u + t) * (M.T - 2), [x, y, a] = at(d), o = o0 + Math.sin(TAU * (t * 2 + k)) * 11, X = x - Math.sin(a) * o, Y = y + Math.cos(a) * o; g.save(); g.translate(X, Y); g.fillStyle = 'rgba(12,70,78,.35)'; g.beginPath(); g.ellipse(5, 7, 17 * s, 12 * s, ro, 0, TAU); g.fill(); g.rotate(ro + Math.sin(TAU * (t * 3 + k)) * 0.7); g.scale(s, s); g.fillStyle = k > 0.94 ? '#b5432e' : ['#f0dfb0', '#e6d09a', '#f7eccb'][Math.floor(k * 3)]; g.beginPath(); g.ellipse(0, 0, 17, 12, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(132,98,46,.75)'; g.lineWidth = 2.3; g.beginPath(); g.moveTo(-13, 1); g.quadraticCurveTo(0, -4, 13, 1); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-4, -6, 6, 2.2, -0.2, 0, TAU); g.fill(); g.restore(); }
  };
  return <Cv draw={draw} />;
};
