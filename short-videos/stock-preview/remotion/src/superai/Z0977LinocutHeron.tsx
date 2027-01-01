// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const K = '#a33a22', C = '#f4ead4';
/** bangau kolam dengan litar di bulu: menunduk, riak air. */
export const Z0977LinocutHeron: React.FC = () => {
  const t = useT();
  const n = 0.5 - 0.5 * Math.cos(TAU * t), nn = ss(0.15, 0.95, n), hx0 = lp(1010, 930, nn), hy0 = lp(300, 560, nn), nk = `M1290 560C${lp(1180, 1190, nn)} ${lp(500, 430, nn)} ${lp(1240, 1090, nn)} ${lp(330, 380, nn)} ${hx0 + 40} ${hy0}`;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} /><g stroke={K} strokeWidth={5} strokeLinecap="round">{rg(40, (i) => { const x = hs(i, 1) * W, y = 40 + hs(i, 2) * 480; return <path key={i} d={`M${x + 16 * wave(t, 1, hs(i, 4))} ${y}h${50 + 120 * hs(i, 3)}`} opacity={0.18} />; })}</g>
        <circle cx={1500} cy={300} r={170} fill={K} />{rg(13, (i) => <rect key={i} x={1310} y={150 + i * 26} width={380} height={4 + i * 0.9} fill={C} />)}
        <path d="M0 640L160 600L330 636L520 590L760 640L980 604L1240 640L1500 596L1760 636L1920 610V720H0Z" fill={K} />{rg(60, (i) => <path key={i} d={`M${i * 33 + 8} 700l14 ${-44 - 26 * hs(i, 5)}`} stroke={C} strokeWidth={5} />)}<rect y={700} width={W} height={380} fill={K} />
        {rg(70, (i) => { const y = 724 + 340 * hs(i, 6), d = (y - 700) / 380; return <path key={i} d={`M${hs(i, 7) * 2000 - 60 + (16 + 20 * d) * wave(t, 2, hs(i, 8))} ${y}q${40 + 50 * d} ${-9} ${90 + 120 * d} 0q${-50 - 50 * d} 10 ${-90 - 120 * d} 0Z`} fill={C} opacity={0.85} />; })}
        {[[1254, 940], [1370, 920], [900, 850]].map(([x, y], j) => <g key={j}><ellipse cx={x} cy={y} rx={j === 2 ? 0 : 46} ry={10} fill={C} />{rg(4, (i) => { const k = fr(t * 2 + i / 4); return <ellipse key={i} cx={x} cy={y} rx={26 + 210 * k} ry={(26 + 210 * k) * 0.2} fill="none" stroke={C} strokeWidth={8 * (1 - k)} opacity={j === 2 ? nn : 1} />; })}</g>)}
        {/* kaki */}<g stroke={C} strokeWidth={26} fill="none" strokeLinecap="round"><path d="M1290 720L1254 830V940M1380 720L1400 820L1370 920" /></g><g stroke={K} strokeWidth={12} fill="none" strokeLinecap="round"><path d="M1290 700L1254 830V936M1380 700L1400 820L1370 916" /></g>
        {/* leher */}<path d={nk} stroke={C} strokeWidth={98} fill="none" strokeLinecap="round" /><path d={nk} stroke={K} strokeWidth={74} fill="none" strokeLinecap="round" /><path d={nk} stroke={C} strokeWidth={8} fill="none" strokeDasharray="26 20" /><g transform={`translate(${hx0} ${hy0}) rotate(${lp(0, -46, nn)})`}><path d="M70 -46Q20 -66 -34 -40L-260 8L-30 30Q40 50 78 24Z" fill={K} stroke={C} strokeWidth={11} strokeLinejoin="round" /><path d="M-40 2L-240 8" stroke={C} strokeWidth={5} /><path d="M30 -44Q140 -70 230 -10Q140 -34 50 -14Z" fill={K} stroke={C} strokeWidth={7} /><circle cx={4} cy={-14} r={14} fill={C} /><circle cx={2} cy={-14} r={6} fill={K} /></g>
        {/* badan */}<path d="M1200 560C1240 470 1400 440 1540 520C1660 580 1740 660 1800 760C1680 740 1620 760 1500 750C1360 740 1220 700 1200 560Z" fill={K} stroke={C} strokeWidth={13} />
        {/* bulu litar */}<g stroke={C} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round">{[['M1260 560H1380L1430 610H1560', 1560, 610], ['M1270 600H1350L1410 660H1640', 1640, 660], ['M1300 520H1440L1490 570H1600', 1600, 570], ['M1290 640L1340 690H1520', 1520, 690], ['M1380 486H1470L1520 530', 1520, 530]].map(([d, x, y], i) => <g key={i}><path d={d} /><path d={d} stroke={K} strokeWidth={4} strokeDasharray="10 30" strokeDashoffset={-t * 160} /><circle cx={x} cy={y} r={13} fill={K} /><circle cx={x} cy={y} r={5 + 3 * wave(t, 2, i * 0.2)} fill={C} /></g>)}{rg(6, (i) => <path key={i} d={`M${1600 + i * 26} ${640 + i * 18}l40 40`} />)}</g>
        {/* rumput paya */}{rg(15, (i) => { const x = [1000, 1036, 1080, 1700, 1740, 1790, 1830, 1880, 20, 64, 110, 160, 210, 1660, 1120][i], h = 330 + 210 * hs(i, 9), s = 22 * wave(t, 1, x / 1920), tp = 1090 - h; return <g key={i}><path d={`M${x - 7} 1090Q${x} ${tp + h * 0.4} ${x + s + 16} ${tp}Q${x + 14} ${tp + h * 0.4} ${x + 11} 1090Z`} fill={K} stroke={C} strokeWidth={6} />{i % 2 === 0 && <rect x={-14} y={-70} width={28} height={110} rx={14} fill={K} stroke={C} strokeWidth={7} transform={`translate(${x + s + 14} ${tp}) rotate(${4 + s * 0.3})`} />}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
