// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** lif angkasa membawa modul data | pod naik kabel, awan dan bintang | atmosfera | sisi | poster retro | jingga, teal, navy | kanan */
export const U0580TetherElevator: React.FC = () => {
  const t = useT();
  const X = 640, yb = 850, yt = 190, band = ['#13284a', '#1a3a60', '#1f5273', '#2a7582', '#4f9c90', '#93bf95', '#e8c98a', '#f5a860', '#ee7f45'];
  const pod = (u, d, k) => { const y = yb - 60 - (yb - yt - 70) * u, s = 1.1 - 0.5 * u, e = Math.min(1, u * 12, (1 - u) * 12); return <g key={k} transform={`translate(${X + d * 21 * s} ${y}) scale(${s * d} ${s})`} opacity={e}><path d="M6 -50Q70 -46 74 0Q70 46 6 50Z" fill="#f6ead0" /><path d="M6 14H73Q66 46 6 50Z" fill="#ee6c3a" /><path d="M6 -50Q40 -48 57 -32H6Z" fill="#ee6c3a" /><circle cx={38} cy={-8} r={13} fill="#13284a" /><circle cx={38} cy={-8} r={9} fill="#ffd978" /><path d={d > 0 ? 'M16 54L28 84L40 52Z' : 'M16 -54L28 -78L40 -50Z'} fill="#ffd978" opacity={0.5 + 0.5 * wave(t, 12, k * 0.3)} /></g>; };
  return (
    <AbsoluteFill style={{background: '#13284a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="sea"><rect y="880" width="1920" height="200" /></clipPath></defs>{band.map((c, i) => <path key={i} d={`M0 ${i * 102 - 10}Q960 ${i * 102 - 70} 1920 ${i * 102 - 10}V1090H0Z`} fill={c} />)}
        {A(46, (i) => { const r = mulberry32(i + 8), y = r() * 390; return <path key={i} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#fff3cf" transform={`translate(${r() * W} ${y}) scale(${0.5 + r() * 0.9})`} opacity={(0.35 + 0.65 * wave(t, 1 + i % 3, r())) * (1 - y / 460)} />; })}<g><circle cx={1510} cy={250} r={96} fill="#f5a860" /><path d="M1422 212A96 96 0 0 0 1600 284A96 96 0 0 1 1422 212Z" fill="#ee7f45" /><path d="M1376 296Q1500 290 1650 206" stroke="#f6ead0" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
        {[0, 1, 2, 3].map((i) => { const u = fr(t * (i % 2 ? 1 : -1) + i * 0.27); return <path key={i} d="M-150 0Q-140 -34 -90 -30Q-60 -70 -6 -52Q40 -78 78 -36Q136 -40 150 0Z" fill="#f6ead0" opacity={0.85} transform={`translate(${-200 + u * 2320} ${560 + i * 74}) scale(${0.7 + i * 0.16})`} />; })}
        <path d={`M${X - 5} ${yb}L${X - 2} ${yt}H${X + 2}L${X + 5} ${yb}Z`} fill="#f6ead0" />{A(20, (i) => { const u = fr(i / 20 + t * 1); return <circle key={i} cx={X} cy={yb - (yb - yt) * u} r={5} fill="#ee6c3a" opacity={Math.min(1, u * 10, (1 - u) * 10)} />; })}{[0, 1, 2].map((i) => pod(fr(t + i / 3), 1, i))}{[0, 1, 2].map((i) => pod(1 - fr(t + i / 3 + 0.17), -1, i + 3))}
        <g transform={`translate(${X} ${yt - 20})`}><ellipse rx={250} ry={54} fill="none" stroke="#f6ead0" strokeWidth={20} /><ellipse rx={250} ry={54} fill="none" stroke="#ee6c3a" strokeWidth={6} />{A(12, (i) => { const a = i * TAU / 12 + TAU * t / 1, fy = Math.sin(a); return <rect key={i} x={250 * Math.cos(a) - 13} y={54 * fy - 9} width={26} height={18} rx={4} fill={i % 3 ? '#4f9c90' : '#ffd978'} stroke="#13284a" strokeWidth={3} />; })}<path d="M-60 0Q-50 -74 0 -78Q50 -74 60 0Q40 44 0 50Q-40 44 -60 0Z" fill="#f6ead0" /><path d="M-60 0Q0 26 60 0Q40 44 0 50Q-40 44 -60 0Z" fill="#ee6c3a" />{[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-24} r={10} fill="#13284a" />)}<path d="M0 -78V-120" stroke="#f6ead0" strokeWidth={6} /><circle cy={-122} r={9} fill="#ffd978" opacity={0.4 + 0.6 * wave(t, 4)} /></g>
        <path d="M0 880H1920V1080H0Z" fill="#1f5273" /><g clipPath="url(#sea)">{A(5, (i) => <path key={i} d={`M-200 ${908 + i * 38}` + A(24, (j) => `q50 ${-16 - i * 2} 100 0`).join('')} stroke={['#4f9c90', '#93bf95', '#2a7582', '#4f9c90', '#13284a'][i]} strokeWidth={9 + i} fill="none" transform={`translate(${100 * ((i % 2 ? 1 : -1) * t * 2 % 1)} 0)`} />)}</g>
        <g><path d={`M${X - 290} 850H${X + 290}L${X + 250} 900H${X - 250}Z`} fill="#13284a" /><path d={`M${X - 290} 850H${X + 290}V862H${X - 290}Z`} fill="#ee6c3a" />{[-190, 190].map((x) => <rect key={x} x={X + x - 14} y={896} width={28} height={70} fill="#13284a" />)}<path d={`M${X - 60} 850L${X - 12} 740H${X + 12}L${X + 60} 850Z`} fill="#f6ead0" />{[-1, 1].map((s) => A(3, (i) => <g key={`${s}${i}`}><rect x={X + s * (110 + i * 58) - 24} y={776 + i * 12} width={48} height={74 - i * 12} fill={i % 2 ? '#f5a860' : '#f6ead0'} />{[0, 1, 2].map((j) => <rect key={j} x={X + s * (110 + i * 58) - 16} y={786 + i * 12 + j * 16} width={32} height={7} fill="#13284a" opacity={0.45 + 0.55 * wave(t, 3, (i + j * 2) * 0.2)} />)}</g>))}</g>
      </svg>
    </AbsoluteFill>
  );
};
