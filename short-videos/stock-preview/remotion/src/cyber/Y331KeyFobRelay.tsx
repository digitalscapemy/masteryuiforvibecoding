import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Isometrik: isyarat kunci dari dalam rumah dilompatkan oleh dua kotak geganti ke kereta di laman; lampu kereta menyala. */
const S = 58, OX = 930, OY = 300;
const xy = (x: number, y: number, z = 0) => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
const p = (x: number, y: number, z = 0) => xy(x, y, z).map((v) => v.toFixed(1)).join(' ');
const F = (...q: [number, number, number?][]) => 'M' + q.map((v) => p(v[0], v[1], v[2] ?? 0)).join('L') + 'Z';
type C3 = [string, string, string];
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: C3}> = ({x, y, z = 0, w, d, h, c}) => <g><path d={F([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={F([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={F([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const HOUSE: C3 = ['#fff1cf', '#f6cf7c', '#d9a24e'], ROOF: C3 = ['#6b4bc4', '#4f35a0', '#3b2680'], DARK: C3 = ['#4a3a78', '#33265a', '#241a44'], CAR: C3 = ['#38d6c7', '#1fa9a6', '#13818a'], GL: C3 = ['#2f3b78', '#3f56a8', '#31458c'];
const TREES: [number, number, number][] = [[-1.5, 0.4, 1], [-1.7, 4, 0.8], [-1.2, 8.4, 1.1], [11.4, -1.3, 0.9], [13.4, 9.6, 1.1], [5, 10.4, 0.9]];

export const Y331KeyFobRelay: React.FC = () => {
  const t = useT(), at = (c: number) => Math.min(1, pulse(t, c, 0.07) * 1.3), car = Math.min(1, Math.max(0, (t - 0.55) * 14)) * Math.min(1, Math.max(0, (0.94 - t) * 14)), bl = car * (wave(t, 10) > 0 ? 1 : 0.35);
  const N: [number, number, number][] = [[2.5, 3.2, 1.5], [6.2, 6.6, 1.7], [9.4, 7.2, 1.7], [10, 3.2, 1.5]], leg = [[0.08, 0.2], [0.26, 0.38], [0.44, 0.55]];
  return (
    <AbsoluteFill style={{background: '#8f6fe8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#b79bff" /><stop offset="1" stopColor="#6a48c9" /></radialGradient><radialGradient id="yl"><stop offset="0" stopColor="#fff0a0" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd84a" stopOpacity="0" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff3d6a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff3d6a" stopOpacity="0" /></radialGradient><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8be0b0" /><stop offset="1" stopColor="#4fb594" /></linearGradient><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2a8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff2a8" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 18}, (_, i) => { const x = (i * 263) % W, y = (i * 149) % 420; return <path key={i} d={`M${x - 10} ${y}h20M${x} ${y - 10}v20`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.2 * wave(t, 2, i * 0.17)} />; })}
        <path d={F([-3, -3, -0.7], [15, -3, -0.7], [15, 12, -0.7], [-3, 12, -0.7])} fill="#3a2387" opacity={0.45} transform="translate(0 50)" />
        <Box x={-3} y={-3} z={-0.7} w={18} d={15} h={0.7} c={['url(#gr)', '#8a5cc0', '#6b429f']} />
        <path d={F([7.6, -3], [12.4, -3], [12.4, 12], [7.6, 12])} fill="#cfc4f5" />{[-2.4, 0, 6.6, 9].map((y) => <path key={y} d={F([9.85, y], [10.15, y], [10.15, y + 1.3], [9.85, y + 1.3])} fill="#fff" />)}<path d={F([6, 4.4], [7.6, 4.4], [7.6, 5.6], [6, 5.6])} fill="#efe6ff" />
        {TREES.slice(0, 4).map(([x, y, s], i) => { const [a, b] = xy(x, y); return <g key={i} transform={`translate(${a} ${b}) scale(${s}) rotate(${1.5 * wave(t, 2, i * 0.3)})`}><ellipse cx={20} cy={6} rx={56} ry={20} fill="#2c7a68" opacity={0.4} /><path d="M-8 0V-50H8V0Z" fill="#8a5a3c" /><circle cy={-92} r={54} fill="#2fa083" /><circle cx={-16} cy={-108} r={34} fill="#55c79c" /></g>; })}
        {/* rumah (hadapan terbuka) */}
        <Box x={0} y={0} w={6} d={7} h={0.15} c={['#f0dcb4', '#c99a52', '#a87a38']} /><Box x={0} y={0} z={0.15} w={6} d={0.25} h={3} c={HOUSE} /><Box x={0} y={0} z={0.15} w={0.25} d={7} h={3} c={HOUSE} />
        <path d={F([0.26, 2, 1.3], [0.26, 4.4, 1.3], [0.26, 4.4, 2.6], [0.26, 2, 2.6])} fill="#8fd8ff" /><path d={`M${p(0.26, 3.2, 1.3)}L${p(0.26, 3.2, 2.6)}`} stroke="#fff" strokeWidth={6} />
        <Box x={0.6} y={0.5} z={0.15} w={3} d={1.1} h={0.55} c={['#ff8fa8', '#e0607f', '#b9456a']} /><Box x={0.6} y={0.3} z={0.15} w={3} d={0.3} h={1.1} c={['#ff8fa8', '#e0607f', '#b9456a']} /><Box x={4.4} y={0.4} z={0.15} w={1.2} d={0.7} h={1.9} c={['#c98a5a', '#a56a40', '#80502e']} /><Box x={1.7} y={2.5} z={0.15} w={1.6} d={1.4} h={0.7} c={['#c98a5a', '#a56a40', '#80502e']} />
        {/* kunci atas meja */}
        {(() => { const [a, b] = xy(2.5, 3.2, 0.95); return <g><circle cx={a} cy={b} r={120} fill="url(#yl)" opacity={0.35 + 0.65 * at(0.07)} />{[0, 1, 2].map((i) => { const k = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={a} cy={b - 8} rx={24 + k * 90} ry={(24 + k * 90) * 0.55} fill="none" stroke="#ffd84a" strokeWidth={6} opacity={Math.sin(Math.PI * k)} />; })}<g transform={`translate(${a} ${b - 6}) rotate(-24)`}><rect x={-34} y={-19} width={62} height={38} rx={18} fill="#241a44" /><rect x={-34} y={-24} width={62} height={38} rx={18} fill="#4a3a78" /><circle cx={-14} cy={-5} r={7} fill="#38d6c7" /><circle cx={6} cy={-5} r={7} fill="#ffd84a" /><circle cx={40} cy={-5} r={11} fill="none" stroke="#e8e0ff" strokeWidth={5} /></g></g>; })()}
        <Box x={5.75} y={0.25} z={0.15} w={0.25} d={3.9} h={0.7} c={HOUSE} /><Box x={5.75} y={5.8} z={0.15} w={0.25} d={1.2} h={0.7} c={HOUSE} /><Box x={0} y={6.75} z={0.15} w={6} d={0.25} h={0.7} c={HOUSE} />
        <path d={F([-0.4, -0.4, 3.15], [6.3, -0.4, 3.15], [6.3, 0.7, 3.75], [-0.4, 0.7, 3.75])} fill={ROOF[0]} /><path d={F([-0.4, 0.7, 3.75], [6.3, 0.7, 3.75], [6.3, 0.7, 3.55], [-0.4, 0.7, 3.55])} fill={ROOF[1]} />
        {/* kereta */}
        <path d={F([8.5, 1.4], [11.7, 1.4], [11.7, 6.5], [8.5, 6.5])} fill="#6d5aa8" opacity={0.5} /><path d={`M${p(8.9, 6.2, 0.5)}L${p(7.6, 11.4, 0)}L${p(12.2, 11.4, 0)}L${p(11.1, 6.2, 0.5)}Z`} fill="#fff2a8" opacity={bl * 0.6} />
        {[[8.75, 2], [8.75, 5]].map(([x, y], i) => <Box key={i} x={x} y={y} w={0.35} d={0.8} h={0.7} c={DARK} />)}<Box x={8.8} y={1.4} z={0.35} w={2.4} d={4.8} h={0.75} c={CAR} />{[[11, 2], [11, 5]].map(([x, y], i) => <Box key={i} x={x} y={y} w={0.3} d={0.8} h={0.7} c={DARK} />)}
        <path d={F([9, 5.1, 1.1], [11, 5.1, 1.1], [10.8, 4.4, 1.85], [9.2, 4.4, 1.85])} fill={GL[1]} /><path d={F([11, 5.1, 1.1], [11, 1.9, 1.1], [10.8, 2.4, 1.85], [10.8, 4.4, 1.85])} fill={GL[2]} /><path d={F([9.2, 2.4, 1.85], [10.8, 2.4, 1.85], [10.8, 4.4, 1.85], [9.2, 4.4, 1.85])} fill={CAR[0]} /><path d={`M${p(11.02, 3.4, 1.1)}L${p(10.82, 3.4, 1.85)}`} stroke={CAR[2]} strokeWidth={8} />
        {[[8.95, 6.21], [10.55, 6.21]].map(([x, y], i) => { const [a, b] = xy(x + 0.25, y, 0.78); return <g key={i}><path d={F([x, y, 0.62], [x + 0.5, y, 0.62], [x + 0.5, y, 0.92], [x, y, 0.92])} fill={bl > 0.5 ? '#fffbe0' : '#d9f2ef'} /><circle cx={a} cy={b} r={70} fill="url(#yl)" opacity={bl} /></g>; })}
        {/* kotak geganti */}
        {[N[1], N[2]].map(([x, y], i) => { const [a, b] = xy(x, y, 1.75), h = at(i ? 0.4 : 0.22); return <g key={i}><path d={`M${p(x, y, 0.9)}L${p(x - 0.45, y + 0.45)}M${p(x, y, 0.9)}L${p(x + 0.5, y + 0.1)}M${p(x, y, 0.9)}L${p(x - 0.1, y - 0.5)}`} stroke="#241a44" strokeWidth={9} strokeLinecap="round" /><Box x={x - 0.45} y={y - 0.35} z={0.85} w={0.9} d={0.7} h={0.65} c={DARK} /><path d={`M${p(x, y, 1.5)}L${p(x, y, 2.3)}`} stroke="#241a44" strokeWidth={8} strokeLinecap="round" /><circle cx={a} cy={b} r={110} fill="url(#rd)" opacity={0.25 + 0.75 * h} /><circle cx={xy(x, y, 2.35)[0]} cy={xy(x, y, 2.35)[1]} r={12} fill="#ff3d6a" />{[0, 1].map((k) => <circle key={k} cx={xy(x - 0.2 + k * 0.35, y + 0.36, 1.18)[0]} cy={xy(x - 0.2 + k * 0.35, y + 0.36, 1.18)[1]} r={7} fill={k ? '#ffd84a' : '#ff3d6a'} opacity={0.4 + 0.6 * Math.max(0, wave(t, 8, k * 0.5))} />)}</g>; })}
        {/* lompatan isyarat */}
        {leg.map(([a0, a1], i) => { const A = xy(N[i][0], N[i][1], i ? 2.4 : 1.2), B = xy(N[i + 1][0], N[i + 1][1], i < 2 ? 2.4 : 1.6), hgt = 130; const q = (k: number) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k - 4 * hgt * k * (1 - k)]; const k = Math.min(1, Math.max(0, (t - a0) / (a1 - a0))), fade = Math.min(1, Math.max(0, (0.95 - t) * 9)) * (t > a0 ? 1 : 0); return <g key={i} opacity={fade}><path d={`M${Array.from({length: 25}, (_, j) => q((j / 24) * k).join(' ')).join('L')}`} fill="none" stroke="#ff3d6a" strokeWidth={13} strokeLinecap="round" /><path d={`M${Array.from({length: 25}, (_, j) => q((j / 24) * k).join(' ')).join('L')}`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 18" strokeDashoffset={-t * 32 * 16} strokeLinecap="round" />{k < 1 && <circle cx={q(k)[0]} cy={q(k)[1]} r={19} fill="#fff" stroke="#ff3d6a" strokeWidth={8} />}</g>; })}
        {/* mangga terbuka atas kereta */}
        {(() => { const [a, b] = xy(10, 3.4, 3.1), o = car; return <g transform={`translate(${a} ${b + 10 * wave(t, 3)}) scale(${o})`}><circle r={58} fill="#fff" /><path d={`M-20 -8V-22A20 20 0 0 1 18 -30`} fill="none" stroke="#ff3d6a" strokeWidth={10} strokeLinecap="round" /><rect x={-28} y={-8} width={56} height={42} rx={8} fill="#ff3d6a" /><circle cy={12} r={6} fill="#fff" /></g>; })()}
        {TREES.slice(4).map(([x, y, s], i) => { const [a, b] = xy(x, y); return <g key={i} transform={`translate(${a} ${b}) scale(${s}) rotate(${1.5 * wave(t, 2, i * 0.4)})`}><ellipse cx={20} cy={6} rx={56} ry={20} fill="#2c7a68" opacity={0.4} /><path d="M-8 0V-50H8V0Z" fill="#8a5a3c" /><circle cy={-92} r={54} fill="#2fa083" /><circle cx={-16} cy={-108} r={34} fill="#55c79c" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
