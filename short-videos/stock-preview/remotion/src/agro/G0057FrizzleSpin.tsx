import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Geometri radial: ayam Frizzle dari atas, bulu melengkung ke luar seperti dahlia berputar. */
const RG = [[16, 470, 92, '#f6e6cf'], [20, 410, 86, '#f2a65a'], [18, 340, 80, '#fff4e2'], [16, 270, 72, '#e07b39'], [14, 200, 62, '#ffd9a8'], [11, 138, 52, '#c9541f']] as const;
export const G0057FrizzleSpin: React.FC = () => {
  const t = useT(), pk = gate(t * 4, 0.1, 0.25, 0.3, 0.5);
  return (
    <AbsoluteFill style={{background: '#0f4f55'}}><Svg>
      <defs>{rg('b', [[0, '#1f7f82'], [1, '#0a3a42']])}{rg('s', [[0, '#041f24', 0.6], [0.7, '#041f24', 0.35], [1, '#041f24', 0]])}</defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={960} cy={540} r={560 + i * 92} fill="none" stroke="#2f9a98" strokeWidth={5} opacity={0.5 - i * 0.05} pathLength={144} strokeDasharray="1.1 0.9" transform={`rotate(${(i % 2 ? 1 : -1) * t * 60} 960 540)`} />)}
      <circle cx={980} cy={566} r={560} fill="url(#s)" />
      {RG.map(([n, r, w0, c], k) => <g key={k} transform={`translate(960 540) rotate(${(k % 2 ? -1 : 1) * (t * 360) / n * 2})`}>{Array.from({length: n}, (_, i) => { const cu = 0.75 + 0.25 * wave(t, 2, (i % 2) * 0.5 + k * 0.12), h = r * 0.52; return <g key={i} transform={`rotate(${(i / n) * 360}) translate(0 ${-r * 0.45})`}><path d={`M0 0C${-w0} ${-h * 0.3} ${-w0} ${-h * 0.95} ${-w0 * 0.3} ${-h}C${w0 * 0.5} ${-h * 1.08} ${w0} ${-h * 0.8} ${w0 * 0.86} ${-h * 0.5 * cu}C${w0 * 0.7} ${-h * 0.72} ${w0 * 0.3} ${-h * 0.7} ${w0 * 0.3} ${-h * 0.4}C${w0 * 0.3} ${-h * 0.2} ${w0 * 0.2} ${-h * 0.1} 0 0Z`} fill="#041f24" opacity={0.3} transform="translate(8 10)" /><path d={`M0 0C${-w0} ${-h * 0.3} ${-w0} ${-h * 0.95} ${-w0 * 0.3} ${-h}C${w0 * 0.5} ${-h * 1.08} ${w0} ${-h * 0.8} ${w0 * 0.86} ${-h * 0.5 * cu}C${w0 * 0.7} ${-h * 0.72} ${w0 * 0.3} ${-h * 0.7} ${w0 * 0.3} ${-h * 0.4}C${w0 * 0.3} ${-h * 0.2} ${w0 * 0.2} ${-h * 0.1} 0 0Z`} fill={i % 2 ? c : mix(c, '#7a2a0c', 0.12)} /><path d={`M0 ${-h * 0.06}C${-w0 * 0.5} ${-h * 0.4} ${-w0 * 0.5} ${-h * 0.82} ${-w0 * 0.1} ${-h * 0.86}C${w0 * 0.4} ${-h * 0.88} ${w0 * 0.66} ${-h * 0.72} ${w0 * 0.74} ${-h * 0.56 * cu}`} stroke="#8a3a12" strokeWidth={4} opacity={0.45} fill="none" strokeLinecap="round" />{[0.3, 0.5, 0.7].map((v) => <path key={v} d={`M${-w0 * 0.42} ${-h * v}l${-w0 * 0.22} ${-h * 0.08}M${-w0 * 0.36} ${-h * v}l${w0 * 0.24} ${-h * 0.06}`} stroke="#8a3a12" strokeWidth={3} opacity={0.3} strokeLinecap="round" />)}</g>; })}</g>)}
      <g transform={`translate(960 540) rotate(${t * 360}) translate(0 ${-pk * 26})`}><circle r={62} fill="#7a2a0c" opacity={0.3} cx={8} cy={12} /><path d={sm([-44, 30, -50, -20, -26, -62, 0, -74, 26, -62, 50, -20, 44, 30, 0, 50])} fill="#e07b39" /><path d="M-15 -66L0 -116L15 -66Z" fill="#ffcf3f" stroke="#c98a12" strokeWidth={3} /><path d={sm([-10, 34, -13, 0, -11, -40, 0, -66, 11, -40, 13, 0, 10, 34, 0, 44])} fill="#d9262e" /><path d="M0 34V-50" stroke="#fff" strokeWidth={4} opacity={0.5} strokeDasharray="8 8" strokeLinecap="round" />{[-1, 1].map((s) => <g key={s}><circle cx={s * 32} cy={-26} r={12} fill="#fff" /><circle cx={s * 34} cy={-30} r={6} fill="#1a0c08" /></g>)}</g>
      {R(8, 26, (r, i) => { const a = (r() + t) * TAU, q = 600 + r() * 330; return <path key={i} transform={`translate(${960 + Math.cos(a) * q * 1.05} ${540 + Math.sin(a) * q * 0.8}) rotate(${r() * 360 + t * 360})`} d="M0 20C-14 6 -12 -14 4 -22C14 -14 12 4 2 4" stroke="#f6c88a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />; })}
    </Svg></AbsoluteFill>
  );
};
