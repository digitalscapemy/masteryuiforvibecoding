// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const CND = ['#ff5f7f', '#ffd24a', '#5fd0a0', '#5fb0ff', '#c98aff', '#ff9a4a'];
/** rumah roti halia berbentuk rak pelayan: gula-gula berkelip, asap krim. */
export const Z0976GingerbreadServer: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#ffc9d4'], [1, '#ffe9dc']]} /><LG id="gb" h s={[[0, '#c9803f'], [0.5, '#b56c30'], [1, '#8a4a1c']]} /><LG id="tb" s={[[0, '#e0a878'], [1, '#b8784a']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(12, (i) => rg(6, (j) => <circle key={`${i}${j}`} cx={i * 170 + (j % 2) * 85} cy={j * 130 + 40} r={11} fill="#fff" opacity={0.45} />))}<rect y={800} width={W} height={280} fill="url(#tb)" /><rect y={800} width={W} height={12} fill="#f2c8a0" />{rg(5, (i) => <path key={i} d={`M0 ${850 + i * 52}Q500 ${840 + i * 52} 960 ${852 + i * 52}T1920 ${846 + i * 52}`} stroke="#9c6238" strokeWidth={3} fill="none" opacity={0.4} />)}
        {/* asap krim */}{rg(6, (i) => { const k = fr(t + i / 6); return <g key={i} transform={`translate(${800 + 70 * Math.sin(TAU * k) * k + 130 * k} ${190 - 330 * k}) scale(${ss(0, 0.15, k) * (0.5 + 0.9 * k)})`} opacity={1 - ss(0.75, 1, k)}><path d="M-60 24a30 30 0 0 1 6-58a40 40 0 0 1 72-14a34 34 0 0 1 50 26a26 26 0 0 1 2 46Z" fill="#fff" /><path d="M-44 20q50 12 104 0" stroke="#ffd4dc" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
        <ellipse cx={600} cy={940} rx={470} ry={40} fill="#7a4520" opacity={0.45} /><ellipse cx={600} cy={926} rx={440} ry={40} fill="#fff" /><rect x={766} y={170} width={76} height={150} fill="#a8622a" /><path d="M754 190q4 -34 50 -34t50 34q-4 26 -18 8q-10 30 -24 4q-14 26 -26 -2q-24 20 -32 -10Z" fill="#fff" />
        <rect x={290} y={370} width={620} height={550} rx={22} fill="#7a3f16" transform="translate(12 10)" /><rect x={290} y={370} width={620} height={550} rx={22} fill="url(#gb)" />
        {[0, 1, 2, 3].map((r0) => { const y = 420 + r0 * 118; return <g key={r0}><rect x={336} y={y} width={528} height={92} rx={18} fill="#6b3512" /><rect x={336} y={y - 4} width={528} height={90} rx={18} fill="#d99450" /><rect x={336} y={y - 4} width={528} height={90} rx={18} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="2 15" strokeLinecap="round" />
          {r0 < 3 ? <g>{[0, 1, 2, 3].map((i) => { const on = 0.5 + 0.5 * wave(t, 1 + ((i + r0) % 3), hs(i, r0)); return <g key={i}><circle cx={386 + i * 52} cy={y + 42} r={25} fill={CND[(i + r0 * 2) % 6]} opacity={0.3 * on} /><circle cx={386 + i * 52} cy={y + 42} r={18} fill={CND[(i + r0 * 2) % 6]} /><circle cx={386 + i * 52} cy={y + 42} r={18} fill="#fff" opacity={0.55 * on} /><circle cx={380 + i * 52} cy={y + 35} r={5} fill="#fff" /></g>; })}{rg(7, (i) => <rect key={i} x={606 + i * 32} y={y + 18} width={15} height={48} rx={7} fill={i % 2 ? '#fff' : '#ff6f8a'} />)}<circle cx={838} cy={y + 42} r={0} /></g> : <g><path d={`M560 ${y + 82}V${y + 34}Q600 ${y - 6} 640 ${y + 34}V${y + 82}Z`} fill="#6b3512" stroke="#fff" strokeWidth={7} /><circle cx={626} cy={y + 58} r={6} fill="#ffd24a" />{[400, 480, 720, 800].map((x, i) => <g key={x} transform={`translate(${x} ${y + 42}) rotate(${(i % 2 ? 1 : -1) * t * 360})`}><circle r={28} fill="#fff" />{rg(5, (j) => <path key={j} d="M0 0Q16 -10 14 -25A28 28 0 0 1 27 -8Q14 -4 0 0Z" fill={i % 2 ? '#5fd0a0' : '#ff5f7f'} transform={`rotate(${j * 72})`} />)}</g>)}</g>}</g>; })}
        {/* bumbung */}<path d="M600 130L960 386Q972 410 940 414H260Q228 410 240 386Z" fill="#8a4a1c" /><path d="M600 112L966 372Q980 400 950 406Q930 440 900 408Q880 452 850 408Q826 436 800 408Q776 462 748 408Q722 440 696 408Q668 456 640 408Q616 440 590 408Q560 458 534 408Q508 436 482 408Q456 460 430 408Q404 440 378 408Q350 450 326 408Q300 440 276 408Q224 410 236 372Z" fill="#fff" /><path d="M600 168L860 352H340Z" fill="#ffe4ea" />{[[600, 224], [540, 276], [660, 276], [480, 326], [600, 326], [720, 326]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={19} fill={CND[i]} /><circle cx={x} cy={y} r={30} fill={CND[i]} opacity={0.14 + 0.14 * wave(t, 2, i / 6)} /><circle cx={x - 6} cy={y - 6} r={5} fill="#fff" /></g>)}
        {/* tongkat gula, gumdrop */}{[[228, 1], [972, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} 920) scale(${s} 1)`}><path d="M0 0V-230Q0 -290 -46 -290T-92 -240" stroke="#fff" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M0 0V-230Q0 -290 -46 -290T-92 -240" stroke="#ff4f6f" strokeWidth={34} fill="none" strokeDasharray="20 24" /></g>)}{[[330, 930, 0], [410, 944, 1], [780, 944, 2], [870, 930, 3], [1080, 960, 4], [1180, 1000, 5], [110, 980, 2]].map(([x, y, c], i) => { const q = 1 + 0.06 * wave(t, 3, i * 0.2); return <g key={i} transform={`translate(${x} ${y}) scale(${1 / q} ${q})`}><path d="M-38 0Q-36 -62 0 -62T38 0Q0 12 -38 0Z" fill={CND[c]} /><path d="M-20 -24Q-18 -44 -2 -48" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.75} /></g>; })}
        {rg(22, (i) => { const k = fr(t + hs(i, 1)); return <circle key={i} cx={hs(i, 2) * W + 30 * Math.sin(TAU * (k + hs(i, 3)))} cy={-20 + 1120 * k} r={4 + 5 * hs(i, 4)} fill="#fff" opacity={0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
