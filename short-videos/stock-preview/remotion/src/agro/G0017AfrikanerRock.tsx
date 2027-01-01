import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Dinding gua: kawanan lembu merah bergaya lukisan batu berlari, cahaya api berkelip. */
const CR = R(4, 16, (r) => { let x = r() * W, y = r() * H, d = `M${x} ${y}`; for (let i = 0; i < 9; i++) { x += (r() - 0.4) * 130; y += (r() - 0.35) * 90; d += `L${x} ${y}`; } return d; });
const SP = R(6, 900, (r) => [r() * W, r() * H, 1 + r() * 5, r()]);
const BL = R(7, 60, (r) => [r() * W, r() * H, 100 + r() * 300, 60 + r() * 160, r()]);
const HERD = [[0.02, 560, 1.15, '#8c2f16'], [0.2, 800, 1.3, '#a3431c'], [0.37, 520, 0.95, '#2b1a15'], [0.5, 760, 1.05, '#8c2f16'], [0.68, 560, 1.2, '#b9652a'], [0.84, 810, 1.15, '#8c2f16']] as const;
export const G0017AfrikanerRock: React.FC = () => {
  const t = useT(), fx = (wave(t, 7) + wave(t, 11, 0.3) + wave(t, 17, 0.7)) / 3;
  const cow = (u: number, y: number, s: number, c: string, i: number) => {
    const k = 9, ph = t * k + i * 0.37, x = -420 + (((u + t) % 1)) * (W + 840), b = Math.sin(ph * TAU) * 16, L = (X: number, o: number) => { const a = Math.sin((ph + o) * TAU) * 1.0; return tube([X, -90, X + Math.sin(a) * 60, -50 + Math.abs(a) * 8, X + Math.sin(a * 0.9) * 110 - 20 * Math.cos((ph + o) * TAU), 6 - Math.max(0, Math.cos((ph + o) * TAU)) * 34], [22, 11, 5]); };
    return <g key={i} transform={`translate(${x} ${y + b * s}) scale(${s}) rotate(${Math.cos(ph * TAU) * 3})`} fill={c}>
      <path d={L(-120, 0)} /><path d={L(-96, 0.12)} opacity={0.8} /><path d={L(96, 0.5)} /><path d={L(120, 0.62)} opacity={0.8} />
      <path d={sm([-160, -160, -60, -176, 40, -170, 96, -214, 140, -190, 170, -150, 120, -96, 20, -84, -100, -74, -164, -100])} /><path d={tube([-158, -150, -214, -170 + b, -262, -140 - b], [9, 6, 10])} />
      <path d={sm([120, -184, 170, -218, 200, -212, 236, -170, 246, -150, 228, -140, 190, -152, 150, -128])} /><path d={tube([176, -208, 150, -250, 170, -300], [9, 7, 2])} /><path d={tube([196, -210, 240, -250, 290, -236], [9, 7, 2])} /><path d={sm([166, -206, 136, -214, 124, -198, 160, -192])} />
      <path d={`M-120 -146q60 26 150 4M-90 -116q50 16 110 2`} stroke="#e9c48c" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} /><circle cx={204} cy={-184} r={5} fill="#e9c48c" /></g>;
  };
  return (
    <AbsoluteFill style={{background: '#c99258'}}><Svg>
      <defs>{rg('fi', [[0, '#ffdf9c', 0.85], [0.45, '#ffb35a', 0.3], [1, '#ffb35a', 0]])}{rg('vg', [[0, '#1c0c06', 0], [0.55, '#1c0c06', 0.12], [1, '#1c0c06', 0.86]], 0.45, 0.62, 0.72)}{rg('bb', [[0, '#8a5730', 0.5], [1, '#8a5730', 0]])}{rg('bw', [[0, '#edc894', 0.55], [1, '#edc894', 0]])}</defs>
      {BL.map(([x, y, a, b, q], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill={q > 0.5 ? 'url(#bb)' : 'url(#bw)'} />)}
      <path d={CR.join('')} stroke="#6b3e1f" strokeWidth={4} fill="none" opacity={0.45} strokeLinejoin="round" /><path d={CR.join('')} transform="translate(3 4)" stroke="#f3d6a6" strokeWidth={2.5} fill="none" opacity={0.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={1500 + Math.cos(i * 1.05) * 110} cy={230 + Math.sin(i * 1.05) * 110} r={9} fill="#8c2f16" opacity={0.7} />)}<circle cx={1500} cy={230} r={66} fill="none" stroke="#8c2f16" strokeWidth={16} opacity={0.75} strokeDasharray="60 8 90 5" /><circle cx={1500} cy={230} r={22} fill="#8c2f16" opacity={0.75} />
      {HERD.map(([u, y, s, c], i) => cow(u, y, s, c, i))}
      <path d="M-20 866C300 850 700 880 1100 858S1700 870 1940 856" stroke="#8c2f16" strokeWidth={12} opacity={0.45} fill="none" strokeDasharray="120 20 60 14 200 26" />
      {SP.map(([x, y, r, q], i) => <circle key={i} cx={x} cy={y} r={r} fill={q > 0.55 ? '#dba76c' : q > 0.2 ? '#b57a45' : '#6b3e1f'} opacity={0.6} />)}
      <ellipse cx={760 + fx * 20} cy={860} rx={900 + fx * 70} ry={720 + fx * 50} fill="url(#fi)" opacity={0.62 + fx * 0.18} /><rect width={W} height={H} fill="url(#vg)" opacity={0.95 - fx * 0.08} />
      {R(19, 30, (r, i) => { const x = r() * W, k = 1 + Math.floor(r() * 2), p = r(), u = (t * k + p) % 1; return <circle key={i} cx={x + wave(t, 2, p) * 30} cy={1100 - u * 900} r={2 + r() * 4} fill="#ffcf6b" opacity={Math.sin(u * Math.PI) * 0.9} />; })}
    </Svg></AbsoluteFill>
  );
};
