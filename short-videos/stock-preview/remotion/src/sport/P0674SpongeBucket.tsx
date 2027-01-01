import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, seq, Sv} from './P0601StartCorral';

const r = mulberry32(411), HO = seq(6, () => seq(16, () => [r(), r(), 4 + r() * 10])), BB = seq(46, () => ({x: r(), p: r(), s: 3 + r() * 9, k: 1 + Math.floor(r() * 2)})), COL = ['#ffd23f', '#ffe27a', '#ff9f6b', '#ffd23f', '#9be08a', '#ffe27a'];
/** Span sejuk jatuh ke baldi air; keratan depan lutsinar. */
export const P0674SpongeBucket: React.FC = () => {
  const t = useT(), cx = 800, wl = 470, surf = (x: number) => wl + 7 * Math.sin(TAU * (x / 330 + 2 * t)) + 4 * Math.sin(TAU * (x / 170 - 3 * t));
  const half = (y: number) => 420 - ((y - 300) / 700) * 110;
  const Sp = ({x, y, a, i, sq = 1}: {x: number; y: number; a: number; i: number; sq?: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${2 - sq} ${sq})`}><path d="M-92 -46Q-96 -56 -82 -58Q0 -66 82 -58Q96 -56 94 -44V44Q96 58 82 58Q0 66 -82 58Q-96 58 -94 44Z" fill={COL[i]} /><path d="M-94 30Q0 44 94 30V44Q96 58 82 58Q0 66 -82 58Q-96 58 -94 44Z" fill="#a8641a" opacity={0.25} /><path d="M-84 -50Q0 -58 84 -50" stroke="#fff" strokeWidth={7} opacity={0.55} strokeLinecap="round" fill="none" />{HO[i].map(([u, v, s], j) => <ellipse key={j} cx={-76 + u * 152} cy={-36 + v * 74} rx={s} ry={s * 0.72} fill="#a8641a" opacity={0.4} />)}</g>;
  const fall = seq(3, (i) => { const u = fr(t * 1 + i / 3) , dp = clamp(u / 0.16), y0 = -120 + (wl + 120) * dp * dp, s = clamp((u - 0.16) / 0.84), sink = u > 0.16 ? 210 * Math.sin(Math.PI * Math.min(1, s * 2.2)) * Math.exp(-s * 1.5) : 0, x = cx + [-170, 20, 190][i] + (u > 0.16 ? 60 * Math.sin(TAU * s + i) * (1 - s) * s * 2 : 0); return {i, u, x, y: u < 0.16 ? y0 : surf(x) + 4 + sink, a: u < 0.16 ? -30 + 40 * dp : 10 * Math.sin(TAU * 2 * s) * (1 - s) + (i - 1) * 4, o: u > 0.94 ? (1 - u) / 0.06 : 1, s: u > 0.15 && u < 0.24 ? 0.82 : 1}; });
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#dff3fb'], [1, '#a9d8ee']]} /><G id="w" s={[[0, '#7fd3f2', 0.9], [0.4, '#36a8dc', 0.92], [1, '#12679c', 0.96]]} /><G id="bk" a={[0, 0, 1, 0]} s={[[0, '#ffffff', 0.75], [0.12, '#dbeaf2', 0.35], [0.85, '#b6d0dd', 0.3], [1, '#ffffff', 0.7]]} /><clipPath id="c"><path d={`M${cx - half(300)} 300H${cx + half(300)}L${cx + half(985)} 985Q${cx} 1012 ${cx - half(985)} 985Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(6, (i) => <circle key={i} cx={1500 + (i % 3) * 170} cy={220 + Math.floor(i / 3) * 430 + 14 * wave(t, 1, i / 6)} r={60 + (i % 2) * 26} fill="#fff" opacity={0.22} />)}
      <rect y={960} width={W} height={120} fill="#ffcf4d" /><rect y={960} width={W} height={12} fill="#fff0b8" />{seq(14, (i) => <path key={i} d={`M${i * 150 - 20} 1080l60 -108h60l-60 108Z`} fill="#f4b92e" />)}
      <ellipse cx={cx} cy={994} rx={370} ry={24} fill="#7a5410" opacity={0.3} />
      <path d={`M${cx - 400} 330C${cx - 470} 20 ${cx + 470} 20 ${cx + 400} 330`} stroke="#8fa9b5" strokeWidth={15} fill="none" /><rect x={cx - 90} y={82} width={180} height={34} rx={17} fill="#f0623f" />
      <g clipPath="url(#c)">
        <path d={`M${cx - 440} 300H${cx + 440}V1010H${cx - 440}Z`} fill="#e9f5fa" opacity={0.7} />
        <path d={`M${cx - 440} ${surf(cx - 440)}${seq(23, (i) => `L${cx - 440 + i * 40} ${surf(cx - 440 + i * 40)}`).join('')}V1020H${cx - 440}Z`} fill="url(#w)" />
        {seq(4, (i) => <path key={i} d={`M${cx - 300 + i * 200 + 40 * wave(t, 1, i * 0.2)} ${wl}l90 0l-60 560h-110Z`} fill="#fff" opacity={0.08} />)}
        {[[-210, 900, 8, 3], [30, 916, -5, 4], [220, 886, -14, 5]].map(([x, y, a, i]) => <Sp key={i} x={cx + x + 5 * wave(t, 1, i * 0.2)} y={y + 4 * wave(t, 2, i * 0.3)} a={a + 2 * wave(t, 1, i * 0.1)} i={i} />)}
        {BB.map((b, i) => { const u = fr(b.p + t * b.k), y = 980 - u * (980 - wl), x = cx - 300 + b.x * 600 + 16 * Math.sin(TAU * (u * 3 + b.x)); return <g key={i}><circle cx={x} cy={y} r={b.s * (0.6 + 0.4 * u)} fill="#dff6ff" opacity={0.45} /><circle cx={x - b.s * 0.3} cy={y - b.s * 0.3} r={b.s * 0.25} fill="#fff" /></g>; })}
        {fall.filter((f) => f.u >= 0.16).map((f) => seq(7, (k) => { const q = clamp((f.u - 0.17 - k * 0.01) / 0.25); return q > 0 && q < 1 ? <circle key={`${f.i}${k}`} cx={f.x - 60 + k * 20} cy={f.y + 60 - q * 130} r={9 * (1 - q)} fill="#eafaff" opacity={0.8} /> : null; }))}
      </g>
      {fall.filter((f) => f.u >= 0.16).map((f) => <g key={f.i} opacity={f.o}><Sp x={f.x} y={f.y} a={f.a} i={f.i} sq={f.s} /></g>)}
      <path clipPath="url(#c)" d={`M${cx - 420} ${wl + 26}${seq(22, (i) => `L${cx - 395 + i * 37.6} ${surf(cx - 395 + i * 37.6) + 24}`).join('')}V${wl + 90}H${cx - 400}Z`} fill="#56bde6" opacity={0.3} />
      {fall.filter((f) => f.u < 0.16).map((f) => <g key={f.i}><Sp x={f.x} y={f.y} a={f.a} i={f.i} /></g>)}
      {fall.map((f) => { const q = (f.u - 0.155) / 0.15; return q > 0 && q < 1 ? <g key={f.i}>{seq(12, (k) => { const d = (k - 5.5) / 5.5, X = f.x + d * (80 + 130 * q), Y = wl - (170 - 70 * Math.abs(d)) * 4 * q * (1 - q) * (k % 2 ? 1 : 0.65); return <ellipse key={k} cx={X} cy={Y} rx={9 * (1 - q * 0.6)} ry={14 * (1 - q * 0.6)} fill="#8fdcf6" stroke="#fff" strokeWidth={2} />; })}<ellipse cx={f.x} cy={wl} rx={90 + 190 * q} ry={15 + 14 * q} fill="none" stroke="#fff" strokeWidth={8 * (1 - q)} /></g> : null; })}
      <path d={`M${cx - half(300)} 300H${cx + half(300)}L${cx + half(985)} 985Q${cx} 1012 ${cx - half(985)} 985Z`} fill="url(#bk)" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><rect x={cx - 436} y={284} width={872} height={34} rx={17} fill="#fff" /><path d={`M${cx - 350} 360L${cx - 285} 920`} stroke="#fff" strokeWidth={20} opacity={0.6} strokeLinecap="round" />
      {[-1, 1].map((d) => <circle key={d} cx={cx + d * 402} cy={330} r={20} fill="#8fa9b5" />)}
    </Sv>
  );
};
