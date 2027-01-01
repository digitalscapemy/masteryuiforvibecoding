import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** radas kaca kapur menyuling sendiri | buih, wap, titis */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const Ck: React.FC<{d: string; c?: string; w?: number; f?: string}> = ({d, c = '#f3f1e6', w = 7, f = 'none'}) => <><path d={d} fill={f} fillOpacity={0.3} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} /><path d={d} fill="none" stroke={c} strokeWidth={w * 0.75} strokeDasharray="9 3 17 4 5 2 23 5" opacity={0.75} transform="translate(1.5 1)" /><path d={d} fill="none" stroke={c} strokeWidth={w * 0.4} strokeDasharray="2 7 4 5" transform="translate(-2.5 -2)" opacity={0.6} /></>;
const S0: React.FC = () => {
  const t = useT();
const dr = mod(t * 6), fl = (i: number) => wave(t, 7, i * 0.3) * 10;
return <>
  <Bg c={['#2c4a40', '#1d352e']} r={[960, 480, 1200]} />{R(3, 16, (r) => <ellipse cx={r() * W} cy={r() * H} rx={200 + r() * 260} ry={40 + r() * 60} fill="#dfeae0" opacity={0.035} transform={`rotate(${-12 + r() * 10} 960 540)`} />).map((e, i) => <g key={i}>{e}</g>)}
  <Ck d="M120 990H1800" w={9} /><Ck d="M330 985V330M250 985H420M330 470H440" c="#c9d3cf" />
  <Ck d="M486 985V905H574V985M500 905V880H560V905" c="#9fd0ef" />
  {['#ffb36b', '#ffe08a'].map((c, i) => <Ck key={i} c={c} f={c} d={`M${508 + i * 10} 876C${490 + i * 14 + fl(i)} 840 ${520 + fl(i + 1)} ${820 + i * 16} ${530 + fl(i + 2)} ${786 + i * 30}C${545 + fl(i)} ${820 + i * 14} ${570 - i * 14 + fl(i)} 840 ${552 - i * 10} 876Z`} />)}
  <Ck d={`M496 410V500A138 138 0 1 0 564 500V410`} /><Ck d="M484 408H576" /><Ck f="#f7a8c4" c="#f7a8c4" d={`M398 640Q440 ${632 + 8 * wave(t, 4)} 490 640T662 640A134 134 0 0 1 398 640Z`} />
  {N(9).map((i) => { const u = mod(t * 3 + i / 9 * 2.3), x = 450 + ((i * 53) % 160); return <circle key={i} cx={x + 6 * wave(t, 6, i / 9)} cy={750 - u * 106} r={6 + (i % 3) * 5} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(Math.PI * u)} />; })}
  <Ck d="M530 400V330Q530 300 560 306L1180 500Q1216 512 1216 548V600M560 392Q562 352 590 356L1160 536Q1180 542 1180 560V604" />
  <Ck c="#9fd0ef" d="M690 318L1080 440L1064 536L674 414Z" /><Ck c="#9fd0ef" d="M720 322L740 250M1030 536L1012 610" />
  {N(10).map((i) => { const u = mod(i / 10 + t); return <g key={i}><circle cx={690 + u * 380} cy={342 + u * 119} r={6} fill="#9fd0ef" opacity={Math.sin(Math.PI * u)} /><circle cx={1060 - u * 372} cy={516 - u * 117} r={6} fill="#9fd0ef" opacity={Math.sin(Math.PI * u)} /></g>; })}
  {N(6).map((i) => { const u = mod(t * 2 + i / 6); return <path key={i} d={`M${524 + Math.sin(i * 2) * 14} ${610 - u * 200}q12 -14 0 -28t0 -28`} fill="none" stroke="#f3f1e6" strokeWidth={5} strokeLinecap="round" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
  <Ck d="M1160 690V760L1052 950Q1040 985 1076 985H1320Q1356 985 1344 950L1236 760V690M1146 690H1250" />
  <Ck c="#ffe08a" f="#ffe08a" d={`M1094 880Q1140 ${874 + 7 * wave(t, 6)} 1198 880T1302 880L1338 956Q1340 978 1318 978H1078Q1056 978 1060 956Z`} />
  <path d={`M1198 ${612 + dr * dr * 256}c9 14 9 24 0 26c-9 -2 -9 -12 0 -26Z`} fill="#ffe08a" stroke="#fff" strokeWidth={3} />
  <ellipse cx={1198} cy={882} rx={10 + dr * 80} ry={3 + dr * 10} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - dr} />
  <Ck c="#b6e3b0" d="M1480 985V760M1560 985V700M1640 985V820M1440 985H1690" w={10} /><Ck c="#b6e3b0" d={sm([[1450, 720], [1510, 690 + 14 * wave(t, 1)], [1560, 640], [1620, 700 - 14 * wave(t, 1)], [1690, 650]])} />
  <Gr c="#ffffff" o={0.12} n={800} />
</>;
};

export const Z0620ChalkGlassware: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
