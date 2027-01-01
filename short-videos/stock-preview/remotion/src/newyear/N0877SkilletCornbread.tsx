import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kuali besi roti jagung dan kacang mata hitam: wap, mentega mencair. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const P = rnd(61, 90, 5);

export const N0877SkilletCornbread: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#6b3a20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="c" s="#ffe07a #f2b53a:0.7 #c97f1c" /><RG id="i" s="#3c3f44 #1d1f22:0.85 #0c0d0f" /><RG id="e" s="#8fae5a #3f6a2a" /><LG id="b" s="#fff9c8 #ffe06a" /></defs><rect {...R(W, H)} fill="#7a4526" />{rep(7, (i) => <g key={i}><rect y={i * 156} width={W} height={150} fill={i % 2 ? '#84502e' : '#764225'} /><path d={`M0 ${i * 156 + 44}q480 ${20 - i * 6} 960 0t960 0M0 ${i * 156 + 110}q480 ${-14 + i * 5} 960 0t960 0`} stroke="#5b3018" strokeWidth={4} fill="none" opacity={0.6} /></g>)}
<path d="M0 0H480L300 1080H0Z" fill="#c9302a" opacity={0.95} />{rep(12, (i) => <path key={i} d={`M0 ${i * 92}H${480 - i * 15}V${i * 92 + 40}H0Z`} fill="#fff" opacity={0.3} />)}{rep(5, (i) => <path key={i} d={`M${40 + i * 92} 0H${80 + i * 92}L${80 + i * 92 - 180} 1080H${40 + i * 92 - 180}Z`} fill="#fff" opacity={0.3} />)}
<Sh x={640} y={590} rx={520} ry={480} o={0.7} /><path d="M900 300L1180 90C1220 64 1270 110 1240 150L1000 400Z" fill="#17191c" /><path d="M1196 104C1220 90 1244 116 1228 138" stroke="#4b4f55" strokeWidth={13} fill="none" /><circle cx={620} cy={550} r={430} fill="#0c0d0f" /><circle cx={620} cy={544} r={424} fill="url(#i)" /><circle cx={620} cy={550} r={372} fill="#8f5416" /><circle cx={620} cy={546} r={366} fill="url(#c)" />
{P.map((s, i) => { const r = Math.sqrt(s[0]) * 340, a = s[1] * TAU; return <ellipse key={i} cx={620 + Math.cos(a) * r} cy={546 + Math.sin(a) * r} rx={6 + s[2] * 13} ry={4 + s[3] * 8} fill={i % 3 ? '#d98f22' : '#ffe9a0'} opacity={0.5} transform={`rotate(${s[4] * 180} ${620 + Math.cos(a) * r} ${546 + Math.sin(a) * r})`} />; })}<g stroke="#a8651a" strokeWidth={8} opacity={0.75}><path d="M620 182V910M256 546H984M364 290L876 802M876 290L364 802" /></g>
<g transform={`translate(${620 + 60 * ss(0, 1, (1 - Math.cos(TAU * t)) / 2)} ${500 + 30 * wave(t, 1, 0.1)})`}><ellipse rx={130 + 34 * (0.5 - 0.5 * Math.cos(TAU * t))} ry={74 + 22 * (0.5 - 0.5 * Math.cos(TAU * t))} cy={26} fill="#fff0a0" opacity={0.75} /><g transform={`rotate(${-8 + 5 * wave(t, 1)})`}><path d="M-70 -34L40 -50L84 -18V22L-26 42L-70 8Z" fill="#e0b23a" /><path d="M-70 -34L40 -50L84 -18L-26 -2Z" fill="url(#b)" /><path d="M-26 -2L84 -18V22L-26 42Z" fill="#f6d35a" /></g></g>
<Sh x={1450} y={430} rx={260} ry={240} o={0.6} /><circle cx={1440} cy={400} r={226} fill="#e9dcc4" /><circle cx={1440} cy={398} r={200} fill="#8a5a3a" />{rep(100, (i) => { const d = Math.sqrt(i / 100) * 180, a = i * 2.4 + 0.06 * wave(t, 1, i * 0.01), x = 1440 + Math.cos(a) * d, y = 398 + Math.sin(a) * d; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 67})`}><ellipse rx={20} ry={14.5} fill={i % 2 ? '#f2e2bf' : '#e6d1a4'} stroke="#a8865a" strokeWidth={2} /><ellipse cy={-4} rx={8} ry={6} fill="#1b1414" /><ellipse cy={-4} rx={3.4} ry={2} fill="#f2e2bf" /></g>; })}
<Sh x={1450} y={860} rx={270} ry={210} o={0.6} /><ellipse cx={1440} cy={830} rx={250} ry={200} fill="#dfe7e6" /><ellipse cx={1440} cy={826} rx={222} ry={172} fill="#c3d0cd" />{rep(17, (i) => { const a = i * 2.4, d = 30 + Math.sqrt(i) * 32; return <g key={i} transform={`translate(${1440 + Math.cos(a) * d * 1.1} ${826 + Math.sin(a) * d * 0.8}) rotate(${i * 80 + 4 * wave(t, 1, i * 0.1)})`}><path d="M0 64C-60 50 -84 0 -50 -36C-60 -70 -10 -84 4 -58C30 -84 72 -60 56 -28C86 0 60 52 0 64Z" fill={i % 2 ? '#3f7a34' : '#2f6328'} stroke="#1f4a1c" strokeWidth={3} /><path d="M2 60V-44M2 10L-34 -18M2 20L36 -8" stroke="#a9c97a" strokeWidth={5} fill="none" /></g>; })}
{rep(6, (i) => { const k = md(t + i / 6), x = 440 + i * 76; return <path key={i} d={`M${x} ${560 - k * 440}C${x + 50 * wave(t, 1, i * 0.2)} ${500 - k * 440} ${x - 56} ${440 - k * 440} ${x + 30 * wave(t, 1, i * 0.31)} ${360 - k * 440}`} stroke="#fff" strokeWidth={28} fill="none" strokeLinecap="round" opacity={0.17 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
