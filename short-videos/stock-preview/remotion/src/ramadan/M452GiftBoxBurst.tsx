import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak hadiah isometrik: tudung terangkat, bintang dan sabit terbit. */
const CX = 690, CY = 850, S = 158;
const iso = (x: number, y: number, z: number): [number, number] => [CX + (x - y) * 0.866 * S, CY + (x + y) * 0.5 * S - z * S];
const poly = (p: [number, number, number][]) => 'M' + p.map((q) => iso(...q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * q * (q * (6 * q - 15) + 10); };
const open = (t: number) => sm((t - 0.06) / 0.16) * (1 - sm((t - 0.8) / 0.14));
const star = (n: number, R: number, r: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, q = i % 2 ? r : R; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z';
const COL = [['#ffd66b', '#c98b1d'], ['#fff6e0', '#d8b98a'], ['#ff8d72', '#b8452f'], ['#8be0bd', '#2b8a6a']];
const ITEMS = (() => { const r = mulberry32(8); return Array.from({length: 38}, (_, i) => ({d: (i / 38) * 0.42 + 0.17, x: (i % 2 ? 1 : -1) * (0.45 + r() * 1.05), h: 460 + r() * 260, s: 0.55 + r() * 0.75, k: i % 5, c: COL[Math.floor(r() * 4)], spin: (r() > 0.5 ? 1 : -1) * (80 + r() * 200), o: r() * 0.7 - 0.35})); })();

const Box: React.FC<{x: number; y: number; w: number; z0: number; z1: number; pal: string[]; rb: string[]}> = ({x, y, w, z0, z1, pal, rb}) => {
  const b = w * 0.11;
  return (
    <g>
      <path d={poly([[x - w, y + w, z0], [x + w, y + w, z0], [x + w, y + w, z1], [x - w, y + w, z1]])} fill={pal[0]} />
      <path d={poly([[x + w, y - w, z0], [x + w, y + w, z0], [x + w, y + w, z1], [x + w, y - w, z1]])} fill={pal[1]} />
      <path d={poly([[x - w, y - w, z1], [x + w, y - w, z1], [x + w, y + w, z1], [x - w, y + w, z1]])} fill={pal[2]} />
      <path d={poly([[x - b, y + w, z0], [x + b, y + w, z0], [x + b, y + w, z1], [x - b, y + w, z1]])} fill={rb[0]} />
      <path d={poly([[x + w, y - b, z0], [x + w, y + b, z0], [x + w, y + b, z1], [x + w, y - b, z1]])} fill={rb[1]} />
    </g>
  );
};

export const M452GiftBoxBurst: React.FC = () => {
  const t = (useT() + 0.42) % 1, o = open(t);
  const lift = o * 1.7 + 0.03 * o * wave(t, 3), sq = 1 + 0.035 * Math.sin(TAU * t * 4) * Math.exp(-((t - 0.04) ** 2) / 0.0012);
  const z = 1.25;
  const inside = [[-1, -1, z], [1, -1, z], [1, 1, z], [-1, 1, z]] as [number, number, number][];
  const G = ['#0f7d62', '#0a5c4a', '#17a17d'], RB = ['#f7cf74', '#cf9a35'];
  return (
    <AbsoluteFill style={{background: '#f6ead2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".36" cy=".5" r=".85"><stop offset="0" stopColor="#fff8e8" /><stop offset=".55" stopColor="#f5e4c4" /><stop offset="1" stopColor="#e2c594" /></radialGradient>
          <radialGradient id="glow"><stop offset="0" stopColor="#fffbe0" /><stop offset=".4" stopColor="#ffe28d" stopOpacity=".6" /><stop offset="1" stopColor="#ffd76a" stopOpacity="0" /></radialGradient>
          <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff3b8" stopOpacity=".95" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#7a5a2c" stopOpacity=".5" /><stop offset="1" stopColor="#7a5a2c" stopOpacity="0" /></radialGradient>
          <pattern id="pt" width={60} height={60} patternUnits="userSpaceOnUse" patternTransform="matrix(.866 .5 -.866 .5 0 0)"><path d="M30 6L37 23L54 30L37 37L30 54L23 37L6 30L23 23Z" fill="none" stroke="#c79f5c" strokeWidth={1.6} opacity=".35" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#pt)" opacity={0.55} />
        <ellipse cx={CX + 10} cy={CY + 40} rx={560} ry={270} fill="url(#sh)" />
        <path d={poly([[-1.75, -1.75, -0.12], [1.75, -1.75, -0.12], [1.75, 1.75, -0.12], [-1.75, 1.75, -0.12]])} fill="#fdf4df" /><path d={poly([[-1.75, 1.75, -0.3], [1.75, 1.75, -0.3], [1.75, 1.75, -0.12], [-1.75, 1.75, -0.12]])} fill="#dcbf8b" /><path d={poly([[1.75, -1.75, -0.3], [1.75, 1.75, -0.3], [1.75, 1.75, -0.12], [1.75, -1.75, -0.12]])} fill="#c2a06a" />
        <path d={poly([[-1.1, 1.35, -0.12], [1.35, 1.35, -0.12], [1.35, -1.1, -0.12], [1, -1, -0.12], [-1, 1, -0.12]])} fill="#a98552" opacity={0.4} />
        <g transform={`translate(${CX} ${CY + 80}) scale(${2 - sq} ${sq}) translate(${-CX} ${-CY - 80})`}>
          <Box x={0} y={0} w={1} z0={-0.12} z1={z} pal={G} rb={RB} />
          {[0.15, 0.5, 0.85].map((q, i) => [-0.62, 0.62].map((u) => { const a = iso(u, 1, q * 1.25 - 0.02), b = iso(1, u, q * 1.25 - 0.02); return <g key={i + '' + u} fill="#ffe9ad"><path transform={`matrix(.866 .5 0 1 ${a[0]} ${a[1]})`} d={star(4, 20, 7)} opacity={0.55} /><path transform={`matrix(.866 -.5 0 1 ${b[0]} ${b[1]})`} d={star(4, 20, 7)} opacity={0.32} /></g>; }))}
          <path d={poly(inside)} fill="#063a30" />
          <path d={poly([[-0.9, -0.9, z], [0.9, -0.9, z], [0.9, 0.9, z], [-0.9, 0.9, z]])} fill="#ffeeb0" opacity={0.25 + 0.75 * o} />
        </g>
        <g opacity={o}>
          <ellipse cx={CX} cy={CY - z * S} rx={360} ry={280} fill="url(#glow)" />
          <path d={`M${iso(-0.9, 0.9, z)}L${CX - 340 - 20 * wave(t, 2)} 60H${CX + 340 + 20 * wave(t, 2)}L${iso(0.9, -0.9, z)}L${iso(0.9, 0.9, z)}Z`} fill="url(#beam)" opacity={0.5} />
        </g>
        <g transform={`rotate(${o * 9 + o * 2 * wave(t, 2)} ${CX} ${CY - z * S - lift * S})`}>
          <Box x={0} y={0} w={1.12} z0={z - 0.02 + lift} z1={z + 0.3 + lift} pal={['#149474', '#0c6b55', '#1fb48d']} rb={RB} />
          <path d={poly([[-0.12, -1.12, z + 0.3 + lift], [0.12, -1.12, z + 0.3 + lift], [0.12, 1.12, z + 0.3 + lift], [-0.12, 1.12, z + 0.3 + lift]])} fill="#ffe08e" /><path d={poly([[-1.12, -0.12, z + 0.3 + lift], [1.12, -0.12, z + 0.3 + lift], [1.12, 0.12, z + 0.3 + lift], [-1.12, 0.12, z + 0.3 + lift]])} fill="#ffd877" />
          <g transform={`translate(${iso(0, 0, z + 0.3 + lift)})`}>
            {[-1, 1].map((d) => <g key={d} transform={`scale(${d} ${1 + 0.05 * wave(t, 4)})`}><path d="M0 0C30 -120 190 -140 170 -50C160 0 60 10 0 0Z" fill={d < 0 ? '#ffdc85' : '#eeb950'} /><path d="M22 -14C50 -84 140 -96 138 -50C134 -18 70 -8 22 -14Z" fill="#b97d22" /><path d="M0 0C50 20 110 30 130 76L96 70L84 98C60 60 20 40 0 0Z" fill={d < 0 ? '#f3c25a' : '#d99f36'} /></g>)}
            <ellipse cx={0} cy={-6} rx={27} ry={24} fill="#ffe9ad" /><ellipse cx={5} cy={-1} rx={20} ry={16} fill="#eeb950" />
          </g>
        </g>
        {ITEMS.map((p, i) => {
          const q = (t - p.d) / 0.36; if (q <= 0 || q >= 1) return null;
          const e = 1 - (1 - q) ** 2, x = CX + p.x * 420 * e, y = CY - z * S + 10 - p.h * (4 * q * (1 - q * 0.62)) * 0.8, s = p.s * sm(q * 5) * (1 - sm((q - 0.72) / 0.28)) * 1.25;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${p.spin * q}) scale(${s})`} >
            {p.k === 0 ? <><path d="M20 -46A50 50 0 1 0 46 26A42 42 0 1 1 20 -46Z" transform="translate(5 6)" fill={p.c[1]} /><path d="M20 -46A50 50 0 1 0 46 26A42 42 0 1 1 20 -46Z" fill={p.c[0]} /></> : <><path d={star(p.k === 1 ? 8 : 5, 44, p.k === 1 ? 29 : 20)} transform="translate(5 6)" fill={p.c[1]} /><path d={star(p.k === 1 ? 8 : 5, 44, p.k === 1 ? 29 : 20)} fill={p.c[0]} strokeLinejoin="round" /></>}
          </g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
