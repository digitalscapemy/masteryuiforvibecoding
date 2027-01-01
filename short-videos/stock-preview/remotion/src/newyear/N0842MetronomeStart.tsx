import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** metronom kayu mula berayun: bandul berayun, lengkung bunyi. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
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

export const N0842MetronomeStart: React.FC = () => {
  const t = useT();
const a = 24 * Math.sin(TAU * t * 5), sd = Math.cos(TAU * t * 5);
  return (
    <AbsoluteFill style={{background: '#20234a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#2b2f66 #1a1c40:0.6 #121330" a={60} /><LG id="w" s="#8a4a34 #5f2c20:0.5 #3a1812" a={0} /><LG id="w2" s="#a86044 #6b3424" a={90} /><LG id="v" s="#f4f6ff #aab2d0:0.4 #6a7296:0.6 #e6eaf8" a={0} /><LG id="n" s="#101128 #262a58" a={90} /></defs><rect {...R(W, H)} fill="url(#b)" />
{[0, 1, 2, 3].map((i) => { const k = md(t * 5 + i / 4); return <g key={i} fill="none" stroke="#aab4ff" strokeWidth={5 * (1 - k) + 1} opacity={0.4 * (1 - k) * ss(0, 0.1, k)}><path d={`M${560 - 260 - k * 300} ${330 - k * 90}Q${560 - 360 - k * 340} 560 ${560 - 260 - k * 300} ${790 + k * 90}M${560 + 260 + k * 300} ${330 - k * 90}Q${560 + 360 + k * 340} 560 ${560 + 260 + k * 300} ${790 + k * 90}`} /></g>; })}
<path d="M0 940H1920V1080H0Z" fill="#171838" /><path d="M0 940H1920V950H0Z" fill="#3b4080" /><Sh x={570} y={956} rx={400} ry={34} o={0.9} />
<path d="M470 130H650L830 890H290Z" fill="url(#w)" /><path d="M470 130H650L664 190H456Z" fill="#a86044" /><path d="M448 130C470 84 510 70 560 70S650 84 672 130Z" fill="url(#w2)" /><circle cx={560} cy={58} r={22} fill="url(#v)" /><path d="M482 220H638L748 800H372Z" fill="url(#n)" stroke="url(#v)" strokeWidth={8} /><path d="M548 236H572V780H548Z" fill="#e6eaf8" opacity={0.92} />{rep(20, (i) => <path key={i} d={`M${i % 4 ? 536 : 522} ${250 + i * 26}H${i % 4 ? 584 : 598}`} stroke={i % 4 ? '#8a92b8' : '#e6eaf8'} strokeWidth={i % 4 ? 4 : 7} />)}{rep(6, (i) => <path key={i} d={`M${330 + i * 6} ${860 - i * 120}C${350 + i * 9} ${820 - i * 116} ${348 + i * 9} ${790 - i * 112} ${366 + i * 10} ${760 - i * 108}`} stroke="#2a100c" strokeWidth={5} fill="none" opacity={0.5} />)}
<path d="M270 890H850L870 950H250Z" fill="url(#w2)" /><path d="M276 896H844" stroke="#d99a7a" strokeWidth={6} opacity={0.6} /><circle cx={320} cy={960} r={17} fill="#2a100c" /><circle cx={800} cy={960} r={17} fill="#2a100c" />
<path d={`M560 800L${560 - 300 * Math.sin(24 * Math.PI / 180) * 1.95} 260A640 640 0 0 1 ${560 + 300 * Math.sin(24 * Math.PI / 180) * 1.95} 260Z`} fill="#aab4ff" opacity={0.05} />
{[3, 2, 1].map((i) => <g key={i} transform={`rotate(${24 * Math.sin(TAU * (t * 5 - i * 0.022))} 560 800)`} opacity={0.15 / i * Math.abs(sd) * 2}><path d="M553 800V210H567V800Z" fill="#e6eaf8" /><path d="M516 360H604L590 444H530Z" fill="#e6eaf8" /></g>)}
<g transform={`rotate(${a} 560 800)`}><path d="M553 800V200H567V800Z" fill="url(#v)" /><path d="M514 360H606L590 446H530Z" fill="url(#v)" stroke="#565e86" strokeWidth={4} /><path d="M530 384H590" stroke="#565e86" strokeWidth={5} /><circle cx={560} cy={403} r={11} fill="#3b4080" /></g><circle cx={560} cy={800} r={30} fill="url(#v)" /><circle cx={560} cy={800} r={13} fill="#3b4080" /><path d="M486 806H634L640 842H480Z" fill="url(#v)" />
<g transform="translate(800 690)"><rect x={-20} y={-11} width={80} height={22} rx={10} fill="url(#v)" /><g transform={`rotate(${md(t) * 360} 70 0)`}><path d="M52 -50C40 -60 40 -14 70 0C100 14 100 60 88 50C70 46 60 20 70 0C80 -20 70 -46 52 -50Z" fill="url(#v)" stroke="#565e86" strokeWidth={4} /></g></g>
<g transform="translate(1130 866)">{rep(8, (i) => { const on = Math.floor(md(t) * 8 + 0.001) === i; return <g key={i} transform={`translate(${i * 88} 0)`}><circle r={17} fill="#2b2f66" stroke="#565ea0" strokeWidth={4} /><circle r={17 * (0.5 + 0.5 * pulse(t, i / 8 + 0.0625, 0.07))} fill={i % 4 ? '#aab4ff' : '#fff'} opacity={on ? 1 : pulse(t, i / 8 + 0.0625, 0.07)} /></g>; })}</g>
{rep(22, (i) => <circle key={i} cx={980 + (i * 173) % 900} cy={90 + (i * 131) % 660} r={2 + (i % 3)} fill="#dfe4ff" opacity={0.12 + 0.5 * pulse(t, i * 0.137, 0.1)} />)}
      </svg>
    </AbsoluteFill>
  );
};
