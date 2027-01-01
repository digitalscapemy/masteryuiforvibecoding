import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** orb muda dalam buaian dijaga bintang | buai */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const pc = (d: string, f: string, k: string | number = 0, o = 0.25) => <g key={k}><path d={d} fill="#0b1236" opacity={o} transform="translate(8 12)" /><path d={d} fill={f} /></g>, a = 9 * wave(t, 2), st = (r: number) => N(10).map((i) => { const e = i % 2 ? r * 0.45 : r, q = i / 10 * TAU - TAU / 4; return [Math.cos(q) * e, Math.sin(q) * e]; }), br = 1 + 0.04 * wave(t, 2);
return <>
  <Bg c={['#1b2760', '#26357a', '#3a4a94']} />{pc('M-20 250Q300 180 560 260T1180 240T1940 260V-20H-20Z', '#16204f', 'sk', 0.3)}{R(8, 46, (r) => [r() * 1920, r() * 640, 2 + r() * 4, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff3d0" opacity={0.5 + 0.35 * wave(t, 2, s[3])} />)}
  <g transform={`translate(1560 300) rotate(${4 * wave(t, 1)})`}>{pc('M30 -130A132 132 0 1 0 120 70A108 108 0 1 1 30 -130Z', '#ffe3a0')}</g>
  {[[460, 200, 46, '#ffe3a0'], [720, 130, 34, '#ffc9b0'], [980, 220, 52, '#fff3d0'], [1240, 120, 36, '#c9d8ff']].map(([x, y, r, c], i) => <g key={i}><path d={`M${x} -20V${Number(y) + 6 * wave(t, 2, i * 0.2)}`} stroke="#aab8ea" strokeWidth={4} /><g transform={`translate(${x} ${Number(y) + 6 * wave(t, 2, i * 0.2)}) rotate(${14 * wave(t, 1, i * 0.25)})`}>{pc(pl(st(r as number)), c as string)}{[-1, 1].map((s) => <path key={s} d={`M${s * 11 - 6} -2q6 7 12 0`} stroke="#26357a" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g></g>)}
  {[0, 1, 2].map((L) => <g key={L} transform={`translate(${-480 + 480 * mod(L % 2 ? -t : t)} 0)`}>{pc(`M-20 1100V${800 + L * 80}${N(11).map(() => `a120 ${84} 0 0 1 240 0`).join('')}V1100Z`, ['#5f6fb8', '#8f9cd6', '#c5cdf0'][L], 0, 0.22)}</g>)}
  <ellipse cx={960} cy={912} rx={360} ry={26} fill="#3a4a94" opacity={0.45} /><g transform={`rotate(${a} 960 430)`}>
    <path d="M640 800Q960 990 1280 800L1300 830Q960 1040 620 830Z" fill="#0b1236" opacity={0.25} transform="translate(8 12)" /><path d="M640 800Q960 990 1280 800L1300 830Q960 1040 620 830Z" fill="#c98a5a" /><path d="M740 740L720 852M1180 740L1200 852" stroke="#b3744a" strokeWidth={30} />
    {pc('M1180 560C1290 500 1310 380 1230 330C1130 290 1020 360 1010 560Z', '#f2c9a0', 'hd')}<path d="M1180 556C1262 500 1280 400 1220 356C1150 330 1060 400 1046 556Z" fill="#8f6a8f" />{N(4).map((i) => <path key={i} d={`M${1046 + i * 38} 556Q${1070 + i * 34} 420 ${1120 + i * 28} ${352 + i * 4}`} stroke="#a87fa0" strokeWidth={5} fill="none" />)}
    <Gl x={1030} y={540} r={260} c="#bff0ff" o={0.75 + 0.15 * wave(t, 2)} /><g transform={`translate(1040 540) scale(${br})`}><Ba x={0} y={0} r={88} c="#9fe3fa" /><path d="M-46 -4q16 15 32 0M14 -4q16 15 32 0" stroke="#26507a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-11 26q11 9 22 0" stroke="#26507a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-50} cy={20} r={11} fill="#ffb0b8" opacity={0.7} /><circle cx={50} cy={20} r={11} fill="#ffb0b8" opacity={0.7} /></g>
    {pc(`M710 ${566}C780 ${530 + 6 * wave(t, 2)} 900 ${540 + 8 * wave(t, 2)} 1000 600L1190 590V660H710Z`, '#fff3e0', 'bl')}<path d={`M720 590C800 ${556 + 6 * wave(t, 2)} 900 ${566 + 8 * wave(t, 2)} 990 622`} stroke="#ffc9b0" strokeWidth={9} fill="none" strokeDasharray="6 20" strokeLinecap="round" />
    {pc('M690 600H1230L1180 800Q960 850 740 800Z', '#e8b583', 'cr')}<path d="M690 600H1230V628H690Z" fill="#f7d3a8" />{N(8).map((i) => <path key={i} d={`M${752 + i * 60} 640L${772 + i * 54} 800`} stroke="#c98a5a" strokeWidth={9} />)}<g transform="translate(960 712)">{pc(pl(st(54)), '#fff3d0')}</g></g>
  {N(3).map((i) => { const u = mod(t * 2 + i / 3), s = 0.5 + u * 0.7; return <g key={i} transform={`translate(${1210 + u * 130 + 20 * Math.sin(u * 7)} ${470 - u * 260}) scale(${s})`} opacity={Math.sin(Math.PI * u)}><circle r={18} fill="none" stroke="#e6ecff" strokeWidth={6} /><circle cx={-6} cy={-7} r={4} fill="#fff" /></g>; })}
</>;
};

export const Z0796RockingCradle: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
