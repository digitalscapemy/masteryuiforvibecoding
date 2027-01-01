import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kura-kura menaiki bukit perlahan: kaki melangkah, rumput bergerak. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0806TortoisePace: React.FC = () => {
  const t = useT();
const gx = t * 2452, leg = (p: number) => 20 * wave(t, 10, p), lift = (p: number) => Math.max(0, 9 * wave(t, 10, p + 0.25)), nod = 5 * wave(t, 5);
const hill = (y: number, a: number, n: number, p: number, sp: number) => `M0 1080V${y}` + rep(49, (i) => `L${i * 40} ${(y + a * Math.sin(TAU * ((i * n) / 48 + p + t * sp))).toFixed(1)}`).join('') + 'V1080Z';
  return (
    <AbsoluteFill style={{background: '#9fd3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#7fc4c9 #dff0dd #fff0cc" /><RG id="c" s="#d98a52 #a85a30:0.6 #6b3418" cx={0.4} cy={0.3} r={0.85} /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={420} cy={250} r={110} fill="#fff6d8" opacity={0.9} />
{[0, 1, 2].map((i) => <path key={i} d="M0 0c-10 -30 30 -44 50 -24c20 -34 80 -30 88 4c30 -6 46 20 24 32H10Z" fill="#fff" opacity={0.9} transform={`translate(${md(i * 0.35 - t) * 2300 - 260} ${110 + i * 84}) scale(${1.9 - i * 0.3})`} />)}
<path d={hill(620, 60, 2, 0.1, 1)} fill="#8fc2b4" /><path d={hill(720, 46, 3, 0.5, 1)} fill="#6fab95" />
<g transform="rotate(-9 960 900)"><path d="M-200 880H2200V1400H-200Z" fill="#c97a4a" /><path d="M-200 880H2200V934H-200Z" fill="#6f9a48" /><path d="M-200 934q24 18 48 0t48 0t48 0" fill="#6f9a48" />{rep(52, (i) => <path key={i} d={`M${-200 + i * 48} 934q24 22 48 0z`} fill="#6f9a48" />)}{rep(46, (i) => { const x = md(i * 53.3 - gx, 2452) - 230; return <g key={i} transform={`translate(${x} 0)`}><ellipse cy={1000 + (i * 47) % 210} rx={14 + (i % 4) * 9} ry={8 + (i % 3) * 4} fill={i % 2 ? '#a85f36' : '#e09a68'} /></g>; })}
{rep(80, (i) => { const x = md(i * 30.65 - gx, 2452) - 230, h = 30 + (i * 17) % 34; return <path key={i} d={`M${x} 884q${-4 + 5 * wave(t, 2, i * 0.1)} ${-h * 0.6} ${-10 + 10 * wave(t, 2, i * 0.1)} ${-h}`} stroke={i % 3 ? '#5f8a3c' : '#93b85a'} strokeWidth={7} strokeLinecap="round" fill="none" />; })}{rep(7, (i) => { const x = md(i * 350.3 - gx, 2452) - 230; return <g key={i} transform={`translate(${x} 884) rotate(${4 * wave(t, 2, i * 0.2)})`}><path d="M0 0V-76" stroke="#5f8a3c" strokeWidth={7} />{rep(7, (q) => <ellipse key={q} cy={-15} rx={8} ry={15} transform={`translate(0 -84) rotate(${q * 51.4})`} fill={i % 2 ? '#fff' : '#ffc94a'} />)}<circle cy={-84} r={9} fill={i % 2 ? '#ffc94a' : '#c9602a'} /></g>; })}
<g transform="translate(1010 880)"><ellipse cy={6} rx={280} ry={20} fill="#2f4a22" opacity={0.3} />
{[[-150, 0.5], [120, 0]].map(([x, p], i) => <g key={i} transform={`translate(${x} ${-70 - lift(p)}) rotate(${leg(p)})`}><path d="M-34 -30C-40 20 -36 60 -40 74H32C34 50 40 10 34 -30Z" fill="#5f7f42" /></g>)}
<path d="M-250 -96C-290 -90 -320 -76 -336 -62C-310 -60 -270 -66 -240 -74Z" fill="#7a9f55" />
<g transform={`translate(0 ${3 * wave(t, 10)})`}><path d="M-270 -84C-270 -260 -130 -350 10 -346C150 -340 256 -240 256 -84C120 -52 -140 -52 -270 -84Z" fill="url(#c)" /><path d="M-286 -92C-140 -54 120 -54 272 -92L264 -62C120 -28 -140 -28 -276 -62Z" fill="#e9c58a" /><g fill="none" stroke="#f2cf96" strokeWidth={8} strokeLinejoin="round"><path d="M-60 -300L60 -304L104 -214L44 -136H-56L-104 -214ZM60 -304L120 -326M104 -214L214 -226M44 -136L70 -74M-56 -136L-80 -74M-104 -214L-236 -200M-60 -300L-120 -316" /></g><path d="M-40 -284L44 -286L74 -226" stroke="#ffe6b8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4} /></g>
{[[-190, 0], [180, 0.5]].map(([x, p], i) => <g key={i} transform={`translate(${x} ${-66 - lift(p)}) rotate(${leg(p)})`}><path d="M-38 -34C-46 20 -42 60 -48 76H40C40 50 46 8 38 -34Z" fill="#8fb565" />{[-30, -8, 14].map((q) => <path key={q} d={`M${q} 76a8 10 0 0 1 16 0z`} fill="#f2e6c0" />)}<path d="M-28 4q12 12 24 0M-4 26q12 12 24 0" stroke="#6b9046" strokeWidth={5} fill="none" /></g>)}
<g transform={`translate(${250 + 5 * wave(t, 5, 0.1)} -116) rotate(${nod})`}><path d="M-46 44C-10 24 10 -36 30 -76C50 -120 120 -130 150 -92C172 -58 150 -22 110 -16C80 -10 70 20 40 56C10 82 -34 78 -46 44Z" fill="#8fb565" /><path d="M-10 52C20 40 50 10 62 -16" stroke="#6b9046" strokeWidth={6} fill="none" opacity={0.7} /><circle cx={112} cy={-84} r={12} fill="#23291a" /><circle cx={116} cy={-88} r={4} fill="#fff" /><path d="M118 -44C132 -42 146 -48 152 -58" stroke="#4f6b30" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={92} cy={-54} r={11} fill="#f2a08a" opacity={0.7} /></g></g></g>
      </svg>
    </AbsoluteFill>
  );
};
