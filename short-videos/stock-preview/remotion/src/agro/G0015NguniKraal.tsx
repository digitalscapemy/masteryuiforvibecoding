import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Dari udara: kawanan Nguni berpusing dalam kraal, setiap ekor corak kulit sendiri. */
const PAL = [['#f3ead9', '#2a1c17'], ['#8a3f22', '#f3ead9'], ['#2a1c17', '#f3ead9'], ['#c98a52', '#f3ead9'], ['#f3ead9', '#a5522c'], ['#5f4a42', '#d9c7b0']];
const COWS = [[360, 15, 1], [235, 9, 2], [112, 4, 3]].flatMap(([r, n, k], m) => R(20 + m, n, (q, i) => ({r: r + (q() - 0.5) * 24, a: (i + q() * 0.25) / n, k: 1, s: 0.92 + q() * 0.22, c: PAL[Math.floor(q() * 6)], ph: q(), sp: Array.from({length: 9}, () => [(q() - 0.5) * 110, (q() - 0.5) * 46, 6 + q() * 16, 5 + q() * 10, q() * 180])})));
const ST = R(3, 150, (r, i) => { const a = (i / 150) * TAU; return [Math.cos(a) * (478 + (r() - 0.5) * 22), Math.sin(a) * (478 + (r() - 0.5) * 22), 15 + r() * 10, r()]; }).filter(([, , , ], i) => i > 7 && i < 145);
const EARTH = R(8, 260, (r) => [r() * W, r() * H, 20 + r() * 120, r()]);
const DU = R(9, 40, (r) => [r() * 400, r(), r(), r()]);
export const G0015NguniKraal: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#b3562f'}}><Svg>
      <defs>{rg('e', [[0, '#d98a54'], [0.55, '#bf6537'], [1, '#8f3f22']], 0.68, 0.5, 0.8)}{rg('pen', [[0, '#e3a46c'], [0.8, '#cf8450'], [1, '#a85d34']])}{rg('d', [[0, '#f6d3a5', 0.5], [1, '#f6d3a5', 0]])}<clipPath id="bd"><ellipse rx={62} ry={27} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#e)" />
      {EARTH.map(([x, y, r, q], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill={q > 0.5 ? '#9c4626' : '#d07a48'} opacity={0.16} />)}
      <path d="M-20 300C200 330 420 480 840 530M-20 380C240 420 480 560 840 570" stroke="#e3a46c" strokeWidth={26} opacity={0.35} fill="none" strokeLinecap="round" />
      {R(14, 26, (r, i) => { const x = r() * 700 + (i % 4 === 0 ? 1180 : 0), y = r() * H, s = 30 + r() * 46; return Math.hypot(x - 1290, y - 540) < 560 || (x > 200 && x < 800 && y > 180 && y < 640) ? null : <g key={i} transform={`translate(${x} ${y})`}><circle cx={14} cy={18} r={s} fill="#5f2513" opacity={0.35} />{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={Math.cos(j * 1.05 + wave(t, 1, j / 6) * 0.06) * s * 0.55} cy={Math.sin(j * 1.05) * s * 0.55} r={s * 0.52} fill={j % 2 ? '#6f8a3c' : '#86a04a'} />)}<circle r={s * 0.5} fill="#a3b95c" /></g>; })}
      <g transform="translate(1290 540)">
        <circle cx={14} cy={20} r={500} fill="#5f2513" opacity={0.35} /><circle r={470} fill="url(#pen)" />{[420, 300, 180].map((r) => <circle key={r} r={r} fill="none" stroke="#b46a3c" strokeWidth={34} opacity={0.25} strokeDasharray="40 22 90 30" />)}
        {COWS.map((c, i) => { const a = (c.a + t * (1)) * TAU, x = Math.cos(a) * c.r, y = Math.sin(a) * c.r, w1 = wave(t, 12 + (i % 3) * 2, c.ph), hd = wave(t, 3, c.ph) * 12; return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180) / Math.PI + 90 + w1 * 1.5}) scale(${c.s * (c.r < 150 ? 0.86 : 1)})`}>
            <ellipse cx={8} cy={14} rx={72} ry={30} fill="#5f2513" opacity={0.35} transform={`rotate(${-((a * 180) / Math.PI + 90)})`} />
            {[[-38, 1], [-38, -1], [36, 1], [36, -1]].map(([X, s], j) => <ellipse key={j} cx={X + (j % 3 ? 1 : -1) * w1 * 13} cy={s * 23} rx={13} ry={7} fill={mix(c.c[0], '#3a1a10', 0.35)} />)}
            <path d={`M-60 0Q-84 ${w1 * 6} -96 ${w1 * 16}`} stroke={c.c[1]} strokeWidth={6} fill="none" strokeLinecap="round" />
            <ellipse rx={62} ry={27} fill={c.c[0]} /><g clipPath="url(#bd)">{c.sp.map(([X, Y, A, B, q], j) => <ellipse key={j} cx={X} cy={Y} rx={A} ry={B} transform={`rotate(${q} ${X} ${Y})`} fill={c.c[1]} />)}</g><path d="M-54 0H48" stroke="#000" strokeWidth={3} opacity={0.18} strokeLinecap="round" />
            <g transform={`translate(58 0) rotate(${hd})`}><path d="M6 -12C10 -34 26 -44 44 -42M6 12C10 34 26 44 44 42" stroke="#f6ecd2" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M2 -12L-8 -26L12 -18ZM2 12L-8 26L12 18Z" fill={c.c[1]} /><ellipse cx={20} rx={26} ry={13} fill={c.c[0]} /><ellipse cx={38} rx={9} ry={8} fill={c.c[1]} /></g>
          </g>); })}
        {ST.map(([x, y, r, q], i) => <g key={i}><path d={sm([x - r, y, x - r * 0.4, y - r * 0.9, x + r * 0.7, y - r * 0.7, x + r, y + r * 0.2, x + r * 0.2, y + r * 0.9])} fill={mix('#8f7a6a', '#c9b39c', q)} stroke="#4f2f22" strokeWidth={3} /></g>)}
        {DU.map(([r, p, q, z], i) => { const a = (p + t) * TAU, u = (t * 3 + z) % 1; return <circle key={i} cx={Math.cos(a) * (r + 40)} cy={Math.sin(a) * (r + 40)} r={20 + u * 50} fill="url(#d)" opacity={Math.sin(u * Math.PI) * 0.8 * (0.5 + q / 2)} />; })}
      </g>
    </Svg></AbsoluteFill>
  );
};
