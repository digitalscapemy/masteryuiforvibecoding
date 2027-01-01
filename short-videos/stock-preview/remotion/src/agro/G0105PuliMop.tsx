import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tali prosedural: anjing Puli bergelang tali mengibaskan badan, titisan air terlontar. */
const CD = R(5, 150, (r, i) => { const row = Math.floor(i / 25), c = i % 25; return [(c - 12) / 12 + (r() - 0.5) * 0.06, row / 5, r(), r()]; });
const HC = R(6, 46, (r, i) => [((i % 23) - 11) / 11, Math.floor(i / 23), r()]);
export const G0105PuliMop: React.FC = () => {
  const t = useT(), u = (t * 2) % 1, en = gate(u, 0.1, 0.22, 0.6, 0.82), sh = Math.sin(t * TAU * 24) * en, K = '#17171c';
  const cord = (x: number, y: number, L: number, out: number, q: number, k: number | string, w0 = 17) => { const lag = Math.sin(t * TAU * 24 - 0.9 - q * 0.5) * en, fl = out * en * 130 + lag * 70, n = 7, pts: number[] = []; for (let i = 0; i <= n; i++) { const v = i / n; pts.push(x + sh * 22 * (1 - v) + fl * v * v + Math.sin(v * 7 + q * 9) * 4, y + L * v * (1 - Math.abs(fl) / 900) - en * v * v * Math.abs(out) * 60); } return <g key={k}><path d={sm(pts, false)} stroke="#000" strokeWidth={w0 + 4} fill="none" strokeLinecap="round" /><path d={sm(pts, false)} stroke={['#2b2b33', '#3a3a45', '#212128'][Math.floor(q * 3)]} strokeWidth={w0} fill="none" strokeLinecap="round" /><path d={sm(pts, false)} stroke="#6b6b7c" strokeWidth={w0 * 0.5} strokeDasharray="5 9" fill="none" opacity={0.6} /></g>; };
  return (
    <AbsoluteFill style={{background: '#ffcf3a'}}><Svg>
      <defs>{rg('b', [[0, '#ffe27a'], [1, '#f7b51f']], 0.62, 0.45, 0.8)}</defs><rect width={W} height={H} fill="url(#b)" /><path d="M0 860H1920V1080H0Z" fill="#f2a51a" /><path d="M0 860H1920" stroke="#d98a0c" strokeWidth={8} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={1200} cy={600} r={380 + i * 70} fill="none" stroke="#fff" strokeWidth={6} opacity={0.22 - i * 0.02} pathLength={72} strokeDasharray="1 1" transform={`rotate(${(i % 2 ? 1 : -1) * t * 30} 1200 600)`} />)}
      <ellipse cx={1200} cy={960} rx={430} ry={46} fill="#b5700a" opacity={0.5} /><ellipse cx={1200} cy={968} rx={330 + en * 40} ry={30} fill="#9fdcf2" opacity={0.75} />
      {[1040, 1130, 1270, 1360].map((x) => <path key={x} d={`M${x} 860V950`} stroke={K} strokeWidth={46} strokeLinecap="round" />)}
      <path d={sm([880 + sh * 20, 560, 960 + sh * 20, 420, 1200 + sh * 24, 370, 1440 + sh * 20, 430, 1520 + sh * 20, 580, 1500, 780, 1200, 840, 900, 780])} fill={K} />
      {CD.map(([x, r, q, z], i) => cord(1200 + x * (270 + r * 50), 420 + r * 60 + x * x * 90, 330 - r * 26 + z * 40, x, q, i))}
      <g transform={`translate(${1200 + sh * 42} 380) rotate(${sh * 16})`}><path d={sm([-150, 20, -140, -110, -60, -170, 60, -170, 140, -110, 150, 20, 90, 130, 0, 160, -90, 130])} fill={K} />
        {HC.map(([x, r, q], i) => { const lag = Math.sin(t * TAU * 24 - 0.7) * en * 60; return Math.abs(x) < 0.3 && r ? null : <g key={i}><path d={`M${x * 90} ${-150 + x * x * 50}Q${x * 170 + lag * 0.5} ${-60} ${x * 190 + lag + x * en * 60} ${120 + q * 50 - Math.abs(x) * 20}`} stroke="#000" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${x * 90} ${-150 + x * x * 50}Q${x * 170 + lag * 0.5} ${-60} ${x * 190 + lag + x * en * 60} ${120 + q * 50 - Math.abs(x) * 20}`} stroke={['#33333d', '#45454f', '#26262e'][i % 3]} strokeWidth={17} fill="none" strokeLinecap="round" /></g>; })}
        <path d={sm([-40, 50, 0, 36, 40, 50, 30, 90, 0, 104, -30, 90])} fill="#000" stroke="#5a5a68" strokeWidth={4} /><ellipse cx={-10} cy={56} rx={12} ry={6} fill="#fff" opacity={0.5} /><path d={sm([-26, 104, 0, 100, 26, 104, 22, 150 + en * 8, 0, 168 + en * 10, -22, 150 + en * 8])} fill="#f2667a" stroke="#a5283f" strokeWidth={5} /><path d="M0 110V150" stroke="#a5283f" strokeWidth={4} />{en < 0.5 && [-1, 1].map((s) => <g key={s}><circle cx={s * 46} cy={6} r={14} fill="#fff" opacity={1 - en * 2} /><circle cx={s * 46} cy={8} r={9} fill="#2a1a10" opacity={1 - en * 2} /></g>)}</g>
      {R(9, 90, (r, i) => { const v = (u * 3 + r()) % 1, a = -Math.PI * (r() * 1.2 - 0.1), sp = 300 + r() * 520, x = 1200 + Math.cos(a) * sp * v * 1.2, y = 540 + Math.sin(a) * sp * v + 420 * v * v, q = (6 + r() * 15) * (1 - v * 0.6); return <path key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`} d={`M0 ${-q * 1.6}C${q} 0 ${q} ${q} 0 ${q}C${-q} ${q} ${-q} 0 0 ${-q * 1.6}Z`} fill="#bfe9f7" stroke="#4fa8cf" strokeWidth={3} opacity={en * Math.min(1, (1 - v) * 3)} />; })}
    </Svg></AbsoluteFill>
  );
};
