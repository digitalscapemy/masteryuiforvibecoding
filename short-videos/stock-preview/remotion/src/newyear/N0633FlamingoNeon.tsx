import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const TW = 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97';
const SET = [[TW, '#ff5fa8', 0], [DP[0], '#3ff0ff', 1], [TW, '#ff5fa8', 2], [DP[8], '#ffc54a', 3]] as [string, string, number][];
const Tube = ({d, c, on, w = 9, t, k}: any) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w * 1.1} opacity={0.5} transform="translate(4 6)" /><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.1 * on} /><path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.22 * on} /><path d={d} stroke={c} strokeWidth={w} opacity={0.3 + 0.7 * on} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.9 * on} />{k !== undefined && <path d={d} stroke="#fff" strokeWidth={w * 0.9} pathLength={100} strokeDasharray="5 95" strokeDashoffset={-t * 200 - k * 20} />}</g>;
/** Papan neon flamingo: leher melengkung menjadi angka 2, gelung telur 0 dan dua gelung 8. */
export const N0633FlamingoNeon: React.FC = () => {
  const t = useT();
  const fl = (n: number) => 0.84 + 0.16 * wave(t, 6, n * 0.3) - 0.55 * pulse(t, 0.3 + n * 0.17, 0.008);
  return (
    <AbsoluteFill style={{background: '#15101f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="b" width="150" height="80" patternUnits="userSpaceOnUse"><rect width="150" height="80" fill="#1a1328" /><rect x="3" y="3" width="144" height="34" rx="4" fill="#2c2040" /><rect x="-72" y="43" width="144" height="34" rx="4" fill="#281c3a" /><rect x="78" y="43" width="144" height="34" rx="4" fill="#302346" /></pattern><radialGradient id="p"><stop offset="0" stopColor="#ff5fa8" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5fa8" stopOpacity="0" /></radialGradient><radialGradient id="c"><stop offset="0" stopColor="#3ff0ff" stopOpacity="0.4" /><stop offset="1" stopColor="#3ff0ff" stopOpacity="0" /></radialGradient><radialGradient id="y"><stop offset="0" stopColor="#ffc54a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffc54a" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#b)" />
{SET.map(([, , n]) => <circle key={n} cx={400 + n * 380} cy={440} r={430} fill={`url(#${['p', 'c', 'p', 'y'][n]})`} opacity={fl(n)} />)}
{SET.map(([d, c, n]) => <g key={n} transform={`translate(${290 + n * 390} 200) scale(2.35)`}><Tube d={d} c={c} on={fl(n)} t={t} k={n} />
  {n % 2 === 0 ? <g><Tube d="M7 46C0 52 -14 50 -22 62C-28 72 -22 82 -18 84C-16 72 -8 64 6 60" c="#ff9ad0" on={fl(n)} w={5} /><Tube d="M-22 64C-28 72 -22 82 -18 84" c="#fff1c4" on={fl(n)} w={6} /><circle cx={14} cy={36} r={3.6} fill="#fff" /><Tube d="M97 160C124 150 132 122 112 106C88 104 62 122 44 148" c="#ff9ad0" on={fl(n)} w={5} /><Tube d="M112 106C120 92 140 90 146 96M118 116C130 106 146 108 150 114" c="#ff5fa8" on={fl(n)} w={4} /><Tube d={`M62 160V${232}l-16 6M84 160V196L66 206L84 ${216}`} c="#ffb0a0" on={fl(n)} w={4} /></g> : <Tube d={n === 1 ? 'M50 24C66 24 76 50 76 80S66 136 50 136S24 110 24 80S34 24 50 24Z' : 'M50 58C40 58 32 50 32 38S40 18 50 18S68 26 68 38S60 58 50 58ZM50 142C36 142 26 132 26 117S36 92 50 92S74 102 74 117S64 142 50 142Z'} c={n === 1 ? '#8f7bff' : '#ff7a4a'} on={fl(n + 0.5)} w={4} />}</g>)}
<Tube d="M140 820q60 -34 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t80 -10" c="#3ff0ff" on={fl(5)} w={13} t={t} k={2} /><Tube d="M240 880q60 -28 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0" c="#8f7bff" on={fl(6)} w={9} />
{[290, 680, 1070, 1460].map((x, i) => <path key={i} d={`M${x + 110} 196V-20`} stroke="#08060e" strokeWidth={6} />)}<rect y={1010} width={W} height={70} fill="#0d0916" /><rect y={1010} width={W} height={5} fill="#ff5fa8" opacity={0.35 * fl(0)} />
      </svg>
    </AbsoluteFill>
  );
};
