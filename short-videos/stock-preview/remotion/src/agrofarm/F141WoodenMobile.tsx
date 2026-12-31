import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mobile kinetik buah kayu: palang seimbang berputar 3D, kepingan kayu berpaling, bayang lembut di dinding. Ruang teks kanan. */
type P = 'apple' | 'pear' | 'cherry' | 'lemon' | 'plum' | 'leaf' | 'melon';
const WOOD: Record<string, [string, string, string]> = {m: ['#e8c08a', '#c8935a', '#9a6838'], r: ['#e07a5a', '#c05a3e', '#8a3a28'], y: ['#f0cc6a', '#d8a63e', '#a87820'], g: ['#8fb878', '#6a9658', '#466c3c'], p: ['#a88ab8', '#84659a', '#5a4270'], b: ['#8ab4c0', '#6292a4', '#406c7e']};
const SHAPE: Record<P, {d: string; c: string; h: number; x?: string}> = {
  apple: {d: 'M0 22C24 2 84 10 84 72C84 130 46 168 0 158C-46 168 -84 130 -84 72C-84 10 -24 2 0 22Z', c: 'r', h: 0, x: 'M4 20C16 -8 46 -14 62 -6C52 18 26 26 4 20Z'},
  pear: {d: 'M0 0C26 0 32 28 36 52C42 82 78 92 78 138C78 184 42 206 0 206C-42 206 -78 184 -78 138C-78 92 -42 82 -36 52C-32 28 -26 0 0 0Z', c: 'y', h: 0, x: 'M2 4C14 -22 42 -28 58 -20C48 2 22 12 2 4Z'},
  cherry: {d: 'M-6 0C-14 40 -34 66 -50 88C-88 78 -104 112 -96 138C-86 168 -40 170 -24 142C-14 120 -24 98 -40 90C-24 66 -6 44 0 14C8 50 26 78 44 96C24 104 14 126 24 150C40 178 88 172 96 140C102 112 84 90 54 92C32 66 16 40 8 0Z', c: 'r', h: 0},
  lemon: {d: 'M0 0C12 6 14 16 26 22C66 34 82 66 78 102C74 138 48 158 22 166C12 172 10 182 0 186C-10 182 -12 172 -22 166C-48 158 -74 138 -78 102C-82 66 -66 34 -26 22C-14 16 -12 6 0 0Z', c: 'y', h: 0},
  plum: {d: 'M0 8C40 -8 82 26 82 84C82 142 44 178 0 178C-44 178 -82 142 -82 84C-82 26 -40 -8 0 8Z', c: 'p', h: 0},
  leaf: {d: 'M0 0C56 34 66 108 0 176C-66 108 -56 34 0 0Z', c: 'g', h: 0}, melon: {d: 'M-104 0H104C104 64 58 108 0 108C-58 108 -104 64 -104 0Z', c: 'r', h: 0}};
type N = {len: number; k: number; p: number; l?: N | P; r?: N | P; dl: number; dr: number; bal: number};
const TREE: N = {len: 330, k: 1, p: 0.06, bal: 0.5, dl: 120, dr: 80, l: {len: 180, k: -1, p: 0.2, bal: 0.45, dl: 90, dr: 180, l: 'pear', r: {len: 112, k: 2, p: 0.1, bal: 0.5, dl: 70, dr: 110, l: 'leaf', r: 'plum'}}, r: {len: 200, k: -1, p: 0.62, bal: 0.5, dl: 210, dr: 80, l: {len: 118, k: 1, p: 0.4, bal: 0.5, dl: 80, dr: 60, l: 'melon', r: 'leaf'}, r: {len: 120, k: 2, p: 0.8, bal: 0.5, dl: 120, dr: 60, l: 'apple', r: 'lemon'}}};
type O = {z: number; el: (sh: boolean) => React.ReactNode; k: string};
const grain = (c: string) => <g stroke={c} fill="none" strokeWidth={2.6} opacity={0.42}>{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-110 + i * 21} -20C${-100 + i * 21 + (i % 3) * 7} 50 ${-120 + i * 21} 110 ${-106 + i * 21} 220`} />)}<ellipse cx={18} cy={92} rx={9} ry={16} /><ellipse cx={18} cy={92} rx={17} ry={29} /></g>;

export const F141WoodenMobile: React.FC = () => {
  const t = useT(), out: O[] = []; let n = 0;
  const walk = (o: N, x: number, y: number, z: number, rot: number) => {
    const a = rot + o.k * t * TAU + o.p * TAU, c = Math.cos(a), s = Math.sin(a), id = n++;
    const e = [[-c * o.len, -s * o.len], [c * o.len, s * o.len]].map(([dx, dz], i) => { const k = 1 + (z + dz) * 0.00032; return {x: x + dx * k, z: z + dz, y: y + (z + dz) * 0.05 + (i ? 1 : -1) * wave(t, 2, o.p) * 3}; });
    out.push({z: z - 0.1, k: `b${id}`, el: (sh) => <g key={`b${id}`}><path d={`M${e[0].x} ${e[0].y}L${x} ${y - 7}L${e[1].x} ${e[1].y}`} stroke={sh ? '#7a5a48' : '#9a6838'} strokeWidth={13} strokeLinecap="round" fill="none" />{!sh && <path d={`M${e[0].x} ${e[0].y - 3}L${x} ${y - 10}L${e[1].x} ${e[1].y - 3}`} stroke="#ecc890" strokeWidth={5} strokeLinecap="round" fill="none" />}{!sh && e.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={10} fill={i ? '#d8a63e' : '#6292a4'} stroke="#6a4a2a" strokeWidth={2} />)}</g>});
    [[o.l, o.dl, e[0]], [o.r, o.dr, e[1]]].forEach(([ch, d, q], i) => {
      const Q = q as {x: number; y: number; z: number}, D = d as number, yy = Q.y + D, sw = wave(t, 1, o.p + i * 0.3) * 4;
      out.push({z: Q.z - 0.05, k: `s${id}${i}`, el: (sh) => <path key={`s${id}${i}`} d={`M${Q.x} ${Q.y}L${Q.x + (typeof ch === 'string' ? sw : 0)} ${yy}`} stroke={sh ? '#7a5a48' : '#8a7a6c'} strokeWidth={3.4} />});
      if (typeof ch === 'string') { const S = SHAPE[ch as P], w = WOOD[S.c], f = Math.cos(a * 1 + i * 1.1 + o.p * 9 + t * TAU * (i ? 1 : -1)), k = (0.92 + Q.z * 0.0003), sx = (Math.abs(f) < 0.12 ? 0.12 * Math.sign(f || 1) : f) * k; out.push({z: Q.z, k: `p${id}${i}`, el: (sh) => <g key={`p${id}${i}`} transform={`translate(${Q.x + sw} ${yy}) scale(${sx} ${k})`}>{sh ? <path d={S.d} fill="#7a5a48" /> : <g><path d={S.d} fill={w[2]} transform={`translate(${(f > 0 ? 12 : -12) * Math.sqrt(1 - f * f) / Math.max(0.3, Math.abs(f)) * 0.6} 0)`} /><path d={S.d} fill={w[f > 0 ? 0 : 1]} /><g clipPath={`url(#w-${ch})`}>{grain(w[2])}{ch === 'melon' && <g><path d="M-104 0H104C104 64 58 108 0 108C-58 108 -104 64 -104 0Z" fill="none" stroke={WOOD.g[0]} strokeWidth={30} /><path d="M-60 22v14M-20 30v14M20 22v14M58 30v14M-2 58v12" stroke="#4a2a1c" strokeWidth={8} strokeLinecap="round" /></g>}<path d={S.d} fill="none" stroke="#fff" strokeWidth={8} opacity={0.28} transform="translate(4 4)" /></g>{S.x && <path d={S.x} fill={WOOD.g[0]} stroke={WOOD.g[2]} strokeWidth={2} />}<circle cx={0} cy={ch === 'apple' ? 34 : 14} r={6} fill="#6a4a2a" /></g>}</g>}); }
      else walk(ch as N, Q.x, yy, Q.z, 0);
    });
  };
  walk(TREE, 640, 190, 0, 0);
  const sorted = [...out].sort((a, b) => a.z - b.z), r = mulberry32(3);
  return (
    <AbsoluteFill style={{background: '#f3e2cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{Object.entries(SHAPE).map(([k, s]) => <clipPath key={k} id={`w-${k}`}><path d={s.d} /></clipPath>)}
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf0e0" /><stop offset="0.6" stopColor="#f0dcc6" /><stop offset="1" stopColor="#dcbfa4" /></linearGradient><linearGradient id="wi" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fffbea" stopOpacity="0.95" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0.35" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 80}, (_, i) => <path key={i} d={`M${r() * W} ${r() * H}q30 ${r() * 20 - 10} 70 0`} stroke="#c9a68a" strokeWidth={2} opacity={0.12} fill="none" />)}
        {/* cahaya tingkap di dinding + bayang daun */}
        <g transform="translate(980 130) skewY(12)">{[0, 1].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={i * 330} y={j * 330} width={300} height={300} fill="url(#wi)" />))}{Array.from({length: 13}, (_, i) => { const x = 40 + ((i * 83) % 580), y = 40 + ((i * 137) % 580); return <path key={i} d="M0 0C40 -30 90 -24 120 6C84 28 34 30 0 0Z" transform={`translate(${x} ${y}) rotate(${i * 47 + wave(t, 1, i / 13) * 8}) scale(${0.8 + (i % 3) * 0.2})`} fill="#d9bb9c" opacity={0.5} />; })}</g>
        <g transform="translate(150 66)" opacity={0.17}>{sorted.map((o) => o.el(true))}</g>
        <path d="M640 -10V184" stroke="#8a7a6c" strokeWidth={5} /><circle cx={640} cy={182} r={14} fill="#c05a3e" stroke="#6a4a2a" strokeWidth={2} />
        {sorted.map((o) => o.el(false))}
      </svg>
    </AbsoluteFill>
  );
};
