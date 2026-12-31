import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Grid Bauhaus: blok suku bulatan berputar suku pusingan dan tersusun menjadi tiga kambing geometri, kemudian berpusing semula. */
const C = {r: '#d8432f', b: '#1f4e9c', y: '#f2b632', k: '#1c1a1d', w: '#f5ecd9', g: '#c9bfa9', o: '#ec7a3c'};
const S = 108; // 10 baris x 17.8 lajur
type Cell = {f: string; bg: string; k: 'q' | 'h' | 'c' | 't' | 's' | 'l' | 'e' | 'n' | 'b' | 'x' | 'm' | '.'; r: number; g?: string};
const GOAT = [ // 6 lajur x 5 baris, menghadap kanan
  ['.', '.', '.', '.', 'n:0:H', '.'], ['.', '.', '.', 'q:3:B', 'e:0:B', 'm:0:B'], ['q:3:B', 's:0:B', 's:0:B', 's:0:B', 's:0:B', 'b:0:F'], ['s:0:B', 'c:0:B', 's:0:B', 's:0:B', 'q:1:B', '.'], ['l:0:L', '.', '.', 'l:0:L', '.', '.'],
];
const HERD = [{x: 11, y: 0, m: {H: C.k, B: C.r, F: C.y, L: C.k}, bg: C.w}, {x: 11, y: 5, m: {H: C.y, B: C.b, F: C.w, L: C.y}, bg: C.k}, {x: 4, y: 5, m: {H: C.b, B: C.y, F: C.r, L: C.k}, bg: C.g}];
const COLS = 18, ROWS = 10;
const GRID: Cell[] = Array.from({length: COLS * ROWS}, (_, i) => {
  const x = i % COLS, y = Math.floor(i / COLS), n = (x * 7 + y * 13 + x * y * 3) % 11;
  for (const h of HERD) { const gx = x - h.x, gy = y - h.y; if (gx >= 0 && gx < 6 && gy >= 0 && gy < 5) { const s = GOAT[gy][gx]; if (s === '.') return {f: C.w, bg: h.bg, k: '.', r: 0}; const [k, r, p] = s.split(':'); return {f: h.m[p as 'H'], bg: h.bg, k: k as Cell['k'], r: +r, g: h.m.F}; } }
  if (x < 10 && y < 5) return {f: C.w, bg: C.w, k: '.', r: 0};
  const bg = [C.k, C.b, C.w, C.r, C.g, C.y][(x + y * 2) % 6], f = [C.y, C.w, C.o, C.w, C.k, C.r][(x + y * 2) % 6];
  return {f, bg, k: (['q', 'h', 'c', 't', 'q', 'x', 'h', 'q', 'c', 't', 'x'] as const)[n], r: n % 4};
});
const ease = (u: number) => (u < 0.5 ? 16 * u ** 5 : 1 - (-2 * u + 2) ** 5 / 2);
const Shape: React.FC<{c: Cell; blink: number}> = ({c, blink}) => {
  const h = S / 2, f = c.f;
  switch (c.k) {
    case 'q': return <path d={`M${-h} ${h}V${-h}A${S} ${S} 0 0 1 ${h} ${h}Z`} fill={f} />;
    case 'h': return <><path d={`M${-h} ${h}A${h} ${h} 0 0 1 ${h} ${h}Z`} fill={f} transform={`translate(0 0)`} /><path d={`M${-h} 0A${h} ${h} 0 0 1 ${h} 0Z`} fill={f} opacity={0.55} /></>;
    case 'c': return <><circle r={h} fill={f} /><circle r={h * 0.5} fill={c.bg} /></>;
    case 't': return <path d={`M${-h} ${-h}H${h}L${-h} ${h}Z`} fill={f} />;
    case 's': return <rect x={-h - 0.5} y={-h - 0.5} width={S + 1} height={S + 1} fill={f} />;
    case 'l': return <><rect x={-h} y={-h} width={S * 0.24} height={S} fill={f} /><rect x={h - S * 0.36} y={-h} width={S * 0.24} height={S} fill={f} /></>;
    case 'e': return <><rect x={-h - 0.5} y={-h - 0.5} width={S + 1} height={S + 1} fill={f} /><circle cx={h * 0.42} cy={-h * 0.2} r={17} fill={C.w} /><ellipse cx={h * 0.47} cy={-h * 0.2} rx={8} ry={8 * blink} fill={C.k} /><path d={`M${-h} ${-h * 0.55}Q${-h * 0.2} ${-h * 0.5} ${-h * 0.1} ${-h * 0.2}Q${-h * 0.2} ${h * 0.7} ${-h * 0.75} ${h * 0.9}Z`} fill={c.g} /></>;
    case 'm': return <><path d={`M${-h} ${-h * 0.62}L${h * 0.35} ${-h * 0.05}Q${h * 0.8} ${h * 0.12} ${h * 0.8} ${h * 0.5}V${h}H${-h}Z`} fill={f} /><circle cx={h * 0.42} cy={h * 0.3} r={7} fill={C.k} /><path d={`M${h * 0.8} ${h * 0.68}H${h * 0.05}`} stroke={C.k} strokeWidth={6} /></>;
    case 'n': return <path d={`M${h * 0.75} ${h}A${S * 0.95} ${S * 0.95} 0 0 0 ${-h} ${-h * 0.75}A${S * 0.62} ${S * 0.62} 0 0 1 ${h * 0.02} ${h}Z`} fill={f} />;
    case 'b': return <path d={`M${-h * 0.3} ${-h}H${h * 0.45}L${h * 0.1} ${h * 0.95}Z`} fill={f} />;
    case 'x': return <>{[0, 1, 2, 3].map((i) => <rect key={i} x={-h} y={-h + (i * S) / 4} width={S} height={S / 8} fill={f} />)}</>;
    default: return null;
  }
};
export const K022BauhausHerd: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.w}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#1c1a1d" stopOpacity=".16" /></linearGradient><pattern id="gr" width="240" height="240" patternUnits="userSpaceOnUse">{Array.from({length: 110}, (_, i) => <circle key={i} cx={(i * 71) % 240} cy={(i * 127) % 240} r={0.7 + (i % 4) * 0.45} fill={i % 2 ? '#fff' : '#1c1a1d'} opacity={i % 2 ? 0.35 : 0.16} />)}</pattern></defs>
        {GRID.map((c, i) => {
          const x = i % COLS, y = Math.floor(i / COLS), d = (x + y * 0.7) / 34; let turn = 0;
          const inHerd = HERD.some((h) => x >= h.x && x < h.x + 6 && y >= h.y && y < h.y + 5);
          const seg = inHerd ? [0.3, 0.38, 0.46, 0.54] : [0.05, 0.3, 0.55, 0.8]; // kawanan: pecah & bercantum; latar: sentiasa bergilir
          for (const s of seg) turn += ease(Math.max(0, Math.min(1, (((t - d * (inHerd ? 0.5 : 0.3)) - s + 1) % 1 < 0.999 ? (t - d * (inHerd ? 0.35 : 0.2) - s + 0.0) : 0) / 0.075)));
          const blink = Math.abs(((t * 3) % 1) - 0.1) < 0.03 ? 0.15 : 1, a = (turn % 4) * 90, k = 1 - 0.16 * Math.sin(Math.PI * (turn % 1)) ** 2;
          return <g key={i} transform={`translate(${x * S + S / 2 - 12} ${y * S + S / 2})`}><rect x={-S / 2 - 0.5} y={-S / 2 - 0.5} width={S + 1} height={S + 1} fill={c.bg} /><g transform={`rotate(${a + c.r * 90}) scale(${k})`}><Shape c={c} blink={blink} /></g></g>;
        })}
        <rect width={W} height={H} fill="url(#gr)" /><rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
