import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Line art emas: rama-rama sutera keluar dari kokun, sayap mengembang lalu bergetar. */
const G = '#e9c46a';
export const G0069SilkMoth: React.FC = () => {
  const t = useT(), e = gate(t, 0.06, 0.36, 0.72, 0.94), fl = gate(t, 0.4, 0.46, 0.64, 0.7) * wave(t, 40) * 0.07, o = Math.max(0.05, e) + fl, an = wave(t, 3) * 4;
  const S = (w0: number, op = 1) => ({stroke: G, strokeWidth: w0, fill: 'none', opacity: op, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
  const wing = (s: number) => <g transform={`translate(1180 430) scale(${s * (0.14 + o * 0.86)} ${0.5 + e * 0.5})`}>
    <path d={sm([10, 60, 150, 70, 300, 150, 340, 270, 250, 330, 110, 300, 20, 200])} fill="#2a2416" {...S(5)} style={{fill: '#1d1a12'}} /><path d="M20 90C140 120 240 180 300 280M20 110C120 160 190 230 230 320M20 140C80 190 120 240 140 300" {...S(3, 0.6)} /><circle cx={190} cy={220} r={26} {...S(4)} />
    <path d={sm([10, 30, 90, -110, 250, -220, 430, -230, 450, -170, 400, -60, 380, 60, 240, 90, 90, 80])} {...S(6)} style={{fill: '#26210f'}} /><path d="M14 30C160 -40 300 -140 440 -210M14 34C160 -10 310 -60 410 -100M14 40C140 30 280 20 390 0M14 46C120 60 230 70 330 76" {...S(3.5, 0.7)} /><path d="M330 -224C300 -140 300 -20 330 72M270 -214C236 -120 236 0 262 84M150 -150C130 -60 134 20 150 76" {...S(4, 0.8)} /><path d="M300 -84q24 -30 46 0q-22 30 -46 0z" {...S(4)} /></g>;
  return (
    <AbsoluteFill style={{background: '#0c0b0a'}}><Svg>
      <defs>{rg('b', [[0, '#2f2a1a'], [0.6, '#15130e'], [1, '#090807']], 0.62, 0.45, 0.7)}{rg('g', [[0, G, 0.34], [1, G, 0]])}</defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1180} cy={470} r={520} fill="url(#g)" opacity={0.3 + e * 0.7} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={1180} cy={480} r={500 + i * 50} {...S(2, 0.3 - i * 0.06)} pathLength={120} strokeDasharray="1 2" transform={`rotate(${(i % 2 ? -1 : 1) * t * 36} 1180 480)`} />)}
      <path d="M520 860C760 800 980 830 1180 800S1600 700 1960 740" {...S(9)} /><path d="M540 876C780 818 1000 846 1190 818S1620 716 1960 758" {...S(3, 0.5)} />
      {[[700, 822, -60, 1], [860, 808, 130, 0.9], [1500, 742, -50, 1.1], [1660, 728, 120, 0.9], [620, 842, 110, 0.7]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 4}) scale(${s})`}><path d="M0 0C30 -60 110 -90 190 -50C150 20 70 40 0 0Z" {...S(5)} style={{fill: '#15130e'}} /><path d="M0 0Q90 -40 190 -50M50 -20l10 -36M86 -34l14 -36M120 -42l16 -24M54 -20l34 20M92 -34l34 18" {...S(3, 0.7)} /></g>)}
      <g transform={`translate(1180 690)`}><path d={sm([-96, 90, -120, 10, -84, -60, 0, -84, 84, -60, 120, 10, 96, 90, 0, 124])} {...S(6)} style={{fill: '#1d1a12'}} /><path d={R(4, 46, (r) => { const y = -60 + r() * 170, w0 = 110 * Math.sqrt(Math.max(0, 1 - ((y - 20) / 106) ** 2)), q = r() * 30; return `M${-w0} ${y}Q0 ${y + q - 15} ${w0} ${y + r() * 20 - 10}`; }).join('')} {...S(2, 0.5)} /><path d={`M${-34 - e * 16} -66L-22 ${-30 + e * 8}L-8 -54L4 ${-26 + e * 8}L18 -54L${30 + e * 10} -32L${40 + e * 14} -68`} {...S(5)} style={{fill: '#0c0b0a'}} /></g>
      <g transform={`translate(0 ${(1 - e) * 190})`}>{wing(-1)}{wing(1)}
        <path d={sm([1152, 400, 1140, 470, 1146, 560, 1164, 640, 1180, 664, 1196, 640, 1214, 560, 1220, 470, 1208, 400])} {...S(6)} style={{fill: '#26210f'}} />{[450, 490, 530, 570, 606].map((y, i) => <path key={y} d={`M${1143 + i * 4} ${y}Q1180 ${y + 18} ${1217 - i * 4} ${y}`} {...S(4, 0.8)} />)}
        <path d={sm([1140, 400, 1136, 350, 1160, 320, 1200, 320, 1224, 350, 1220, 400, 1180, 424])} {...S(6)} style={{fill: '#2f2912'}} /><path d={hairs([1142, 400, 1140, 350, 1180, 322, 1220, 350, 1218, 400], 34, 20, 3, 0, false)} {...S(3, 0.8)} /><circle cx={1180} cy={300} r={30} {...S(6)} style={{fill: '#26210f'}} /><circle cx={1162} cy={298} r={8} fill={G} /><circle cx={1198} cy={298} r={8} fill={G} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${1180 + s * 14} 276) rotate(${s * an})`}><path d={`M0 0C${s * 30} -50 ${s * 90} -90 ${s * 150} -84`} {...S(5)} />{Array.from({length: 12}, (_, i) => { const u = 0.15 + i * 0.07, x = s * (150 * u * (0.5 + u * 0.5)), y = -84 * (1 - (1 - u) ** 1.6); return <path key={i} d={`M${x} ${y}l${s * 8} ${-26 * Math.sin(u * 3)}M${x} ${y}l${s * 14} ${24 * Math.sin(u * 3)}`} {...S(3)} />; })}</g>)}</g>
      {R(9, 40, (r, i) => { const u = (t + r()) % 1, q = r(); return <circle key={i} cx={620 + r() * 1120 + wave(t, 1, q) * 40} cy={920 - u * 840} r={2 + r() * 4} fill={G} opacity={Math.sin(u * Math.PI) * (0.25 + e * 0.6)} />; })}
    </Svg></AbsoluteFill>
  );
};
