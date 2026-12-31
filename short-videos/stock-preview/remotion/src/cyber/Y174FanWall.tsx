import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Grid geometri kipas penyejuk: gelombang putaran serentak; sebuah kipas merah tersekat dan bergegar. */
const S = 270, BAD: [number, number] = [5, 1];
const blade = 'M0 -20C34 -34 66 -62 60 -98C26 -104 -16 -82 -20 -34Z';

export const Y174FanWall: React.FC = () => {
  const t = useT();
  const cells = Array.from({length: 8 * 4}, (_, i) => [i % 8, Math.floor(i / 8)] as [number, number]);
  return (
    <AbsoluteFill style={{background: '#33475b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f8aa3" /><stop offset="1" stopColor="#40566c" /></linearGradient><radialGradient id="ho"><stop offset="0" stopColor="#0e1822" /><stop offset=".8" stopColor="#1a2836" /><stop offset="1" stopColor="#0b131b" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff5a45" stopOpacity=".6" /><stop offset="1" stopColor="#ff5a45" stopOpacity="0" /></radialGradient><linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#060c12" stopOpacity=".5" /></linearGradient></defs>
        <rect width={W} height={H} fill="#33475b" />
        {cells.map(([c, r]) => {
          const bad = c === BAD[0] && r === BAD[1], x = c * S + S / 2 - 120, y = r * S + S / 2, d = Math.hypot(c - BAD[0], r - BAD[1]), dir = (c + r) % 2 ? 1 : -1;
          const ang = bad ? wave(t, 22) * 4 + 12 * Math.max(0, wave(t, 4)) : dir * (t * 360 * 2 + 26 * wave(t, 1, -d * 0.09)) + d * 17;
          const pulse = Math.max(0, wave(t, 2, -d * 0.11)), near = Math.exp(-((d / 1.7) ** 2));
          return (
            <g key={`${c}${r}`} transform={`translate(${x} ${y})`}>
              <rect x={-S / 2 + 6} y={-S / 2 + 6} width={S - 12} height={S - 12} rx={26} fill="url(#fr)" /><path d={`M${-S / 2 + 30} ${-S / 2 + 12}H${S / 2 - 36}`} stroke="#a9c2d8" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
              {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <g key={i}><circle cx={a * 104} cy={b * 104} r={12} fill="#1d2c3a" /><circle cx={a * 104 - 2} cy={b * 104 - 2} r={8} fill="#9db3c6" /></g>)}
              <circle r={116} fill="url(#ho)" />{bad && <circle r={210} fill="url(#rd)" opacity={0.6 + 0.4 * wave(t, 4)} />}
              {!bad && [0, 1].map((k) => <circle key={k} r={52 + k * 38} fill="none" stroke="#9fc4e2" strokeWidth={20} strokeDasharray={k ? '150 415' : '80 246'} opacity={0.1} transform={`rotate(${dir * t * 720 + k * 90})`} />)}
              <g transform={`rotate(${ang})`}>{Array.from({length: 7}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 7})`} d={blade} fill={bad ? (i % 2 ? '#ff6a52' : '#e8452f') : i % 2 ? '#c4d6e5' : '#9db7cd'} />)}{Array.from({length: 7}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 7})`} d="M4 -30C30 -44 52 -66 52 -90" stroke="#fff" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />)}</g>
              {bad && <path d="M-88 66L-20 22L-34 -6L62 -58" stroke="#ffd9a0" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
              <circle r={31} fill={bad ? '#8f1f14' : '#4c657d'} /><circle r={31} fill="none" stroke={bad ? '#ffb0a0' : '#c4d6e5'} strokeWidth={4} /><circle r={11} fill={bad ? '#ffd9a0' : '#8fe0c0'} opacity={0.5 + 0.5 * (bad ? wave(t, 5) : pulse)} />
              {[62, 90, 116].map((q) => <circle key={q} r={q} fill="none" stroke="#1a2836" strokeWidth={5} opacity={0.75} />)}<path d="M-116 0H-31M31 0H116M0 -116V-31M0 31V116" stroke="#1a2836" strokeWidth={6} opacity={0.75} />
              {!bad && near > 0.12 && <rect x={-S / 2 + 6} y={-S / 2 + 6} width={S - 12} height={S - 12} rx={26} fill="#ff5a45" opacity={near * 0.22 * (0.7 + 0.3 * wave(t, 4))} />}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
