import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Durian bergantung pada dahan waktu malam, cahaya bulan dari belakang kanan (rim light); buah berpusing perlahan ikut simetri duri, kelip-kelip. */
type V = [number, number, number];
const norm = (v: V): V => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const RIM = norm([0.86, -0.34, -0.42]), KEY = norm([-0.55, -0.62, 0.56]);
const ROWS = 15;
const Durian: React.FC<{rx: number; ry: number; rot: number; dim: number}> = ({rx, ry, rot, dim}) => {
  const tris: {z: number; d: string; f: string}[] = [], sf = (la: number, lo: number, k: number): V => { const lobe = 1 + 0.045 * Math.cos(5 * lo - 5 * rot * 0) * Math.sin(la) ** 2; return [rx * k * lobe * Math.sin(la) * Math.sin(lo), -ry * k * Math.cos(la) * (Math.cos(la) > 0 ? 0.94 : 1.050), rx * k * lobe * Math.sin(la) * Math.cos(lo)]; };
  for (let j = 0; j < ROWS; j++) { const la = ((j + 0.7) / (ROWS + 0.4)) * Math.PI, n = Math.max(6, Math.round(Math.sin(la) * 26 / 2) * 2), dl = Math.PI / (ROWS + 0.4) * 0.62, step = TAU / n;
    for (let i = 0; i < n; i++) { const lo = (i + (j % 2) * 0.5 + rot) * step, c = sf(la, lo, 1); if (c[2] < -rx * 0.42) continue; const tip = sf(la + 0.05, lo, 1.0 + 38 / rx), b: V[] = [sf(la - dl, lo, 0.985), sf(la, lo + step * 0.6, 0.985), sf(la + dl, lo, 0.985), sf(la, lo - step * 0.6, 0.985)];
      for (let q = 0; q < 4; q++) { const p1 = b[q], p2 = b[(q + 1) % 4], nn = norm(cross(sub(p2, p1), sub(tip, p1))), nv: V = dot(nn, c) < 0 ? [-nn[0], -nn[1], -nn[2]] : nn; if (nv[2] < -0.12) continue; const rim = Math.max(0, dot(nv, RIM)) ** 1.1 * 1.9, key = Math.max(0, dot(nv, KEY)) * 0.5, am = 0.17; const R = 58 * am + 96 * key + 255 * rim, Gg = 92 * am + 142 * key + 214 * rim, B = 66 * am + 66 * key + 128 * rim;
        tris.push({z: (p1[2] + p2[2] + tip[2]) / 3 + 0.001 * i, d: `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}Z`, f: `rgb(${[R, Gg, B].map((v) => Math.min(255, Math.round(v * dim))).join(',')})`}); } } }
  tris.sort((a, b) => a.z - b.z);
  return <g><ellipse rx={rx * 0.98} ry={ry * 0.98} fill="#0e1c14" />{tris.map((q, i) => <path key={i} d={q.d} fill={q.f} stroke={q.f} strokeWidth={0.8} />)}</g>;
};
const FF = (() => { const r = mulberry32(36); return Array.from({length: 34}, () => ({x: r() * W, y: 160 + r() * 860, a: 30 + r() * 90, b: 20 + r() * 60, p: r(), k: 1 + Math.floor(r() * 2), s: 0.5 + r() * 1.1, f: 2 + Math.floor(r() * 3)})); })();
const LEAF = (() => { const r = mulberry32(38); return Array.from({length: 46}, (_, i) => { const u = i / 45; return {x: 330 + u * 1660, y: 188 - 60 * Math.sin(u * 3) + (r() - 0.5) * 40, a: 60 + r() * 100 + (i % 2 ? 0 : 0), s: 0.8 + r() * 0.6, p: r(), f: r() > 0.42}; }); })();
const BR = 'M1980 70C1700 60 1500 120 1260 140C1000 160 760 130 560 200C480 226 420 236 330 240C430 262 520 256 600 238C800 190 1010 214 1270 196C1520 176 1720 130 1980 170Z';

export const F036DurianBranch: React.FC = () => {
  const t = useT(), a1 = 2.600 * wave(t, 1), a2 = 3.200 * wave(t, 1, 0.3), rot = 2 * t;
  const hang = (x: number, y: number, a: number, len: number, rx: number, ry: number, dim: number, off: number) => (
    <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M-11 -12C-8 ${len * 0.4} -14 ${len * 0.7} -17 ${len + 26}H19C14 ${len * 0.7} 10 ${len * 0.4} 13 -12Z`} fill="#2f2a1c" /><path d={`M8 -6C6 ${len * 0.4} 11 ${len * 0.7} 15 ${len + 22}`} stroke="#ffe9a8" strokeWidth={4} fill="none" opacity={0.75 * dim} /><ellipse cy={len * 0.5} rx={18} ry={9} fill="#3d3522" /><g transform={`translate(0 ${len + ry * 0.94}) rotate(${a * 0.5})`}><Durian rx={rx} ry={ry} rot={rot + off} dim={dim} /></g></g>);
  return (
    <AbsoluteFill style={{background: '#07131a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f36s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071521" /><stop offset="0.6" stopColor="#0f3036" /><stop offset="1" stopColor="#08191a" /></linearGradient>
          <radialGradient id="f36m"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.85" /><stop offset="0.12" stopColor="#ffe9a8" stopOpacity="0.42" /><stop offset="0.5" stopColor="#9fc79a" stopOpacity="0.14" /><stop offset="1" stopColor="#9fc79a" stopOpacity="0" /></radialGradient>
          <radialGradient id="f36f"><stop offset="0" stopColor="#ffffe0" /><stop offset="0.18" stopColor="#f2ff7a" stopOpacity="0.9" /><stop offset="1" stopColor="#d4f04a" stopOpacity="0" /></radialGradient>
          <linearGradient id="f36mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc7b8" stopOpacity="0" /><stop offset="0.6" stopColor="#8fc7b8" stopOpacity="0.22" /><stop offset="1" stopColor="#8fc7b8" stopOpacity="0" /></linearGradient>
          <linearGradient id="f36lf" x1="0" y1="0" x2="1" y2="0"><stop offset="0.5" stopColor="#163a26" /><stop offset="1" stopColor="#0c2218" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f36s)" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 389) % W} cy={(i * 97) % 560} r={1 + (i % 3) * 0.6} fill="#e8f5e0" opacity={0.3 + 0.3 * wave(t, 1 + (i % 2), i * 0.19)} />)}
        <circle cx={1500} cy={350} r={900} fill="url(#f36m)" opacity={0.9} />
        {/* siluet dusun */}
        {[[120, 1, '#0c2b2c'], [420, 0.8, '#0e3132'], [760, 1.1, '#0b2728'], [1280, 0.86, '#0f3536'], [1660, 1.150, '#0b2728'], [1880, 0.9, '#0e3132']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 1000) scale(${s})`} fill={c as string}><path d="M-13 60L-8 -420H8L13 60Z" />{[0, 1, 2, 3, 4].map((q) => <ellipse key={q} cx={(q % 2 ? 60 : -50) + 8 * wave(t, 1, i * 0.2 + q * 0.1)} cy={-430 + q * 74} rx={150 - q * 6} ry={62} />)}</g>)}
        {[0, 1].map((i) => <rect key={i} x={-200 + 80 * wave(t, 1, i * 0.5)} y={690 + i * 120} width={W + 400} height={260} fill="url(#f36mi)" />)}
        {/* dahan */}
        <path d={BR} fill="#1b150f" /><path d="M1980 74C1700 64 1500 124 1260 144C1000 164 760 134 560 204C480 230 420 238 340 241" stroke="#d9bd7a" strokeWidth={5} fill="none" opacity={0.75} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${640 + i * 58} ${190 - i * 2.4}q26 8 48 -2`} stroke="#4a3a24" strokeWidth={4} fill="none" />)}
        {LEAF.filter((l) => !l.f).map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + 40 + 3 * wave(t, 1, l.p)}) scale(${l.s})`}><path d="M0 0C30 -34 120 -36 176 0C120 34 30 32 0 0Z" fill="#0c2218" /></g>)}
        {hang(1530, 150, a2, 96, 128, 168, 0.72, 0.4)}
        {hang(960, 170, a1, 128, 222, 292, 1, 0)}
        {LEAF.filter((l) => l.f).map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y + 10}) rotate(${l.a + 3.500 * wave(t, 1, l.p)}) scale(${l.s})`}><path d="M0 0C30 -34 120 -36 176 0C120 34 30 32 0 0Z" fill="url(#f36lf)" /><path d="M0 0C30 -34 120 -36 176 0" stroke="#e9dc8a" strokeWidth={4} fill="none" opacity={0.7} /><path d="M6 0H164M40 0l20 -18M40 0l20 16M80 0l22 -18M80 0l22 16M120 0l18 -14M120 0l18 12" stroke="#5f8a4a" strokeWidth={2.600} fill="none" /></g>)}
        {/* kelip-kelip */}
        {FF.map((f, i) => { const x = f.x + f.a * Math.sin(TAU * (f.k * t + f.p)), y = f.y + f.b * Math.sin(TAU * (2 * f.k * t + f.p * 3)), o = Math.max(0, 0.25 + 0.75 * wave(t, f.f, f.p * 5)); return <g key={i} transform={`translate(${x} ${y}) scale(${f.s})`} opacity={o}><circle r={46} fill="url(#f36f)" opacity={0.7} /><circle r={5} fill="#ffffe8" /></g>; })}
        {/* rumput depan */}
        {Array.from({length: 70}, (_, i) => { const x = i * 28 + (i * 13) % 17, h = 60 + ((i * 47) % 110), s = 12 * wave(t, 2, i * 0.09) + ((i * 31) % 40) - 20; return <path key={i} d={`M${x - 8} 1090Q${x} ${1090 - h * 0.6} ${x + s} ${1090 - h}Q${x + 8 + s * 0.3} ${1090 - h * 0.5} ${x + 9} 1090Z`} fill="#050f0e" />; })}
      </svg>
    </AbsoluteFill>
  );
};
