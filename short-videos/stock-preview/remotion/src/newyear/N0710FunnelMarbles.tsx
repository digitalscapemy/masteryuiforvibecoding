import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const C = ['#ffcf3f', '#ff6f91', '#4fe0d0'];
const N = 30;
/** Guli berwarna jatuh melalui corong dan diasingkan ke dalam tiga cawan. */
export const N0710FunnelMarbles: React.FC = () => {
  const t = useT();
  const Ball = ({x, y, c, r = 30}: any) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={`url(#b${c})`} /><ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.28} ry={r * 0.18} fill="#fff" opacity={0.85} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} /></g>;
  const fl = Array.from({length: N}, (_, i) => { const u = md(t * 2 + i / N), c = i % 3, s = (((i * 7) % 11) / 5 - 1); let x, y; if (u < 0.22) { const v = u / 0.22; x = 960 + s * 360; y = -40 + v * v * 300; } else if (u < 0.52) { const v = (u - 0.22) / 0.3; x = 960 + s * 360 * (1 - v) ** 1.2 * Math.cos(v * 5); y = 260 + v * 270; } else if (u < 0.62) { const v = (u - 0.52) / 0.1; x = 960; y = 530 + v * 110; } else { const v = (u - 0.62) / 0.38; x = 960 + (c - 1) * 400 * Math.min(1, v * 1.5); y = 640 + 40 * v + 210 * v * v * (c === 1 ? 1 : 1) - Math.sin(Math.min(1, v * 1.5) * Math.PI) * (c === 1 ? 0 : 50); } return {x, y, c, u, i}; });
  return (
    <AbsoluteFill style={{background: '#5a3fb0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stopColor="#8f6ff0" /><stop offset="1" stopColor="#40288c" /></radialGradient>{[['#fff0a8', '#ffc21f', '#b87a08'], ['#ffc0d0', '#ff5a84', '#a8244c'], ['#d0fff6', '#38d0c0', '#127a74']].map((c, i) => <radialGradient key={i} id={'b' + i} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0.45" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[[250, 260, 170], [1700, 320, 210], [330, 800, 120]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y + wave(t, 1, i * 0.3) * 20} r={q} fill="#fff" opacity={0.06} />)}<ellipse cx={960} cy={1016} rx={720} ry={40} fill="#2a1668" opacity={0.5} />
<ellipse cx={960} cy={220} rx={450} ry={62} fill="#2a1668" opacity={0.35} /><ellipse cx={960} cy={220} rx={450} ry={62} fill="none" stroke="#fff" strokeWidth={9} opacity={0.5} />
{fl.filter((b) => b.u < 0.62).map((b) => <Ball key={b.i} {...b} r={28} />)}
<path d="M510 220C520 360 820 440 900 530V640H1020V530C1100 440 1400 360 1410 220A450 62 0 0 1 510 220Z" fill="url(#f)" stroke="#fff" strokeOpacity={0.6} strokeWidth={6} /><path d="M560 300Q640 400 800 470" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.6} />
{[0, 1, 2].map((c) => { const x = 960 + (c - 1) * 400; return <g key={c}>{fl.filter((b) => b.c === c && b.u >= 0.62).map((b) => <Ball key={b.i} {...b} r={28} />)}<clipPath id={'k' + c}><path d={`M${x - 132} 780H${x + 132}L${x + 108} 1010H${x - 108}Z`} /></clipPath><g clipPath={`url(#k${c})`}>{Array.from({length: 13}, (_, i) => <Ball key={i} x={x - 96 + (i % 5) * 48 + (Math.floor(i / 5) % 2) * 24} y={984 - Math.floor(i / 5) * 44 + wave(t, 6, i * 0.2 + c * 0.1) * 2} c={c} r={28} />)}</g><path d={`M${x - 140} 776H${x + 140}L${x + 112} 1000Q${x} 1026 ${x - 112} 1000Z`} fill="#fff" opacity={0.16} /><path d={`M${x - 140} 776L${x - 112} 1000Q${x} 1026 ${x + 112} 1000L${x + 140} 776`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} /><ellipse cx={x} cy={776} rx={140} ry={20} fill="none" stroke="#fff" strokeWidth={8} opacity={0.75} /><path d={`M${x - 108} 810L${x - 92} 940`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
