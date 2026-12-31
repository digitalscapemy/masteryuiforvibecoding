import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Ruang wuduk isometrik: lima paip terbuka bergilir, air mengalir dalam longkang. */
const C = 0.866, S = 0.5, OX = 1000, OY = 420;
const iso = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * C, OY + (x + y) * S - z];
const poly = (p: [number, number, number][]) => 'M' + p.map((q) => iso(...q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z, a, b, h, c}) => (
  <g strokeLinejoin="round"><path d={poly([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} /><path d={poly([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} /><path d={poly([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} /></g>
);
const LX = 860, D = 470, WH = 430, TAPS = [100, 265, 430, 595, 760];
const mXZ = `matrix(${C} ${S} 0 -1 ${OX} ${OY})`; // dinding belakang (y=0): u=x, v=z
const mYZ = `matrix(${-C} ${S} 0 -1 ${OX} ${OY})`; // dinding kiri (x=0): u=y, v=z
const mXY = `matrix(${C} ${S} ${-C} ${S} ${OX} ${OY})`;
const Tile: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-32} y={-32} width={64} height={64} fill={k ? '#eaf7f8' : '#dff0f3'} stroke="#b9d9de" strokeWidth={2} />
    <rect x={-17} y={-17} width={34} height={34} fill="#1f77a6" /><rect x={-17} y={-17} width={34} height={34} fill="#1f77a6" transform="rotate(45)" /><circle r={11} fill="#ffffff" /><circle r={5} fill="#23b5b0" />
    {[[-32, -32], [32, -32], [32, 32], [-32, 32]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#23b5b0" />)}
  </g>
);
export const M404WuduTapsIso: React.FC = () => {
  const t = useT();
  const open = (i: number) => { const p = (((t - i / 5 + 0.3) % 1) + 1) % 1, s = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); }; return {hd: s(p / 0.05), tl: s((p - 0.5) / 0.05), v: s(p / 0.06) * (1 - s((p - 0.46) / 0.06))}; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe6ea" /><stop offset="1" stopColor="#7cc4cf" /></linearGradient>
          <linearGradient id="wa"><stop offset="0" stopColor="#7fdcf0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#4bb7dc" /></linearGradient>
          <clipPath id="ch"><path d={poly([[20, 110, -22], [LX, 110, -22], [LX, 210, -22], [20, 210, -22]])} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={1130} cy={985} rx={720} ry={80} fill="#3f8d9b" opacity={0.28} />
        <g transform="translate(290 92) scale(0.8)">
        <Box x={-24} y={-24} z={-90} a={LX + 24} b={D + 24} h={60} c={['#fff', '#e3eef0', '#c3d8dd']} />
        {/* lantai */}
        <path d={poly([[0, 0, 0], [LX, 0, 0], [LX, D, 0], [0, D, 0]])} fill="#f4fafa" />
        <g transform={mXY}>
          {Array.from({length: 14}, (_, i) => Array.from({length: 5}, (_, j) => <rect key={`${i}${j}`} x={i * 61.5} y={225 + j * 49} width={59} height={47} fill={(i + j) % 2 ? '#d3e8ea' : '#eef7f7'} />))}
          <rect x={0} y={0} width={LX} height={100} fill="#d3e8ea" />
        </g>
        {/* dinding */}
        <Box x={-24} y={-24} z={-30} a={LX + 24} b={24} h={WH + 30} c={['#fff', '#d9ecef', '#b7d2d8']} />
        <Box x={-24} y={0} z={-30} a={24} b={D} h={WH + 30} c={['#fff', '#b7d2d8', '#cfe3e7']} />
        <g transform={mXZ}>
          <rect width={LX} height={WH} fill="#f5fbfb" />
          {Array.from({length: 13}, (_, i) => Array.from({length: 3}, (_, j) => <Tile key={`${i}${j}`} x={38 + i * 65.5} y={36 + j * 64} k={(i + j) % 2} />))}
          <rect y={194} width={LX} height={16} fill="#1b5f8c" /><rect y={214} width={LX} height={5} fill="#e0b050" />
          {TAPS.map((x) => <g key={x}><path d={`M${x - 58} 234V330C${x - 58} 372 ${x - 20} 380 ${x} 404C${x + 20} 380 ${x + 58} 372 ${x + 58} 330V234Z`} fill="#c7e6ea" stroke="#23b5b0" strokeWidth={6} /><path d={`M${x} 362l8 16l-8 16l-8 -16Z`} fill="#e0b050" /></g>)}
        </g>
        <g transform={mYZ}>
          <rect width={D} height={WH} fill="#d5e9ec" />
          <path d="M130 70V270C130 330 190 345 235 385C280 345 340 330 340 270V70Z" fill="#a9d6de" stroke="#1b5f8c" strokeWidth={8} />
          <path d={Array.from({length: 5}, (_, i) => `M${156 + i * 40} 76V${300 + (2 - Math.abs(i - 2)) * 26}`).join('') + 'M136 140H334M136 210H334M136 280H334'} stroke="#1b5f8c" strokeWidth={5} />
          <rect y={0} width={D} height={56} fill="#1f77a6" /><rect y={60} width={D} height={5} fill="#e0b050" />
        </g>
        <path d={`M${iso(0, D, 0)}L${iso(0, 330, 0)}L${iso(330, 330, 0)}L${iso(430, D, 0)}Z`} fill="#fff" opacity={0.6} />
        {/* longkang */}
        <path d={poly([[20, 110, 0], [LX, 110, 0], [LX, 210, 0], [20, 210, 0]])} fill="#8bbcc8" />
        <path d={poly([[20, 110, 0], [LX, 110, 0], [LX, 110, -22], [20, 110, -22]])} fill="#6ea6b4" />
        <g clipPath="url(#ch)">
          <path d={poly([[20, 110, -22], [LX, 110, -22], [LX, 210, -22], [20, 210, -22]])} fill="#3fb3d6" />
          <g transform={`matrix(${C} ${S} ${-C} ${S} ${OX} ${OY + 22})`}>
            {[126, 142, 158, 174, 190, 202].map((y, i) => <path key={y} d={Array.from({length: 24}, (_, k) => `${k ? 'L' : 'M'}${k * 40} ${y + 4 * Math.sin(k * 1.3 + i)}`).join('')} stroke="#d8f8ff" strokeWidth={4} fill="none" strokeDasharray={`${40 + i * 6} ${80 - i * 6}`} strokeDashoffset={-t * 120 * (4 + (i % 3))} strokeLinecap="round" opacity={0.75} />)}
            {TAPS.map((x, i) => { const o = open(i); return [0, 1, 2].map((k) => { const p = (t * 8 + k / 3) % 1; return <circle key={`${i}${k}`} cx={x} cy={160} r={8 + p * 44} fill="none" stroke="#fff" strokeWidth={6 * (1 - p)} opacity={o.v * (1 - p)} />; }); })}
          </g>
        </g>
        <path d={poly([[20, 210, 4], [LX, 210, 4], [LX, 222, 4], [20, 222, 4]])} fill="#fff" />
        {/* paip + air + bangku */}
        <Box x={0} y={6} z={262} a={LX} b={12} h={12} c={['#f7d98f', '#d9a441', '#a8762a']} />
        {TAPS.map((x, i) => {
          const o = open(i), [sx, sy] = iso(x, 160, 240), y1 = iso(x, 160, -18)[1], a = sy + (y1 - sy) * o.tl, b = sy + (y1 - sy) * o.hd, w = 9 + wave(t, 10, i / 5) * 0.8;
          return (
            <g key={x}>
              {b - a > 1 && <g><rect x={sx - w} y={a} width={w * 2} height={b - a} rx={w} fill="url(#wa)" /><path d={`M${sx - 2} ${a + 4}V${b}`} stroke="#fff" strokeWidth={4} strokeDasharray="34 26" strokeDashoffset={-t * 60 * 14} /></g>}
              {o.v > 0.5 && Array.from({length: 6}, (_, k) => { const p = (t * 12 + k * 0.618) % 1, d = (k - 2.5) * 13; return <circle key={k} cx={sx + d * p * 1.5} cy={y1 - 130 * p * (1 - p)} r={5 * (1 - p) + 1.5} fill="#fff" />; })}
              <Box x={x - 9} y={18} z={258} a={18} b={150} h={18} c={['#fbe3a4', '#d9a441', '#b07d2c']} />
              <Box x={x - 11} y={148} z={236} a={22} b={24} h={24} c={['#fbe3a4', '#e2ae4c', '#b07d2c']} />
              <g transform={`translate(${iso(x, 84, 290)}) rotate(${o.v * 90})`}><rect x={-30} y={-7} width={60} height={14} rx={7} fill="#1f77a6" stroke="#fff" strokeWidth={3} /><circle r={9} fill="#e0b050" /></g>
            </g>
          );
        })}
        {TAPS.map((x) => <g key={x}><path d={poly([[x - 34, 300, 1], [x + 60, 300, 1], [x + 60, 372, 1], [x - 34, 372, 1]])} fill="#5a9aa8" opacity={0.3} /><Box x={x - 40} y={296} z={0} a={80} b={64} h={58} c={['#ffffff', '#cfe3e7', '#a9c8cf']} /><path d={poly([[x - 28, 306, 58.5], [x + 28, 306, 58.5], [x + 28, 350, 58.5], [x - 28, 350, 58.5]])} fill="#23b5b0" opacity={0.75} /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
