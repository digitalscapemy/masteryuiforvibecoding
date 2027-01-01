import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** jubin unsur kosong bertingkat berombak seperti jadual | naik turun bergelombang */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);

ISO.x = 960; ISO.y = 330; ISO.s = 1;
const ok = (c: number, r: number) => r > 6 ? c > 1 && c < 17 : r === 0 ? c === 0 || c === 17 : r < 3 ? c < 2 || c > 11 : true, G = 62, PAL = ['#ff9aa8', '#ffc48c', '#a6d8f5', '#a6d8f5', '#b9e8c4', '#fff0a3', '#d2bdf5'], cat = (c: number, r: number) => r > 6 ? 6 : c === 0 ? 0 : c === 1 ? 1 : c < 12 ? 2 : c < 16 ? 4 : c === 16 ? 5 : 6;
const S0: React.FC = () => {
  const t = useT();
const T = N(9).flatMap((r) => N(18).map((c) => ({c, r}))).filter((q) => ok(q.c, q.r)).sort((a, b) => a.c + a.r - b.c - b.r);
return <>
  <Bg c={['#fdf3ee', '#f1e4f2', '#dfe4f7']} /><Sd x={1130} y={700} rx={860} ry={380} c="#6a5b9a" o={0.3} />
  {T.map(({c, r}) => { const v = wave(t, 2, -(c * 0.055 + r * 0.04)), z = Math.max(0, v) ** 1.5 * 95, x = -430 + c * G, y = -110 + r * G + (r > 6 ? 22 : 0), K = PAL[cat(c, r)], m = iso(x + 27, y + 27, z + 26), e = 1 + (c + r) % 4; return <g key={`${c}-${r}`}><Bx x={x} y={y} z={z - 10} w={54} d={54} h={36} c={cm(K, '#ffffff', z / 190)} l={sh(K, -0.14)} r={sh(K, -0.3)} /><ellipse cx={m[0]} cy={m[1]} rx={22} ry={12.7} fill="none" stroke={sh(K, -0.35)} strokeWidth={2.5} /><ellipse cx={m[0]} cy={m[1]} rx={6} ry={3.5} fill={sh(K, -0.4)} />{N(e).map((i) => <circle key={i} cx={m[0] + Math.cos(TAU * (t * 2 + i / e)) * 22} cy={m[1] + Math.sin(TAU * (t * 2 + i / e)) * 12.7} r={4} fill={sh(K, -0.5)} />)}</g>; })}
</>;
};

export const Z0609ElementTiles: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
