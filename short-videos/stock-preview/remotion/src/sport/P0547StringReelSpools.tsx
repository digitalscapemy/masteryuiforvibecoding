import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mix, arr, Svg} from './bm';

export const P0547StringReelSpools: React.FC = () => {
  const t = useT(), C = ['#ff3d68', '#ffc21f', '#19c3b0', '#4a5cff', '#ff7a1f', '#b53dff'], K = '#14121c', n = 6;
  return (
    <AbsoluteFill><Svg bg="#fff3dd">
      <defs><pattern id="d" width={36} height={36} patternUnits="userSpaceOnUse"><circle cx={9} cy={9} r={6} fill="#ffd9b0" /><circle cx={27} cy={27} r={6} fill="#ffd9b0" /></pattern></defs><rect width={W} height={H} fill="url(#d)" /><path d="M0 0H1920V250H0Z" fill="#14121c" />
      {C.map((c, i) => { const x = 160 + i * 320, r = 128 + 7 * wave(t, 1, i / n), a = -t * 360 * (2 + (i % 3)), y = 250, ex = x + 128, x2 = -60, y2 = 640 + i * 62; return <g key={i}><path d={`M${ex} ${y}V${y2 - 90}Q${ex} ${y2} ${ex - 90} ${y2}H${x2}`} stroke={K} strokeWidth={34} fill="none" /><path d={`M${ex} ${y}V${y2 - 90}Q${ex} ${y2} ${ex - 90} ${y2}H${x2}`} stroke={c} strokeWidth={22} fill="none" /><path d={`M${ex} ${y}V${y2 - 90}Q${ex} ${y2} ${ex - 90} ${y2}H${x2}`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="46 74" strokeDashoffset={-t * 120 * (4 + (i % 3) * 2)} opacity={0.85} transform="translate(-4 -4)" />
        <circle cx={x + 8} cy={y + 12} r={156} fill={K} opacity={0.25} /><circle cx={x} cy={y} r={152} fill="#fff" stroke={K} strokeWidth={11} /><circle cx={x} cy={y} r={r} fill={c} stroke={K} strokeWidth={8} />{[r - 18, r - 36, r - 54].map((q, j) => <circle key={j} cx={x} cy={y} r={q} fill="none" stroke={mix(c, '#000000', 0.28)} strokeWidth={4} strokeDasharray="60 12" transform={`rotate(${a + j * 40} ${x} ${y})`} />)}<g transform={`rotate(${a} ${x} ${y})`}><circle cx={x} cy={y} r={56} fill="#fff" stroke={K} strokeWidth={8} />{[0, 120, 240].map((b) => <circle key={b} cx={x} cy={y - 34} r={12} fill={K} transform={`rotate(${b} ${x} ${y})`} />)}<circle cx={x} cy={y} r={11} fill={K} /></g><path d={`M${x - 100} ${y - 66}Q${x - 74} ${y - 104} ${x - 34} ${y - 116}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" /></g>; })}
      <path d={arr(9, (i) => `M${1060 + i * 0} 0`).join('')} />
    </Svg></AbsoluteFill>
  );
};
