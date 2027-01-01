import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** musang meninggalkan jejak pertama atas salji: jejak muncul di belakang. */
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
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const P0 = (u: number): [number, number] => [-180 + u * 2280, 700 - 130 * Math.sin(u * 4.6 + 0.4) - u * 110];
const TR = rep(64, (i) => { const u = i / 64, a = P0(u), b = P0(u + 0.004), h = Math.atan2(b[1] - a[1], b[0] - a[0]), s = i % 2 ? 1 : -1; return {x: a[0] - Math.sin(h) * s * 11, y: a[1] + Math.cos(h) * s * 11, h, u}; });

export const N0812FoxFirstTracks: React.FC = () => {
  const t = useT();
const u = md(t + 0.3) * 0.94 + 0.03, [fx, fy] = P0(u), [gx, gy] = P0(u + 0.004), a = (Math.atan2(gy - fy, gx - fx) * 180) / Math.PI, g = t * 26, fade = 1 - ss(0.9, 0.99, md(t + 0.3)), lg = (p: number) => 15 * Math.sin(TAU * (g + p));
  return (
    <AbsoluteFill style={{background: '#cfe0ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#b9d3ea #dbe8f2 #f2f6fa" a={70} /><RG id="l" s="#fff6e0@0.85 #fff6e0@0" /></defs><rect {...R(W, H)} fill="url(#s)" /><ellipse cx={1500} cy={120} rx={900} ry={330} fill="url(#l)" />
{rep(9, (i) => <path key={i} d={`M-40 ${150 + i * 118}C400 ${90 + i * 118} 760 ${220 + i * 112} 1180 ${150 + i * 118}S1700 ${90 + i * 120} 1980 ${160 + i * 118}`} stroke="#a9c4dc" strokeWidth={4 + (i % 3) * 5} fill="none" opacity={0.28} />)}
{rep(9, (i) => { const x = [180, 320, 1620, 1760, 1500, 90, 1840, 430, 1690][i], y = [250, 190, 880, 940, 960, 900, 320, 960, 250][i], s = [1, 0.7, 1.1, 0.8, 0.6, 1, 0.8, 0.7, 0.9][i]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M10 0L250 130L300 110L60 -20Z" fill="#8fb0cf" opacity={0.45} />{rep(9, (q) => <path key={q} d="M0 0L-15 -96L0 -84L15 -96Z" transform={`rotate(${q * 40}) scale(1 ${0.9 + (q % 3) * 0.1})`} fill={q % 2 ? '#3f6a72' : '#55828a'} />)}{rep(9, (q) => <path key={q} d="M0 0L-9 -62L0 -54L9 -62Z" transform={`rotate(${q * 40 + 20})`} fill="#fff" opacity={0.95} />)}<circle r={13} fill="#fff" /></g>; })}
{TR.map((p, i) => { const v = ss(p.u, p.u + 0.01, u - 0.03) * fade; return v > 0.01 && <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(p.h * 180) / Math.PI})`} opacity={v}><ellipse rx={12} ry={8} fill="#7f9fc0" /><ellipse cx={-2} cy={-2} rx={8} ry={4.6} fill="#5f82a8" />{[-5, 0, 5].map((q) => <circle key={q} cx={13} cy={q} r={2.6} fill="#5f82a8" />)}<path d="M-12 5Q0 13 13 6" stroke="#fff" strokeWidth={2.6} fill="none" /></g>; })}
<g transform={`translate(${fx} ${fy}) rotate(${a})`}><path d="M-130 0C-60 -20 50 -22 96 -8C110 0 50 22 -130 8Z" fill="#6f92b6" opacity={0.5} transform="translate(26 46)" />
<g stroke="#4a2418" strokeWidth={10} strokeLinecap="round">{[[42, -15, 0], [42, 15, 0.5], [-34, -14, 0.5], [-34, 14, 0]].map(([x, y, p], i) => <path key={i} d={`M${x} ${y}L${x + lg(p)} ${y * 1.75}`} />)}</g>
<path d={`M-52 0C-90 ${-20 + 10 * Math.sin(TAU * g * 0.5)} -140 ${-26 + 22 * Math.sin(TAU * (g * 0.5))} -176 ${-4 + 30 * Math.sin(TAU * (g * 0.5))}C-150 ${24 + 20 * Math.sin(TAU * (g * 0.5))} -92 ${26 + 8 * Math.sin(TAU * g * 0.5)} -52 8Z`} fill="#e07a2e" /><circle cx={-166} cy={-3 + 28 * Math.sin(TAU * g * 0.5)} r={14} fill="#fff8ee" />
<path d="M-66 0C-62 -26 -20 -28 20 -24C52 -22 70 -12 70 0S52 22 20 24C-20 28 -62 26 -66 0Z" fill="#e8863a" /><path d="M-58 -4C-20 -12 30 -12 64 -4" stroke="#b85a1c" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" /><g transform={`translate(74 0) rotate(${6 * wave(t, 13)})`}><path d="M-16 -22L-4 -40L12 -18ZM-16 22L-4 40L12 18Z" fill="#c9652a" /><path d="M-22 0C-20 -24 10 -24 26 -12C42 -6 54 -2 58 0C54 2 42 6 26 12C10 24 -20 24 -22 0Z" fill="#ec8d40" /><path d="M12 -15C28 -12 46 -4 56 0C46 4 28 12 12 15C22 6 22 -6 12 -15Z" fill="#fff8ee" /><circle cx={57} r={5} fill="#2a1410" /><circle cx={20} cy={-10} r={3.2} fill="#2a1410" /><circle cx={20} cy={10} r={3.2} fill="#2a1410" /></g></g>
{rnd(8, 110, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 30 * wave(t, 1, s[3])} cy={-20 + q * 1120} r={3 + s[2] * 6} fill="#fff" opacity={0.95} />; })}
      </svg>
    </AbsoluteFill>
  );
};
