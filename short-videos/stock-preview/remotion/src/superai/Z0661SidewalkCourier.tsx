import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** robot penghantar kecil di bawah hujan | roda, hujan */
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
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
const Vg: React.FC<{c?: string; o?: number}> = ({c = '#000000', o = 0.45}) => <><defs><radialGradient id="vgn" cx={0.5} cy={0.5} r={0.75}><stop offset={0.55} stopColor={c} stopOpacity={0} /><stop offset={1} stopColor={c} /></radialGradient></defs><rect width={W} height={H} fill="url(#vgn)" opacity={o} /></>;

const DR = R(4, 150, (r) => [r() * 2200 - 100, r(), 0.5 + r() * 0.9, r()]), BK = R(8, 26, (r) => [r() * 1920, 120 + r() * 480, 30 + r() * 70, r()]);
const S0: React.FC = () => {
  const t = useT();
const b = 3 * wave(t, 8), off = 1920 * 2 * t;
return <>
  <Bg c={['#123a4a', '#1f5a66', '#2d6f74']} />{BK.map((q, i) => <circle key={i} cx={mod(q[0] - 2040 * t, 2040) - 60} cy={q[1]} r={q[2]} fill={['#ffb45e', '#ff6a5a', '#8fe8dc', '#ffe3a1'][i % 4]} opacity={0.2 + 0.1 * wave(t, 2, q[3])} />)}
  {N(8).map((i) => { const x = mod(i * 300 - 2400 * t, 2400) - 300; return <rect key={i} x={x} y={200 + (i * 97) % 180} width={210} height={600} fill="#0e2f3d" opacity={0.65} />; })}
  <rect y={770} width={W} height={320} fill="#1b4450" /><rect y={770} width={W} height={18} fill="#4f8a90" />{N(9).map((i) => { const x = i * 320 - mod(off, 320); return <path key={i} d={`M${x + 100} 788L${x - 60} 1090`} stroke="#123642" strokeWidth={6} />; })}<path d="M0 890H1920" stroke="#123642" strokeWidth={6} />
  {N(14).map((i) => { const u = mod(t * 6 + i * 0.37), x = mod(i * 211 - 2000 * 2 * t, 2000) - 40; return <ellipse key={i} cx={x} cy={830 + (i * 71) % 230} rx={10 + 46 * u} ry={3 + 10 * u} fill="none" stroke="#9fe0e0" strokeWidth={4} opacity={0.7 * (1 - u)} />; })}
  <g transform={`translate(1240 ${648 + b})`}>
    <g opacity={0.25} transform="translate(0 590) scale(1 -0.7)"><rect x={-230} y={-150} width={470} height={330} rx={90} fill="#f2f7f7" /></g><Sd x={0} y={290 - b} rx={360} ry={38} o={0.75} /><path d="M250 60L760 250L740 330L250 130Z" fill="#fff0b8" opacity={0.22} />
    <path d={`M-170 -150V-420`} stroke="#c9dcdc" strokeWidth={9} strokeLinecap="round" /><path d={`M-170 -416Q${-120} ${-430 + 14 * wave(t, 6)} ${-70} ${-400 + 10 * wave(t, 6, 0.2)}T-20 ${-384 + 12 * wave(t, 6, 0.35)}L-170 -330Z`} fill="#ff5d4f" />
    <defs><linearGradient id="bd" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#ffffff" /><stop offset={0.6} stopColor="#dfeaea" /><stop offset={1} stopColor="#93adb0" /></linearGradient></defs>
    <rect x={-230} y={-150} width={480} height={340} rx={92} fill="url(#bd)" /><path d="M-230 -50V-58Q-230 -150 -138 -150H158Q250 -150 250 -58V-50Z" fill="#ff5d4f" /><path d="M-190 -96Q-180 -128 -140 -130H60" stroke="#ffb3a6" strokeWidth={13} strokeLinecap="round" fill="none" /><rect x={-230} y={-58} width={480} height={12} fill="#b93a30" />
    <rect x={40} y={-26} width={196} height={130} rx={46} fill="#16323c" />{[90, 178].map((x, i) => <g key={i}><Gl x={x} y={38} r={60} c="#7ffcf0" /><ellipse cx={x} cy={38} rx={19} ry={27 * (1 - 0.95 * pulse(t * 2, 0.4, 0.025))} fill="#c9fffa" /></g>)}<Gl x={252} y={136} r={100} c="#fff0b8" /><circle cx={240} cy={136} r={17} fill="#fff" />{N(3).map((i) => <rect key={i} x={-180 + i * 56} y={40} width={36} height={12} rx={6} fill="#9db6b8" />)}<circle cx={-170} cy={100} r={12} fill={cm('#7a2a24', '#ff8a7a', pulse(t * 6, 0.5, 0.2))} />
    {[-150, 10, 170].map((x, i) => <g key={i} transform={`translate(${x} ${218 - b})`}><circle r={70} fill="#16323c" /><g transform={`rotate(${360 * 9 * t})`}><circle r={40} fill="#cfdede" />{N(5).map((j) => <circle key={j} cx={0} cy={-25} r={8} fill="#16323c" transform={`rotate(${j * 72})`} />)}<circle r={9} fill="#ff5d4f" /></g></g>)}
  </g>
  <path d={DR.map((d) => { const u = mod(d[1] + t * Math.round(12 * d[2])), y = u * 1200 - 60; return `M${(d[0] - u * 120).toFixed(0)} ${y.toFixed(0)}l${(-7 * d[2]).toFixed(1)} ${(64 * d[2]).toFixed(1)}`; }).join('')} stroke="#c9f2f2" strokeWidth={3} strokeLinecap="round" opacity={0.45} /><Vg o={0.45} c="#04161e" />
</>;
};

export const Z0661SidewalkCourier: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
