import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Corak sisik: bulu Sebright berenda hitam, gelombang angin mengangkat hujungnya. */
const RW = 11, CL = 15, SX = W / (CL - 2), SY = 122;
const N = R(3, RW * CL, (r) => r());
export const G0056SebrightLace: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#10131a'}}><Svg>
      <defs>{lg('f', [[0, '#8d8f99'], [0.45, '#dfe0e2'], [0.8, '#ffffff'], [1, '#d9c9a2']])}{lg('f2', [[0, '#a5793a'], [0.5, '#e9bd69'], [0.85, '#ffe6a8'], [1, '#d9a24a']])}</defs>
      {Array.from({length: RW}, (_, j) => Array.from({length: CL}, (_, i) => {
        const x = (i - 0.5) * SX + (j % 2) * SX * 0.5, y = -60 + j * SY, k = j * CL + i, wv = wave(t, 2, -(x / W) * 1.2 - (y / H) * 0.6), up = Math.max(0, wv), ro = wv * 9 + wave(t, 1, N[k]) * 2, sy = 1 - up * 0.2, gold = ((i + j * 2) % 7 === 0) || ((i * 3 + j) % 11 === 0), w0 = SX * 0.64;
        const o = `M0 -40C${w0 * 0.9} -20 ${w0} 90 ${w0 * 0.62} 150C${w0 * 0.4} 184 ${w0 * 0.15} 196 0 204C${-w0 * 0.15} 196 ${-w0 * 0.4} 184 ${-w0 * 0.62} 150C${-w0} 90 ${-w0 * 0.9} -20 0 -40Z`;
        return <g key={k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ro.toFixed(2)}) scale(1 ${sy.toFixed(3)})`}><path d={o} fill="#000" opacity={0.25 + up * 0.25} transform={`translate(${6 + up * 10} ${10 + up * 22})`} /><path d={o} fill="#14161d" /><path d={o} transform="translate(0 4) scale(.82 .9)" fill={gold ? 'url(#f2)' : 'url(#f)'} /><path d={[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((q) => `M0 ${30 + Math.abs(q) * 20}Q${q * 6} ${50 + Math.abs(q) * 20} ${q * 10.5} ${40 + Math.abs(q) * 24 - Math.abs(q) ** 2 * 1.6}`).join('')} stroke={gold ? '#a5702a' : '#8d919c'} strokeWidth={2} opacity={0.55} fill="none" /><path d="M0 -30V176" stroke={gold ? '#8a5a1c' : '#747987'} strokeWidth={4} /><path d={o} transform="translate(0 4) scale(.82 .9)" fill="#fff" opacity={up * 0.3} /><path d={`M${-w0 * 0.66} 140C${-w0 * 0.4} 184 ${-w0 * 0.15} 196 0 204C${w0 * 0.15} 196 ${w0 * 0.4} 184 ${w0 * 0.66} 140`} stroke="#3f9c8a" strokeWidth={4} opacity={0.25 + up * 0.7} fill="none" /></g>;
      }))}
    </Svg></AbsoluteFill>
  );
};
