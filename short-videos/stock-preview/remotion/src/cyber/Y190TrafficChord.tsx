import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Generatif: rajah chord aliran trafik antara kumpulan rangkaian, reben mengalir perlahan atas kertas gading. */
const CX = 640, CY = 540, R = 400;
const G = [0.19, 0.13, 0.17, 0.09, 0.15, 0.11, 0.16], COL = ['#e4573d', '#f2a33a', '#2a9d8f', '#264d73', '#8c5fbf', '#d8577f', '#4fa3d1'];
const GAP = 0.035, SUM = G.reduce((a, b) => a + b, 0);
const ARC = (() => { let a = 0; return G.map((g) => { const w = (g / SUM) * (TAU - GAP * TAU * G.length * 0.5), s = a; a += w + GAP * TAU * 0.5; return [s, s + w]; }); })();
const LK: [number, number, number][] = [[0, 2, 0.3], [0, 4, 0.26], [0, 6, 0.2], [0, 3, 0.16], [1, 4, 0.42], [1, 5, 0.3], [2, 5, 0.32], [2, 6, 0.3], [3, 6, 0.34], [3, 5, 0.3], [4, 6, 0.24], [1, 2, 0.2]];
const SPAN = (() => { const used = G.map(() => 0.03); return LK.map(([a, b, v]) => { const wa = (v * 0.13) / G[a] * 0.86, wb = (v * 0.13) / G[b] * 0.86, r = [used[a], used[a] + wa, used[b], used[b] + wb]; used[a] += wa + 0.012; used[b] += wb + 0.012; return r; }); })();
const r0 = mulberry32(190), DOT = LK.flatMap((_, i) => Array.from({length: 26}, () => ({i, p: r0(), w: r0(), k: 1 + Math.floor(r0() * 2), d: r0() > 0.5, s: 1.3 + r0() * 2.4})));

export const Y190TrafficChord: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createRadialGradient(CX, CY, 80, CX, CY, 1450); b.addColorStop(0, '#fffdf6'); b.addColorStop(0.5, '#f8f0df'); b.addColorStop(1, '#e6d8bc'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(80,60,30,.09)'; g.lineWidth = 1.2; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(CX, CY, R + 90 + i * 92 + 8 * Math.sin(TAU * (t + i * 0.1)), 0, TAU); g.stroke(); }
    const rot = (TAU / 1) * t * 1, foc = (((t * LK.length) % LK.length) + LK.length) % LK.length;
    const ang = (gr: number, u: number) => ARC[gr][0] + (ARC[gr][1] - ARC[gr][0]) * u + rot - Math.PI / 2, pt = (a: number, r: number): [number, number] => [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
    const br = (i: number, k: number) => Math.max(0.5, 1 + 0.42 * Math.sin(TAU * (t * 2 + i * 0.27 + k * 0.5)));
    const emph = LK.map((_, i) => { let d = Math.abs(foc - i - 0.5); d = Math.min(d, LK.length - d); return Math.exp(-((d / 0.8) ** 2)); });
    LK.forEach(([a, c], i) => {
      const s = SPAN[i], ma = (s[0] + s[1]) / 2, mb = (s[2] + s[3]) / 2, wa = ((s[1] - s[0]) / 2) * Math.min(1, br(i, 0)), wb = ((s[3] - s[2]) / 2) * Math.min(1, br(i, 1)), a0 = ang(a, ma - wa), a1 = ang(a, ma + wa), b0 = ang(c, mb - wb), b1 = ang(c, mb + wb), r = R - 10, p0 = pt(a0, r), p2 = pt(b0, r);
      const l = g.createLinearGradient(p0[0], p0[1], p2[0], p2[1]); const al = Math.round((0.34 + emph[i] * 0.5) * 255).toString(16).padStart(2, '0'); l.addColorStop(0, COL[a] + al); l.addColorStop(1, COL[c] + al); g.fillStyle = l;
      g.beginPath(); g.moveTo(...p0); g.arc(CX, CY, r, a0, a1); g.quadraticCurveTo(CX, CY, ...p2); g.arc(CX, CY, r, b0, b1); g.quadraticCurveTo(CX, CY, ...p0); g.fill(); g.strokeStyle = `rgba(255,255,255,${0.35 + emph[i] * 0.5})`; g.lineWidth = 1.4; g.stroke();
    });
    DOT.forEach((d) => { const [a, c] = LK[d.i], s = SPAN[d.i], u = d.d ? (t * d.k + d.p) % 1 : 1 - ((t * d.k + d.p) % 1), A = pt(ang(a, s[0] + (s[1] - s[0]) * (0.15 + d.w * 0.7)), R - 10), B = pt(ang(c, s[3] - (s[3] - s[2]) * (0.15 + d.w * 0.7)), R - 10), v = 1 - u, x = v * v * A[0] + 2 * v * u * CX + u * u * B[0], y = v * v * A[1] + 2 * v * u * CY + u * u * B[1]; g.fillStyle = `rgba(255,255,255,${Math.sin(Math.PI * u) * 0.95})`; g.beginPath(); g.arc(x, y, d.s * (1 + emph[d.i] * 0.7), 0, TAU); g.fill(); });
    ARC.forEach(([s, e], i) => { const a0 = s + rot - Math.PI / 2, a1 = e + rot - Math.PI / 2; g.strokeStyle = COL[i]; g.lineWidth = 32; g.beginPath(); g.arc(CX, CY, R + 12, a0, a1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 5; g.beginPath(); g.arc(CX, CY, R + 21, a0 + 0.012, a1 - 0.012); g.stroke();
      const n = Math.floor((e - s) / 0.043); for (let k = 0; k < n; k++) { const a = a0 + ((k + 0.5) / n) * (a1 - a0), h = 10 + 46 * Math.abs(Math.sin(TAU * (t * 2 + i * 0.3 + k * 0.071)) * Math.sin(k * 1.7 + i)); g.strokeStyle = COL[i]; g.globalAlpha = 0.75; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(...pt(a, R + 46)); g.lineTo(...pt(a, R + 46 + h)); g.stroke(); g.globalAlpha = 1; g.lineCap = 'butt'; } });
    for (let i = 0; i < 7; i++) { const x = 1450 + (i % 2) * 0, y = 300 + i * 78, v = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + i * 0.19))); g.fillStyle = COL[i]; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill(); g.fillStyle = 'rgba(60,45,25,.12)'; g.beginPath(); g.roundRect(x + 32, y - 7, 270, 14, 7); g.fill(); g.fillStyle = COL[i]; g.beginPath(); g.roundRect(x + 32, y - 7, 270 * v, 14, 7); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f8f0df'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
