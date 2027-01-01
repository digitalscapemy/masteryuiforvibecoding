import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, clamp, ss, arr, F, Grain, Svg, LG, RG} from './bm';

export const P0504ThreadStitchingWheel: React.FC = () => {
  const t = useT(), N = 16, k = Math.floor(t * N), u = mod(t * N), rot = ((k + ss(0.45, 0.95, u)) / N) * 360, nd = Math.sin(Math.PI * clamp(u / 0.45)), X = 1160, Y = 560;
  return (
    <AbsoluteFill><Svg bg="#e9c9d3">
      <defs><LG id="bg" x2={1} y2={1} s={[[0, '#f7e0e6'], [1, '#d9a3b5']]} /><LG id="m" x2={1} y2={1} s={[[0, '#eef1f5'], [0.5, '#a5adba'], [1, '#606876']]} /><LG id="n" x2={1} y2={0} s={[[0, '#8f98a6'], [0.4, '#ffffff'], [1, '#6f7886']]} /><RG id="d" s={[[0, '#7c8594'], [0.7, '#4b5361'], [1, '#2f3540']]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M1160 1080V860" stroke="#4b5361" strokeWidth={150} /><path d="M1100 1080V860" stroke="#7c8594" strokeWidth={22} /><circle cx={X + 14} cy={Y + 20} r={408} fill="#7a3048" opacity={0.25} /><circle cx={X} cy={Y} r={400} fill="url(#m)" /><circle cx={X} cy={Y} r={368} fill="#353c48" />
      <g transform={`rotate(${rot} ${X} ${Y})`}>{arr(N, (i) => { const a = (i / N) * 360; return <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`}><path d="M-5 -120C-64 -190 -62 -300 -22 -338Q0 -352 22 -338C52 -300 50 -196 5 -120Z" fill="#ffffff" stroke="#b9c3cf" strokeWidth={3} /><path d="M0 -108V-340" stroke="#d2d9e0" strokeWidth={8} /><path d={arr(6, (j) => `M0 ${-170 - j * 26}l-30 -18M0 ${-170 - j * 26}l28 -18`).join('')} stroke="#dbe1e8" strokeWidth={3} /></g>; })}
        {arr(N, (i) => { const done = mod(i + k + 0, N), a0 = ((i - 4) / N) * TAU, a1 = ((i - 3) / N) * TAU, r = 176, vis = 1; void done; return <path key={i} d={`M${F(X + Math.cos(a0) * r)} ${F(Y + Math.sin(a0) * r)}Q${F(X + Math.cos((a0 + a1) / 2) * (r + 20))} ${F(Y + Math.sin((a0 + a1) / 2) * (r + 20))} ${F(X + Math.cos(a1) * r)} ${F(Y + Math.sin(a1) * r)}`} stroke="#ef4f7f" strokeWidth={10} fill="none" opacity={vis} strokeLinecap="round" />; })}{arr(N, (i) => { const a = ((i - 4) / N) * TAU; return <g key={i}><circle cx={X + Math.cos(a) * 176} cy={Y + Math.sin(a) * 176} r={10} fill="#ffd0dc" stroke="#ef4f7f" strokeWidth={4} /><circle cx={X + Math.cos(a) * 384} cy={Y + Math.sin(a) * 384} r={8} fill="#606876" /></g>; })}
        <circle cx={X} cy={Y} r={122} fill="#f5ead2" /><circle cx={X} cy={Y} r={122} fill="none" stroke="#c9ad7c" strokeWidth={9} /><circle cx={X} cy={Y} r={46} fill="url(#d)" /><path d={`M${X - 24} ${Y}h48M${X} ${Y - 24}v48`} stroke="#c3cad4" strokeWidth={9} /></g>
      <path d={`M${X - 76} -20H${X + 76}V250H${X - 76}Z`} fill="url(#m)" /><path d={`M${X - 76} 222H${X + 76}V250H${X - 76}Z`} fill="#4b5361" /><circle cx={X} cy={110} r={34} fill="url(#d)" />
      <g transform={`translate(0 ${F(118 * nd)})`}><rect x={X - 20} y={150} width={40} height={120} rx={8} fill="#606876" /><path d={`M${X - 7} 262H${X + 7}L${X + 4} 372L${X} 396L${X - 4} 372Z`} fill="url(#n)" /><ellipse cx={X} cy={356} rx={2.5} ry={8} fill="#353c48" /></g>
      <path d={`M420 300C620 ${180 + 40 * nd} 900 ${90 + 30 * nd} ${X - 30} ${210 + 60 * nd}L${X} ${356 + 118 * nd}`} fill="none" stroke="#ef4f7f" strokeWidth={6} />
      <g transform="translate(400 330)"><ellipse cy={176} rx={120} ry={20} fill="#7a3048" opacity={0.25} /><rect x={-96} y={-116} width={192} height={26} rx={9} fill="url(#m)" /><rect x={-96} y={150} width={192} height={26} rx={9} fill="url(#m)" /><rect x={-76} y={-92} width={152} height={244} fill="#ef4f7f" /><path d={arr(15, (i) => `M-76 ${-84 + i * 16.2 + mod(t * 16) * 0}L76 ${-76 + i * 16.2}`).join('')} stroke="#c02f5e" strokeWidth={4} /><rect x={-60} y={-92} width={20} height={244} fill="#fff" opacity={0.25} /></g>
      {[[1520, 200], [1600, 900]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i ? 1 : -1) * rot * 2})`}><path d={'M' + arr(48, (j) => { const a = (Math.floor(j / 4) + [0, 0.2, 0.5, 0.7][j % 4]) / 12 * TAU, r = j % 4 === 1 || j % 4 === 2 ? 122 : 98; return `${F(Math.cos(a) * r)} ${F(Math.sin(a) * r)}`; }).join('L') + 'Z'} fill="#c9758f" /><circle r={34} fill="#f7e0e6" /></g>)}
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
