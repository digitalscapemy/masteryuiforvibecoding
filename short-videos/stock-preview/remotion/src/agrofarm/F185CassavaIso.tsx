import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ladang ubi kayu isometrik: bongkah tanah terangkat bergilir mendedahkan ubi di bawahnya. */
const A = 118, B = 60, D = 86, NX = 5, NY = 4, OX = 760, OY = 300; // separuh lebar, separuh tinggi, tebal bongkah
const iso = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * A, OY + (x + y) * B - z];
const TUB = Array.from({length: NX * NY}, (_, i) => { const r = mulberry32(i * 7 + 2); return Array.from({length: 6}, (_, k) => ({x: -62 + k * 25 + (r() - 0.5) * 12, l: 78 + r() * 74, w: 12 + r() * 6, a: -30 + k * 12 + (r() - 0.5) * 10})); });
const STON = Array.from({length: NX * NY}, (_, i) => { const r = mulberry32(i * 3 + 50); return Array.from({length: 12}, () => ({u: 0.06 + r() * 0.86, v: 0.2 + r() * 0.7, s: 3 + r() * 6, f: r() > 0.5, c: r() > 0.5})); });
const Leaf: React.FC<{x: number; y: number; a: number; s: number; c: string; d: string}> = ({x, y, a, s, c, d}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * 0.72})`}>{[-78, -50, -24, 0, 24, 50, 78].map((k, i) => <path key={i} transform={`rotate(${k})`} d="M0 0C-8 -18 -9 -40 0 -62C9 -40 8 -18 0 0Z" fill={i % 2 ? c : d} />)}</g>;
const Plant: React.FC<{t: number; p: number}> = ({t, p}) => { const sw = wave(t, 2, p) * 5; const LV = [[-34, -92, -62], [36, -88, 60], [-20, -124, -28], [26, -128, 30], [-44, -62, -96], [46, -58, 96], [0, -148, 0], [6, -84, 8]]; return (
  <g><path d={`M-4 6C-6 -30 ${-4 + sw * 0.3} -60 ${sw * 0.5} -100L${sw * 0.5 + 6} -100C${6 + sw * 0.3} -60 6 -30 6 6Z`} fill="#9a5b45" /><path d="M-5 -14h10M-4 -34h10M-3 -54h9M-2 -74h9" stroke="#6d3a2c" strokeWidth={2.4} />
    {LV.map(([x, y, a], i) => { const X = x + sw * (-y / 120), Y = y; return <g key={i}><path d={`M${sw * 0.4 + 3} ${Math.max(-98, y + 26)}Q${X * 0.6} ${y + 10} ${X} ${Y}`} stroke="#c9503f" strokeWidth={3.2} fill="none" /><Leaf x={X} y={Y} a={a + wave(t, 2, p + i * 0.1) * 5} s={0.86} c={i % 2 ? '#2f8f4a' : '#48a854'} d={i % 2 ? '#48a854' : '#6fc163'} /></g>; })}</g>
); };

export const F185CassavaIso: React.FC = () => {
  const t = useT();
  const lift = (x: number, y: number) => { const u = (((t * 2 - (x + y * 1.6) / 11) % 1) + 1) % 1, w = 0.42; return u < w ? Math.sin((Math.PI * u) / w) ** 2 : 0; };
  const cells = Array.from({length: NX * NY}, (_, i) => ({x: i % NX, y: Math.floor(i / NX), i})).sort((a, b) => a.x + a.y - b.x - b.y);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe3c6" /><stop offset="1" stopColor="#f0b98a" /></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1f14" /><stop offset="1" stopColor="#6b3020" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M${iso(-0.3, -0.3, -190)}L${iso(NX + 0.3, -0.3, -190)}L${iso(NX + 0.3, NY + 0.3, -190)}L${iso(-0.3, NY + 0.3, -190)}Z`} fill="#c98456" opacity={0.45} transform="translate(30 40)" />
        {/* tapak */}
        <path d={`M${iso(-0.12, NY + 0.12, -D)}L${iso(NX + 0.12, NY + 0.12, -D)}L${iso(NX + 0.12, NY + 0.12, -D - 64)}L${iso(-0.12, NY + 0.12, -D - 64)}Z`} fill="#a44f30" /><path d={`M${iso(NX + 0.12, -0.12, -D)}L${iso(NX + 0.12, NY + 0.12, -D)}L${iso(NX + 0.12, NY + 0.12, -D - 64)}L${iso(NX + 0.12, -0.12, -D - 64)}Z`} fill="#7f3822" />
        <path d={`M${iso(-0.12, -0.12, -D)}L${iso(NX + 0.12, -0.12, -D)}L${iso(NX + 0.12, NY + 0.12, -D)}L${iso(-0.12, NY + 0.12, -D)}Z`} fill="#5a2818" />
        {cells.map(({x, y, i}) => {
          const e = lift(x, y), z = e * 225, g = 0.035, P = (a: number, b: number, h: number) => iso(x + g + a * (1 - 2 * g), y + g + b * (1 - 2 * g), h), top = [P(0, 0, z), P(1, 0, z), P(1, 1, z), P(0, 1, z)], bot = [P(0, 0, z - D), P(1, 0, z - D), P(1, 1, z - D), P(0, 1, z - D)], c = P(0.5, 0.5, z);
          return (
            <g key={i}>
              {e > 0.01 && <path d={`M${P(0.08, 0.08, -D + 1)}L${P(0.92, 0.08, -D + 1)}L${P(0.92, 0.92, -D + 1)}L${P(0.08, 0.92, -D + 1)}Z`} fill="#2b100a" opacity={0.75} />}
              {e > 0.02 && TUB[i].map((q, k) => { const cx = (bot[0][0] + bot[2][0]) / 2 + q.x * 0.8, cy = (bot[0][1] + bot[2][1]) / 2 + 12 - Math.abs(k - 2.5) * 4, l = q.l * Math.min(1, e * 1.4) * 0.92; return <g key={k} transform={`translate(${cx} ${cy}) rotate(${-q.a * 0.8 + wave(t, 2, i * 0.1 + k * 0.1) * 3})`}><path d={`M${-q.w} 0C${-q.w * 1.3} ${l * 0.45} ${-q.w * 0.6} ${l * 0.85} 0 ${l}C${q.w * 0.6} ${l * 0.85} ${q.w * 1.3} ${l * 0.45} ${q.w} 0Z`} fill={k % 2 ? '#a8623f' : '#bd7850'} /><path d={`M${q.w * 0.2} 0C${q.w * 0.5} ${l * 0.45} ${q.w * 0.3} ${l * 0.8} 0 ${l}C${q.w * 0.6} ${l * 0.85} ${q.w * 1.3} ${l * 0.45} ${q.w} 0Z`} fill="#6d3622" opacity={0.6} /><path d={`M${-q.w * 0.7} ${l * 0.25}h${q.w * 0.9}M${-q.w * 0.6} ${l * 0.5}h${q.w * 0.8}`} stroke="#f0c39a" strokeWidth={2.4} opacity={0.7} /></g>; })}
              <path d={`M${top[3]}L${top[2]}L${bot[2]}L${bot[3]}Z`} fill="#c0633c" /><path d={`M${top[1]}L${top[2]}L${bot[2]}L${bot[1]}Z`} fill="#8f4128" />
              <path d={`M${P(0, 1, z - D * 0.2)}L${P(1, 1, z - D * 0.2)}L${P(1, 1, z - D * 0.62)}L${P(0, 1, z - D * 0.5)}Z`} fill="#d37b4d" opacity={0.6} /><path d={`M${P(1, 0, z - D * 0.5)}L${P(1, 1, z - D * 0.62)}L${P(1, 1, z - D * 0.2)}L${P(1, 0, z - D * 0.2)}Z`} fill="#a4502f" opacity={0.7} />
              {STON[i].map((s, k) => { const p = s.f ? P(s.u, 1, z - D * s.v) : P(1, s.u, z - D * s.v); return <ellipse key={k} cx={p[0]} cy={p[1]} rx={s.s} ry={s.s * 0.7} fill={s.c ? '#eab183' : '#5f2818'} opacity={0.8} />; })}
              <path d={`M${top.map(String).join('L')}Z`} fill="#8a4a2c" /><path d={`M${P(0.06, 0.06, z)}L${P(0.94, 0.06, z)}L${P(0.94, 0.94, z)}L${P(0.06, 0.94, z)}Z`} fill="#9d5936" />
              <ellipse cx={c[0]} cy={c[1] + 4} rx={66} ry={32} fill="#7a3d23" /><ellipse cx={c[0] - 6} cy={c[1] - 4} rx={52} ry={24} fill="#b56c43" />
              {[[0.16, 0.2], [0.82, 0.24], [0.2, 0.84], [0.84, 0.8]].map(([a, b], k) => { const p = P(a, b, z); return <path key={k} d={`M${p[0] - 9} ${p[1]}q4 -16 0 -20M${p[0]} ${p[1]}q0 -18 6 -24M${p[0] + 7} ${p[1]}q4 -10 10 -14`} stroke="#7fbf5a" strokeWidth={3.6} fill="none" strokeLinecap="round" />; })}
              <g transform={`translate(${c[0]} ${c[1] - 6}) scale(0.7)`}><ellipse cx={26} cy={12} rx={54} ry={18} fill="#4a1f14" opacity={0.3} /><Plant t={t} p={i * 0.13} /></g>
              {e > 0.05 && [0, 1, 2, 3, 4].map((k) => { const p = P(0.1 + k * 0.2, 1, z - D), u = (t * 8 + k * 0.23 + i * 0.1) % 1; return <circle key={k} cx={p[0]} cy={p[1] + u * u * z} r={(4 + (k % 3) * 2) * Math.min(1, e * 2) * (1 - u * 0.6)} fill="#8f4128" opacity={Math.sin(Math.PI * u)} />; })}
            </g>
          );
        })}
        {[[1500, 180, 1], [1730, 320, 0.66]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 34} ${y}) scale(${s})`}><path d="M-130 30A44 44 0 0 1 -110 -40A70 70 0 0 1 20 -72A60 60 0 0 1 110 -30A36 36 0 0 1 120 30Z" fill="#fff8ec" /><path d="M-130 30A44 44 0 0 1 -136 0C-60 22 60 22 146 2A36 36 0 0 1 120 30Z" fill="#f3cfa6" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
