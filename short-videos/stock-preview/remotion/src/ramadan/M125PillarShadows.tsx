import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Masjid Juma Khiva dilihat tegak dari atas: bayang berpuluh tiang kayu berpusing seperti jam matahari mengelilingi ruang terbuka. */
const GX = 9, GY = 6, SX = 226, SY = 200;
const r = mulberry32(23);
type C = {x: number; y: number; k: number; rot: number};
const COLS: C[] = Array.from({length: GX * GY}, (_, i) => ({x: 960 + ((i % GX) - (GX - 1) / 2) * SX, y: 540 + (Math.floor(i / GX) - (GY - 1) / 2) * SY, k: Math.floor(r() * 3), rot: r() * 45})).filter((c) => !(Math.abs(c.x - 960) < 300 && Math.abs(c.y - 540) < 200));
const TILES = Array.from({length: 11 * 21}, (_, i) => ({x: (i % 21) * 96 - 20, y: Math.floor(i / 21) * 102 - 20, l: r()}));
const star = (n: number, a: number, b: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const q = i % 2 ? b : a, th = (i * Math.PI) / n; return `${(Math.cos(th) * q).toFixed(1)} ${(Math.sin(th) * q).toFixed(1)}`; }).join('L') + 'Z';
const RUG = ['#a7352c', '#1f4a6e', '#7d2438'];

export const M125PillarShadows: React.FC = () => {
  const t = useT(), a = t * TAU + 0.5, len = 178 + 46 * Math.cos(TAU * t * 2), dx = Math.cos(a), dy = Math.sin(a);
  const warm = 0.5 + 0.5 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#e9c890'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sh" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={dx * len * 1.15} y2={dy * len * 1.15}><stop offset="0" stopColor="#2b2f63" stopOpacity="0.62" /><stop offset="0.6" stopColor="#3a3a70" stopOpacity="0.4" /><stop offset="1" stopColor="#3a3a70" stopOpacity="0.05" /></linearGradient>
          <radialGradient id="wd" cx="0.38" cy="0.34"><stop offset="0" stopColor="#d99b5c" /><stop offset="0.6" stopColor="#99592c" /><stop offset="1" stopColor="#5a2f16" /></radialGradient>
          <radialGradient id="cent"><stop offset="0" stopColor="#fff4cf" stopOpacity="0.95" /><stop offset="0.6" stopColor="#ffeab4" stopOpacity="0.45" /><stop offset="1" stopColor="#ffeab4" stopOpacity="0" /></radialGradient>
          <linearGradient id="day" gradientUnits="userSpaceOnUse" x1={960 - dx * 900} y1={540 - dy * 900} x2={960 + dx * 900} y2={540 + dy * 900}><stop offset="0" stopColor="#ffd58a" stopOpacity="0.34" /><stop offset="1" stopColor="#3b2b66" stopOpacity="0.3" /></linearGradient>
        </defs>
        {TILES.map((q, i) => <rect key={i} x={q.x} y={q.y} width={93} height={99} rx={3} fill={`hsl(${35 + q.l * 5} ${56 + q.l * 10}% ${72 + q.l * 8}%)`} />)}
        <path d={TILES.map((q) => `M${q.x + 14 + q.l * 40} ${q.y + 20 + q.l * 50}l${8 + q.l * 14} ${-3 + q.l * 6}`).join('')} stroke="#a9793f" strokeWidth={2} opacity={0.35} />
        {/* permaidani sepanjang lorong */}
        {[0, 1, 2, 3, 4].map((j) => { const y = 540 + (j - 2) * SY; return [[-20, 640], [1280, 660]].map(([x, w], q) => (j === 2 || j === 1 || j === 3 || true) && <g key={`${j}${q}`} transform={`translate(${x} ${y - 42})`}><rect x={3} y={5} width={w} height={84} fill="#5a3a24" opacity={0.3} /><rect width={w} height={84} fill={RUG[(j + q) % 3]} /><rect x={0} y={8} width={w} height={68} fill="none" stroke="#f0cf8a" strokeWidth={4} /><rect x={0} y={16} width={w} height={52} fill="none" stroke="#f0cf8a" strokeWidth={1.6} />{Array.from({length: Math.floor(w / 62)}, (_, i) => <g key={i} transform={`translate(${34 + i * 62} 42)`}><path d="M0 -19L22 0L0 19L-22 0Z" fill={i % 2 ? '#f0cf8a' : '#e58a3c'} /><path d="M0 -10L11 0L0 10L-11 0Z" fill={i % 2 ? '#7d2438' : '#173a58'} /></g>)}{q === 0 ? Array.from({length: 12}, (_, i) => <path key={i} d={`M${w} ${3 + i * 7}h12`} stroke="#f6e3b8" strokeWidth={3} />) : Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${3 + i * 7}h-12`} stroke="#f6e3b8" strokeWidth={3} />)}</g>); })}
        {/* ruang terbuka tengah */}
        <rect x={652} y={326} width={616} height={428} fill="#c79a5c" /><rect x={664} y={338} width={592} height={404} fill="#f8e4b6" /><rect x={680} y={354} width={560} height={372} fill="none" stroke="#1f7f86" strokeWidth={8} /><rect x={694} y={368} width={532} height={344} fill="none" stroke="#c4693f" strokeWidth={3} />
        {[[694, 368], [1226, 368], [694, 712], [1226, 712]].map(([x, y], i) => <path key={i} d={star(8, 30, 20)} transform={`translate(${x} ${y})`} fill="#1f7f86" stroke="#f8e4b6" strokeWidth={4} />)}
        <ellipse cx={960} cy={540} rx={460} ry={330} fill="url(#cent)" opacity={0.75 + 0.2 * warm} />
        {/* bayang: badan tiang meruncing + kepala tiang */}
        {COLS.map((c, i) => { const nx = -dy, ny = dx; return <g key={i} transform={`translate(${c.x} ${c.y})`}><path d={`M${nx * 27} ${ny * 27}L${dx * len * 0.82 + nx * 15} ${dy * len * 0.82 + ny * 15}L${dx * len * 0.86 + nx * 40} ${dy * len * 0.86 + ny * 40}L${dx * len + nx * 44} ${dy * len + ny * 44}L${dx * len - nx * 44} ${dy * len - ny * 44}L${dx * len * 0.86 - nx * 40} ${dy * len * 0.86 - ny * 40}L${dx * len * 0.82 - nx * 15} ${dy * len * 0.82 - ny * 15}L${-nx * 27} ${-ny * 27}Z`} fill="url(#sh)" /></g>; })}
        {/* tiang: tapak, batang condong perspektif, kepala */}
        {COLS.map((c, i) => { const px = (c.x - 960) * 0.085, py = (c.y - 540) * 0.085, n = Math.hypot(px, py) || 1, ux = -py / n, uy = px / n; return (
          <g key={i} transform={`translate(${c.x} ${c.y})`}>
            <path d={star(8, 47, 43)} fill="#cbb48c" stroke="#8d6f45" strokeWidth={3} /><circle r={35} fill="#b39563" stroke="#7a5a34" strokeWidth={2.5} />
            <path d={`M${ux * 27} ${uy * 27}L${px + ux * 23} ${py + uy * 23}L${px - ux * 23} ${py - uy * 23}L${-ux * 27} ${-uy * 27}Z`} fill="#6b3a1c" /><path d={`M${ux * 9} ${uy * 9}L${px + ux * 8} ${py + uy * 8}M${-ux * 9} ${-uy * 9}L${px - ux * 8} ${py - uy * 8}`} stroke="#c98a4d" strokeWidth={3} opacity={0.6} />
            <g transform={`translate(${px} ${py})`}><g transform={`translate(${dx * 7} ${dy * 7})`}><circle r={33} fill="#2b1a28" opacity={0.32} /></g><circle r={32} fill="url(#wd)" stroke="#3f1f0e" strokeWidth={2.5} /><g transform={`rotate(${c.rot})`}><path d={star([8, 6, 12][c.k], 26, [15, 13, 18][c.k])} fill="#7a4320" stroke="#eab877" strokeWidth={2.4} /><path d={star([8, 6, 12][c.k], 13, 7)} fill="#eab877" /><circle r={3.6} fill="#5a2f16" /></g>
              <path d={`M${Math.cos(a + Math.PI - 0.9) * 28} ${Math.sin(a + Math.PI - 0.9) * 28}A28 28 0 0 1 ${Math.cos(a + Math.PI + 0.9) * 28} ${Math.sin(a + Math.PI + 0.9) * 28}`} stroke="#ffe7b0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} /></g>
          </g>); })}
        <rect width={W} height={H} fill="url(#day)" />
      </svg>
    </AbsoluteFill>
  );
};
