import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** tikar yoga terbuka dengan blok dan tumbuhan: tikar bergolek buka dan gulung. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0831YogaMatUnroll: React.FC = () => {
  const t = useT();
const u = env(t + 0.5, 0.04, 0.34, 0.56, 0.34), L = 150 + 1010 * u, rr = 104 - 62 * u, br = wave(t, 2);
const N = (r: number) => `-${r}px -${r}px ${r * 2}px #ffffff, ${r}px ${r}px ${r * 2}px #b9c4b6`;
  return (
    <AbsoluteFill style={{background: '#dfe6dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#e8eee4 #d3dccf" a={45} /><LG id="m" s="#f6c3a6 #eda583" /><LG id="r" s="#c9805f #f6c3a6:0.3 #ffdcc6:0.48 #eda583:0.7 #b96f50" /><LG id="s" s="#8f9c8a@0 #8f9c8a@0.5" a={0} /></defs><rect {...R(W, H)} fill="url(#b)" />
{[520, 400, 290].map((r, i) => <g key={i}><circle cx={1490} cy={330} r={r * 0.72 + 9 * wave(t, 1, -i * 0.12)} fill="#dfe6dc" /><circle cx={1482} cy={322} r={r * 0.72 + 9 * wave(t, 1, -i * 0.12)} fill="none" stroke="#fff" strokeWidth={10} opacity={0.75} /><circle cx={1498} cy={338} r={r * 0.72 + 9 * wave(t, 1, -i * 0.12)} fill="none" stroke="#b3bfb0" strokeWidth={10} opacity={0.5} /></g>)}<circle cx={1490} cy={330} r={120 + 12 * br} fill="#f6c3a6" /><circle cx={1462} cy={296} r={52} fill="#ffdcc6" opacity={0.7} />
<g transform="translate(300 520)"><path d="M0 0H1180L1320 340H-140Z" fill="#aab6a6" opacity={0.3} transform="translate(26 34)" />
<g transform="skewX(-22) translate(20 0)"><rect x={0} y={0} width={L} height={330} rx={20} fill="#a9b5a4" opacity={0.5} transform="translate(22 26)" /><rect x={0} y={0} width={L} height={330} rx={20} fill="url(#m)" /><rect x={0} y={312} width={L} height={18} rx={9} fill="#c9805f" />{rep(Math.floor(L / 46), (i) => <path key={i} d={`M${24 + i * 46} 22V300`} stroke="#fff" strokeWidth={3} opacity={0.2} strokeDasharray="7 13" />)}<g fill="none" stroke="#fff3ea" strokeWidth={8} opacity={0.9}>{L > 700 && <g opacity={ss(700, 860, L)} transform="translate(520 165)"><circle r={104} />{rep(8, (i) => <path key={i} d="M0 0C-34 -34 -28 -76 0 -100C28 -76 34 -34 0 0" transform={`rotate(${i * 45})`} strokeWidth={6} />)}</g>}<path d={`M30 30H${Math.max(40, L - 40)}M30 300H${Math.max(40, L - 40)}`} strokeWidth={5} opacity={0.6} /></g>
<rect x={L - 10} y={6} width={rr * 2.3} height={330} fill="url(#s)" opacity={0.8} transform="translate(6 16)" /><g transform={`translate(${L} 0)`}><rect x={-rr * 0.6} y={-rr * 0.9} width={rr * 2} height={330 + rr * 0.9} rx={rr * 0.5} fill="url(#r)" /><g transform={`translate(${rr * 0.4} 330)`}><ellipse rx={rr} ry={rr * 0.84} fill="#eda583" /><path d={`M${rr * 0.8} 0` + rep(90, (i) => { const a = (i / 90) * (1.4 + 2.4 * (1 - u)) * TAU, q = rr * 0.8 * (1 - i / 96); return `L${(Math.cos(a - u * 22) * q).toFixed(1)} ${(Math.sin(a - u * 22) * q * 0.84).toFixed(1)}`; }).join('')} fill="none" stroke="#b96f50" strokeWidth={6} strokeLinecap="round" /></g></g></g></g>
<g transform="translate(196 720)"><Sh x={14} y={196} rx={150} ry={26} o={0.5} c="#8f9c8a" /><path d="M-96 0H96L76 190A18 18 0 0 1 58 206H-58A18 18 0 0 1 -76 190Z" fill="#e8eee4" /><path d="M40 0H96L76 190A18 18 0 0 1 58 206H20C44 140 48 70 40 0Z" fill="#c3cebf" /><ellipse rx={96} ry={22} fill="#f7faf5" /><ellipse rx={80} ry={16} fill="#7a6a5c" />{rep(7, (i) => <g key={i} transform={`rotate(${-54 + i * 18 + 4 * wave(t, 2, i * 0.13)})`}><path d={`M0 0C-36 -90 -30 -${190 + (i % 3) * 40} 0 -${260 + (i % 3) * 46}C30 -${190 + (i % 3) * 40} 36 -90 0 0Z`} fill={i % 2 ? '#8fb095' : '#a9c6ab'} /><path d={`M0 -10V-${220 + (i % 3) * 46}`} stroke="#dcebd9" strokeWidth={5} /></g>)}</g>
<g transform="translate(1660 860)"><Sh x={6} y={74} rx={120} ry={20} o={0.5} c="#8f9c8a" /><rect x={-100} y={-62} width={200} height={124} rx={30} fill="#a9c6ab" /><rect x={-100} y={-62} width={200} height={44} rx={26} fill="#c6dcc6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
