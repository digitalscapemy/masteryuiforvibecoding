import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Knolling 3D lembut: kotak telur Araucana, telur berputar dan warna berubah berombak. */
const C = ['#8fc9c4', '#a9b88a', '#7fa8c9', '#c9b49a', '#9fd0b0', '#e2b3a8'];
const SPK = R(5, 24 * 26, (r) => [r() * 2 - 1, r() * 2 - 1, r()]);
export const G0058AraucanaEggs: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe6d8'}}><Svg>
      <defs>{rg('b', [[0, '#f9f3e8'], [1, '#d9c9b2']], 0.4, 0.35, 0.85)}{rg('e', [[0, '#fff', 0.85], [0.3, '#fff', 0.25], [0.7, '#fff', 0], [1, '#1f2a3a', 0.4]], 0.34, 0.27, 0.82)}{rg('c', [[0, '#3f342a', 0.75], [0.7, '#7a6a58', 0.5], [1, '#a59480', 0]])}{rg('ht', [[0, '#8f7f6c'], [0.6, '#b3a28c'], [1, '#c9baa4']])}</defs>
      <rect width={W} height={H} fill="url(#b)" />
      <rect x={130} y={258} width={1660} height={772} rx={56} fill="#6b5846" opacity={0.3} transform="translate(22 34)" /><rect x={130} y={250} width={1660} height={772} rx={56} fill="#c4b49c" /><rect x={150} y={270} width={1620} height={732} rx={44} fill="#b5a48b" />
      <path d={R(7, 300, (r) => `M${150 + r() * 1610} ${270 + r() * 730}l${r() * 16 - 8} ${r() * 12 - 6}`).join('')} stroke="#8f7f68" strokeWidth={3} opacity={0.5} />
      {Array.from({length: 21}, (_, k) => { const i = k % 7, j = Math.floor(k / 7); return <g key={k}>{i < 6 && j < 2 && <path d={sm([388 + i * 228 - 34, 508 + j * 236, 388 + i * 228, 508 + j * 236 - 34, 388 + i * 228 + 34, 508 + j * 236, 388 + i * 228, 508 + j * 236 + 34])} fill="#d9cbb5" stroke="#9c8b74" strokeWidth={3} />}</g>; })}
      {Array.from({length: 21}, (_, k) => {
        const i = k % 7, j = Math.floor(k / 7), x = 274 + i * 228, y = 392 + j * 236, u = wave(t, 1, -(i + j) * 0.07), hop = Math.max(0, wave(t, 2, -(i * 0.11 + j * 0.16))) ** 3 * 26, ro = wave(t, 1, i * 0.13 + j * 0.21) * 24 + t * 360 * ((k % 5 === 0) ? 1 : 0), q = ((t + (i + j * 2) / 6) % 1) * 6, a = Math.floor(q) % 6, c = mix(C[a], C[(a + 1) % 6], ease(q - Math.floor(q)));
        return <g key={k}><ellipse cx={x} cy={y} rx={104} ry={106} fill="url(#ht)" /><ellipse cx={x} cy={y + 12} rx={92} ry={94} fill="url(#c)" />
          <g transform={`translate(${x} ${y - hop}) rotate(${ro}) scale(${1 + hop * 0.003})`}><path d="M0 -96C48 -96 74 -26 74 22C74 68 42 92 0 92C-42 92 -74 68 -74 22C-74 -26 -48 -96 0 -96Z" fill={c} /><g fill={mix(c, '#4a3a2c', 0.45)}>{k % 2 ? SPK.slice(k * 26, k * 26 + 26).map(([p, v, z], s) => p * p + v * v < 0.8 ? <ellipse key={s} cx={p * 62} cy={v * 78} rx={1.5 + z * 4} ry={1.5 + z * 3} opacity={0.6} /> : null) : null}</g></g>
          <path transform={`translate(${x} ${y - hop}) rotate(${ro}) scale(${1 + hop * 0.003})`} d="M0 -96C48 -96 74 -26 74 22C74 68 42 92 0 92C-42 92 -74 68 -74 22C-74 -26 -48 -96 0 -96Z" fill="#1f2a3a" opacity={0.08} /><ellipse cx={x} cy={y - hop} rx={74} ry={80} fill="url(#e)" opacity={0.9} /><ellipse cx={x - 26} cy={y - 34 - hop} rx={12} ry={18} transform={`rotate(24 ${x - 26} ${y - 34 - hop})`} fill="#fff" opacity={0.6} />{u > 2 && null}</g>;
      })}
      {[[260, 130, 20], [420, 90, -30], [1560, 120, 40], [1700, 90, -10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.25) * 10} ${y}) rotate(${a + wave(t, 1, i * 0.25) * 6})`}><path d="M-80 0C-50 -26 30 -30 90 -6C40 18 -40 20 -80 0Z" fill={i % 2 ? '#7f97a3' : '#a9805f'} /><path d="M-110 4Q0 -8 84 -6" stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} /></g>)}
    </Svg></AbsoluteFill>
  );
};
