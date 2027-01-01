import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** pokok cahaya menjalar ikut kekisi | tumbuh, mekar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const VP = (() => { const o: number[][][] = []; for (let v = 0; v < 3; v++) { const p: number[][] = []; for (let i = 0; i <= 120; i++) { const u = i / 120; p.push([1080 + v * 190 + 84 * Math.sin(u * 9.5 + v * 2.1) * (1 - 0.15 * u), 1000 - u * (820 - (v === 1 ? 0 : 90))]); } o.push(p); } return o; })();
const S0: React.FC = () => {
  const t = (useT() + 0.6) % 1;
const g = ss(0.02, 0.6, t), fd = 1 - ss(0.86, 0.99, t), GD = '#d9a93f', DK = '#0f3a34';
return <>
  <Bg c={['#134a42', '#0f3a34', '#0a2622']} /><Gl x={1270} y={520} r={640} c="#ffe08a" o={0.22 * (0.4 + 0.6 * g * fd)} />{N(20).map((i) => <path key={i} d={`M${i * 100 - 40} 0Q${i * 100 + 10} 540 ${i * 100 - 40} 1080`} stroke="#17544b" strokeWidth={4} fill="none" />)}
  <path d="M960 1040V420C960 190 1090 70 1270 70S1580 190 1580 420V1040Z" fill="#0c302b" /><defs><clipPath id="tr"><path d="M968 1040V420C968 196 1096 78 1270 78S1572 196 1572 420V1040Z" /></clipPath></defs><g clipPath="url(#tr)" stroke={GD} strokeWidth={9} fill="none" opacity={0.85}>{N(5).map((i) => <path key={i} d={`M${1030 + i * 120} 1060V70`} />)}{N(8).map((i) => <path key={i} d={`M950 ${1000 - i * 126}Q1270 ${930 - i * 126} 1590 ${1000 - i * 126}`} />)}</g>
  <path d="M960 1040V420C960 190 1090 70 1270 70S1580 190 1580 420V1040" fill="none" stroke={GD} strokeWidth={24} /><path d="M960 1040V420C960 190 1090 70 1270 70S1580 190 1580 420V1040" fill="none" stroke="#fff0b8" strokeWidth={6} />{[-1, 1].map((s) => <g key={s} transform={`translate(1270 0) scale(${s} 1)`} fill="none" stroke={GD} strokeWidth={13} strokeLinecap="round"><path d="M330 1030C460 1000 480 860 400 820C340 800 330 880 380 890M330 760C430 700 440 590 380 560C340 545 330 600 364 610M322 400C420 330 400 220 340 220C300 224 306 276 338 270" /><circle cx={420} cy={770} r={13} fill="#fff0b8" /><circle cx={400} cy={510} r={11} fill="#fff0b8" /></g>)}<path d="M1230 66Q1270 -20 1310 66Q1270 96 1230 66Z" fill={GD} /><circle cx={1270} cy={50} r={11} fill="#fff0b8" /><rect x={930} y={1024} width={680} height={40} rx={10} fill={GD} />
  <g opacity={fd}>{VP.map((p, v) => { const nf = g * 120, n = Math.floor(nf + 0.5), q = p.slice(0, Math.max(2, n + 1)).filter((_, i, a) => i % 5 === 0 || i === a.length - 1), e = p[n]; return <g key={v}><path d={sm(q)} stroke="#d8ff9a" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.13} /><path d={sm(q)} stroke="#2f8f4f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={sm(q)} stroke="#c9f58a" strokeWidth={6} fill="none" strokeLinecap="round" />
    {N(14).map((i) => { const m = 8 + i * 8, h = ss(0, 12, nf - m), P = p[m], Q = p[Math.min(120, m + 2)], a = Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180 / Math.PI, s = i % 2 ? 1 : -1; return h > 0 ? <g key={i} transform={`translate(${P[0]} ${P[1]}) rotate(${a + s * 58 + 3 * wave(t, 2, i * 0.1)}) scale(${h})`}><path d="M0 0C14 -26 56 -32 78 0C56 26 14 26 0 0Z" fill={i % 3 ? '#4fb868' : '#7fd07a'} /><path d="M6 0Q40 -6 68 0" stroke="#e6ffb8" strokeWidth={4} fill="none" /></g> : null; })}
    {N(4).map((i) => { const m = 24 + i * 27 + v * 5, h = ss(0, 26, nf - Math.min(94, m)), P = p[Math.min(120, m)], s = (i + v) % 2 ? 1 : -1, X = P[0] + s * 46, Y = P[1] - 26; return h > 0 ? <g key={i}><path d={`M${P[0]} ${P[1]}Q${P[0] + s * 20} ${P[1] - 24} ${X} ${Y}`} stroke="#2f8f4f" strokeWidth={8} fill="none" /><Gl x={X} y={Y} r={110 * h} c="#ffe9a0" o={0.7} /><g transform={`translate(${X} ${Y}) rotate(${20 * wave(t, 1, i * 0.2)}) scale(${h * 0.95})`}>{N(6).map((j) => <path key={j} d="M0 0C-26 -20 -24 -52 0 -64C24 -52 26 -20 0 0Z" fill={j % 2 ? '#fff6d8' : '#ffd98a'} stroke={GD} strokeWidth={3} transform={`rotate(${j * 60})`} />)}<circle r={13} fill="#e8803a" /></g></g> : null; })}<Gl x={e[0]} y={e[1]} r={70} c="#f2ffb8" o={ss(0, 0.05, g) * ss(0, 0.12, 1 - g)} /></g>; })}</g>
  {N(14).map((i) => { const u = mod(t * 2 + i / 14); return <circle key={i} cx={1000 + (i * 173) % 540 + 24 * Math.sin(u * 7 + i)} cy={980 - u * 840} r={4 + (i % 3) * 2} fill="#fff3b8" opacity={0.8 * Math.sin(Math.PI * u)} />; })}
</>;
};

export const Z0778TrellisLight: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
