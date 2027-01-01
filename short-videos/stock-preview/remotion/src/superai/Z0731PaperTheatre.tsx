import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** teater kertas berlapis, laut dan kapal bergerak | ombak gelongsor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const pc = (d: string, f: string, k: string | number = 0, o = 0.3, dy = 12) => <g key={k}><path d={d} fill="#0a0e24" opacity={o} transform={`translate(0 ${-dy})`} /><path d={d} fill={f} /></g>, wv = (y: number, a: number, L: number, d: number, f: string, k: number) => { const n = Math.ceil(1700 / L) + 3, x0 = -L * 2 + 200 + d * mod(t * k) * L; let s = `M${x0} 980V${y}`; for (let i = 0; i < n + 2; i++) s += `c${L * 0.2} ${-a * 0.1} ${L * 0.3} ${-a} ${L * 0.55} ${-a}c${L * 0.14} 0 ${L * 0.2} ${a * 0.3} ${L * 0.1} ${a * 0.44}c${L * 0.06} ${a * 0.34} ${L * 0.2} ${a * 0.56} ${L * 0.35} ${a * 0.56}`; return pc(s + 'V980Z', f, `w${y}`); };
return <>
  <Bg c={['#f2c27a', '#e39a54', '#c9733a']} /><rect y={960} width={W} height={130} fill="#8a4a2a" /><Sd x={960} y={1000} rx={940} ry={50} c="#2a1008" o={0.6} />
  <defs><clipPath id="st"><rect x={300} y={190} width={1320} height={760} /></clipPath></defs><g clipPath="url(#st)"><Bg id="sk" c={['#1b2358', '#33418c', '#7f6fb0', '#f2b27a']} />{R(4, 34, (r) => [320 + r() * 1280, 210 + r() * 330, r()]).map((s, i) => <g key={i}><path d={`M${s[0]} 190V${s[1] - 9}`} stroke="#ffe3a0" strokeWidth={1.5} opacity={0.25} /><path d="M0 -10L3 -3 10 0 3 3 0 10 -3 3 -10 0 -3 -3Z" fill="#ffe3a0" transform={`translate(${s[0]} ${s[1]}) rotate(${20 * wave(t, 1, s[2])}) scale(${0.8 + 0.4 * wave(t, 2, s[2])})`} /></g>)}
    <g transform={`rotate(${4 * wave(t, 1)} 1330 190)`}><path d="M1330 190V300" stroke="#ffe3a0" strokeWidth={4} /><circle cx={1330} cy={376} r={80} fill="#0a0e24" opacity={0.25} transform="translate(8 10)" /><circle cx={1330} cy={372} r={80} fill="#ffe3a0" /><circle cx={1310} cy={352} r={15} fill="#f2c878" /><circle cx={1356} cy={392} r={21} fill="#f2c878" /></g>
    {N(2).map((i) => <g key={i} transform={`translate(${mod(i * 760 + 200 + 1520 * t, 1520) + 200} ${300 + i * 90})`}>{pc('M-110 20C-124 -12 -88 -30 -64 -20C-54 -56 -4 -60 12 -32C38 -48 74 -36 72 -10C98 -14 118 2 108 20Z', i ? '#c9bfe6' : '#e9e2f6', 0, 0.2, -8)}</g>)}
    {wv(640, 60, 200, 1, '#4f63b8', 1)}{wv(700, 74, 240, -1, '#3a4fa3', 1)}
    <g transform={`translate(${900 + 70 * wave(t, 1)} ${700 + 16 * wave(t, 2)}) rotate(${5 * wave(t, 2, 0.25)})`}>{pc('M-190 -20H190C180 40 140 76 100 80H-110C-160 70 -186 30 -190 -20Z', '#b5482f', 1, 0.3, -9)}<path d="M-180 6H178" stroke="#ffe3a0" strokeWidth={8} strokeDasharray="20 14" />{[[-90, 250, 1], [50, 310, 1.15]].map(([x, h, s], i) => <g key={i}><path d={`M${x} -20V${-h}`} stroke="#6a3420" strokeWidth={12} />{pc(`M${x - 8} ${-h + 14}C${x + 90 * s + 10 * wave(t, 3, i * 0.2)} ${-h + 50} ${x + 96 * s + 10 * wave(t, 3, i * 0.2)} ${-h + 130} ${x - 8} ${-60}C${x + 30} ${-h * 0.5} ${x + 30} ${-h * 0.7} ${x - 8} ${-h + 14}Z`, '#fff3dc', 's', 0.25, -7)}<path d={`M${x} ${-h}l${44 + 5 * wave(t, 5)} 12l-44 14Z`} fill="#e8b23f" /></g>)}</g>
    {wv(780, 84, 280, 1, '#2b3f8f', 1)}{N(2).map((i) => { const u = mod(t * 2 + i * 0.5), x = 520 + i * 640 + 220 * u, y = 840 - 260 * Math.sin(Math.PI * u), a = -60 + 120 * u; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} opacity={Math.sin(Math.PI * u) > 0.12 ? 1 : 0}>{pc('M-60 0C-30 -34 30 -32 60 0C30 30 -30 32 -60 0ZM-54 0L-96 -28L-84 0L-96 28Z', i ? '#e8b23f' : '#ef7a5a', 0, 0.3, -7)}<circle cx={34} cy={-5} r={5} fill="#1b2358" /><path d="M-10 -20Q4 0 -10 20M-28 -16Q-14 0 -28 16" stroke="#fff3dc" strokeWidth={4} fill="none" /></g>; })}{wv(860, 92, 320, -1, '#1f3078', 1)}{wv(936, 90, 260, 1, '#16235f', 1)}</g>
  {[-1, 1].map((s) => <g key={s} transform={s < 0 ? undefined : 'translate(1920 0) scale(-1 1)'}><path d={`M290 180H${480 + 10 * wave(t, 1)}C${470 + 12 * wave(t, 1)} 420 380 560 ${318 + 8 * wave(t, 1)} 640C360 760 350 880 330 950H290Z`} fill="#0a0e24" opacity={0.35} transform="translate(12 6)" /><path d={`M290 180H${480 + 10 * wave(t, 1)}C${470 + 12 * wave(t, 1)} 420 380 560 ${318 + 8 * wave(t, 1)} 640C360 760 350 880 330 950H290Z`} fill="#b8283a" />{N(3).map((i) => <path key={i} d={`M${330 + i * 46} 190C${330 + i * 44} 400 ${326 + i * 14} 540 308 640`} stroke="#8a1a2c" strokeWidth={9} fill="none" />)}<rect x={296} y={626} width={56} height={22} rx={8} fill="#e8b23f" /></g>)}
  <path d="M190 980V130H1730V980H1620V196H300V980Z" fill="#7a2f22" /><path d="M190 980V130H1730V980H1620V196H300V980Z" fill="none" stroke="#e8b23f" strokeWidth={9} /><path d={`M300 190H1620V250${N(11).map(() => 'q-60 64 -120 0').join('')}Z`} fill="#d23a4a" /><path d={`M1620 250${N(11).map(() => 'q-60 64 -120 0').join('')}`} stroke="#e8b23f" strokeWidth={9} fill="none" /><path d="M180 130Q960 -10 1740 130Z" fill="#8f3a28" stroke="#e8b23f" strokeWidth={9} /><circle cx={960} cy={92} r={27} fill="#e8b23f" />{N(8).map((i) => <circle key={i} cx={245} cy={250 + i * 94} r={12} fill={cm('#e8b23f', '#fffbe0', 0.5 + 0.5 * wave(t, 2, i / 8))} />)}{N(8).map((i) => <circle key={i} cx={1675} cy={250 + i * 94} r={12} fill={cm('#e8b23f', '#fffbe0', 0.5 + 0.5 * wave(t, 2, i / 8))} />)}<rect x={170} y={950} width={1580} height={44} rx={8} fill="#a8503a" />
</>;
};

export const Z0731PaperTheatre: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
