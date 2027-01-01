import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** dua belas pasu menunjukkan pertumbuhan: tumbuhan meninggi bergilir. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const iso = (x: number, y: number, z: number, s = 1): [number, number] => [(x - y) * 0.866 * s, (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: sudut belakang (x,y,z), saiz w,d,h. */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; s?: number}> = ({x, y, z = 0, w, d, h, c, s = 1}) => {
  const f = (...q: [number, number, number][]) => q.map((e) => iso(e[0], e[1], e[2], s).map((v) => v.toFixed(1)).join(',')).join(' ');
  return <g strokeLinejoin="round"><polygon points={f([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={lit(c, 0.22)} stroke={lit(c, 0.22)} /><polygon points={f([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z])} fill={c} stroke={c} /><polygon points={f([x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z])} fill={lit(c, -0.28)} stroke={lit(c, -0.28)} /></g>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const PC = ['#d9734a', '#f2b66a', '#5fb0a0', '#e9896a', '#f4e2c0', '#4f8fb0'];

export const N0817TwelvePots: React.FC = () => {
  const t = useT();
const B = (x: number, y: number, z: number, w: number, d: number, h: number, c: string, k: string) => <Box key={k} x={x} y={y} z={z} w={w} d={d} h={h} c={c} />;
const leaf = (x: number, y: number, r: number, s: number, c: string, k: string) => <path key={k} d="M0 0C10 -22 34 -28 52 -14C38 6 16 12 0 0Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={c} />;
  return (
    <AbsoluteFill style={{background: '#e6f2ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#eef7f0 #cfe6da" a={60} /></defs><rect {...R(W, H)} fill="url(#w)" /><circle cx={380} cy={220} r={120} fill="#fff6d0" /><circle cx={380} cy={220} r={170} fill="#fff6d0" opacity={0.5} />
{rep(4, (i) => <g key={i} transform={`translate(${1290 + i * 150} ${130 + i * 86.6})`}><path d="M0 0L130 75V355L0 280Z" fill="#fff" opacity={0.55} /><path d="M10 18L120 81V337L10 274Z" fill="#a9dcea" opacity={0.6} /></g>)}
<g transform="translate(110 -130)"><g transform="translate(560 430)">{B(-60, -60, -330, 900, 216, 290, '#f2d3ad', 'f')}{rep(5, (i) => B(-38 + i * 176, 157, -300, 152, 4, 230, '#e6b98a', 'p' + i))}{rep(5, (i) => B(20 + i * 176, 162, -130, 36, 6, 10, '#a8683a', 'h' + i))}{B(-60, -60, -40, 900, 230, 40, '#e6b98a', 's')}</g>
{rep(12, (i) => { const gx = i % 6, gy = Math.floor(i / 6), m = gy * 6 + gx, g = env(t + 0.55, 0.01 + m * 0.055, 0.13, 0.86 + m * 0.002, 0.11), wx = gx * 140 - 10, wy = gy * 112 - 34, p = iso(wx, wy, 0), X = 560 + p[0], Y0 = 430 + p[1], c = PC[(i * 5) % 6], H1 = (50 + m * 15) * g, sw = 3 * wave(t, 2, i * 0.11); return {i, gy, gx, el: <g key={i} transform={`translate(${X} ${Y0})`}><ellipse cx={17} cy={11} rx={60} ry={27} fill="#8a5a34" opacity={0.25} /><path d="M-41 -66L-31 2C-22 17 22 17 31 2L41 -66Z" fill={c} /><path d="M10 -66L6 13C20 12 28 8 31 2L41 -66Z" fill={lit(c, -0.2)} /><ellipse cy={-66} rx={46} ry={20} fill={lit(c, 0.22)} /><ellipse cy={-67} rx={37} ry={15} fill="#5b3a24" />
{g > 0.02 && <g transform={`translate(0 -68) rotate(${sw})`}><path d={`M0 0C${4 + sw} ${-H1 * 0.4} -4 ${-H1 * 0.7} 0 ${-H1}`} stroke="#4f8a4a" strokeWidth={5 + m * 0.35} fill="none" strokeLinecap="round" />{rep(2 + Math.floor(m / 1.6), (q) => { const u = (q + 1) / (2.4 + m / 1.6), on = ss(u * 0.75, u * 0.75 + 0.22, g); return leaf(0, -H1 * u, q % 2 ? -8 : 196, on * (0.75 + m * 0.045), q % 3 ? '#63a85a' : '#8cc46a', 'l' + q); })}{leaf(0, -H1, -70, g * 0.8, '#8cc46a', 't1')}{leaf(0, -H1, -130, g * 0.8, '#63a85a', 't2')}{m > 6 && <g transform={`translate(0 ${-H1 - 8}) scale(${ss(0.7, 1, g) * (0.7 + (m - 6) * 0.1)})`}>{rep(8, (q) => <ellipse key={q} cy={-21} rx={10} ry={21} transform={`rotate(${q * 45})`} fill={['#ffd24a', '#ff8a6a', '#fff', '#f29ac0', '#ffd24a'][m - 7]} />)}<circle r={12} fill="#a8622a" /></g>}</g>}</g>}; }).sort((a, b) => a.gx + a.gy - b.gx - b.gy).map((e) => e.el)}</g>
      </svg>
    </AbsoluteFill>
  );
};
