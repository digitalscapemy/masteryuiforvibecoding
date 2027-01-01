import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster tropika: ackee merah membuka tiga, aril krim dan biji hitam berkilau; daun besar teal. */
export const G0160AckeePods: React.FC = () => {
  const t = useT(), K = '#1a1216';
  const pod = (x: number, y: number, s: number, ph: number, k: number) => { const u = (t + ph) % 1, o = gate(u, 0.06, 0.34, 0.66, 0.94), sw = wave(t, 2, ph) * 3; return <g key={k} transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}><path d="M0 -60V20" stroke="#4f7a3a" strokeWidth={17} />
    <g transform="translate(0 20)">{o > 0.02 && <g><path d={sm([-90 - o * 40, 60, 0, 10, 90 + o * 40, 60, 110 + o * 40, 230, 0, 330, -110 - o * 40, 230])} fill="#c22a2a" /><path d={sm([-40, 90, 0, 60, 40, 90, 56, 240, 0, 316, -56, 240])} fill="#e8402f" />{[-1, 0, 1].map((d) => <g key={d} transform={`translate(${d * (40 + o * 66)} ${170 + (d ? 0 : 54) * o}) rotate(${d * -16 * o}) scale(${0.5 + 0.5 * o})`}><path d={sm([-58, 30, -50, -44, 0, -72, 50, -44, 58, 30, 30, 84, -30, 84])} fill="#fff0c9" /><path d={sm([0, 84, 30, 84, 58, 30, 50, -44, 20, -66, 34, 10])} fill="#f2d28f" /><path d="M-34 -20Q-38 20 -20 56" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /><ellipse cy={-62} rx={41} ry={45} fill={K} /><ellipse cx={-14} cy={-78} rx={11} ry={8} transform="rotate(-30 -14 -78)" fill="#fff" opacity={0.6 + 0.4 * wave(t, 4, d * 0.2 + ph)} /><path d="M10 -28Q30 -36 32 -58" stroke="#5f5060" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>}
      {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * -42 * o} 0 6)`}><path transform={`scale(${d} 1)`} d="M0 0C60 -20 130 30 146 120C160 210 110 300 10 340C20 220 30 110 0 0Z" fill="#e8402f" /><path transform={`scale(${d} 1)`} d="M70 20C130 50 156 130 136 210C120 270 70 316 10 340C90 260 110 130 70 20Z" fill="#c22a2a" /><path transform={`scale(${d} 1)`} d="M40 40Q84 90 90 170" stroke="#ff9a80" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}<g transform={`translate(0 ${o * 30}) scale(${1 - o * 0.5} ${1 - o * 0.86})`}><path d="M0 -6C60 20 84 120 70 220C56 290 24 330 0 346C-24 330 -56 290 -70 220C-84 120 -60 20 0 -6Z" fill="#f2553a" opacity={o > 0.9 ? 1 : 1} /><path d="M-30 60Q-50 140 -34 220" stroke="#ffb09a" strokeWidth={15} fill="none" strokeLinecap="round" /></g><path d="M-36 4Q0 -26 36 4L20 16L0 6L-20 16Z" fill="#4f7a3a" /></g></g>; };
  const leaf = (x: number, y: number, r: number, s: number, c: string, d: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, k * 0.13) * 3}) scale(${s})`}><path d="M0 0C90 -130 330 -140 480 0C330 130 90 120 0 0Z" fill={c} /><path d="M0 0C90 120 330 130 480 0Z" fill={d} /><path d={'M0 0H450' + [60, 130, 200, 270, 340].map((q) => `M${q} 0L${q + 60} ${-64 + Math.abs(q - 200) * 0.14}M${q} 0L${q + 60} ${60 - Math.abs(q - 200) * 0.14}`).join('')} stroke="#bfe0b5" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#f9d77a'}}><Svg>
      <rect width={W} height={H} fill="#fbdc86" /><circle cx={1240} cy={520} r={540} fill="#fbe9b0" /><circle cx={1240} cy={520} r={400} fill="#fff6d8" />{Array.from({length: 36}, (_, i) => <path key={i} transform={`translate(1240 520) rotate(${i * 10 + t * 10})`} d="M-9 -430L0 -516L9 -430Z" fill="#f7b84a" />)}
      {leaf(1240, 120, -30, 1.3, '#1f8a7a', '#15655c', 1)}{leaf(1260, 130, 20, 1.35, '#2fa58f', '#1f7f70', 2)}{leaf(1200, 120, 158, 1.25, '#1f8a7a', '#15655c', 3)}{leaf(1180, 110, 205, 1.2, '#2fa58f', '#1f7f70', 4)}{leaf(1500, 140, 62, 1.1, '#15655c', '#0f4a45', 5)}{leaf(980, 140, 118, 1, '#15655c', '#0f4a45', 6)}
      <path d={tube([1980, -20, 1600, 90, 1240, 130, 900, 110, 700, 160], [40, 34, 29, 20, 8])} fill="#6b4436" /><path d="M1900 0Q1560 90 1240 118T760 140" stroke="#a5735a" strokeWidth={9} fill="none" strokeLinecap="round" />
      {pod(900, 210, 0.92, 0.62, 1)}{pod(1620, 190, 1.02, 0.34, 2)}{pod(1255, 250, 1.66, 0, 3)}
      {leaf(1900, 1120, 206, 1.1, '#1f8a7a', '#15655c', 7)}{leaf(560, 1140, -20, 0.95, '#2fa58f', '#1f7f70', 8)}
    </Svg></AbsoluteFill>
  );
};
