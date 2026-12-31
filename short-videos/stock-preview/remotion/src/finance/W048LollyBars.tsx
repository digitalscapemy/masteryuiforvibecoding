import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Carta bar aiskrim batang mencair di bawah matahari: titisan jatuh ke lopak, bar mengecut kemudian pulih. */
const r = mulberry32(148), FL = 890;
const LB = [['#ff8fb1', '#ffc2d4', '#e0668d'], ['#ffd166', '#ffe7a8', '#e5ac33'], ['#7fdcc0', '#bff2e2', '#4bb597'], ['#ff9f6b', '#ffcfb0', '#e0733a'], ['#a7b8ff', '#d3dcff', '#7488e0'], ['#ff7f7f', '#ffb8b8', '#d85252']].map((c, i) => ({c, x: 270 + i * 228, h: [570, 500, 520, 400, 320, 230][i], ph: i * 0.09, dr: Array.from({length: 5}, (_, k) => ({x: -62 + k * 31 + (r() - 0.5) * 10, w: 17 + r() * 10, l: 26 + r() * 54, p: r(), n: 2 + Math.floor(r() * 2)}))}));
export const W048LollyBars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#c9f0ff 0%, #e8f8ff 70%, #ffe9d6 82.4%, #ffd8ba 100%)'}}>
      <svg width={W} height={H}>
        <defs>{LB.map((b, i) => <linearGradient key={i} id={'w48' + i} x1="0" x2="1"><stop offset="0" stopColor={b.c[1]} /><stop offset=".3" stopColor={b.c[0]} /><stop offset="1" stopColor={b.c[2]} /></linearGradient>)}<linearGradient id="w48w" x1="0" x2="1"><stop offset="0" stopColor="#f3d9a6" /><stop offset="1" stopColor="#cf9f5f" /></linearGradient></defs>
        {Array.from({length: 14}, (_, i) => { const a = i * 25.71 + t * 25.71 * 2; return <path key={i} transform={`rotate(${a} 1740 150)`} d={`M1740 ${-60}l-20 -${90 + 20 * (i % 2)}h40Z`} fill="#ffd166" opacity={0.85} />; })}<circle cx={1740} cy={150} r={150 + 5 * wave(t, 3)} fill="#ffe08a" /><circle cx={1740} cy={150} r={116} fill="#ffd166" />
        {[[180, 170, 1], [860, 110, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} d="M0 50a40 40 0 0 1 14 -78a66 66 0 0 1 124 -16a52 52 0 0 1 90 94Z" fill="#fff" />)}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 270 - 60} 1090l130 -200h110l-130 200Z`} fill="#fff" opacity={0.4} />)}
        {LB.map((b, i) => {
          const m = 0.5 - 0.5 * Math.cos(TAU * (t - b.ph)), h = b.h * (1 - 0.3 * m), top = FL - 116 - h, wo = 1 + 0.02 * wave(t, 4, b.ph), pw = 96 + 74 * m, W2 = 80;
          return (
            <g key={i} transform={`translate(${b.x} 0)`}>
              <path d={`M${-pw} ${FL + 22}C${-pw - 8} ${FL - 6} ${-pw * 0.4} ${FL - 4} 0 ${FL - 6}S${pw + 14} ${FL - 8} ${pw} ${FL + 24}S${pw * 0.3} ${FL + 50 + 8 * m} ${-pw * 0.2} ${FL + 46 + 8 * m}S${-pw + 10} ${FL + 48} ${-pw} ${FL + 22}Z`} fill={b.c[0]} /><ellipse cx={-pw * 0.4} cy={FL + 12} rx={pw * 0.3} ry={6} fill="#fff" opacity={0.6} />
              <rect x={-19} y={FL - 150} width={38} height={164} rx={17} fill="url(#w48w)" />
              {b.dr.map((d, k) => { const u = (t * d.n + d.p) % 1, y0 = FL - 116 + d.l * 0.6, f = u < 0.55 ? 0 : (u - 0.55) / 0.45, y = y0 + (FL + 14 - y0) * f * f; return <g key={k}><path d={`M${d.x} ${y - 15 - 16 * f}q${10 + 2 * f} 15 0 28q${-10 - 2 * f} -13 0 -28Z`} fill={b.c[0]} opacity={u < 0.4 ? 0 : 1} />{f > 0.93 && <ellipse cx={d.x} cy={FL + 16} rx={26} ry={6} fill={b.c[1]} />}</g>; })}
              <path d={`M${-W2 * wo} ${FL - 122}V${top + 74}Q${-W2 * wo} ${top} 0 ${top}T${W2 * wo} ${top + 74}V${FL - 122}Z`} fill={`url(#w48${i})`} />
              {b.dr.map((d, k) => { const u = (t * d.n + d.p) % 1, l = d.l * (0.6 + 0.4 * m) * (0.7 + 0.5 * (u < 0.55 ? u / 0.55 : 1 - (u - 0.55) / 0.45)); return <path key={k} d={`M${d.x - d.w / 2 - 5} ${FL - 126}q5 4 5 14v${l}a${d.w / 2} ${d.w / 2} 0 0 0 ${d.w} 0v${-l}q0 -10 5 -14Z`} fill={k < 4 ? b.c[0] : b.c[2]} />; })}
              <path d={`M-54 ${top + 104}Q-54 ${top + 38} -18 ${top + 24}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} /><path d={`M-54 ${top + 134}v26`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
              {[-14, 26].map((x) => <rect key={x} x={x} y={top + 74} width={18} height={Math.max(10, FL - 176 - top - 74)} rx={9} fill={b.c[2]} opacity={0.35} />)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
