import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(35), PK = '#ff5c8a', BL = '#2456a6', PA = '#fbf1de', LB = '#8fb6dd', PU = '#6f3d86';
const S = 74;
const L: {x: number; y: number; s: number; p: number; k: number; c: number; h: number}[] = [];
for (let j = 0; j < 6; j++) for (let i = 0; i < 27; i++) if (r() > 0.2 + (j < 1 ? 0.25 : 0)) L.push({x: i * S + (j % 2) * (S / 2), y: 642 + j * 62, s: 0.72 + r() * 0.42, p: r(), k: 2 + Math.floor(r() * 2), c: Math.floor(r() * 4), h: r()});
const SKY = Array.from({length: 24}, (_, i) => ({x: i * 84 - 20 + r() * 20, w: 70 + r() * 50, h: 60 + r() * 210, k: Math.floor(r() * 4)}));
/** Jambatan pagar penuh mangga gaya risograf dua warna: mangga bergoyang dan berkilau, sungai mengalir, burung lalu. */
export const Y032LockFence: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5.5" cy="5.5" r="2.7" fill={PK} /></pattern>
          <pattern id="h2" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="5.5" cy="5.5" r="2.6" fill={BL} /></pattern>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="1.6" height="1.6" x="1" y="2" fill={PA} /><rect width="1.4" height="1.4" x="4.6" y="5" fill={PA} /></pattern>
        </defs>
        <rect width={W} height={H} fill={PA} /><rect width={W} height={300} fill="url(#h1)" opacity={0.28} /><rect y={300} width={W} height={220} fill="url(#h1)" opacity={0.12} />
        {[[260, 210, 1.1], [1000, 130, 0.8], [1560, 260, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.31) * 34} ${y}) scale(${s})`}><path d="M-160 30C-170 -4 -120 -12 -98 0C-84 -48 -14 -52 4 -14C38 -40 88 -20 88 10C130 0 164 14 156 30Z" fill={PA} /><path d="M-160 30C-170 -4 -120 -12 -98 0C-84 -48 -14 -52 4 -14C38 -40 88 -20 88 10C130 0 164 14 156 30Z" fill="none" stroke={BL} strokeWidth={5} transform="translate(5 4)" /></g>)}
        {/* bandar */}
        {SKY.map((b, i) => <g key={i}><path d={b.k === 1 ? `M${b.x} 520V${520 - b.h}L${b.x + b.w / 2} ${520 - b.h - 60}L${b.x + b.w} ${520 - b.h}V520Z` : b.k === 2 ? `M${b.x} 520V${520 - b.h}A${b.w / 2} ${b.w / 2} 0 0 1 ${b.x + b.w} ${520 - b.h}V520Z` : `M${b.x} 520V${520 - b.h}H${b.x + b.w}V520Z`} fill={i % 3 ? LB : '#f7a3b8'} />{Array.from({length: Math.floor(b.h / 34)}, (_, k) => <path key={k} d={`M${b.x + 14} ${516 - k * 34 - 22}h${b.w - 28}`} stroke={PA} strokeWidth={9} strokeDasharray="11 10" />)}</g>)}
        {/* sungai */}
        <rect y={516} width={W} height={564} fill={BL} /><rect y={516} width={W} height={564} fill="url(#gr)" opacity={0.3} />
        {Array.from({length: 26}, (_, i) => { const y = 536 + ((i * 47) % 500), w = 60 + ((i * 71) % 170), P = W + 400, x = (((i * 337 + t * P * (1 + (i % 2)) * (i % 3 ? 1 : 1)) % P) + P) % P - 200; return <path key={i} d={`M${x} ${y}q${w / 4} -9 ${w / 2} 0t${w / 2} 0`} stroke={i % 4 ? LB : PA} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        {/* burung */}
        {[0, 1, 2, 3].map((i) => { const x = -120 + ((t + i * 0.045) % 1) * 2160, y = 330 - i * 26 + wave(t, 2, i * 0.2) * 14, f = wave(t, 12, i * 0.23) * 22; return <path key={i} d={`M${x - 42} ${y - f}Q${x - 16} ${y - 14 - f * 0.4} ${x} ${y + 4}Q${x + 16} ${y - 14 - f * 0.4} ${x + 42} ${y - f}`} stroke={PU} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
        {/* pagar */}
        <g stroke={PU} strokeWidth={7} fill="none" opacity={0.9}>{Array.from({length: 40}, (_, i) => <g key={i}><path d={`M${-420 + i * S} 1040L${40 + i * S} 590`} /><path d={`M${-420 + i * S} 590L${40 + i * S} 1040`} /></g>)}</g>
        {[40, 660, 1280, 1880].map((x) => <g key={x}><rect x={x - 26} y={540} width={52} height={540} fill={PU} /><rect x={x - 26} y={540} width={18} height={540} fill={PK} opacity={0.65} /><circle cx={x} cy={526} r={34} fill={PU} /><circle cx={x - 8} cy={518} r={16} fill={PK} /></g>)}
        <rect y={572} width={W} height={34} fill={PU} /><rect y={572} width={W} height={12} fill={PK} />
        {/* mangga */}
        {L.map((l, i) => {
          const a = wave(t, l.k, l.p) * 8, gl = Math.max(0, wave(t, 1, l.x / 1900 + l.p * 0.2)) ** 14, c = [PK, BL, '#ffb94a', PA][l.c], d = [PU, '#173a78', '#d9812a', LB][l.c];
          return (
            <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${a}) scale(${l.s})`}>
              <path d="M-19 34V8A19 19 0 0 1 19 8V34" fill="none" stroke={PU} strokeWidth={15} /><path d="M-19 34V8A19 19 0 0 1 19 8V34" fill="none" stroke={LB} strokeWidth={6} />
              {l.h > 0.75 ? <path d="M0 98C-56 60 -44 22 -18 26Q-4 28 0 38Q4 28 18 26C44 22 56 60 0 98Z" fill={c} /> : l.h > 0.45 ? <circle cy={62} r={36} fill={c} /> : <rect x={-35} y={28} width={70} height={62} rx={11} fill={c} />}
              <path d={l.h > 0.75 ? 'M0 98C56 60 44 22 18 26Q10 27 6 32C20 50 12 76 0 98Z' : l.h > 0.45 ? 'M0 98A36 36 0 0 0 20 32C30 60 18 86 0 98Z' : 'M14 28H24Q35 28 35 39V79Q35 90 24 90H14Z'} fill={d} opacity={0.65} />
              <circle cy={54} r={7} fill={l.c === 1 ? PA : PU} /><rect x={-3} y={56} width={6} height={18} fill={l.c === 1 ? PA : PU} />
              {gl > 0.05 && <path transform={`translate(20 34) scale(${gl * 1.3}) rotate(${t * 180})`} d="M0 -34L6 -6L34 0L6 6L0 34L-6 6L-34 0L-6 -6Z" fill="#fff" />}
            </g>
          );
        })}
        <rect y={1026} width={W} height={54} fill={PU} /><rect y={1026} width={W} height={12} fill={PK} /><rect width={W} height={H} fill="url(#gr)" opacity={0.2} />
      </svg>
    </AbsoluteFill>
  );
};
