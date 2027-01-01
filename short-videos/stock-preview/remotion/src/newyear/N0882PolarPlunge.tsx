import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** lubang ais dengan tangga dan tuala: air berkocak, salji. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const iso = (x: number, y: number, z: number, s = 1): [number, number] => [(x - y) * 0.866 * s, (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: sudut belakang (x,y,z), saiz w,d,h. */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; s?: number}> = ({x, y, z = 0, w, d, h, c, s = 1}) => {
  const f = (...q: [number, number, number][]) => q.map((e) => iso(e[0], e[1], e[2], s).map((v) => v.toFixed(1)).join(',')).join(' ');
  return <g strokeLinejoin="round"><polygon points={f([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={lit(c, 0.22)} stroke={lit(c, 0.22)} /><polygon points={f([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z])} fill={c} stroke={c} /><polygon points={f([x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z])} fill={lit(c, -0.28)} stroke={lit(c, -0.28)} /></g>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const TW = ['#e8453c', '#f2b632', '#2f7fb8', '#3f9a6a'];

export const N0882PolarPlunge: React.FC = () => {
  const t = useT();
const iw = (x: number, y: number, z = 0) => { const p = iso(x, y, z, 1); return [960 + p[0], 330 + p[1]]; };
const poly = (...q: number[][]) => q.map((e) => iw(e[0], e[1], e[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
  return (
    <AbsoluteFill style={{background: '#cfe4ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#0f5f80 #06334c" a={60} /><LG id="g" s="#f8fcfe #c5dce8" a={40} /></defs><rect {...R(W, H)} fill="url(#g)" />{rep(30, (i) => <path key={i} d={`M${(i * 211) % 1900} ${(i * 137) % 1060}l${60 + (i % 5) * 34} ${-16 - (i % 3) * 12}l${40 + (i % 4) * 20} 22`} stroke="#a9c9d8" strokeWidth={4} fill="none" opacity={0.6} />)}{rep(22, (i) => <ellipse key={i} cx={(i * 331) % 1920} cy={(i * 191) % 1080} rx={90 + (i % 4) * 40} ry={22} fill="#fff" opacity={0.7} />)}
<polygon points={poly([40, 40], [620, 40], [620, 460], [40, 460])} fill="#8fb6c8" /><polygon points={poly([40, 40, 0], [620, 40, 0], [620, 40, -70], [40, 40, -70])} fill="#dff0f7" /><polygon points={poly([40, 40, 0], [40, 460, 0], [40, 460, -70], [40, 40, -70])} fill="#b9d8e6" /><polygon points={poly([40, 40, -70], [620, 40, -70], [620, 460, -70], [40, 460, -70])} fill="url(#w)" stroke="#d9eef6" strokeWidth={5} strokeLinejoin="round" />
{rep(7, (i) => { const k = md(t + i / 7), r = 20 + k * 200, p = iw(330, 250, -70); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={r * 1.22} ry={r * 0.7} fill="none" stroke="#bfe6f2" strokeWidth={5} opacity={0.6 * Math.sin(Math.PI * k)} />; })}
{rep(9, (i) => { const x = 110 + (i * 167) % 440, y = 90 + (i * 113) % 300, p = iw(x + 14 * wave(t, 1, i * 0.1), y + 10 * wave(t, 1, i * 0.2), -66 + 6 * wave(t, 2, i * 0.13)); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${6 * wave(t, 1, i * 0.17)})`}><path d="M-40 0L-16 -18L26 -14L42 4L14 20L-22 16Z" fill="#9cc7d8" transform="translate(0 7)" /><path d="M-40 0L-16 -18L26 -14L42 4L14 20L-22 16Z" fill="#fff" /></g>; })}
{(() => { const B = (x: number, y: number, z: number, w: number, d: number, h: number, c: string, k: string) => <g key={k} transform="translate(960 330)"><Box x={x} y={y} z={z} w={w} d={d} h={h} c={c} /></g>; return <>{B(560, 110, -66, 14, 14, 250, '#c98a4a', 'a')}{B(560, 210, -66, 14, 14, 250, '#c98a4a', 'b')}{[0, 1, 2, 3].map((i) => B(562, 122, -30 + i * 44, 10, 90, 12, '#e0a866', 'r' + i))}</>; })()}
<g transform="translate(960 330)"><Box x={-300} y={160} z={0} w={30} d={330} h={14} c="#a86a38" /><Box x={-298} y={170} z={14} w={14} d={14} h={250} c="#8a5228" /><Box x={-298} y={460} z={14} w={14} d={14} h={250} c="#8a5228" /><Box x={-300} y={164} z={250} w={18} d={320} h={14} c="#a86a38" /></g>
{[0, 1, 2, 3].map((i) => { const y0 = 196 + i * 68, a = iw(-282, y0, 264), b = iw(-282, y0 + 54, 264), s = 7 * wave(t, 2, i * 0.14), c = TW[i]; return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0] + s} ${b[1] + 150}L${a[0] + s} ${a[1] + 150}Z`} fill={c} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}l6 -12L${a[0] + 6} ${a[1] - 12}Z`} fill={lit(c, 0.3)} /><path d={`M${a[0] + s * 0.8} ${a[1] + 116}L${b[0] + s * 0.8} ${b[1] + 116}l0 14L${a[0] + s * 0.8} ${a[1] + 130}Z`} fill="#fff" opacity={0.8} /></g>; })}
<g transform="translate(960 330)"><Box x={420} y={-250} z={0} w={170} d={60} h={54} c="#c98a4a" />{[0, 1, 2].map((i) => <Box key={i} x={432 + i * 50} y={-240} z={54} w={40} d={40} h={16 + i * 9} c={TW[i + 1]} />)}<Box x={690} y={-20} z={0} w={70} d={70} h={12} c="#e8453c" /></g>
{(() => { const p = iw(725, 15, 12); return <g transform={`translate(${p[0]} ${p[1]})`}><circle cy={-28} r={46} fill="none" stroke="#fff" strokeWidth={28} /><circle cy={-28} r={46} fill="none" stroke="#e8453c" strokeWidth={28} strokeDasharray="36 36" /></g>; })()}
{(() => { const k = md(t * 2), h = Math.sin(Math.PI * Math.min(1, k / 0.5)), p = iw(260, 300, -62); return <>{k < 0.5 && rep(14, (i) => { const v = k / 0.5, a = -Math.PI * (0.08 + 0.84 * (i / 13)), d = (150 + (i * 53) % 130) * v; return <ellipse key={i} cx={p[0] + Math.cos(a) * d * 0.8} cy={p[1] + Math.sin(a) * d * 1.1 + 260 * v * v} rx={7 + (i % 3) * 4} ry={10 + (i % 3) * 5} fill={i % 2 ? '#fff' : '#bfe6f2'} opacity={h} />; })}</>; })()}
{rnd(8, 90, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 24 * wave(t, 1, s[3])} cy={-20 + q * 1120} r={3 + s[2] * 5} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
