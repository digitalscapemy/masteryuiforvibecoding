import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan kapur: paksi, timbunan syiling berganda dan lengkung hutang dilukis dengan kapur, kemudian disapu pemadam. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
type St = {p: number[][]; c: string; w: number; a: number; b: number};
const X0 = 560, Y0 = 900, n = 8;
const curve = (x: number) => Y0 - 22 - 34 * Math.pow(2, ((x - X0) / 1150) * 4.35);
const line = (a: number[], b: number[]) => { const k = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); return Array.from({length: k + 1}, (_, i) => [a[0] + ((b[0] - a[0]) * i) / k, a[1] + ((b[1] - a[1]) * i) / k]); };
const poly = (...q: number[][]) => q.slice(1).flatMap((v, i) => line(q[i], v));
const ell = (x: number, y: number, a: number, b: number, s = 0, e = TAU) => Array.from({length: 40}, (_, i) => { const q = s + ((e - s) * i) / 39; return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
const ST: St[] = [];
{
  const wh = '#f4f3ea', ye = '#ffe08a', rd = '#ff9a8c';
  ST.push({p: poly([X0, 150], [X0, Y0], [1800, Y0]), c: wh, w: 7, a: 0.02, b: 0.12}, {p: poly([X0 - 18, 178], [X0, 146], [X0 + 18, 178]), c: wh, w: 7, a: 0.12, b: 0.135}, {p: poly([1772, Y0 - 18], [1804, Y0], [1772, Y0 + 18]), c: wh, w: 7, a: 0.13, b: 0.145});
  for (let i = 0; i < n; i++) { const x = X0 + 90 + i * 146, k = Math.max(1, Math.round((Y0 - curve(x) - 34) / 27)), a0 = 0.15 + i * 0.045; for (let j = 0; j < k; j++) { const y = Y0 - 20 - j * 25, s = a0 + (j / k) * 0.05; ST.push({p: j === k - 1 ? ell(x, y - 13, 50, 12) : ell(x, y - 13, 50, 12, 0.1, Math.PI - 0.1), c: ye, w: 4.5, a: s, b: s + 0.012}, {p: [...line([x - 50, y - 12], [x - 50, y + 8]), ...ell(x, y + 8, 50, 12, Math.PI, 0), ...line([x + 50, y + 8], [x + 50, y - 12])], c: ye, w: 4.5, a: s + 0.006, b: s + 0.02}); } }
  ST.push({p: Array.from({length: 200}, (_, i) => { const x = X0 + 6 + (i / 199) * 1170; return [x, curve(x) - 26]; }), c: rd, w: 12, a: 0.46, b: 0.64}, {p: poly([1690, 168], [1744, 108], [1756, 190]), c: rd, w: 12, a: 0.64, b: 0.66});
  [[200, 330], [200, 560]].forEach(([x, y], i) => { ST.push({p: i ? poly([x - 60, y + 50], [x - 60, y - 6], [x, y - 60], [x + 60, y - 6], [x + 60, y + 50], [x - 60, y + 50]) : [...poly([x - 74, y - 46], [x + 74, y - 46], [x + 74, y + 46], [x - 74, y + 46], [x - 74, y - 46]), ...poly([x - 74, y - 18], [x + 74, y - 18])], c: wh, w: 6, a: 0.54 + i * 0.05, b: 0.59 + i * 0.05}); });
  ST.push({p: [...line([286, 340], [420, 380])], c: rd, w: 6, a: 0.6, b: 0.62}, {p: [...line([286, 560], [420, 520])], c: rd, w: 6, a: 0.65, b: 0.67}, {p: ell(1690, 420, 78, 96, -1, TAU - 0.8), c: wh, w: 5, a: 0.67, b: 0.71});
}
const r = mulberry32(8), SMG = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, a: 120 + r() * 300, b: 14 + r() * 40, q: (r() - 0.5) * 0.8, o: 0.015 + r() * 0.03})), GRN = Array.from({length: 4000}, () => r());

export const W140CompoundCurve: React.FC = () => {
  const t = (useT() + 0.76) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(900, 480, 100, 900, 540, 1150); bg.addColorStop(0, '#2f6350'); bg.addColorStop(0.7, '#224a3c'); bg.addColorStop(1, '#132c24'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    SMG.forEach((s) => { g.save(); g.translate(s.x, s.y); g.rotate(s.q); g.fillStyle = `rgba(235,245,235,${s.o})`; g.beginPath(); g.ellipse(0, 0, s.a, s.b, 0, 0, TAU); g.fill(); g.restore(); });
    // pemadam menyapu zigzag dari 0.82–0.98
    const e = ss(0.8, 0.98, t), rows = 5, ex = (u: number) => { const k = u * rows, i = Math.min(rows - 1, Math.floor(k)), f = k - i, s = f * f * (3 - 2 * f); return [i % 2 ? 1900 - s * 1880 : 20 + s * 1880, 130 + i * 205 + s * 60]; };
    const erased = (x: number, y: number) => { if (e <= 0) return false; const i = Math.min(rows - 1, Math.floor(e * rows)), row = Math.min(rows - 1, Math.max(0, Math.floor((y - 20) / 205))); if (row < i) return true; if (row > i) return false; const c = ex(e)[0]; return i % 2 ? x > c : x < c; };
    g.lineCap = 'round'; let tip: number[] | null = null, tc = '#fff';
    ST.forEach((s, si) => { if (t < s.a) return; const m = Math.min(1, (t - s.a) / (s.b - s.a)), k = Math.max(1, Math.floor((s.p.length - 1) * m)); if (m < 1) { tip = s.p[k]; tc = s.c; }
      for (let i = 0; i < k; i++) { const A = s.p[i], B = s.p[i + 1]; if (Math.hypot(B[0] - A[0], B[1] - A[1]) > 60 || erased(A[0], A[1])) continue; const q = GRN[(si * 131 + i * 7) % 4000]; g.globalAlpha = 0.62 + q * 0.38; g.strokeStyle = s.c; g.lineWidth = s.w * (0.8 + q * 0.4); g.beginPath(); g.moveTo(A[0] + (q - 0.5) * 1.6, A[1]); g.lineTo(B[0] + (q - 0.5) * 1.6, B[1]); g.stroke(); if (i % 2 === 0) { g.globalAlpha = 0.7; g.fillStyle = '#2b5a49'; const z = GRN[(si * 77 + i * 13) % 4000]; g.fillRect(A[0] + (z - 0.5) * s.w, A[1] + (q - 0.5) * s.w, 1.7, 1.7); g.fillRect(A[0] + (q - 0.5) * s.w, A[1] + (z - 0.5) * s.w, 1.4, 1.4); } } });
    g.globalAlpha = 1;
    // kapur + habuk
    if (tip) { const [x, y] = tip as number[]; for (let i = 0; i < 9; i++) { const u = (t * 40 + i / 9) % 1; g.fillStyle = `rgba(255,255,250,${0.55 * (1 - u)})`; g.beginPath(); g.arc(x + (GRN[i] - 0.5) * 24, y + u * 60, 2.2 * (1 - u) + 0.6, 0, TAU); g.fill(); } g.save(); g.translate(x, y); g.rotate(-0.65); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-4, 8, 96, 22); const c = g.createLinearGradient(0, -11, 0, 11); c.addColorStop(0, '#ffffff'); c.addColorStop(1, tc === '#f4f3ea' ? '#cfcfc2' : tc); g.fillStyle = c; g.beginPath(); g.roundRect(0, -11, 92, 22, 7); g.fill(); g.restore(); }
    if (e > 0 && e < 1) { const [x, y] = ex(e); g.fillStyle = 'rgba(240,246,238,.1)'; const i = Math.floor(e * rows), d = i % 2 ? 1 : -1; for (let q = 0; q < 5; q++) { g.beginPath(); g.ellipse(x + d * (60 + q * 60), y, 90, 96 - q * 8, 0, 0, TAU); g.fill(); } g.save(); g.translate(x, y); g.rotate(1.45); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-112, -34, 236, 92); g.fillStyle = '#2d2a33'; g.beginPath(); g.roundRect(-118, -46, 236, 92, 12); g.fill(); g.fillStyle = '#b4713a'; g.beginPath(); g.roundRect(-118, -46, 236, 62, 12); g.fill(); g.fillStyle = 'rgba(255,220,170,.45)'; g.fillRect(-104, -38, 208, 9); g.restore(); }
    // bingkai kayu
    g.fillStyle = '#8a5a30'; g.fillRect(0, 0, W, 26); g.fillRect(0, H - 40, W, 40); g.fillRect(0, 0, 26, H); g.fillRect(W - 26, 0, 26, H); g.fillStyle = 'rgba(255,220,170,.35)'; g.fillRect(0, 0, W, 6); g.fillRect(26, H - 40, W - 52, 6); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(26, 26, W - 52, 9); g.fillRect(26, 26, 9, H - 66);
    [[1500, '#ffffff'], [1600, '#ffe08a'], [1700, '#ff9a8c']].forEach(([x, c]) => { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect((x as number) + 4, H - 40, 76, 7); g.fillStyle = c as string; g.beginPath(); g.roundRect(x as number, H - 54, 76, 17, 7); g.fill(); });
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
