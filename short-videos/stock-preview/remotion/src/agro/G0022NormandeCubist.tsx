import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kubisme: muka lembu Normande dalam satah bersudut yang beranjak dan bercantum semula. */
const PL: [string, string, number, number, number][] = [
  // laluan, warna, arah x, arah y, fasa
  ['M-330 -250L-120 -330L-60 -60L-250 20Z', '#f1e6cf', -46, -20, 0], ['M-120 -330L70 -350L40 -80L-60 -60Z', '#8a4a2b', -8, -50, 0.1], ['M70 -350L290 -270L230 10L40 -80Z', '#f7efdd', 46, -26, 0.2],
  ['M-250 20L-60 -60L-40 190L-190 210Z', '#8a4a2b', -52, 10, 0.3], ['M-60 -60L40 -80L70 180L-40 190Z', '#fff8e8', 0, 14, 0.4], ['M40 -80L230 10L170 220L70 180Z', '#6a3520', 50, 12, 0.5],
  ['M-190 210L-40 190L-10 420L-150 360Z', '#e7d3b4', -34, 40, 0.6], ['M-40 190L70 180L150 370L-10 420Z', '#e2a58e', 26, 46, 0.7],
];
const BGP = R(4, 46, (r) => { const x = r() * W, y = r() * H, s = 140 + r() * 260, a = r() * 6; return [`M${x} ${y}L${x + Math.cos(a) * s} ${y + Math.sin(a) * s}L${x + Math.cos(a + 1.1) * s * 1.2} ${y + Math.sin(a + 1.1) * s}L${x + Math.cos(a + 1.9) * s * 0.7} ${y + Math.sin(a + 1.9) * s * 0.7}Z`, r(), r()] as [string, number, number]; });
const HATCH = (n: number, x: number, y: number, w0: number, g: number) => Array.from({length: n}, (_, i) => `M${x} ${y + i * g}l${w0} ${-g * 2}`).join('');
export const G0022NormandeCubist: React.FC = () => {
  const t = useT(), m = (ph: number) => Math.pow(0.5 - 0.5 * Math.cos((t * 1 + ph * 0.16) * TAU), 1.6);
  const C2 = ['#9db4b8', '#c9a56b', '#5f7f8c', '#d8c39a', '#3f5864', '#b9785a', '#e6d8b8'];
  return (
    <AbsoluteFill style={{background: '#cdbb94'}}><Svg>
      <defs>{lg('sh', [[0, '#fff', 0.35], [0.5, '#fff', 0], [1, '#1d1a18', 0.35]], 1, 1)}{lg('sh2', [[0, '#1d1a18', 0.3], [1, '#fff', 0.22]], 1, 0)}</defs>
      {BGP.map(([d, q, z], i) => <g key={i} transform={`translate(${wave(t, 1, q) * 26} ${wave(t, 1, z) * 18})`}><path d={d} fill={C2[i % 7]} opacity={0.62} /><path d={d} fill={i % 2 ? 'url(#sh)' : 'url(#sh2)'} stroke="#2b2622" strokeWidth={2.5} /></g>)}
      <g transform="translate(960 600) scale(1.16)" strokeLinejoin="round">
        {[['M-250 20L-420 130L-520 460L-60 460L-190 210Z', '#8a4a2b', -30, 20], ['M230 10L400 110L520 460L90 460L170 220Z', '#f1e6cf', 30, 20]].map(([d, c, x, y], i) => <g key={i} transform={`translate(${+x * m(i * 0.5)} ${+y * m(i * 0.5)})`}><path d={d as string} fill={c as string} stroke="#1d1a18" strokeWidth={6} /><path d={d as string} fill="url(#sh)" /><path d={HATCH(9, i ? 300 : -440, 250, 90, 20)} stroke="#1d1a18" strokeWidth={4} /></g>)}
        {[[-1, 'M-300 -260L-400 -370L-360 -510L-320 -420L-220 -290Z', '#e6d3a8'], [1, 'M260 -280L380 -400L330 -530L290 -430L180 -310Z', '#fff3d2']].map(([s, d, c], i) => <g key={i} transform={`translate(${+s * 60 * m(0.3 + i * 0.3)} ${-50 * m(0.3 + i * 0.3)}) rotate(${+s * 9 * m(0.3 + i * 0.3)})`}><path d={d as string} fill={c as string} stroke="#1d1a18" strokeWidth={6} /><path d={d as string} fill="url(#sh2)" /></g>)}
        {[[-1, 'M-320 -200L-500 -240L-560 -130L-430 -70L-280 -120Z', '#8a4a2b'], [1, 'M280 -210L470 -270L540 -150L400 -80L250 -130Z', '#6a3520']].map(([s, d, c], i) => <g key={i} transform={`translate(${+s * 70 * m(0.5 + i * 0.3)} 0) rotate(${+s * (8 * m(0.5 + i * 0.3) + wave(t, 3, i * 0.4) * 3)} ${+s * 300} -160)`}><path d={d as string} fill={c as string} stroke="#1d1a18" strokeWidth={6} /><path d={+s < 0 ? 'M-340 -170L-470 -195L-500 -140L-420 -100Z' : 'M310 -180L440 -215L480 -155L390 -110Z'} fill="#e2a58e" stroke="#1d1a18" strokeWidth={4} /></g>)}
        {PL.map(([d, c, x, y, ph], i) => <g key={i} transform={`translate(${x * m(ph)} ${y * m(ph)}) rotate(${(i % 2 ? 1 : -1) * 7 * m(ph)})`}>
          <path d={d} fill={c} stroke="#1d1a18" strokeWidth={6} /><path d={d} fill={i % 2 ? 'url(#sh)' : 'url(#sh2)'} />
          {i === 0 && <><path d="M-250 -170L-130 -210L-90 -110L-210 -70Z" fill="#8a4a2b" stroke="#1d1a18" strokeWidth={4} /><path d="M-225 -140L-165 -185L-115 -145L-160 -100Z" fill="#fff8e8" stroke="#1d1a18" strokeWidth={5} /><circle cx={-166 + wave(t, 2) * 12} cy={-143} r={22} fill="#1d1a18" /><circle cx={-172 + wave(t, 2) * 12} cy={-151} r={6} fill="#fff" /></>}
          {i === 2 && <><path d="M90 -200L240 -190L210 -60L80 -110Z" fill="#8a4a2b" stroke="#1d1a18" strokeWidth={4} /><circle cx={158} cy={-140} r={46} fill="#fff8e8" stroke="#1d1a18" strokeWidth={5} /><path d={`M158 -186A46 46 0 0 1 158 -94Z`} fill="#9db4b8" stroke="#1d1a18" strokeWidth={4} /><circle cx={158 + wave(t, 2) * 12} cy={-138} r={21} fill="#1d1a18" /><circle cx={152 + wave(t, 2) * 12} cy={-146} r={6} fill="#fff" /></>}
          {i === 1 && <path d={HATCH(7, -60, -250, 90, 22)} stroke="#f1e6cf" strokeWidth={5} />}{i === 4 && <><circle cx={-14} cy={60} r={16} fill="#8a4a2b" /><circle cx={30} cy={110} r={11} fill="#8a4a2b" /><circle cx={6} cy={-10} r={9} fill="#8a4a2b" /></>}
          {i === 3 && <path d={HATCH(8, -190, 90, 80, 16)} stroke="#1d1a18" strokeWidth={3} opacity={0.6} />}
          {i === 6 && <path d="M-110 260L-60 240L-50 300L-96 310Z" fill="#1d1a18" />}{i === 7 && <><path d="M20 250L74 236L84 296L36 306Z" fill="#1d1a18" /><path d="M0 372L110 346" stroke="#1d1a18" strokeWidth={8} strokeLinecap="round" /></>}
        </g>)}
      </g>
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="#2b2622" strokeWidth={12} />
    </Svg></AbsoluteFill>
  );
};
