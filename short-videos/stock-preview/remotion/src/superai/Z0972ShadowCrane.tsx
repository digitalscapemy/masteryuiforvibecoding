// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;

/** burung jenjang jentera di skrin wayang bayang: sayap mengepak, batang bergerak. */
export const Z0972ShadowCrane: React.FC = () => {
  const t = useT();
  const f = wave(t, 2), by = -22 * wave(t, 2, 0.25);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[820, 470, 1150]} s={[[0, '#ffe9a8'], [0.35, '#f9bf5a'], [0.75, '#c96f22'], [1, '#6b2c0e']]} /><LG id="cu" h s={[[0, '#2a0808'], [0.5, '#7a1a1a'], [1, '#2a0808']]} /><pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8M0 0V8" stroke="#8a4a14" strokeWidth="1" opacity="0.22" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" opacity={1} /><circle cx={820} cy={470} r={420} fill="#fff3c8" opacity={0.2 + 0.07 * wave(t, 3) + 0.03 * wave(t, 7)} /><rect width={W} height={H} fill="url(#wv)" />
        <g fill="#5a2408" opacity={0.4}><path d="M0 900Q300 700 560 860T1100 820T1600 880T1920 800V1080H0Z" />{[[1480, 800], [1640, 850]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}q-10 -140 20 -270l12 4q-26 130 -10 270Z`} />{rg(7, (j) => <path key={j} d="M0 0Q60 -46 130 10Q66 -14 0 0Z" transform={`translate(${x + 24} ${y - 266}) rotate(${-180 + j * 34 + 4 * wave(t, 1, j * 0.1)})`} />)}</g>)}</g>
        {/* rod */}<g stroke="#2a1006" strokeWidth={8} strokeLinecap="round" opacity={0.6}><path d={`M780 ${560 + by}L760 1100`} /><path d={`M${560 - 30 * f} ${330 - 150 * f + by}L600 1100`} /><path d={`M${1120} ${280 + by}L1040 1100`} /></g>
        <g fill="#1c0a04" transform={`translate(0 ${by})`}>
          {/* sayap jauh */}<g transform={`rotate(${30 * f} 840 480)`} opacity={0.72}>{rg(8, (i) => <path key={i} d="M0 0C60 -90 70 -230 20 -330C-30 -240 -40 -90 0 0Z" transform={`translate(${850 - i * 6} 490) rotate(${-34 + i * 9 + 3 * i * f * 0.4})`} />)}</g>
          <path d="M560 560C640 470 800 430 930 480C1000 500 1030 450 1030 380C1030 300 1060 250 1120 240C1160 236 1180 262 1170 290C1120 280 1090 320 1090 390C1086 500 1020 590 880 610C760 630 640 610 560 560Z" /><path d="M1160 262L1330 296L1164 290Z" /><path d="M1090 246Q1120 190 1170 214Q1140 226 1146 246Z" fill="#8a1a0a" />
          <path d="M600 560L430 520L470 560L390 580L480 594L440 640L610 590Z" /><path d="M790 600L700 790L560 830M850 600L800 800L680 860" stroke="#1c0a04" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={700} cy={790} r={13} /><circle cx={800} cy={800} r={13} />
          {/* lubang ukiran */}<g fill="#ffd27a">{rg(7, (i) => <path key={i} d="M0 -13Q9 0 0 13Q-9 0 0 -13Z" transform={`translate(${650 + i * 44} ${578 - 12 * Math.sin(i / 6 * 3)}) rotate(70)`} />)}{rg(6, (i) => <circle key={`c${i}`} cx={1058 + (i > 3 ? (i - 3) * 14 : 0)} cy={430 - i * 30} r={6} />)}<circle cx={1124} cy={264} r={7} /></g>
          {/* gear */}{[[800, 520, 46, 10, 1], [884, 528, 34, 8, -1]].map(([x, y, q, n, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${s * t * 360})`}><circle r={q} fill="#ffd27a" /><circle r={q - 7} fill="#1c0a04" />{rg(n, (j) => <rect key={j} x={-4} y={-q + 8} width={8} height={12} fill="#ffd27a" transform={`rotate(${j * 360 / n})`} />)}<circle r={q * 0.3} fill="#ffd27a" /></g>)}
          {/* sayap dekat */}<g transform={`rotate(${-34 * f} 780 500)`}>{rg(10, (i) => <g key={i} transform={`translate(${790 - i * 9} ${500 + i * 2}) rotate(${-14 - i * 9 - i * 1.2 * f})`}><path d="M0 0C50 -90 56 -260 10 -380C-40 -270 -40 -90 0 0Z" /><path d="M6 -90C16 -160 16 -250 9 -310C-2 -250 -6 -160 6 -90Z" fill="#ffd27a" opacity={0.85} /></g>)}<circle cx={780} cy={500} r={26} /><circle cx={780} cy={500} r={11} fill="#ffd27a" /></g></g>
        <path d="M-10 0H1930V70Q1800 130 1690 74T1450 74T1210 74T970 74T730 74T490 74T250 74T-10 74Z" fill="url(#cu)" /><path d="M-10 78Q130 134 250 80T490 80T730 80T970 80T1210 80T1450 80T1690 80T1930 80" stroke="#f2c04a" strokeWidth={6} fill="none" />{[0, 1].map((s) => <path key={s} d={`M0 0H110Q${80 + 8 * wave(t, 1)} 500 ${60} 1080H0Z`} fill="url(#cu)" transform={s ? 'translate(1920 0) scale(-1 1)' : undefined} />)}<rect y={1030} width={W} height={50} fill="#1c0704" /><rect y={1026} width={W} height={7} fill="#f2c04a" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
