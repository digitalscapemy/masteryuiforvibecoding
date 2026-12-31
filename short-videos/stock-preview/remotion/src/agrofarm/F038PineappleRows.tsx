import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ladang nanas dari atas, corak geometri: roset daun runcing dan buah oren; kamera menatal satu jubin, lorong kosong di tengah. */
const TW = 230, TH = 200, NX = 12, NY = 8; // jubin zigzag
const VAR = (() => { const r = mulberry32(38); return Array.from({length: 16}, () => ({r: r() * 360, s: 0.92 + r() * 0.16, p: r(), f: r() > 0.12})); })();
const leaf = (l: number, w: number) => `M0 0L${w} ${-l * 0.3}L${w * 0.7} ${-l * 0.66}L0 ${-l}L${-w * 0.7} ${-l * 0.66}L${-w} ${-l * 0.3}Z`;
const half = (l: number, w: number) => `M0 0L${w} ${-l * 0.3}L${w * 0.7} ${-l * 0.66}L0 ${-l}Z`;

const Plant: React.FC<{v: typeof VAR[number]; t: number; k: number}> = ({v, t, k}) => {
  const br = 1 + 0.035 * wave(t, 2, v.p), G = k ? [['#0f5a4a', '#167a5c'], ['#1f9468', '#35b57a'], ['#5fd08a', '#9be88f']] : [['#134f52', '#1b6b66'], ['#23847a', '#36a58d'], ['#66c9a0', '#a8ecb0']];
  return <g transform={`rotate(${v.r}) scale(${v.s})`}>
    {[0, 1, 2].map((ring) => { const n = 12, l = [128, 104, 76][ring] * br, w = [15, 14, 12][ring]; return <g key={ring}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i + ring * 0.5) * 30 + 2.500 * wave(t, 2, v.p + i * 0.08)})`}><path d={leaf(l, w)} fill={G[ring][0]} /><path d={half(l, w)} fill={G[ring][1]} /></g>)}</g>; })}
    {v.f ? <g transform="scale(1.32)"><path d="M30 8L52 36L8 52L-24 40Z" fill="#06312e" opacity={0.35} />
      <path d={'M' + Array.from({length: 8}, (_, i) => `${45 * Math.cos((i + 0.5) * TAU / 8)} ${45 * Math.sin((i + 0.5) * TAU / 8)}`).join('L') + 'Z'} fill="#c9551f" />
      {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, b = ((i + 1) / 16) * TAU, m = (a + b) / 2; return <g key={i}><path d={`M${42 * Math.cos(a)} ${42 * Math.sin(a)}L${50 * Math.cos(m)} ${50 * Math.sin(m)}L${42 * Math.cos(b)} ${42 * Math.sin(b)}L${31 * Math.cos(m)} ${31 * Math.sin(m)}Z`} fill={Math.cos(m - 3.9 + (v.r * Math.PI) / 180) > 0 ? '#ffb03a' : '#ee7f24'} /></g>; })}
      <circle r={31} fill="#e2701f" />{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40 - 3 * wave(t, 2, v.p)})`}><path d={leaf(40, 9)} fill="#2f9468" /><path d={half(40, 9)} fill="#8fe08a" /></g>)}{Array.from({length: 6}, (_, i) => <path key={i} d={leaf(22, 6)} fill={i % 2 ? '#c8f59a' : '#5fc07a'} transform={`rotate(${i * 60 + 20})`} />)}</g> : null}
  </g>; };

export const F038PineappleRows: React.FC = () => {
  const t = useT(), ox = -TW * 2 * t, rows = [0, 1, 2, 3, 4, 5];
  const yOf = (j: number) => (j < 3 ? 40 + j * 168 : 712 + (j - 3) * 168);
  void NX; void NY; void TH;
  return (
    <AbsoluteFill style={{background: '#b5643a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="f38l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c4" stopOpacity="0.28" /><stop offset="0.5" stopColor="#fff2c4" stopOpacity="0" /><stop offset="1" stopColor="#1c1030" stopOpacity="0.36" /></linearGradient></defs>
        <rect width={W} height={H} fill="#b5643a" />
        {/* tanah bergeometri */}
        <g transform={`translate(${ox} 0)`}>{Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${i * TW - TW} 0)`}>
          <path d={`M0 0L${TW / 2} 60L${TW} 0V${H}L${TW / 2} ${H - 60}L0 ${H}Z`} fill={i % 2 ? '#b9683d' : '#ad5d34'} />
          <path d={`M0 500L${TW / 2} 524L${TW} 500V600L${TW / 2} 624L0 600Z`} fill="#dd9a62" /><path d={`M0 500L${TW / 2} 524V624L0 600Z`} fill="#e6a972" />
          <path d={`M${TW * 0.25} 548l14 5M${TW * 0.7} 575l18 -5M${TW * 0.45} 596l10 3`} stroke="#c47e48" strokeWidth={6} strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((q) => <path key={q} d={`M${q * 38 + 10} ${492 + (q % 2) * 8}l12 -10l12 10l-12 10Z`} fill="#8f4826" />)}{[0, 1, 2, 3, 4, 5].map((q) => <path key={'b' + q} d={`M${q * 38 + 10} ${626 + (q % 2) * 8}l12 -10l12 10l-12 10Z`} fill="#8f4826" />)}
        </g>)}</g>
        {/* bayang + roset */}
        {rows.map((j) => Array.from({length: 13}, (_, i) => { const x = i * TW - TW * 0.9 + (j % 2) * TW / 2 + ox, xx = x + 0; if (xx < -190 || xx > W + 190) return null; return <g key={`${j}-${i}`} transform={`translate(${xx} ${yOf(j)})`}><path d={'M' + Array.from({length: 12}, (_, q) => { const a = (q / 12) * TAU; return `${118 * Math.cos(a)} ${118 * Math.sin(a)}L${74 * Math.cos(a + TAU / 24)} ${74 * Math.sin(a + TAU / 24)}`; }).join('L') + 'Z'} fill="#3d1a24" opacity={0.36} transform="translate(22 26)" /></g>; }))}
        {rows.map((j) => Array.from({length: 13}, (_, i) => { const x = i * TW - TW * 0.9 + (j % 2) * TW / 2 + ox; if (x < -190 || x > W + 190) return null; return <g key={`${j}-${i}`} transform={`translate(${x} ${yOf(j)})`}><Plant v={VAR[(j * 2 + (i % 2) + (j > 2 ? 3 : 0)) % 16]} t={t} k={(i + j) % 2} /></g>; }))}
        {/* bayang awan geometri melintas */}
        <g transform={`translate(${120 * wave(t, 1)} ${40 * wave(t, 1, 0.25)})`} fill="#1c1030" opacity={0.17}><path d="M1180 -60L1500 -120L1820 20L1900 260L1640 420L1360 340L1140 180Z" /><path d="M60 700L300 600L520 720L480 960L200 1060L-20 900Z" /></g>
        {/* rama-rama di atas lorong */}
        {[0, 1].map((i) => { const x = 700 + i * 620 + 160 * wave(t, 1, i * 0.4), y = 560 + 26 * wave(t, 3, i * 0.3), f = 0.35 + 0.65 * Math.abs(wave(t, 16, i * 0.2)); return <g key={i} transform={`translate(${x} ${y}) rotate(${60 + 30 * wave(t, 1, i * 0.4 + 0.25)})`}><path d="M10 12L44 0L36 40Z" fill="#3d1a24" opacity={0.25} /><g transform={`scale(${f} 1)`}><path d="M0 0L34 -26L38 2L0 6ZM0 0L-34 -26L-38 2L0 6Z" fill="#fff3d0" /><path d="M0 4L26 10L18 30ZM0 4L-26 10L-18 30Z" fill="#ffd05a" /></g><path d="M0 -12V18" stroke="#3d1a24" strokeWidth={6} strokeLinecap="round" /></g>; })}
        <rect width={W} height={H} fill="url(#f38l)" />
      </svg>
    </AbsoluteFill>
  );
};
