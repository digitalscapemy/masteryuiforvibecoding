import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Dinding tolok tekanan berulang: gelombang bergerak melalui grid dan setiap jarum mengikutinya. */
export const D092GaugeWall: React.FC = () => {
  const t = useT(), NXX = 8, NY = 5, SX = 262, SY = 246;
  return (
    <Sv bg="#7d3b2e">
      <defs><G id="bg" d="0 0 1 1" s="0 #b5563f, 1 #6e2c25" /><G id="rm" d="0 0 1 1" s="0 #ffffff, .35 #9fadb5, .6 #eef3f5, 1 #5f707a" /><R id="fc" cx={0.4} cy={0.32} r={0.8} s="0 #fffdf5, .7 #f6ecd6, 1 #d5c3a0" /><G id="gl" d="0 0 1 1" s="0 #fff .55, .4 #fff .06, .42 #fff 0, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g transform="translate(-60 -52)">
        {N(NY).map((j) => <path key={j} d={`M-100 ${90 + j * SY}H2200`} stroke="#4a1c18" strokeWidth={30} opacity={0.45} transform="translate(0 12)" />)}{N(NY).map((j) => <g key={j}><path d={`M-100 ${90 + j * SY}H2200`} stroke="#c98a5c" strokeWidth={26} /><path d={`M-100 ${84 + j * SY}H2200`} stroke="#ffd9b0" strokeWidth={5} opacity={0.7} /></g>)}
        {N(NY).map((j) => N(NXX + 1).map((i) => { const x = i * SX + (j % 2 ? 0 : SX / 2) - 20, y = 90 + j * SY, v = 0.5 + 0.42 * Math.sin(TAU * (t * 2 - i / NXX * 1.5 - j * 0.16)) + 0.05 * wave(t, 7, i * 0.21 + j * 0.13), hot = seg(v, 0.68, 0.86), big = (i * 3 + j * 5) % 7 === 0; return (
          <g key={`${i}${j}`} transform={`translate(${x} ${y}) scale(${big ? 1.12 : 0.94})`}><circle r={114} fill="#3d1512" opacity={0.4} transform="translate(9 17)" /><circle r={112} fill="url(#rm)" /><circle r={96} fill="#5f707a" /><circle r={92} fill="url(#fc)" />
            <path d="M-60 49A77.500 77.500 0 0 1 -44 -64" stroke="#3fa98a" strokeWidth={13} fill="none" /><path d="M-36 -68.500A77.500 77.500 0 0 1 36 -68.500" stroke="#f0b63c" strokeWidth={13} fill="none" /><path d="M44 -64A77.500 77.500 0 0 1 60 49" stroke="#df4a38" strokeWidth={13} fill="none" />{N(13).map((k) => <path key={k} transform={`rotate(${-129 + k * 21.5})`} d={`M0 -66v${k % 3 ? 9 : 16}`} stroke="#4a3a30" strokeWidth={k % 3 ? 3 : 5.500} />)}
            <circle cy={44} r={12} fill={mix('#b9a98a', '#ff4a30', hot)} /><circle cy={44} r={30} fill="#ff6a4a" opacity={0.35 * hot} />
            <g transform={`rotate(${-129 + v * 258})`}><path d="M-6 22L-1.500 -66H1.500L6 22Z" fill="#3a2418" opacity={0.25} transform="translate(4 5)" /><path d="M-6 22L-1.500 -66H1.500L6 22Z" fill="#b5281c" /></g><circle r={13} fill="#4a3a30" /><circle r={5} fill="#d5c3a0" /><circle r={92} fill="url(#gl)" /></g>); }))}
      </g>
    </Sv>
  );
};
