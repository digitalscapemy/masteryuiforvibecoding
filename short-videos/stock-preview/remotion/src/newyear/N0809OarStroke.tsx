import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** perahu dayung mendayung sendiri: dayung mengayuh, riak bulat. */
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
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0809OarStroke: React.FC = () => {
  const t = useT();
const q = md(t * 4), a = 38 * Math.cos(TAU * q), dipIn = ss(0.02, 0.12, q) * (1 - ss(0.46, 0.56, q)), sf = 14 * Math.sin(TAU * q);
  return (
    <AbsoluteFill style={{background: '#0f4a52'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="w" s="#1f7f86 #0f5660:0.6 #0a3a44" cx={960} cy={540} r={1200} u /><LG id="h" s="#a8632f #7a4320" a={0} /><LG id="r" s="#f05a42 #c9382a" /></defs><rect {...R(W, H)} fill="url(#w)" />
{rep(46, (i) => { const y = md(i * 0.137 + t) * 1240 - 80, x = (i * 353) % 1920; return <path key={i} d={`M${x} ${y}q${40 + (i % 4) * 20} ${-12 - (i % 3) * 5} ${90 + (i % 5) * 30} 0`} stroke="#6fc4c4" strokeWidth={3 + (i % 3)} fill="none" strokeLinecap="round" opacity={0.3} />; })}
{rep(7, (i) => { const y = md(i * 0.147 + t, 1) * 1400 - 160, x = i % 2 ? 130 + (i * 97) % 380 : 1440 + (i * 71) % 400; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + 6 * wave(t, 1, i * 0.2)})`}>{rep(3, (k) => <path key={k} d="M0 0L-16 -72A74 74 0 1 0 16 -72Z" transform={`translate(${k * 96 - 90} ${(k % 2) * 84}) rotate(${k * 120}) scale(${0.66 + k * 0.14})`} fill={k % 2 ? '#3f9a6a' : '#2f8058'} />)}{i % 3 === 0 && rep(8, (k) => <ellipse key={`f${k}`} cy={-22} rx={11} ry={24} transform={`translate(80 -40) rotate(${k * 45})`} fill={k % 2 ? '#fff' : '#ffc9d6'} />)}{i % 3 === 0 && <circle cx={80} cy={-40} r={11} fill="#ffd24a" />}</g>; })}
<g opacity={0.5}>{rep(9, (i) => { const k = md(i / 9 + t * 2); return <path key={i} d={`M${960 - 60 - k * 250} ${700 + k * 480}Q960 ${640 + k * 470} ${960 + 60 + k * 250} ${700 + k * 480}`} stroke="#bff0ea" strokeWidth={8 * (1 - k) + 1} fill="none" opacity={1 - k} />; })}</g>
{[-1, 1].map((s) => rep(4, (i) => { const age = (q + i - 0.5) / 4, e = age > 0 && age < 1 ? 1 : 0; return <g key={`${s}${i}`} opacity={e * (1 - age)}>{[0, 1, 2].map((r) => <ellipse key={r} cx={960 + s * 400} cy={600 + age * 620} rx={(20 + age * 150) * (1 - r * 0.28)} ry={(14 + age * 104) * (1 - r * 0.28)} fill="none" stroke="#d6fff6" strokeWidth={6 * (1 - age) + 1} />)}</g>; }))}
<g transform={`translate(0 ${sf})`}><path d="M960 180C1090 300 1100 620 1030 880H890C820 620 830 300 960 180Z" fill="#06262e" opacity={0.45} transform="translate(26 34)" />
{[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * 96} 560) scale(${s} 1) rotate(${a})`}><path d="M-60 -7H290V7H-60Z" fill="#06262e" opacity={0.35 * (1 - dipIn)} transform="translate(22 34)" /><path d="M-70 -8H270V8H-70Z" fill="#e0b070" /><path d="M260 -12C300 -34 380 -34 392 -20V20C380 34 300 34 260 12Z" fill={dipIn > 0.5 ? '#4f9a98' : '#f2c98a'} opacity={1 - dipIn * 0.35} /><path d="M264 0H386" stroke="#a8743a" strokeWidth={4} opacity={1 - dipIn * 0.7} /></g>)}
<path d="M960 180C1086 300 1096 620 1030 870H890C824 620 834 300 960 180Z" fill="url(#r)" /><path d="M960 214C1062 320 1072 610 1012 850H908C848 610 858 320 960 214Z" fill="url(#h)" />{rep(9, (i) => <path key={i} d={`M${900 - 20 + Math.abs(i - 4) * 3} ${360 + i * 54}H${1040 - Math.abs(i - 4) * 3}`} stroke="#5b2f14" strokeWidth={6} opacity={0.6} />)}<path d="M960 214V850" stroke="#5b2f14" strokeWidth={6} opacity={0.5} />
{[[420, 150], [556, 190], [730, 180]].map(([y, w]) => <g key={y}><rect x={960 - w / 2} y={y + 6} width={w} height={52} rx={6} fill="#3f1f0c" opacity={0.5} /><rect x={960 - w / 2} y={y} width={w} height={50} rx={6} fill="#e8bd84" /><path d={`M${960 - w / 2} ${y + 17}h${w}M${960 - w / 2} ${y + 33}h${w}`} stroke="#b9854a" strokeWidth={3} /></g>)}{[-1, 1].map((s) => <circle key={s} cx={960 + s * 98} cy={560} r={12} fill="#cfd6da" stroke="#6b757c" strokeWidth={4} />)}<path d="M960 180C1000 218 1024 270 1036 320" stroke="#ff9a82" strokeWidth={8} fill="none" opacity={0.8} /><g transform="translate(960 790)"><path d="M-44 -20C-50 -34 50 -34 44 -20L50 24H-50Z" fill="#ffd24a" /><path d="M-30 -24C-30 -50 30 -50 30 -24" stroke="#c9952a" strokeWidth={7} fill="none" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
