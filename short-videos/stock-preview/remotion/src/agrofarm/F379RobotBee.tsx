import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Origami: lebah robot kertas terapung di hadapan bunga, sayap berkepak, turun mengambil debunga dan naik semula. */
const F: React.FC<{p: string; c: string}> = ({p, c}) => <path d={`M${p}Z`} fill={c} stroke={c} strokeWidth={1.2} strokeLinejoin="round" />;
const Flower: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string[]; open: number}> = ({x, y, s, t, ph, c, open}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 1.6})`}>
    {Array.from({length: 9}, (_, i) => { const a = -100 + i * 25, b = Math.abs(a) / 100; return <g key={i} transform={`rotate(${a * open}) scale(${1 - b * 0.06} ${1 - b * 0.16})`} style={{filter: 'none'}}><path d="M10 14L-44 -150L6 -262L58 -150Z" fill="#1d0f3a" opacity={0.22} /><F p="0 0L-52 -160L0 -272" c={c[i % 2]} /><F p="0 0L52 -160L0 -272" c={c[2 + (i % 2)]} /><F p="0 -272L-20 -196L0 -120L20 -196" c={c[4]} /></g>; })}
    {Array.from({length: 7}, (_, i) => <g key={i} transform={`rotate(${-54 + i * 18 + wave(t, 2, i * 0.13 + ph) * 3})`}><path d="M-3 0L-2 -118H2L3 0Z" fill="#f4b43a" /><F p="0 -140L-12 -122L0 -108" c="#ffd95e" /><F p="0 -140L12 -122L0 -108" c="#e6951f" /></g>)}
    <F p="-62 -8L0 -54L0 34" c="#3f8f5e" /><F p="62 -8L0 -54L0 34" c="#2b6f4c" />
  </g>
);
const Leaf: React.FC<{x: number; y: number; a: number; s: number; c: string[]}> = ({x, y, a, s, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M12 18L-66 -170L12 -372L92 -170Z" fill="#1d0f3a" opacity={0.2} /><F p="0 0L-74 -190L0 -390" c={c[0]} /><F p="0 0L74 -190L0 -390" c={c[1]} /><F p="0 -120L-54 -238L0 -300" c={c[2]} /><F p="0 -60L42 -200L0 -230" c={c[2]} /></g>;
const r0 = mulberry32(379), FOLD = Array.from({length: 16}, (_, i) => ({x: (i % 4) * 520 + r0() * 200 - 60, y: Math.floor(i / 4) * 300 + r0() * 100, w: 380 + r0() * 260, h: 220 + r0() * 180, k: r0()}));

export const F379RobotBee: React.FC = () => {
  const t = useT(), dip = 0.5 - 0.5 * Math.cos(TAU * t), bx = 1190 + wave(t, 2) * 22 + dip * 24, by = 330 + dip * 128 + wave(t, 5) * 7, tilt = -8 + dip * 15 + wave(t, 2, 0.2) * 3;
  const flap = wave(t, 50), fl = 0.62 + 0.38 * flap;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cdbdf2" /><stop offset="0.6" stopColor="#a48be0" /><stop offset="1" stopColor="#7a5fc4" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {FOLD.map((f, i) => <g key={i} opacity={0.3 + 0.12 * wave(t, 1, f.k)}><path d={`M${f.x} ${f.y}L${f.x + f.w} ${f.y - 60}L${f.x + f.w * 0.5} ${f.y + f.h}Z`} fill="#fff" opacity={0.28} /><path d={`M${f.x + f.w} ${f.y - 60}L${f.x + f.w * 0.5} ${f.y + f.h}L${f.x + f.w + 90} ${f.y + f.h * 0.8}Z`} fill="#4a2f94" opacity={0.22} /></g>)}
      <circle cx={1150} cy={400} r={640} fill="url(#gw)" />
      {[[120, 1130, -26, 0.9], [340, 1140, 8, 0.72], [560, 1150, 34, 0.62], [1780, 1130, 22, 1.05], [1610, 1150, -14, 0.8], [1900, 1140, 44, 0.86]].map(([x, y, a, s], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, i * 0.21) * 2.4} s={s} c={i % 2 ? ['#4fae86', '#2f8468', '#86d3a9'] : ['#3b9a78', '#256e58', '#74c79a']} />)}
      <path d="M1040 1100L1066 900L1084 900L1070 1100Z" fill="#2b6f4c" /><path d="M1058 1100L1076 900L1084 900L1070 1100Z" fill="#3f8f5e" />
      <Leaf x={1064} y={1090} a={-62 + wave(t, 1, 0.4) * 2} s={0.8} c={['#4fae86', '#2f8468', '#86d3a9']} /><Leaf x={1070} y={1100} a={64 + wave(t, 1, 0.6) * 2} s={0.78} c={['#4fae86', '#2f8468', '#86d3a9']} />
      <Flower x={300} y={960} s={0.55} t={t} ph={0.2} open={0.85} c={['#f7d3e6', '#f2bfdc', '#d991bd', '#cf82b1', '#fff0f7']} />
      <Flower x={1075} y={900} s={1.12} t={t} ph={0} open={0.94 + dip * 0.1} c={['#ff9ab8', '#ff8aac', '#e0567f', '#d64a75', '#ffd0dd']} />
      {/* bayang pada bunga */}
      <ellipse cx={bx - 50} cy={760} rx={150 - dip * 20} ry={26} fill="#5a1a4a" opacity={0.12 + dip * 0.14} />
      {/* debunga naik */}
      {Array.from({length: 18}, (_, i) => { const u = (t * 2 + i / 18) % 1, a = i * 2.1; return <path key={i} transform={`translate(${1080 + Math.cos(a + u * 3) * (30 + u * 130)} ${740 - u * 300}) rotate(${u * 360 + i * 30}) scale(${Math.sin(Math.PI * u) * 1.1})`} d="M0 -10L9 0L0 10L-9 0Z" fill={i % 2 ? '#ffd95e' : '#fff0b0'} />; })}
      {/* lebah */}
      <g transform={`translate(${bx} ${by}) rotate(${tilt}) scale(1.22)`}>
        {/* sayap belakang */}
        <g transform={`translate(10 -70) scale(1 ${0.55 + 0.45 * fl}) rotate(${26})`} opacity={0.75}><F p="0 0L40 -190L104 -210" c="#c9e6ff" /><F p="0 0L104 -210L124 -120" c="#9cc8f0" /></g>
        {/* kaki + bola debunga */}
        {[[-60, 0], [-16, 1], [34, 2]].map(([x, k]) => <g key={k} transform={`translate(${x} 58) rotate(${wave(t, 3, k * 0.2) * 6 - 8})`}><path d="M-4 0L-14 34L-4 66" stroke="#33254f" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />{k === 2 && <><F p="-4 60L-20 76L-4 94" c="#ffd95e" /><F p="-4 60L12 76L-4 94" c="#e6951f" /></>}</g>)}
        {/* abdomen berlipat */}
        <F p="40 -66L96 -78L104 0L48 8" c="#ffc93c" /><F p="48 8L104 0L92 56L44 66" c="#e09a1c" />
        <F p="96 -78L146 -66L156 6L104 0" c="#4a3570" /><F p="104 0L156 6L138 52L92 56" c="#2e1f4c" />
        <F p="146 -66L190 -36L196 14L156 6" c="#ffc93c" /><F p="156 6L196 14L178 44L138 52" c="#e09a1c" />
        <F p="190 -36L228 2L196 14" c="#4a3570" /><F p="196 14L228 2L178 44" c="#2e1f4c" /><F p="228 2L262 14L222 18" c="#cfd6e6" />
        {/* toraks: badan robot */}
        <F p="-52 -62L40 -66L48 8L-60 6" c="#fff3cf" /><F p="-60 6L48 8L44 66L-44 62" c="#d9c48f" /><F p="-52 -62L40 -66L-6 -24" c="#ffffff" />
        <path d="M-22 -20L8 -34L34 -16L28 16L-4 26L-26 8Z" fill="#33254f" /><path d="M-12 -12L8 -22L24 -10L20 10L-2 16L-16 4Z" fill={`rgba(110,255,214,${0.6 + 0.4 * wave(t, 4)})`} />
        {/* kepala */}
        <F p="-52 -62L-114 -58L-60 6" c="#ffc93c" /><F p="-114 -58L-146 -10L-60 6" c="#ffdf7a" /><F p="-146 -10L-112 40L-60 6" c="#e09a1c" /><F p="-112 40L-44 62L-60 6" c="#c47f12" />
        <path d="M-118 -36L-88 -40L-78 -10L-100 6L-124 -8Z" fill="#33254f" /><path d="M-112 -28L-96 -31L-90 -16L-104 -8L-116 -14Z" fill="#7dffd8" />
        <path d={`M-108 -58L-134 -108L-${166 - wave(t, 3) * 6} -120M-84 -60L-92 -116L-${118 - wave(t, 3, 0.2) * 6} -140`} stroke="#33254f" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={-168 + wave(t, 3) * 6} cy={-120} r={9} fill="#ff6a8f" /><circle cx={-120 + wave(t, 3, 0.2) * 6} cy={-140} r={9} fill="#ff6a8f" />
        {/* sayap depan */}
        <g transform={`translate(0 -62) scale(1 ${fl})`}><path d="M10 14L-66 -190L-10 -276L66 -236L64 -90Z" fill="#1d0f3a" opacity={0.12} /><F p="0 0L-80 -200L-24 -286" c="#ffffff" /><F p="0 0L-24 -286L56 -244" c="#d8efff" /><F p="0 0L56 -244L58 -92" c="#a9d4f7" /><path d="M0 0L-24 -286M0 0L56 -244M-38 -96L30 -132" stroke="#7fb0e0" strokeWidth={3} opacity={0.7} /></g>
        <circle cx={0} cy={-60} r={12} fill="#33254f" /><circle cx={0} cy={-60} r={5} fill="#cfd6e6" />
      </g>
    </svg>
  );
};
