import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {G, seq, sm, Sv} from './P0601StartCorral';

const pine = (x: number, y: number, h: number, w: number) => `M${x - w * 0.07} ${y}V${y - h * 0.2}` + [0, 1, 2, 3].map((i) => `L${x - w * (0.5 - i * 0.1)} ${y - h * (0.16 + i * 0.2)}L${x - w * (0.17 - i * 0.03)} ${y - h * (0.37 + i * 0.19)}`).join('') + `L${x} ${y - h}` + [3, 2, 1, 0].map((i) => `L${x + w * (0.17 - i * 0.03)} ${y - h * (0.37 + i * 0.19)}L${x + w * (0.5 - i * 0.1)} ${y - h * (0.16 + i * 0.2)}`).join('') + `L${x + w * 0.07} ${y - h * 0.2}V${y}Z`;
const r = mulberry32(21), COL = ['#b9d6bf', '#8fbca0', '#5f9a80', '#35735f', '#1b5247', '#0c342f'];
const LAY = COL.map((c, k) => { const y = 520 + k * 92, n = 13 - k * 1.5; return {c, y, tr: seq(Math.round(n), (i) => { const x = (i + 0.5 + (r() - 0.5) * 0.7) * (W / n); return {x: Math.abs(x - 960) < 150 + k * 62 ? x + (x < 960 ? -1 : 1) * (190 + k * 55) : x, h: 250 + k * 75 + r() * 130, w: 130 + k * 42}; }), g: seq(9, () => r() * 34)}; });
/** Laluan denai hutan pain potongan kertas dengan reben penanda oren. */
export const P0607ForestFlags: React.FC = () => {
  const t = useT();
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#f6ecd2'], [1, '#d5e5cd']]} /><G id="f" s={[[0, '#fdf7e4', 0], [0.5, '#fdf7e4', 0.5], [1, '#fdf7e4', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={330} r={150} fill="#fbd99a" /><circle cx={960} cy={330} r={108} fill="#fff1cf" />
      {LAY.map((l, k) => {
        const dx = 9 * (k + 1) * wave(t, 1, k * 0.08), pw = 26 + k * k * 15, px = 960 + Math.sin(k * 1.7) * 52, nx = 960 + Math.sin((k + 1) * 1.7) * 52, nw = 26 + (k + 1) ** 2 * 15;
        const sh = l.tr.map((a) => pine(a.x, l.y + 24, a.h, a.w)).join('') + sm(l.g.map((g, i) => [i * 260 - 80, l.y + g])) + 'V1120H-80Z';
        return (
          <g key={k}>
            <g transform={`translate(${dx * 0.5} 0)`}><path d={sh} fill="#0a2a25" opacity={0.18} transform="translate(9 11)" /><path d={sh} fill={l.c} /></g>
            <path d={`M${px - pw} ${l.y + 22}Q${(px + nx) / 2 - (pw + nw) / 2 + 30} ${l.y + 60} ${nx - nw} ${l.y + 125}H${nx + nw}Q${(px + nx) / 2 + (pw + nw) / 2 + 30} ${l.y + 60} ${px + pw} ${l.y + 22}Z`} fill={['#f1dfb6', '#ead3a4', '#dfc18d', '#cfa971', '#b98d58', '#9c7143'][k]} />
            {k > 0 && [-1, 1].map((d) => { const s = 0.3 + k * 0.24, x = px + d * (pw + 34 + k * 12), y = l.y + 46, w = (q: number) => 15 * s * wave(t, 3, q + k * 0.17 + d * 0.1); return (
              <g key={d} transform={`translate(${x} ${y})`}><path d={`M${-5 * s} 0V${-170 * s}H${5 * s}V0Z`} fill="#6b4a2f" />
                <path d={`M0 ${-166 * s}C${40 * s} ${-180 * s + w(0)} ${70 * s} ${-140 * s + w(0.2)} ${128 * s} ${-158 * s + w(0.4)}L${116 * s} ${-138 * s + w(0.4)}L${126 * s} ${-120 * s + w(0.4)}C${72 * s} ${-106 * s + w(0.2)} ${40 * s} ${-144 * s + w(0)} 0 ${-130 * s}Z`} fill="#f47a2b" />
                <path d={`M0 ${-166 * s}C${40 * s} ${-180 * s + w(0)} ${70 * s} ${-140 * s + w(0.2)} ${128 * s} ${-158 * s + w(0.4)}l${-3 * s} ${6 * s}C${72 * s} ${-130 * s + w(0.2)} ${40 * s} ${-170 * s + w(0)} 0 ${-156 * s}Z`} fill="#ffb26e" /></g>); })}
            {k < 5 && <ellipse cx={960 + 260 * wave(t, 1, k * 0.21)} cy={l.y + 62} rx={1250} ry={64} fill="url(#f)" opacity={0.75 - k * 0.1} />}
          </g>
        );
      })}
    </Sv>
  );
};
