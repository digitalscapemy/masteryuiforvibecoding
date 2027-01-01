import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Line art bercahaya: kelopak physalis larut jadi jala urat, buah jingga menyala di dalam seperti tanglung. */
const VN = (() => { const o: string[] = []; for (let k = -2; k <= 2; k++) { const b = k / 2; o.push(`M0 -250C${b * 190} -210 ${b * 300} -20 ${b * 240} 120C${b * 190} 220 ${b * 60} 300 0 360`); } return o; })();
const NET = R(6, 210, (r) => { const v = r(), y = -215 + v * 540, w1 = 268 * Math.pow(Math.sin(Math.PI * Math.pow((y + 250) / 610, 0.82)), 0.75), x = (r() - 0.5) * 2 * w1 * 0.94, a = r() * TAU, l = 16 + r() * 30; return {d: `M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l).toFixed(0)}l${(Math.cos(a + 0.9) * l).toFixed(0)} ${(Math.sin(a + 0.9) * l).toFixed(0)}M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a - 1.2) * l).toFixed(0)} ${(Math.sin(a - 1.2) * l).toFixed(0)}`, v}; });
export const G0165PhysalisLantern: React.FC = () => {
  const t = useT(), SH = sym([0, -250, 90, -226, 210, -90, 262, 60, 220, 180, 120, 280, 0, 372], 0);
  const lan = (x: number, y: number, s: number, ph: number, k: number) => { const e = gate((t + ph) % 1, 0.08, 0.34, 0.66, 0.92), g = 0.75 + 0.25 * wave(t, 3, ph), sw = wave(t, 1, ph) * 5; return <g key={k} transform={`translate(${x} ${y}) rotate(${sw} 0 -400) scale(${s})`}><circle cy={80} r={430} fill="url(#gl)" opacity={(0.3 + e * 0.6) * g} /><path d="M0 -250C-6 -310 20 -350 10 -420" stroke="#ffb35a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={SH} fill="url(#ps)" opacity={1 - e * 0.92} /><circle cy={96} r={124} fill="url(#by)" opacity={0.35 + e * 0.65} /><ellipse cx={-42} cy={48} rx={28} ry={18} transform="rotate(-36 -42 48)" fill="#fff" opacity={0.2 + e * 0.7} />
    <g fill="none" stroke="#ffc27a" strokeLinecap="round"><g strokeWidth={4} opacity={0.25 + e * 0.75}>{NET.map((n, i) => <path key={i} d={n.d} opacity={0.5 + 0.5 * wave(t, 2, n.v)} />)}</g><g strokeWidth={9} opacity={0.9}>{VN.map((d, i) => <path key={i} d={d} />)}</g><path d={SH} strokeWidth={9} /><path d={SH} strokeWidth={26} opacity={0.16} /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#0c0608'}}><Svg>
      <defs>{rg('b', [[0, '#3a160c'], [0.6, '#170909'], [1, '#080405']], 0.66, 0.5, 0.75)}{rg('gl', [[0, '#ffb03a', 0.9], [0.4, '#ff7a1f', 0.35], [1, '#ff6a10', 0]])}{rg('ps', [[0, '#ff9a4a'], [0.7, '#e85a1a'], [1, '#a5330c']], 0.38, 0.35, 0.8)}{rg('by', [[0, '#ffe78a'], [0.4, '#ffa52a'], [1, '#d9480f']], 0.38, 0.34, 0.75)}</defs><rect width={W} height={H} fill="url(#b)" />
      <path d="M1960 90C1700 40 1500 140 1280 70S960 60 780 130" stroke="#ffb35a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M1960 90C1700 40 1500 140 1280 70S960 60 780 130" stroke="#ffb35a" strokeWidth={36} opacity={0.12} fill="none" />{[[1100, 66, 200], [1460, 110, -20], [1700, 72, 210], [900, 90, 20]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.25) * 6})`} fill="none" stroke="#ffb35a" strokeWidth={6}><path d="M0 0C40 -56 130 -60 190 0C130 50 50 50 0 0ZM0 0H180M50 0l30 -28M50 0l30 24M100 0l30 -28M100 0l30 24" /></g>)}
      {lan(1660, 560, 0.68, 0.55, 1)}{lan(920, 520, 0.58, 0.25, 2)}{lan(1270, 590, 1.12, 0, 3)}
      {R(9, 50, (r, i) => { const u = (t * (1 + (i % 2)) + r()) % 1, q = r(); return <circle key={i} cx={700 + r() * 1200 + wave(t, 1, q) * 70} cy={1100 - u * 1150} r={2 + q * 5} fill="#ffcf7a" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
    </Svg></AbsoluteFill>
  );
};
