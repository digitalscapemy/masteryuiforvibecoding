import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Reben pilin: angsa Sebastopol, bulu panjang berkerinting seperti reben hadiah beralun. */
const RB = R(5, 120, (r, i) => { const a = r() * TAU, q = Math.sqrt(r()); return [1150 + Math.cos(a) * q * 330, 640 + Math.sin(a) * q * 130, r(), 0.7 + r() * 0.6, r()]; }).sort((a, b) => a[1] - b[1]);
export const G0062SebastopolGoose: React.FC = () => {
  const t = useT(), nk = wave(t, 1) * 5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.4) / 0.025);
  const rib = (x: number, y: number, q: number, s: number, L: number, dir: number, k: number | string) => { const n = 22, f: [string, number][] = []; let px = 0, py = 0, pw = 0; for (let i = 0; i <= n; i++) { const u = i / n, a = u * TAU * 2.2 + q * TAU + wave(t, 1, q) * 0.9, sw = wave(t, 2, -x / 1400 + q * 0.2 - u * 0.3) * 24 * u, X = x + dir * u * L * 0.45 + Math.sin(a) * 15 * s + sw, Y = y + u * L * s, w0 = Math.cos(a) * 15 * s * (1 - u * 0.5); if (i) f.push([`M${(px - pw).toFixed(1)} ${py.toFixed(1)}L${(px + pw).toFixed(1)} ${py.toFixed(1)}L${(X + w0).toFixed(1)} ${Y.toFixed(1)}L${(X - w0).toFixed(1)} ${Y.toFixed(1)}Z`, Math.cos(a)]); px = X; py = Y; pw = w0; } const A = f.filter((e) => e[1] >= 0).map((e) => e[0]).join(''), B = f.filter((e) => e[1] < 0).map((e) => e[0]).join(''); return <g key={k}><path d={A + B} fill="#7a6a9a" opacity={0.16} transform="translate(5 7)" /><path d={B} fill="#cfc6e2" stroke="#cfc6e2" strokeWidth={1} /><path d={A} fill="#fffdfa" stroke="#e6dff0" strokeWidth={1.4} /></g>; };
  return (
    <AbsoluteFill style={{background: '#b7a8d6'}}><Svg>
      <defs>{rg('b', [[0, '#e9e2f5'], [0.6, '#c3b5e0'], [1, '#9482bd']], 0.6, 0.45, 0.75)}{rg('w', [[0, '#fff'], [0.6, '#f6f1fa'], [1, '#cbbfe0']], 0.45, 0.3, 0.75)}{rg('s', [[0, '#4a3a75', 0.5], [1, '#4a3a75', 0]])}</defs><rect width={W} height={H} fill="url(#b)" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={sm(Array.from({length: 9}, (_, j) => [j * 260 - 80, 180 + i * 90 + Math.sin(j * 1.1 + i) * 50 + wave(t, 1, j * 0.12 + i * 0.2) * 26]).flat(), false)} stroke="#fff" strokeWidth={22 - i * 4} opacity={0.18} fill="none" />)}
      <ellipse cx={1150} cy={985} rx={440} ry={50} fill="url(#s)" />
      {[1100, 1210].map((x, i) => <g key={i}><path d={`M${x} 800V950`} stroke="#f0913a" strokeWidth={26} strokeLinecap="round" /><path d={`M${x - 10} 944L${x - 62} 984H${x + 40}L${x + 12} 944Z`} fill="#f0913a" stroke="#d9741f" strokeWidth={5} strokeLinejoin="round" /></g>)}
      <g transform={`rotate(${nk} 900 640)`}><path d={tube([930, 680, 850, 560, 850, 420, 900, 310, 880, 240], [110, 76, 54, 46, 48])} fill="url(#w)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${808 + i * 3 + (i > 5 ? (i - 5) * 12 : 0)} ${620 - i * 34}q40 ${18 + wave(t, 2, i * 0.1) * 4} 84 -6`} stroke="#d5cae6" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        <path d={sm([930, 250, 912, 190, 860, 170, 806, 190, 786, 236, 810, 280, 870, 300, 920, 290])} fill="url(#w)" /><path d={sm([800, 210, 756, 214, 704, 246, 700, 266, 750, 274, 806, 270])} fill="#f59a3f" stroke="#d9741f" strokeWidth={4} /><path d="M712 262Q760 256 800 256" stroke="#c9641a" strokeWidth={5} fill="none" /><ellipse cx={748} cy={238} rx={7} ry={4} fill="#a54f10" /><circle cx={840} cy={222} r={16} fill="#3a5f9a" /><circle cx={840} cy={222} r={9} fill="#101828" /><circle cx={835} cy={216} r={4} fill="#fff" />{bl > 0.05 && <ellipse cx={840} cy={222} rx={18} ry={18 * bl} fill="#efe8f5" />}</g>
      <path d={sm([840, 680, 900, 560, 1040, 500, 1240, 500, 1420, 560, 1520, 640, 1440, 760, 1260, 840, 1040, 840, 900, 780])} fill="url(#w)" />
      {[0, 1, 2, 3, 4, 5].map((i) => rib(1440 + i * 16, 580 + i * 16, i * 0.17, 1.2, 190, 1.3 + i * 0.1, 'tl' + i))}{RB.map(([x, y, q, s, z], i) => rib(x, y - 90, q, s * 1.15, 150, (x - 1120) / 420 + 0.3, i))}{[0, 1, 2, 3, 4].map((i) => rib(880 + i * 22, 640 + i * 12, i * 0.2 + 0.1, 0.8, 120, -0.2, 'nk' + i))}
      {R(14, 10, (r, i) => { const u = (t + r()) % 1, q = r(); return <g key={i} opacity={Math.sin(u * Math.PI)}>{rib(r() * 700 + 60 + wave(t, 1, q) * 60, u * 1100 - 60, q + t, 0.6, 90, wave(t, 1, q), 'f' + i)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
