import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** tong susu Belanda melontar bola: tong berundur, asap dan bola melambung. */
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

export const N0867MilkChurnBoom: React.FC = () => {
  const t = useT();
const f = (i: number) => md(t * 2 + i / 2);
  return (
    <AbsoluteFill style={{background: '#bfe0ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8fc8e6 #dff1f4 #ffe6c9" /><LG id="c" s="#eef3f6 #aab7c0:0.35 #7c8a94:0.7 #c6d0d6" /><LG id="g" s="#dfeee0 #a9cba8" /></defs><rect {...R(W, H)} fill="url(#s)" />
{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0c-10 -30 30 -44 50 -24c20 -34 80 -30 88 4c30 -6 46 20 24 32H10Z" fill="#fff" transform={`translate(${md(i * 0.27 + t) * 2300 - 300} ${90 + (i * 83) % 190}) scale(${1.3 + (i % 2) * 0.5})`} />)}
<path d="M0 640H1920V760H0Z" fill="#9cc2a8" /><g transform="translate(1560 650)"><path d="M-54 0L-34 -210H34L54 0Z" fill="#8a4f3a" /><path d="M-40 -210H40L24 -262H-24Z" fill="#4a3a38" /><path d="M-70 -80H70V-66H-70Z" fill="#fff" /><g transform={`translate(0 -222) rotate(${t * 180 + 20})`}>{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M-4 0H4V-210H-4Z" fill="#4a3a38" /><path d="M4 -50H44V-206H4Z" fill="#f6efe0" stroke="#4a3a38" strokeWidth={4} />{rep(5, (q) => <path key={q} d={`M4 ${-80 - q * 28}H44`} stroke="#4a3a38" strokeWidth={3} />)}</g>)}<circle r={11} fill="#e0902f" /></g></g>
{rep(13, (i) => <g key={i} transform={`translate(${i * 110 - 20} 660)`}><path d="M0 0V-70" stroke="#6b5a50" strokeWidth={6} /><circle cy={-84} r={30} fill="#a8b8a0" /><circle cy={-92} r={22} fill="#fff" opacity={0.7} /></g>)}
<path d="M0 700C400 680 900 720 1920 690V1080H0Z" fill="url(#g)" /><path d="M0 700C400 680 900 720 1920 690V730C900 756 400 716 0 740Z" fill="#fff" opacity={0.7} /><path d="M1100 1080L1440 712H1520L1380 1080Z" fill="#9fd0e6" /><path d="M1170 1080L1462 712H1480L1230 1080Z" fill="#fff" opacity={0.55} />{rep(40, (i) => <path key={i} d={`M${(i * 97) % 1900} ${780 + (i * 61) % 280}l6 -22l8 22m6 0l8 -26l6 26`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} />)}
{[[470, 800, 0.8, 1], [760, 930, 1.15, 0]].map(([x, y, s, i]) => { const u = f(i), kick = Math.exp(-u * 9) * (u > 0 ? 1 : 0), B = u < 0.9 ? u / 0.9 : 1, T = B * 1.15, bx = 250 + 1120 * T, by = -210 - 760 * T + 830 * T * T; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Sh x={-20} y={40} rx={300} ry={34} o={0.35} c="#2a4a3a" />
<path d="M-190 40L-120 -90M-120 40L-170 -90M70 40L120 -130M140 40L80 -130" stroke="#8a5a34" strokeWidth={20} strokeLinecap="round" />
<g transform={`translate(${-60 * kick} ${10 * kick}) rotate(${-24 - 7 * kick} -20 -110)`}><path d="M-230 -200H110L150 -174H210V-60H150L110 -34H-230C-252 -60 -252 -174 -230 -200Z" fill="url(#c)" stroke="#5b6a74" strokeWidth={5} /><path d="M-170 -200V-34M70 -200V-34" stroke="#5b6a74" strokeWidth={9} /><path d="M206 -190H232V-44H206Z" fill="#8f9ca6" stroke="#5b6a74" strokeWidth={4} /><path d="M-90 -204C-90 -250 0 -250 0 -204" stroke="#5b6a74" strokeWidth={12} fill="none" /><circle cx={-238} cy={-117} r={12} fill="#5b6a74" /></g>
{rep(9, (q) => { const a = (q - 4) * 0.16 - 0.42, d = 70 + u * (230 + (q % 3) * 70); return <circle key={q} cx={190 + Math.cos(a) * d} cy={-200 + Math.sin(a) * d - u * 60} r={(22 + (q % 3) * 12) * (0.5 + u * 1.9)} fill={q % 2 ? '#fff' : '#e3e9ec'} opacity={0.95 * (1 - ss(0.15, 0.62, u))} />; })}{u < 0.05 && <path d="M180 -190L340 -330L300 -250L430 -280L320 -200L400 -150L270 -160Z" fill="#ffb52e" />}
{u < 0.9 && <g transform={`translate(${bx} ${by}) rotate(${u * 900})`}><circle r={52} fill={i ? '#f6c12e' : '#ef6a2e'} /><path d="M0 -52A52 52 0 0 1 0 52C26 30 26 -30 0 -52ZM-52 0A52 52 0 0 0 52 0C30 22 -30 22 -52 0Z" fill="#fff" opacity={0.85} /><circle r={52} fill="none" stroke="#3a2a22" strokeWidth={4} opacity={0.4} /></g>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
