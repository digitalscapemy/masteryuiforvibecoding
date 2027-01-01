// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Y = [150, 300, 440, 580, 725, 880, 1090], COL = ['#1f5f4c', '#8a8f98', '#c2803f', '#b9633c', '#8c5a45', '#64484a', '#463a48'];
const edge = (i) => rg(10, (j) => [60 + j * 130 * 1.0, Y[i] + 15 * Math.sin(j * 1.7 + i * 2) + (i ? 9 * Math.cos(j * 2.9 + i) : 0)]);
const r = mulberry32(6), PEB = rg(150, () => [80 + r() * 1100, 180 + r() * 880, 3 + r() * 9, r()]);
const Am = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={44} fill="#e8d3ae" /><path d={'M' + rg(70, (i) => pol(0, 0, 40 * (1 - i / 74), i * 0.32).map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#8a6746" strokeWidth={5} />{rg(18, (i) => { const a = pol(0, 0, 44, i * 0.35), b = pol(0, 0, 30, i * 0.35 + 0.1); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#8a6746" strokeWidth={2.5} />; })}</g>;
const Gear = ({x, y, r: q, a}) => <g transform={`translate(${x} ${y}) rotate(${a})`} fill="#e3b778">{rg(9, (i) => <rect key={i} x={-7} y={-q * 1.24} width={14} height={q * 0.4} transform={`rotate(${i * 40})`} />)}<circle r={q} /><circle r={q * 0.5} fill="#8a4a2c" /></g>;
/** lapisan tebing dari fosil ke papan litar: cahaya memanjat lapisan. */
export const Z0814DeepTimeStrata: React.FC = () => {
  const t = useT();
  const u = fr(t) * 1.25 - 0.12, sy = lp(1120, 60, u), lit = (y) => Math.exp(-(((y - sy) / 90) ** 2));
  const lay = rg(7, (i) => pl([...edge(i), [1230, 1100], [60, 1100]]));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="sky" s={[[0, '#fbe9c8'], [1, '#f3c79b']]} /><LG id="sc" s={[[0, '#9dfbd0', 0], [0.5, '#d9ffe9', 0.75], [1, '#9dfbd0', 0]]} /><clipPath id="cl"><path d={pl([...edge(0), [1230, 220], [1196, 420], [1225, 600], [1180, 800], [1215, 1100], [60, 1100]])} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sky)" /><circle cx={1560} cy={300} r={110} fill="#fff4d8" /><circle cx={1560} cy={300} r={180} fill="#fff4d8" opacity={0.3} />
        <path d="M0 820Q400 740 900 800T1920 760V1080H0Z" fill="#dd9f76" /><path d="M0 930Q700 850 1300 920T1920 880V1080H0Z" fill="#c47f60" />
        <path d={pl([...edge(0), [1230, 220], [1196, 420], [1225, 600], [1180, 800], [1215, 1100], [60, 1100]])} fill="#5d2f2a" opacity={0.3} transform="translate(26 20)" />
        <g clipPath="url(#cl)">
          {lay.map((d, i) => <g key={i}><path d={d} fill={COL[i]} /><path d={pl(edge(i), 0)} stroke="#fff" strokeWidth={5} opacity={0.28} fill="none" /><path d={pl(edge(i).map((p) => [p[0], p[1] + 52]), 0)} stroke="#000" strokeWidth={4} opacity={0.12} fill="none" strokeDasharray="90 24 40 18" /></g>)}
          {PEB.map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2]} ry={p[2] * 0.6} fill={p[3] > 0.5 ? '#fff' : '#000'} opacity={0.13} />)}
          {/* litar */}<g fill="none" stroke="#7df0b5" strokeWidth={5} opacity={0.55 + 0.45 * lit(230)}>{rg(8, (i) => <path key={i} d={`M${100 + i * 140} ${205 + (i % 3) * 18}h60l24 24h40`} />)}</g>{rg(5, (i) => <g key={i}><rect x={150 + i * 220} y={196} width={70} height={56} rx={6} fill="#10241f" /><rect x={166 + i * 220} y={210} width={38} height={28} fill="#7df0b5" opacity={0.3 + 0.7 * lit(225)} />{rg(5, (j) => <path key={j} d={`M${158 + i * 220 + j * 13} 190v8M${158 + i * 220 + j * 13} 250v8`} stroke="#d5e6df" strokeWidth={5} />)}</g>)}
          {/* pita dan skru */}{[170, 560, 940].map((x, i) => <g key={x} transform={`translate(${x} 372)`}><rect x={-62} y={-38} width={124} height={76} rx={9} fill="#3d4450" /><rect x={-46} y={-26} width={92} height={34} rx={5} fill="#e9dfc8" />{[-22, 22].map((q) => <g key={q} transform={`translate(${q} -9) rotate(${t * 360 * (i % 2 ? 1 : -1)})`}><circle r={11} fill="#3d4450" /><path d="M-7 0H7M0-7V7" stroke="#e9dfc8" strokeWidth={3} /></g>)}<path d="M-30 38l8-20h44l8 20Z" fill="#59616e" /></g>)}
          <Gear x={330} y={512} r={38} a={t * 360} /><Gear x={402} y={538} r={30} a={-t * 360} /><Gear x={800} y={508} r={42} a={-t * 360} /><path d="M560 486h90v20h-60v46h-30ZM1000 480q50 10 60 60l-22 8q-12-40-44-44Z" fill="#e3b778" />
          {/* tembikar */}{[[200, 1], [640, 0.8], [1010, 1.05]].map(([x, s]) => <g key={x} transform={`translate(${x} 655) scale(${s})`}><path d="M-22-44h44l-6 14q40 24 20 62q-10 18-36 18t-36-18q-20-38 20-62Z" fill="#f0b98a" /><path d="M-38 6l12-10 12 10 12-10 12 10 12-10 14 10" stroke="#7c3420" strokeWidth={5} fill="none" /><path d="M-40 20h80" stroke="#7c3420" strokeWidth={4} /></g>)}<path d="M430 690l60-70 26 20-56 64Z" fill="#cfc0ad" /><path d="M850 690l12-66 30 4 4 66Z" fill="#cfc0ad" />
          {/* rangka dinosaur */}<g stroke="#f2e6cb" fill="none" strokeLinecap="round"><path d="M180 826Q330 760 520 790T800 832" strokeWidth={13} strokeDasharray="17 7" />{rg(8, (i) => <path key={i} d={`M${330 + i * 30} ${782 + Math.abs(i - 3) * 1.5}q-16 40 4 66`} strokeWidth={8} />)}<path d="M570 800l16 50 34 8M350 838l-20 24" strokeWidth={11} /><path d="M136 838l60-32 30 20-28 26Z" strokeWidth={4} fill="#f2e6cb" /></g><circle cx={186} cy={828} r={6} fill="#64484a" />
          <Am x={260} y={975} s={1.05} /><Am x={590} y={1000} s={0.75} /><Am x={980} y={965} s={1.2} /><g transform="translate(780 980)" fill="none" stroke="#d8c6ae" strokeWidth={5}><ellipse rx={30} ry={46} fill="#6d5a5c" />{rg(7, (i) => <path key={i} d={`M-30 ${-30 + i * 10}Q0 ${-16 + i * 10} 30 ${-30 + i * 10}`} />)}</g>
          <rect x={0} y={sy - 110} width={1300} height={220} fill="url(#sc)" /><rect x={0} y={sy - 2.5} width={1300} height={5} fill="#f4fff9" />
        </g>
        {rg(16, (i) => { const k = fr(t * 2 + i / 16), x = 1215 + ((i * 53) % 90) + k * 60; return <circle key={i} cx={x} cy={sy + ((i * 37) % 70) - 35 - k * 50} r={5 * Math.sin(Math.PI * k)} fill="#2fb487" opacity={u > 0.05 && u < 1 ? Math.min(1, (u - 0.05) * 14, (1 - u) * 14) : 0} />; })}
        <g transform="translate(980 140)"><rect x={-4} y={-80} width={8} height={90} fill="#31554a" /><circle cy={-86} r={9} fill="#ff7e5f" opacity={0.6 + 0.4 * wave(t, 4)} />{rg(2, (i) => <circle key={i} cy={-86} r={14 + 46 * fr(t * 3 + i / 2)} fill="none" stroke="#ff7e5f" strokeWidth={4} opacity={1 - fr(t * 3 + i / 2)} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
