import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: roset pelari turbin hidro; roda bilah berputar simetri 16, cahaya menyapu setiap keping, satu bilah merah merebak. */
const LD = '#15121c', CX = 960, CY = 540;
const pt = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const N = 16, ST = TAU / N;
const blade = (i: number) => { const a = i * ST; return `M${pt(a, 128)}C${pt(a + 0.05, 200)} ${pt(a + 0.3, 260)} ${pt(a + 0.52, 330)}L${pt(a + 0.52 + ST * 0.55, 330)}C${pt(a + 0.3 + ST * 0.72, 250)} ${pt(a + 0.12 + ST * 0.8, 190)} ${pt(a + ST * 0.8, 128)}Z`; };
const gapP = (i: number) => { const a = i * ST; return `M${pt(a + ST * 0.8, 128)}C${pt(a + 0.12 + ST * 0.8, 190)} ${pt(a + 0.3 + ST * 0.72, 250)} ${pt(a + 0.52 + ST * 0.55, 330)}L${pt(a + 0.52 + ST, 330)}C${pt(a + 0.3 + ST, 260)} ${pt(a + 0.05 + ST, 200)} ${pt(a + ST, 128)}Z`; };
const ring = (a0: number, a1: number, r0: number, r1: number) => `M${pt(a0, r0)}L${pt(a0, r1)}A${r1} ${r1} 0 0 1 ${pt(a1, r1)}L${pt(a1, r0)}A${r0} ${r0} 0 0 0 ${pt(a0, r0)}Z`;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`;
const BG = (() => { const r = mulberry32(14), P: [number, number][][] = [], nx = 13, ny = 8; for (let j = 0; j <= ny; j++) { P.push([]); for (let i = 0; i <= nx; i++) P[j].push([(i / nx) * 2040 - 60 + (i % nx ? (r() - 0.5) * 80 : 0), (j / ny) * 1200 - 60 + (j % ny ? (r() - 0.5) * 70 : 0)]); } const o: {d: string; k: number; x: number; y: number}[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i + 1], d = P[j + 1][i]; const f = r() < 0.5; (f ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]).forEach((q) => o.push({d: 'M' + q.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', k: r(), x: (q[0][0] + q[1][0] + q[2][0]) / 3, y: (q[0][1] + q[1][1] + q[2][1]) / 3})); } return o; })();
export const Y396RunnerRosette: React.FC = () => {
  const t = useT(), rot = (360 / N) * 6 * t, bad = 0.5 + 0.5 * wave(t, 1, -0.25);
  const L = (a: number, k: number, s: number) => 0.5 + 0.5 * Math.cos(k * a - TAU * s * t);
  return (
    <AbsoluteFill style={{background: LD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ffe9a0" stopOpacity="0.28" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient><radialGradient id="vg" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0614" stopOpacity="0.62" /></radialGradient></defs>
        {/* latar kaca */}
        <g stroke={LD} strokeWidth={8} strokeLinejoin="round">{BG.map((q, i) => { const s = 0.5 + 0.5 * Math.sin(q.x * 0.005 + q.y * 0.003 - TAU * t * 2 + q.k); return <path key={i} d={q.d} fill={q.k < 0.45 ? mix([26, 44, 104], [70, 128, 214], s) : q.k < 0.8 ? mix([52, 28, 98], [140, 88, 206], s) : mix([18, 78, 108], [84, 194, 214], s)} />; })}</g>
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={505} fill={LD} />
          {/* gelang luar: guide vane statik */}
          <g stroke={LD} strokeWidth={8} strokeLinejoin="round">{Array.from({length: 32}, (_, i) => { const a = (i * TAU) / 32; return <path key={i} d={ring(a, a + TAU / 32, 432, 494)} fill={i % 2 ? mix([196, 122, 18], [255, 226, 120], L(a, 2, 2)) : mix([28, 62, 146], [96, 170, 255], L(a, 2, 2))} />; })}{Array.from({length: 32}, (_, i) => { const a = (i * TAU) / 32, w = 0.09 + 0.05 * wave(t, 2, i / 16); return <g key={i}><path d={ring(a, a + TAU / 32, 340, 428)} fill={mix([16, 70, 120], [130, 224, 246], L(a, 3, 3))} /><path d={`M${pt(a + 0.03, 422)}Q${pt(a + w, 384)} ${pt(a + 0.03 + w, 346)}Q${pt(a + w * 1.5, 388)} ${pt(a + 0.03, 422)}Z`} fill="#f4fbff" strokeWidth={4} opacity={0.9} /></g>; })}</g>
          {/* pelari berputar */}
          <g transform={`rotate(${rot})`} stroke={LD} strokeWidth={8} strokeLinejoin="round">{Array.from({length: N}, (_, i) => { const a = i * ST + (rot * Math.PI) / 180, s = L(a, 1, -2), h = Math.max(0, L(a, 1, 0) * 1.8 - 0.95) * bad; return <g key={i}><path d={gapP(i)} fill={mix([84, 30, 140], [214, 150, 255], L(a, 1, 1))} /><path d={blade(i)} fill={h > 0.02 ? mix([Math.round(30 + 40 * s), Math.round(90 + 110 * s), Math.round(196 + 50 * s)], [236, 48, 44], h * 1.15) : mix([26, 86, 190], [150, 226, 255], s)} /></g>; })}</g>
          {/* hab */}
          <g transform={`rotate(${rot})`} stroke={LD} strokeWidth={7} strokeLinejoin="round">{Array.from({length: 16}, (_, i) => <path key={i} d={ring(i * ST, (i + 1) * ST, 88, 124)} fill={mix([206, 132, 20], [255, 236, 150], L(i * ST + (rot * Math.PI) / 180, 2, 1))} />)}{Array.from({length: 8}, (_, i) => { const a = i * 2 * ST; return <path key={i} d={`M0 0L${pt(a, 86)}A86 86 0 0 1 ${pt(a + 2 * ST, 86)}Z`} fill={mix([92, 34, 150], [220, 160, 255], L(a + (rot * Math.PI) / 180, 1, 2))} />; })}<circle r={30} fill="#ffe08a" /></g>
          <circle r={210} fill="url(#gl)" opacity={0.6 + 0.3 * wave(t, 3)} /><circle r={332} fill="none" stroke={LD} strokeWidth={16} /><circle r={430} fill="none" stroke={LD} strokeWidth={13} /><circle r={499} fill="none" stroke={LD} strokeWidth={18} />
        </g>
        {/* sinar cahaya menyapu */}
        {[0, 1, 2].map((i) => <path key={i} d="M-120 -80H60L520 1160H240Z" fill="#fff" opacity={0.045 + 0.04 * wave(t, 1, i / 3)} transform={`translate(${200 + i * 620 + 160 * wave(t, 1, i * 0.27)} 0)`} />)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
