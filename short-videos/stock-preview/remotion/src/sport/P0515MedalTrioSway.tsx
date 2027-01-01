import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, mix, rnd, arr, F, Shuttle, Grain, Svg, LG, RG} from './bm';

export const P0515MedalTrioSway: React.FC = () => {
  const t = useT(), M = [{x: 560, c: '#dfe5ec', d: '#7d8896', l: '#ffffff', r: '#2f6fb5', L: 560, p: 0.2}, {x: 960, c: '#f4c244', d: '#a86d12', l: '#fff3bd', r: '#c8323c', L: 640, p: 0}, {x: 1360, c: '#d99058', d: '#7a4218', l: '#ffd6b0', r: '#2f8f5f', L: 520, p: 0.45}];
  return (
    <AbsoluteFill><Svg bg="#2a0f1e">
      <defs><RG id="bg" r={0.8} s={[[0, '#7a2442'], [1, '#22091a']]} />{M.map((m, i) => <g key={i}><RG id={`m${i}`} cx={0.36} cy={0.3} r={0.85} s={[[0, m.l], [0.4, m.c], [1, m.d]]} /><LG id={`r${i}`} x2={1} y2={0} s={[[0, mix(m.r, '#000000', 0.35)], [0.3, m.r], [0.5, '#ffffff'], [0.52, '#ffffff'], [0.72, m.r], [1, mix(m.r, '#000000', 0.4)]]} /></g>)}<LG id="bar" s={[[0, '#ffe7ad'], [0.5, '#c48a2c'], [1, '#6b4210']]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{arr(26, (i) => { const q = rnd(i + 3); return <circle key={i} cx={q() * W} cy={q() * H} r={10 + q() * 60} fill="#ffb07a" opacity={0.05 + 0.04 * wave(t, 1, q())} />; })}
      <g opacity={0.3} transform="translate(46 30)">{M.map((m, i) => <g key={i} transform={`rotate(${5.5 * wave(t, 2, m.p)} ${m.x} 78)`}><path d={`M${m.x - 62} 78L${m.x - 20} ${m.L - 150}H${m.x + 20}L${m.x + 62} 78Z`} fill="#000" /><circle cx={m.x} cy={m.L} r={150} fill="#000" /></g>)}</g>
      <rect x={220} y={56} width={1480} height={36} rx={18} fill="url(#bar)" /><circle cx={220} cy={74} r={32} fill="url(#bar)" /><circle cx={1700} cy={74} r={32} fill="url(#bar)" />
      {M.map((m, i) => { const sh = mod(t * 2 + m.p); return <g key={i} transform={`rotate(${5.5 * wave(t, 2, m.p)} ${m.x} 78)`}><path d={`M${m.x - 62} 78L${m.x - 24} ${m.L - 158}H${m.x + 24}L${m.x + 62} 78Z`} fill={`url(#r${i})`} /><path d={`M${m.x - 70} 54Q${m.x} 34 ${m.x + 70} 54V104Q${m.x} 88 ${m.x - 70} 104Z`} fill={`url(#r${i})`} /><rect x={m.x - 32} y={m.L - 176} width={64} height={30} rx={9} fill={m.c} stroke={m.d} strokeWidth={4} /><circle cx={m.x} cy={m.L} r={152} fill={m.d} /><circle cx={m.x} cy={m.L - 3} r={150} fill={`url(#m${i})`} /><circle cx={m.x} cy={m.L} r={122} fill="none" stroke={m.d} strokeWidth={5} opacity={0.7} />{arr(36, (k) => <circle key={k} cx={m.x + Math.cos((k / 36) * TAU) * 136} cy={m.L + Math.sin((k / 36) * TAU) * 136} r={4} fill={m.d} opacity={0.7} />)}
        <Shuttle x={m.x - 6} y={m.L + 22} s={2.0} rot={70} tilt={0.3} spin={0.2} line={1.4} pal={{v: m.l, v2: mix(m.c, m.d, 0.35), ln: m.d, cork: m.l, cork2: m.d, band: m.d, th: m.d}} /><g clipPath={`url(#k${i})`}><clipPath id={`k${i}`}><circle cx={m.x} cy={m.L} r={150} /></clipPath><path d={`M${F(m.x - 420 + sh * 840)} ${m.L - 190}h70l-130 380h-70Z`} fill="#fff" opacity={0.4} /></g></g>; })}
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
