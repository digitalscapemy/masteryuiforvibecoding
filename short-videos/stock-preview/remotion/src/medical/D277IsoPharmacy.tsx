import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik: kedai farmasi mini dengan bumbung belang, pintu gelongsor, papan palang hijau berputar dan van kecil lalu di jalan. */
const C = Math.cos(Math.PI / 6), S = 0.5;
const P = (x: number, y: number, z = 0) => `${((x - y) * C).toFixed(1)} ${((x + y) * S - z).toFixed(1)}`;
const XY = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={`M${P(x, y + b, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[1]} /><path d={`M${P(x + a, y, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x + a, y, z + h)}Z`} fill={c[2]} /><path d={`M${P(x, y, z + h)}L${P(x + a, y, z + h)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[0]} /></g>;
// panel pada muka kiri (y tetap) dan kanan (x tetap)
const FL = (x0: number, x1: number, y: number, z0: number, z1: number) => `M${P(x0, y, z0)}L${P(x1, y, z0)}L${P(x1, y, z1)}L${P(x0, y, z1)}Z`;
const FR = (x: number, y0: number, y1: number, z0: number, z1: number) => `M${P(x, y0, z0)}L${P(x, y1, z0)}L${P(x, y1, z1)}L${P(x, y0, z1)}Z`;
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D277IsoPharmacy: React.FC = () => {
  const t = useT(), d = sm(0.1, 0.24, t) * (1 - sm(0.52, 0.66, t)), van = -900 + ((t + 0.42) % 1) * 1900, a = t * Math.PI * 2;
  const X = 170, Y = 190; // muka hadapan
  const van1 = (vx: number) => <g><Box x={vx + 14} y={352} z={22} a={196} b={84} h={74} c={['#ffffff', '#e4f3ee', '#bcd9d0']} /><Box x={vx + 210} y={352} z={22} a={56} b={84} h={50} c={['#ffffff', '#e4f3ee', '#bcd9d0']} /><path d={FL(vx + 40, vx + 180, 436, 44, 60)} fill="#22b07d" /><path d={FL(vx + 98, vx + 112, 436.5, 66, 92)} fill="#22b07d" /><path d={FL(vx + 92, vx + 118, 436.5, 74, 84)} fill="#22b07d" /><path d={FL(vx + 216, vx + 252, 436, 48, 68)} fill="#7ec8e3" /><path d={FR(vx + 266, 360, 428, 48, 68)} fill="#5fa8c8" />{[vx + 60, vx + 222].map((q) => {const [x, y] = XY(q, 438, 20); return <g key={q}><ellipse cx={x} cy={y} rx={19} ry={23} fill="#2b3b42" transform={`rotate(-4 ${x} ${y})`} /><ellipse cx={x} cy={y} rx={8} ry={10} fill="#c9d8dc" /></g>;})}</g>;
  return (
    <AbsoluteFill style={{background: '#f9d9cc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinejoin="round">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0e6" /><stop offset="1" stopColor="#f3bfae" /></linearGradient><clipPath id="plot"><path d={`M${P(-430, -330)}L${P(460, -330)}L${P(460, 470)}L${P(-430, 470)}Z`} transform="translate(0 0)" /><path d={`M${P(-430, 470, 260)}L${P(460, 470, 260)}L${P(460, 470)}L${P(-430, 470)}Z`} /><path d={`M${P(-430, 470, 200)}L${P(-430, 300, 200)}L${P(460, 300, 200)}L${P(460, 470, 200)}L${P(460, 470)}L${P(-430, 470)}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1230 500) scale(0.98)">
          <path d={`M${P(-430, 470, -36)}L${P(460, 470, -36)}L${P(460, -330, -36)}L${P(-430, -330, -36)}Z`} fill="#b5735f" opacity={0.3} transform="translate(0 44)" />
          <Box x={-430} y={-330} z={-36} a={890} b={800} h={36} c={['#a8dcb8', '#78b893', '#5fa07d']} />
          {/* kaki lima + jalan */}
          <path d={`M${P(-430, 200)}L${P(460, 200)}L${P(460, 310)}L${P(-430, 310)}Z`} fill="#f3e6d2" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${P(-430 + i * 80, 200)}L${P(-430 + i * 80, 310)}`} stroke="#d9c6a8" strokeWidth={3} />)}<path d={`M${P(-430, 310)}L${P(460, 310)}L${P(460, 470)}L${P(-430, 470)}Z`} fill="#6d7f8a" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${P(-410 + i * 100, 386)}L${P(-360 + i * 100, 386)}L${P(-360 + i * 100, 396)}L${P(-410 + i * 100, 396)}Z`} fill="#f7f3e6" />)}
          {/* pokok belakang */}
          {[[-330, -200], [-330, -30], [330, -230]].map(([x, y], i) => {const [q, w] = XY(x, y), s = wave(t, 2, i * 0.27) * 4; return <g key={i}><ellipse cx={q} cy={w} rx={40} ry={18} fill="#5fa07d" /><rect x={q - 7} y={w - 64} width={14} height={66} fill="#8a6244" /><circle cx={q + s} cy={w - 104} r={52} fill="#3f9a78" /><circle cx={q - 14 + s} cy={w - 120} r={29} fill="#6cc39a" /></g>;})}
          {/* bangunan */}
          <Box x={-230} y={-210} a={400} b={400} h={250} c={['#ffffff', '#fdf6ee', '#e6d5c6']} />
          <path d={FL(-230, X, Y, 0, 26)} fill="#22b07d" /><path d={FR(X, -210, Y, 0, 26)} fill="#1a8f66" />
          {/* tingkap depan */}
          <path d={FL(-206, -60, Y + 0.5, 44, 168)} fill="#bfe8f2" stroke="#fff" strokeWidth={7} />{[0, 1].map((j) => <g key={j}><path d={FL(-200, -66, Y + 1, 60 + j * 52, 64 + j * 52)} fill="#8a6244" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={FL(-194 + i * 26, -176 + i * 26, Y + 1, 64 + j * 52, 64 + j * 52 + [30, 38, 24, 34, 28][(i + j * 2) % 5])} fill={['#ff7f73', '#ffcf5c', '#22b07d', '#7ea7e8', '#f7a8c4'][(i + j) % 5]} />)}</g>)}<path d={FL(-206, -60, Y + 1.5, 44, 168)} fill="#fff" opacity={0.18 + 0.1 * wave(t, 2)} />
          {/* pintu */}
          <path d={FL(-40, 130, Y + 0.5, 0, 172)} fill="#3a5a52" /><path d={FL(-30, 120, Y + 0.6, 4, 164)} fill="#ffe9b0" /><path d={FL(20, 70, Y + 0.8, 4, 70)} fill="#c98f5c" /><path d={FL(16, 74, Y + 0.9, 66, 78)} fill="#e6b27a" />{[0, 1, 2].map((i) => <path key={i} d={FL(-24 + i * 50, 12 + i * 50, Y + 0.7, 112, 144)} fill={['#ff9d8f', '#9fd8b8', '#a8c4f0'][i]} />)}
          <path d={FL(-32 - d * 62, 44 - d * 62, Y + 2, 2, 166)} fill="#9fdbe8" opacity={0.86} stroke="#fff" strokeWidth={6} /><path d={FL(46 + d * 44, 122 + d * 44, Y + 2, 2, 166)} fill="#9fdbe8" opacity={0.86} stroke="#fff" strokeWidth={6} /><path d={`M${P(4 - d * 62, Y + 3, 40)}L${P(24 - d * 62, Y + 3, 140)}M${P(80 + d * 44, Y + 3, 40)}L${P(100 + d * 44, Y + 3, 140)}`} stroke="#fff" strokeWidth={6} opacity={0.6} />
          {/* tingkap sisi */}
          {[-170, -40, 90].map((y, i) => <g key={y}><path d={FR(X + 0.5, y, y + 80, 70, 170)} fill="#9fcfdd" stroke="#fff" strokeWidth={6} /><path d={FR(X + 1, y + 6, y + 74, 76, 76 + 40)} fill={['#ffcf5c', '#ff9d8f', '#8fd0b0'][i]} opacity={0.5} /></g>)}
          {/* kanopi belang */}
          {Array.from({length: 10}, (_, i) => {const x0 = -244 + i * 42, w = wave(t, 2, i * 0.08) * 3; return <g key={i}><path d={`M${P(x0, Y, 214)}L${P(x0 + 42, Y, 214)}L${P(x0 + 42, Y + 74, 174 + w)}L${P(x0, Y + 74, 174 + w)}Z`} fill={i % 2 ? '#ffffff' : '#22b07d'} /><path d={`M${P(x0, Y + 74, 174 + w)}L${P(x0 + 42, Y + 74, 174 + w)}L${P(x0 + 42, Y + 74, 158 + w)}Q${P(x0 + 21, Y + 74, 146 + w)} ${P(x0, Y + 74, 158 + w)}Z`} fill={i % 2 ? '#e4ede6' : '#1a8f66'} /></g>;})}
          {/* bumbung */}
          <Box x={-244} y={-224} z={250} a={428} b={428} h={26} c={['#c9efdc', '#22b07d', '#1a8f66']} /><path d={`M${P(-220, -200, 276)}L${P(160, -200, 276)}L${P(160, 180, 276)}L${P(-220, 180, 276)}Z`} fill="#a4dfc2" />
          <Box x={-170} y={-150} z={276} a={90} b={90} h={46} c={['#eef5f2', '#cfdeda', '#adc4bd']} />{(() => {const [x, y] = XY(-125, -105, 324); return <g transform={`translate(${x} ${y}) scale(1 0.55)`}><circle r={34} fill="#5d7a74" /><g transform={`rotate(${t * 360 * 4})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M0 0C8 -16 24 -26 30 -14C24 -4 10 2 0 0Z" transform={`rotate(${k * 90})`} fill="#dff0ea" />)}</g></g>;})()}
          {/* palang hijau berputar */}
          {(() => {const [x, y] = XY(40, 60, 276), k = Math.cos(a), th = Math.sin(a) * 26, cr = 'M-26 -84H26V-26H84V26H26V84H-26V26H-84V-26H-26Z'; return <g><path d={`M${x} ${y}V${y - 70}`} stroke="#5d7a74" strokeWidth={14} /><ellipse cx={x} cy={y} rx={34} ry={17} fill="#5d7a74" /><g transform={`translate(${x} ${y - 158 + wave(t, 2) * 4})`}>{Array.from({length: 9}, (_, i) => <path key={i} d={cr} transform={`translate(${th * (i / 8 - 0.5) * 2 * (k >= 0 ? 1 : -1)} 0) scale(${Math.abs(k) + 0.02} 1)`} fill="#12805a" />)}<path d={cr} transform={`translate(${th * (k >= 0 ? 1 : -1)} 0) scale(${Math.abs(k) + 0.02} 1)`} fill="#2fe09c" /><path d={cr} transform={`translate(${th * (k >= 0 ? 1 : -1)} 0) scale(${(Math.abs(k) + 0.02) * 0.72} 0.72)`} fill="#c9ffe6" opacity={0.65 + 0.35 * wave(t, 4)} /></g></g>;})()}
          {/* pasu, bangku */}
          {[[-206, 236], [150, 236]].map(([x, y], i) => {const [q, w] = XY(x, y, 0); return <g key={i}><path d={`M${q - 24} ${w - 32}H${q + 24}L${q + 17} ${w + 4}H${q - 17}Z`} fill="#e2806a" /><circle cx={q + wave(t, 2, i * 0.4) * 3} cy={w - 58} r={32} fill="#3f9a78" /><circle cx={q - 9} cy={w - 66} r={16} fill="#6cc39a" />{[0, 1, 2].map((k) => <circle key={k} cx={q - 16 + k * 16} cy={w - 52 - (k % 2) * 14} r={6} fill="#ffd9e2" />)}</g>;})}
          <g clipPath="url(#plot)">{van1(van)}</g>
        </g>
        {[[250, 190, 1], [620, 120, 0.7], [1720, 170, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} d="M-130 30C-150 -4 -104 -26 -80 -14C-66 -54 -4 -56 10 -20C40 -44 92 -24 88 6C118 4 130 30 112 30Z" fill="#fff" opacity={0.85} />)}
      </svg>
    </AbsoluteFill>
  );
};
