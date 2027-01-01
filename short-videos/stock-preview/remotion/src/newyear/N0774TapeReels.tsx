import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(774); const LM = Array.from({length: 3 * 48}, () => [Math.floor(r() * 6) + 2, r()]);
/** Gelendong pita kabinet kerangka utama berputar dengan lampu berkelip, risograf. */
export const N0774TapeReels: React.FC = () => {
  const t = useT();
  const Rl = ({x, y, R, a, f}: any) => <g transform={`translate(${x} ${y})`}><circle r={R + 14} fill="#0d5b63" /><circle r={R} fill="#efe6d2" /><circle r={R * f} fill="#123c42" />{[1, 2, 3].map((i) => <circle key={i} r={R * f * (0.5 + i * 0.15)} fill="none" stroke="#2a8a90" strokeWidth={3} />)}<g transform={`rotate(${a})`}>{[0, 1, 2].map((i) => <path key={i} d={`M${-R * 0.16} ${-R * 0.42}Q${-R * 0.34} ${-R * 0.86} 0 ${-R * 0.9}Q${R * 0.34} ${-R * 0.86} ${R * 0.16} ${-R * 0.42}Z`} transform={`rotate(${i * 120})`} fill="#ff7a45" opacity={0.92} />)}<circle r={R * 0.34} fill="#efe6d2" /><circle r={R * 0.34} fill="none" stroke="#ff7a45" strokeWidth={10} />{[0, 1, 2].map((i) => <rect key={i} x={-7} y={-R * 0.3} width={14} height={R * 0.17} fill="#0d5b63" transform={`rotate(${i * 120})`} />)}<circle r={R * 0.1} fill="#0d5b63" /></g></g>;
  return (
    <AbsoluteFill style={{background: '#efe6d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={3} fill="#0d5b63" /></pattern></defs><rect width={W} height={H} fill="#efe6d2" /><rect width={W} height={H} fill="url(#d)" opacity={0.13} /><rect y={980} width={W} height={100} fill="#ff7a45" /><rect y={980} width={W} height={100} fill="url(#d)" opacity={0.35} />
{[0, 1, 2].map((c) => { const x = 140 + c * 560, sp = [4, 6, 3][c], dr = c === 1 ? -1 : 1, lf = 0.72 + 0.16 * wave(t, 1, c * 0.33), rf = 0.72 - 0.16 * wave(t, 1, c * 0.33); return <g key={c} transform={`translate(${x} 230)`}><rect x={12} y={12} width={520} height={770} rx={18} fill="#ff7a45" opacity={0.55} /><rect width={520} height={770} rx={18} fill="#1f8088" /><rect width={520} height={770} rx={18} fill="url(#d)" opacity={0.28} /><rect x={26} y={26} width={468} height={470} rx={12} fill="#9fd0cc" /><Rl x={144} y={150} R={100} a={t * 360 * sp * dr} f={lf} /><Rl x={376} y={150} R={100} a={t * 360 * sp * dr + 40} f={rf} /><path d={`M44 150V330Q44 ${440 + 22 * wave(t, 8, c * 0.3)} 110 ${440 + 22 * wave(t, 8, c * 0.3)}T176 330H344Q344 ${440 - 22 * wave(t, 8, c * 0.3)} 410 ${440 - 22 * wave(t, 8, c * 0.3)}T476 330V150`} fill="none" stroke="#123c42" strokeWidth={9} /><rect x={212} y={296} width={96} height={72} rx={10} fill="#ff7a45" /><rect x={236} y={312} width={48} height={40} fill="#123c42" />{[176, 344].map((q) => <circle key={q} cx={q} cy={330} r={19} fill="#efe6d2" stroke="#123c42" strokeWidth={6} />)}<rect x={26} y={518} width={468} height={150} rx={12} fill="#123c42" />{LM.slice(c * 48, c * 48 + 48).map(([s, p], i) => <rect key={i} x={46 + (i % 12) * 37} y={536 + Math.floor(i / 12) * 31} width={24} height={17} rx={4} fill={i % 5 === 0 ? '#ff7a45' : '#efe6d2'} opacity={wave(t, s, p) > 0.1 ? 1 : 0.16} />)}{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={26 + i * 96} y={690} width={84} height={50} rx={7} fill={['#ff7a45', '#efe6d2', '#9fd0cc', '#efe6d2', '#ff7a45'][i]} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
