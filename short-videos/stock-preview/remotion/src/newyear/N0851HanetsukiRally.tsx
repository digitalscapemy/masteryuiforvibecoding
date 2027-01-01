import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** kayu pemukul hagoita dan bola biji berbulu: bola berbulu dipukul berulang-alik. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0851HanetsukiRally: React.FC = () => {
  const t = useT();
const fx = 1120 - 320 * Math.cos(TAU * t), up = Math.abs(Math.sin(TAU * t)), y = 640 - 430 * up, d = Math.sin(TAU * t) > 0 ? 1 : -1;
const pad = (x: number, hit: number, f: number, c: string[]) => <g transform={`translate(${x} 870) rotate(${f * (-16 + 26 * hit)})`}><path d="M-13 130V300H13V130Z" fill="#c99a5f" /><path d="M-96 -170H96L62 130H-62Z" fill="#5a3418" transform="translate(8 8)" /><path d="M-96 -170H96L62 130H-62Z" fill={c[0]} stroke="#8a5a2c" strokeWidth={6} /><path d="M-78 -152H78L50 112H-50Z" fill={c[1]} /><circle cy={-50} r={52} fill={c[2]} /><g fill={c[3]}>{rep(5, (i) => <path key={i} d="M0 0C-16 -12 -18 -34 0 -44C18 -34 16 -12 0 0Z" transform={`translate(0 -50) rotate(${i * 72})`} />)}</g><circle cy={-50} r={9} fill="#f6d36a" /><path d="M-50 60q25 -20 50 0t50 0M-46 86q23 -18 46 0t46 0" stroke={c[3]} strokeWidth={6} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#dfe8ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#bcd3de #eaf0ee" /><LG id="g" s="#ffffff #d5e2ea" /></defs><rect {...R(W, H)} fill="url(#s)" />
<path d="M0 560H1920V800H0Z" fill="#9db3a8" /><path d="M0 560C120 500 200 540 300 500S520 520 640 480S900 530 1040 490S1300 530 1460 480S1780 540 1920 500V600H0Z" fill="#7d9a8a" />
<g transform="translate(60 0)"><path d="M60 480L330 360L600 480Z" fill="#4a5560" /><path d="M40 482L330 352L620 482L600 490L330 372L60 490Z" fill="#fff" /><rect x={110} y={480} width={440} height={260} fill="#efe4cf" /><path d="M110 480H550V496H110ZM110 600H550M180 480V740M260 480V740M400 480V740M480 480V740" stroke="#6b4a30" strokeWidth={12} fill="none" /><rect x={266} y={510} width={128} height={230} fill="#ffe9b0" /><path d="M298 510V740M330 510V740M362 510V740M266 570H394M266 630H394M266 690H394" stroke="#8a6a48" strokeWidth={4} /></g>
<g transform="translate(1660 740)"><path d="M-20 0C-30 -120 10 -180 -30 -300L6 -310C40 -190 10 -120 30 0Z" fill="#6b4a38" />{[[-110, -300, 130], [60, -360, 150], [-10, -430, 120], [140, -250, 110]].map(([x, y2, r], i) => <g key={i} transform={`translate(${x} ${y2}) rotate(${2 * wave(t, 1, i * 0.2)})`}><ellipse rx={r} ry={r * 0.42} fill="#2f5d48" /><path d={`M${-r} 0C${-r * 0.6} ${-r * 0.7} ${r * 0.6} ${-r * 0.7} ${r} 0C${r * 0.4} ${-r * 0.24} ${-r * 0.4} ${-r * 0.24} ${-r} 0Z`} fill="#fff" /></g>)}</g>
<path d="M0 740C300 700 700 760 1100 730S1700 700 1920 740V1080H0Z" fill="url(#g)" />{rep(9, (i) => <path key={i} d={`M${i * 230 - 40} ${800 + (i % 3) * 70}q70 -16 150 0`} stroke="#c3d5e0" strokeWidth={6} fill="none" strokeLinecap="round" />)}
<Sh x={fx} y={1040} rx={60 - 30 * up} ry={12} o={0.3} />
{pad(700, pulse(t, 0, 0.05), 1, ['#e8c48a', '#c9342f', '#fff4df', '#e2739a'])}{pad(1540, pulse(t, 0.5, 0.05), -1, ['#e8c48a', '#1f6a5a', '#fff4df', '#e0902f'])}
{rep(7, (i) => { const q = t - i * 0.012, X = 1120 - 320 * Math.cos(TAU * q), Y = 640 - 430 * Math.abs(Math.sin(TAU * q)); return i > 0 && <circle key={i} cx={X} cy={Y} r={11 - i} fill="#fff" opacity={0.5 - i * 0.06} />; })}
<g transform={`translate(${fx} ${y}) rotate(${d * (1 - up) * 62 + d * 20 * Math.cos(TAU * t * 2)})`}>{rep(5, (i) => <path key={i} d="M0 0C-18 -44 -16 -92 0 -118C16 -92 18 -44 0 0Z" transform={`translate(0 -14) rotate(${(i - 2) * 26 + 3 * wave(t, 8, i * 0.2)})`} fill={['#e2433c', '#fff', '#f2b632', '#fff', '#2f8f7a'][i]} stroke="#7a3a2a" strokeOpacity={0.3} strokeWidth={3} />)}<circle r={23} fill="#2a1d18" /><circle cx={-7} cy={-8} r={6} fill="#8a7468" /></g>
{rnd(5, 80, 4).map((s, i) => { const k = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 24 * wave(t, 1, s[3])} cy={-20 + k * 1120} r={3 + s[2] * 5} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
