// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const FL = (() => { const r = mulberry32(8), O = []; let k = 0; while (O.length < 88 && k++ < 9000) { const x = 50 + r() * 1820, y = 60 + r() * 970; if (((x - 940) / 470) ** 2 + ((y - 560) / 410) ** 2 < 1 || O.some((o) => Math.hypot(o[0] - x, o[1] - y) < 92)) continue; O.push([x, y, 0.75 + r() * 0.5, Math.floor(r() * 4), r()]); } return O; })();
const Fl = ({k, c}) => k === 0 ? <g>{rg(5, (i) => <ellipse key={i} cy={-15} rx={9} ry={14} fill={c} transform={`rotate(${i * 72})`} />)}<circle r={7} fill="#f2c14e" /></g> : k === 1 ? <g><path d="M0 8Q-22 -4 -16 -28L-6 -16L0 -32L6 -16L16 -28Q22 -4 0 8Z" fill={c} /></g> : k === 2 ? <g>{rg(8, (i) => <path key={i} d="M0 0L-4 -22L4 -22Z" fill={c} transform={`rotate(${i * 45})`} />)}<circle r={8} fill="#a8322c" /></g> : <g>{[[-10, -6], [10, -6], [0, -20], [0, 4]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10} fill={c} />)}<circle cy={-7} r={5} fill="#7a2420" /></g>;
/** unikorn jentera dalam tapestri seribu bunga: mengangkat kaki, bunga bergoyang. */
export const Z0959TapestryUnicorn: React.FC = () => {
  const t = useT();
  const lg = -6 - 16 * (0.5 + 0.5 * wave(t, 1)), nk = 2.5 * wave(t, 1, 0.1), tl = 6 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[940, 540, 1180]} s={[[0, '#9a2c2e'], [0.7, '#7a1f26'], [1, '#55141c']]} /><pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H4V4H0ZM4 4H8V8H4Z" fill="#fff" opacity="0.055" /><path d="M0 2H8M0 6H8" stroke="#000" strokeWidth="1.3" opacity="0.13" /></pattern><LG id="wh" s={[[0, '#fffaf0'], [1, '#cfc6b8']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850Q480 790 960 840T1920 830V1080H0Z" fill="#1f4a40" />
        {FL.map(([x, y, s, k, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s * 1.15}) rotate(${7 * wave(t, 1 + (i % 2), p)})`}><path d="M0 6Q4 30 0 54M0 30Q-20 22 -26 8M0 38Q20 32 26 16" stroke="#4f8f5c" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-26 8q-10 -10 0 -18q12 8 0 18ZM26 16q10 -10 0 -18q-12 8 0 18Z" fill="#6fae6c" /><Fl k={k} c={['#f2e6cc', '#e8a0a0', '#8fb5dc', '#f2c14e', '#e0744a'][i % 5]} /></g>)}
        {/* pagar dan pulau */}<ellipse cx={940} cy={880} rx={500} ry={96} fill="#2c6a50" /><ellipse cx={940} cy={868} rx={500} ry={90} fill="#3a7f5c" />{rg(30, (i) => { const a = i / 30 * TAU; return <path key={i} d={`M${940 + 470 * Math.cos(a)} ${872 + 78 * Math.sin(a)}q-8 -22 -2 -36q10 12 8 36`} fill="#6fae6c" />; })}
        {/* unikorn */}<g stroke="#5a4a42" strokeWidth={4} strokeLinejoin="round"><path d={`M640 560Q${560 + tl} 560 ${548 + tl} 660T${590 + tl} 800Q${600 + tl * 0.6} 690 660 620Z`} fill="#f2c14e" />
          {[[700, 660, 0.9], [1060, 660, 0.9]].map(([x], i) => <path key={i} d={`M${x - 30} 640L${x - 22} 760L${x - 30} 866H${x + 14}L${x + 12} 760L${x + 36} 640Z`} fill="#bdb3a4" />)}
          <path d="M640 600Q630 500 730 488Q880 500 1000 470Q1070 430 1096 340L1180 350Q1190 470 1130 560Q1130 660 1060 684Q900 664 760 690Q650 690 640 600Z" fill="url(#wh)" />
          <path d="M660 640L672 760L660 872H710L706 760L738 660Z" fill="url(#wh)" /><g transform={`rotate(${lg} 1090 640)`}><path d="M1060 620Q1150 640 1200 700L1176 800L1150 794L1158 724Q1110 690 1050 680Z" fill="url(#wh)" /><path d="M1176 800l-30 -8l-6 28h38Z" fill="#5a4a42" /><circle cx={1174} cy={710} r={15} fill="#f2c14e" /></g><path d="M658 872h54v20h-58Z" fill="#5a4a42" />
          <g transform={`rotate(${nk} 1110 440)`}><path d="M1086 400Q1060 280 1140 240Q1210 220 1250 280L1330 344Q1338 378 1306 386L1226 376Q1196 420 1160 430Z" fill="url(#wh)" /><path d="M1150 246L1138 184L1186 226Z" fill="url(#wh)" /><path d="M1200 226L1290 42L1226 236Z" fill="#f2c14e" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1208 + i * 15} ${206 - i * 31}l17 8`} stroke="#8a5a1c" strokeWidth={5} />)}<circle cx={1228} cy={300} r={12} fill="#2b201c" stroke="none" /><circle cx={1232} cy={296} r={4} fill="#fff" stroke="none" /><circle cx={1314} cy={362} r={6} fill="#5a4a42" stroke="none" /><path d={`M1146 236Q1070 250 1060 330T1030 450Q1080 430 1096 380Q1092 330 1128 300Z`} fill="#f2c14e" /><path d="M1120 262Q1078 300 1078 360M1140 262Q1106 290 1104 340" fill="none" stroke="#b5822a" /></g></g>
        {[[752, 590, 46, 12, 1], [838, 576, 38, 10, -1], [1020, 590, 52, 12, 1]].map(([x, y, q, n, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${s * t * 360})`}>{rg(n, (j) => <rect key={j} x={-5} y={-q - 7} width={10} height={14} fill="#b5822a" transform={`rotate(${j * 360 / n})`} />)}<circle r={q} fill="#b5822a" /><circle r={q * 0.72} fill="#f2e6cc" />{rg(4, (j) => <path key={j} d={`M0 0V${-q * 0.7}`} stroke="#b5822a" strokeWidth={6} transform={`rotate(${j * 90})`} />)}<circle r={q * 0.24} fill="#8a2a2a" /></g>)}<path d="M1066 470Q1110 500 1146 486" stroke="#2f5fa8" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={1106} cy={506} r={15} fill="#f2c14e" stroke="#8a5a1c" strokeWidth={4} />
        <rect width={W} height={H} fill="url(#wv)" /><rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke="#f2c14e" strokeWidth={9} /><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#1f4a40" strokeWidth={9} strokeDasharray="26 12" />
      </svg>
    </AbsoluteFill>
  );
};
