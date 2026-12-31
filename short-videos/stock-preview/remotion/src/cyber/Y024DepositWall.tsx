import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const CW = 176, CH = 120, C = 11, R = 9;
const BOX = Array.from({length: C * R}, (_, i) => ({x: (i % C) * CW - 8, y: Math.floor(i / C) * CH, i: i % C, j: Math.floor(i / C)}));
const GEM = ['#5fe6ff', '#ffcf5a', '#ff7aa8', '#8dffb0'];
/** Dinding kotak simpanan: gelombang serong membuka pintu kecil, cahaya data di dalam, kemudian tertutup. */
export const Y024DepositWall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#12241d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2d490" /><stop offset="0.45" stopColor="#c79a4c" /><stop offset="1" stopColor="#8a6126" /></linearGradient>
          <linearGradient id="e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dcb86f" /><stop offset="0.5" stopColor="#b58842" /><stop offset="1" stopColor="#77521f" /></linearGradient>
          <radialGradient id="k" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff6d9" /><stop offset="0.5" stopColor="#b98a3d" /><stop offset="1" stopColor="#5a3c12" /></radialGradient>
          {GEM.map((g, i) => <radialGradient key={g} id={`g${i}`}><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor={g} stopOpacity="0.95" /><stop offset="1" stopColor={g} stopOpacity="0.12" /></radialGradient>)}
          <radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.35" stopColor="#06120d" stopOpacity="0" /><stop offset="1" stopColor="#06120d" stopOpacity="0.72" /></radialGradient>
          <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1d3a2f" />
        {BOX.map((b, n) => {
          const o = Math.max(0, wave(t, 1, -(b.i + b.j * 0.8) / 20 + 0.1) - 0.45) / 0.55, k = o * o * (3 - 2 * o), a = k * 1.9, c = Math.cos(a), s = Math.sin(a), w = CW - 16, h = CH - 14, g = (b.i * 3 + b.j * 5) % 4;
          const x0 = b.x + 8, y0 = b.y + 7, ex = x0 + w * c, sk = 20 * s;
          return (
            <g key={n}>
              <rect x={x0} y={y0} width={w} height={h} rx={5} fill="#07120d" />
              {k > 0.01 && <><rect x={x0 + 10} y={y0 + 9} width={w - 20} height={h - 18} rx={4} fill="#10261d" /><ellipse cx={x0 + w / 2} cy={y0 + h / 2} rx={w * 0.5} ry={h * 0.5} fill={`url(#g${g})`} opacity={k} /><g transform={`translate(${x0 + w / 2} ${y0 + h / 2 + 4}) scale(${0.6 + 0.4 * k})`}><path d="M0 -26L24 -12V14L0 28L-24 14V-12Z" fill={GEM[g]} /><path d="M0 -26L24 -12L0 2L-24 -12Z" fill="#fff" opacity={0.75} /><path d="M0 2V28L24 14V-12Z" fill="#0b2018" opacity={0.3} /></g></>}
              <path d={`M${x0} ${y0}L${ex} ${y0 - sk}L${ex} ${y0 + h + sk}L${x0} ${y0 + h}Z`} fill={c > 0 ? ((b.i + b.j) % 2 ? 'url(#d)' : 'url(#e)') : '#7a5a2a'} stroke="#43290c" strokeWidth={2.5} strokeLinejoin="round" />
              {c > 0.12 && <g transform={`translate(${x0} ${y0 + h / 2}) scale(${c} 1)`}><rect x={9} y={-h / 2 + 9} width={w - 18} height={h - 18} rx={4} fill="none" stroke="#fff0c4" strokeWidth={2.5} opacity={0.55} /><rect x={24} y={-15} width={62} height={30} rx={4} fill="#f8eccb" stroke="#77521f" strokeWidth={3} /><rect x={33} y={-4} width={44} height={8} rx={4} fill="#c7ab72" /><circle cx={116} r={15} fill="url(#k)" stroke="#43290c" strokeWidth={2} /><circle cx={116} cy={-2} r={4} fill="#221405" /><path d="M114 -1h4l2 9h-8Z" fill="#221405" /><circle cx={142} r={5} fill="url(#k)" /></g>}
              {k > 0.01 && <path d={`M${x0} ${y0}L${ex} ${y0 - sk}L${ex} ${y0 + h + sk}L${x0} ${y0 + h}Z`} fill="#1a0f04" opacity={0.45 * Math.min(1, s * k * 1.4)} />}
            </g>
          );
        })}
        <path d="M-300 0H-60L300 1080H60Z" fill="url(#sw)" transform={`translate(${-200 + t * 2600} 0)`} />
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
