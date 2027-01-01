// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Cb = ({d, f = '#c99a62', e = '#8a5f34', dx = 9, dy = 11}) => <g><path d={d} fill={e} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /><path d={d} fill="url(#cg)" /><path d={d} fill="none" stroke="#e8c490" strokeWidth={3} /></g>;
/** pangkalan bulan daripada kadbod: kubah buka, kenderaan berjalan. */
export const Z0993CardboardMoonbase: React.FC = () => {
  const t = useT();
  const op = ss(0.1, 0.35, t) * (1 - ss(0.62, 0.87, t)), rx = 2280 * t - 180;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="cg" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M3 0V12" stroke="#7a5228" strokeWidth="2" opacity="0.16" /><path d="M8 0V12" stroke="#fff" strokeWidth="1.6" opacity="0.1" /></pattern><LG id="bg" s={[[0, '#16254f'], [1, '#3a5a9a']]} /><RG id="g" s={[[0, '#bff4ff', 0.9], [1, '#bff4ff', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(26, (i) => { const x = 60 + hs(i, 1) * 1800, L = 60 + 430 * hs(i, 2), q = 12 + 15 * hs(i, 3); return <g key={i} transform={`rotate(${3 * wave(t, 1 + (i % 2), hs(i, 4))} ${x} -20)`}><path d={`M${x} -20V${L}`} stroke="#d8e2f5" strokeWidth={2} opacity={0.5} /><path d={pl(rg(10, (j) => pol(x, L, j % 2 ? q * 0.45 : q, j * TAU / 10 - Math.PI / 2)))} fill="#0c1530" transform="translate(5 7)" opacity={0.5} /><path d={pl(rg(10, (j) => pol(x, L, j % 2 ? q * 0.45 : q, j * TAU / 10 - Math.PI / 2)))} fill={i % 3 ? '#f7dc9a' : '#d9b078'} /></g>; })}
        <g transform={`rotate(${2 * wave(t, 1)} 1560 -20)`}><path d="M1560 -20V150" stroke="#d8e2f5" strokeWidth={3} opacity={0.6} /><circle cx={1568} cy={252} r={108} fill="#0c1530" opacity={0.5} /><circle cx={1560} cy={240} r={108} fill="#4f9fd8" /><path d="M1480 190q40 -50 90 -40q30 24 -6 50q-50 10 -40 44q-40 6 -44 -54ZM1580 260q50 -20 76 10q-10 50 -56 60q-34 -26 -20 -70Z" fill="#7cc27a" /><circle cx={1560} cy={240} r={108} fill="url(#cg)" /></g>
        <Cb d="M-20 800L180 690L330 740L520 640L760 750L990 670L1230 760L1480 660L1700 740L1940 680V1100H-20Z" f="#a87c4a" e="#6b4826" dy={-9} dx={0} /><Cb d="M-20 860Q480 790 960 850T1940 830V1100H-20Z" f="#c0925a" e="#7a5228" dy={-9} dx={0} />
        {/* menara piring */}<Cb d="M300 850L340 600H370L410 850Z" /><g transform={`translate(355 590) rotate(${-24 + 20 * wave(t, 1)})`}><Cb d="M-90 -20Q0 70 90 -20Z" f="#e0c090" /><path d="M0 10V-60" stroke="#8a5f34" strokeWidth={8} /><circle cy={-66} r={12} fill="#e0603c" />{[0, 1, 2].map((i) => { const k = fr(t * 3 + i / 3); return <path key={i} d={`M${-30 - 30 * k} ${-90 - 50 * k}Q0 ${-120 - 70 * k} ${30 + 30 * k} ${-90 - 50 * k}`} stroke="#bff4ff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * k)} />; })}</g>
        {/* kubah utama: dua keping buka */}<circle cx={960} cy={700} r={330} fill="url(#g)" opacity={op * 0.8} /><path d="M760 830A200 200 0 0 1 1160 830Z" fill="#26386b" /><g transform={`translate(960 ${830 - 130 * op})`}><Cb d="M-34 60V-80Q0 -150 34 -80V60Z" f="#f2e6d0" e="#a89878" /><path d="M-34 20L-66 66H-34ZM34 20L66 66H34Z" fill="#e0603c" /><circle cy={-50} r={17} fill="#4f9fd8" stroke="#a89878" strokeWidth={5} /></g>{[-1, 1].map((s) => <g key={s} transform={`translate(960 830) scale(${s} 1) rotate(${52 * op} 200 0)`}><Cb d="M0 0V-204A204 204 0 0 1 204 0Z" />{[60, 120].map((x) => <path key={x} d={`M${x} 0Q${x} ${-120} ${x * 0.24} -198`} stroke="#8a5f34" strokeWidth={5} fill="none" strokeDasharray="14 9" />)}</g>)}<Cb d="M730 822H1190V878H730Z" f="#b5854c" />{rg(9, (i) => <circle key={i} cx={762 + i * 50} cy={850} r={9} fill={i % 2 ? '#ffe08a' : '#e0603c'} opacity={0.5 + 0.5 * wave(t, 2, i / 4.5 * 1)} />)}
        {/* kubah kecil + terowong */}<Cb d="M560 870V800H740V870Z" f="#b5854c" /><Cb d="M1180 870V800H1360V870Z" f="#b5854c" />{[[520, 0], [1420, 1]].map(([x, k]) => <g key={x}><Cb d={`M${x - 110} 878A110 120 0 0 1 ${x + 110} 878Z`} f="#d9ae74" />{[-48, 0, 48].map((a, i) => <circle key={a} cx={x + a} cy={832 - (i === 1 ? 16 : 0)} r={17} fill="#ffe9a8" stroke="#8a5f34" strokeWidth={6} opacity={0.75 + 0.25 * wave(t, 1, i / 3 + k * 0.5)} />)}</g>)}
        {/* panel solar */}{[1590, 1710, 1830].map((x, i) => <g key={x}><path d={`M${x} 870V790`} stroke="#8a5f34" strokeWidth={11} /><g transform={`translate(${x} 780) rotate(${-20 + 9 * wave(t, 1)})`}><Cb d="M-52 -30H52V30H-52Z" f="#2f5fa8" e="#8a5f34" /><path d="M-52 0H52M-18 -30V30M18 -30V30" stroke="#a8ccf0" strokeWidth={4} /></g></g>)}
        <Cb d="M-20 950Q480 900 960 940T1940 920V1100H-20Z" f="#d4a86c" e="#8a5f34" dy={-10} dx={0} />{[[260, 1010, 70], [820, 1030, 50], [1330, 1000, 84], [1760, 1030, 56]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={y} rx={r} ry={r * 0.28} fill="#8a5f34" /><ellipse cx={x} cy={y + 6} rx={r * 0.92} ry={r * 0.23} fill="#b5854c" /></g>)}
        {/* rover */}<g transform={`translate(${rx} ${925 + 4 * wave(t, 8)})`}><path d="M0 -120V-190" stroke="#8a5f34" strokeWidth={7} /><circle cy={-196} r={12} fill="#e0603c" opacity={0.6 + 0.4 * wave(t, 6)} /><Cb d="M-110 -34V-90H-60L-40 -134H60L84 -90H120V-34Z" f="#e6c592" /><path d="M-30 -122H20V-94H-44ZM32 -122H54L70 -94H32Z" fill="#4f9fd8" /></g>{[-76, 4, 84].map((a) => <g key={a} transform={`translate(${rx + a} 946) rotate(${rx * 1.5789473684 * 1})`}><circle r={35} fill="#6b4826" /><circle r={28} fill="#b5854c" />{rg(6, (i) => <rect key={i} x={-3} y={-28} width={6} height={56} fill="#6b4826" transform={`rotate(${i * 30})`} />)}<circle r={9} fill="#f2dcae" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
