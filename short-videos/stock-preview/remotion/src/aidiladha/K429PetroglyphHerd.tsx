import React from 'react';
import {f1, H, Lg, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Ukiran batu purba: ibex, lembu tanduk panjang, unta, pusaran; lampu senget menyapu dari kiri ke kanan menerangi ukiran satu demi satu. */
const spiral = (n: number, r: number) => 'M' + times(46, (i) => { const k = i / 45, a = k * n * 6.2832; return `${f1(r * k * Math.cos(a))} ${f1(r * k * Math.sin(a))}`; }).join('L');
const G: {x: number; y: number; s: number; f: number; d: string; w: number}[] = [
  {x: 330, y: 560, s: 1.4, f: 1, w: 15, d: 'M-90 0C-40 -14 40 -12 84 -4L118 -46L150 -40M-86 2L-92 84M-66 4L-60 84M60 2L58 84M82 0L92 84M-90 0L-112 -18M122 -48C96 -120 20 -138 -44 -96M136 -46C122 -138 26 -172 -64 -124M84 -4L118 -46'},
  {x: 1010, y: 720, s: 1.6, f: -1, w: 18, d: 'M-110 -10C-50 -34 40 -30 96 -20L132 -38L158 -10M-106 -6L-108 78M-80 -4L-76 78M70 -10L68 78M92 -12L98 78M-112 -8C-134 10 -132 40 -138 58M-60 -6C-20 6 30 4 64 -4M128 -40C96 -78 100 -126 132 -150M136 -40C164 -74 186 -110 172 -150'},
  {x: 930, y: 310, s: 1.15, f: 1, w: 16, d: 'M-90 -4C-60 -24 -46 -28 -34 -60C-22 -84 10 -84 20 -56C30 -30 54 -24 74 -24C96 -24 96 -70 102 -96L132 -92M-88 0L-92 88M-66 0L-60 88M50 -14L48 88M72 -18L80 88M-90 0L-104 26M-60 -2C-20 8 20 4 52 -10'},
  {x: 610, y: 250, s: 1, f: 1, w: 13, d: spiral(3.2, 76)},
  {x: 1290, y: 400, s: 1.0, f: 1, w: 14, d: 'M-90 0C-40 -14 40 -12 84 -4L112 -40L140 -36M-86 2L-92 74M-66 4L-60 74M60 2L58 74M82 0L92 74M116 -42C96 -104 36 -118 -14 -86'},
  {x: 500, y: 890, s: 0.9, f: 1, w: 14, d: 'M-90 0C-40 -14 40 -12 84 -4L112 -40L140 -36M-86 2L-92 74M-66 4L-60 74M60 2L58 74M82 0L92 74M116 -42C96 -104 36 -118 -14 -86'},
  {x: 1330, y: 900, s: 1.0, f: 1, w: 13, d: 'M-38 0A38 38 0 1 0 38 0A38 38 0 1 0 -38 0' + times(12, (i) => { const a = (i / 12) * 6.2832; return `M${f1(54 * Math.cos(a))} ${f1(54 * Math.sin(a))}L${f1(84 * Math.cos(a))} ${f1(84 * Math.sin(a))}`; }).join('')},
];
export const K429PetroglyphHerd: React.FC = () => {
  const t = useT(), r = mulberry32(19), lx = 720 - 760 * Math.cos(6.28318 * t), ly = 520 + 120 * wave(t, 2);
  const grains = times(6, (k) => times(420, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('') + (k ? '' : ''));
  const strata = times(16, (i) => { const y = i * 72 + r() * 30, a = r() * 30; return `M-10 ${f1(y)}C400 ${f1(y - a)} 900 ${f1(y + a)} 1300 ${f1(y - a * 0.4)}S1800 ${f1(y + a)} 1930 ${f1(y)}`; });
  const cracks = times(7, () => { let x = r() * W, y = -10, d = `M${f1(x)} ${y}`; while (y < H * (0.3 + r() * 0.7)) { x += (r() - 0.5) * 60; y += 30 + r() * 50; d += `L${f1(x)} ${f1(y)}`; } return d; });
  return (
    <Svg bg="#8f4a26">
      <defs>
        <Lg id="rk" x2={1} s={[[0, '#a85a2e'], [0.45, '#8f4622'], [1, '#6a3118']]} /><Rg id="lp" s={[[0, '#ffd99a', 0.62], [0.4, '#ffb765', 0.3], [1, '#ffb765', 0]]} /><Rg id="dk" s={[[0, '#1a0803', 0], [0.2, '#1a0803', 0.12], [0.5, '#1a0803', 0.62], [1, '#1a0803', 0.7]]} />
      </defs>
      <rect width={W} height={H} fill="url(#rk)" />
      {strata.map((d, i) => <path key={i} d={d} stroke={i % 3 ? '#5c2a13' : '#d08a50'} strokeOpacity={i % 3 ? 0.28 : 0.3} strokeWidth={i % 4 ? 7 : 20} fill="none" />)}
      {grains.map((d, i) => <path key={i} d={d} stroke={['#3f1a0a', '#e0a063', '#5c2a13', '#f0bb80', '#2e1206', '#c67a42'][i]} strokeWidth={2.4 + i * 0.7} strokeLinecap="round" opacity={0.36} />)}
      {cracks.map((d, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={d} transform="translate(3 2)" stroke="#d99a5f" strokeOpacity={0.5} strokeWidth={3} /><path d={d} stroke="#2b0f05" strokeOpacity={0.75} strokeWidth={3.6} /></g>)}
      <circle cx={f1(lx)} cy={f1(ly)} r={760} fill="url(#lp)" />
      {G.map((g, i) => {
        const dx = g.x - lx, dy = g.y - ly, b = Math.exp(-((dx / 430) ** 2)), L = Math.hypot(dx, dy) || 1, sx = (dx / L) * 7, sy = (dy / L) * 7;
        return (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${g.f * g.s} ${g.s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={g.d} transform={`translate(${f1(sx * g.f)} ${f1(sy)})`} stroke="#ffd9a6" strokeOpacity={0.12 + 0.6 * b} strokeWidth={g.w} /><path d={g.d} transform={`translate(${f1(-sx * 0.7 * g.f)} ${f1(-sy * 0.7)})`} stroke="#250c03" strokeOpacity={0.35 + 0.5 * b} strokeWidth={g.w} />
            <path d={g.d} stroke="#d9a274" strokeWidth={g.w} strokeOpacity={0.62 + 0.38 * b} /><path d={g.d} stroke="#fff0d2" strokeWidth={g.w * 0.72} strokeOpacity={0.1 + 0.8 * b} strokeDasharray="1.5 9 4 7 2 12" /><path d={g.d} stroke="#8a4a26" strokeWidth={g.w * 0.5} strokeOpacity={0.7} strokeDasharray="1 13 2 19" />
          </g>
        );
      })}
      <circle cx={f1(lx)} cy={f1(ly)} r={3000} fill="url(#dk)" />
      <Vig c="#160602" o={0.6} cx={0.45} />
    </Svg>
  );
};
