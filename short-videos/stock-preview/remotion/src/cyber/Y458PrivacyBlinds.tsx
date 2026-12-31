import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Flat: bidai menegak berpusing membuka dan menutup pemandangan data; jalur cahaya bergerak atas lantai. */
const N = 13, X0 = 210, WW = 900, SW = WW / N, Y0 = 110, Y1 = 760;
export const Y458PrivacyBlinds: React.FC = () => {
  const t = useT(), op = (i: number) => { const k = 0.5 - 0.5 * Math.cos(2 * Math.PI * (t + 0.42 - i * 0.014)); return Math.min(1, Math.max(0, (k - 0.12) / 0.7)); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e9b13a'}}>
      <defs><clipPath id="wn"><rect x={X0} y={Y0} width={WW} height={Y1 - Y0} /></clipPath></defs>
      <rect width={W} height={H} fill="#e9b13a" /><path d="M0 0H1920V860H0Z" fill="#edbb4a" /><rect y={860} width={W} height={220} fill="#c9872a" /><rect y={846} width={W} height={18} fill="#fff0cc" />
      {/* cahaya atas lantai */}
      {Array.from({length: N}, (_, i) => { const o = op(i), w = SW * o * 0.92, x = X0 + i * SW + (SW - w) / 2; return o > 0.02 && <path key={i} d={`M${x} 864H${x + w}L${x + w + (x - 480) * 0.34 + 90 + w * 0.3} 1080H${x + (x - 480) * 0.34 + 90}Z`} fill="#ffe3a0" opacity={0.75} />; })}
      {/* luar: dunia data */}
      <rect x={X0 - 34} y={Y0 - 34} width={WW + 68} height={Y1 - Y0 + 68} fill="#fff0cc" /><g clipPath="url(#wn)"><rect x={X0} y={Y0} width={WW} height={Y1 - Y0} fill="#0f5a62" /><circle cx={880} cy={270} r={96} fill="#f4745a" /><circle cx={880} cy={270} r={130 + 10 * wave(t, 2)} fill="none" stroke="#f4745a" strokeWidth={7} opacity={0.6} />
        <path d="M200 620C340 520 460 560 600 500S900 440 1120 520V780H200Z" fill="#1a7f86" /><path d="M200 700C380 620 520 680 700 610S980 600 1120 640V780H200Z" fill="#2aa39f" />
        {[[320, 250], [520, 200], [470, 380], [690, 330], [330, 470], [610, 470], [800, 440], [980, 420]].map(([x, y], i, a) => <g key={i}>{i > 0 && <path d={`M${x} ${y}L${a[i - 1][0]} ${a[i - 1][1]}`} stroke="#8fe6da" strokeWidth={6} />}<circle cx={x} cy={y + 6 * wave(t, 2, i * 0.13)} r={26} fill={i % 3 ? '#fff0cc' : '#f4745a'} /><circle cx={x} cy={y + 6 * wave(t, 2, i * 0.13)} r={10} fill="#0f5a62" /></g>)}
        {Array.from({length: 11}, (_, i) => { const h = 50 + 44 * (1 + wave(t, 1 + (i % 3), i * 0.17)); return <rect key={i} x={250 + i * 78} y={750 - h} width={44} height={h} rx={6} fill={i % 4 === 1 ? '#f4745a' : '#8fe6da'} />; })}</g>
      {/* rel dan bilah */}
      <g clipPath="url(#wn)">{Array.from({length: N}, (_, i) => { const o = op(i), a = (o * Math.PI) / 2, w = (SW + 7) * Math.cos(a) + 9, cx = X0 + (i + 0.5) * SW, sk = 13 * Math.sin(a), sw = 5 * wave(t, 2, i * 0.09) * Math.sin(Math.PI * o); return <g key={i} transform={`translate(${sw} 0)`}><path d={`M${cx - w / 2 + 12} ${Y0}H${cx + w / 2 + 12}V${Y1}H${cx - w / 2 + 12}Z`} fill="#062f34" opacity={0.25} /><path d={`M${cx - w / 2} ${Y0}L${cx + w / 2} ${Y0}V${Y1 - 8 + sk}L${cx - w / 2} ${Y1 - 8 - sk}Z`} fill={i % 2 ? '#fff6e0' : '#fbead0'} /><path d={`M${cx - w / 2} ${Y0}h${w * 0.32}V${Y1 - 8 - sk * 0.4}L${cx - w / 2} ${Y1 - 8 - sk}Z`} fill="#e2c591" opacity={0.25 + 0.6 * o} /></g>; })}</g>
      <rect x={X0 - 54} y={Y0 - 58} width={WW + 108} height={44} rx={12} fill="#0f5a62" />{Array.from({length: N}, (_, i) => <circle key={i} cx={X0 + (i + 0.5) * SW} cy={Y0 - 14} r={8} fill="#0f5a62" />)}
      <rect x={X0 - 34} y={Y1 + 24} width={WW + 68} height={22} fill="#d9bd86" />
      {/* tali tarik */}
      <path d={`M${X0 + WW + 40} ${Y0 - 20}C${X0 + WW + 60 + 8 * wave(t, 2)} 300 ${X0 + WW + 30} 420 ${X0 + WW + 48 + 14 * wave(t, 2, 0.1)} ${560 + 70 * op(6)}`} stroke="#0f5a62" strokeWidth={7} fill="none" /><path d={`M${X0 + WW + 48 + 14 * wave(t, 2, 0.1)} ${556 + 70 * op(6)}l-16 46q16 16 32 0z`} fill="#f4745a" />
      {/* meja kecil + tumbuhan */}
      <g transform="translate(1470 860)"><path d="M-130 0L-110 -170H-90L-104 0ZM130 0L110 -170H90L104 0Z" fill="#0b4349" /><rect x={-150} y={-190} width={300} height={26} rx={8} fill="#0f5a62" /><path d="M-54 -190L-42 -300H42L54 -190Z" fill="#f4745a" /><path d="M-46 -262H46L49 -236H-49Z" fill="#c9502e" />{[-62, -34, -8, 22, 50, 74].map((a, i) => <path key={i} transform={`translate(0 -298) rotate(${a + 3 * wave(t, 1, i * 0.15)})`} d="M0 0C-36 -60 -34 -140 0 -196C34 -140 36 -60 0 0Z" fill={i % 2 ? '#1a7f86' : '#0f5a62'} />)}{[-48, -20, 8, 36, 62].map((a, i) => <path key={i} transform={`translate(0 -298) rotate(${a + 3 * wave(t, 1, i * 0.15 + 0.1)})`} d="M0 -10V-150" stroke="#8fe6da" strokeWidth={4} opacity={0.6} />)}</g>
    </svg>
  );
};
