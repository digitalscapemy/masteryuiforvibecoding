import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan flip bursa: anak panah hijau terbalik jadi merah dalam satu gelombang, kemudian pulih. */
const CX = 12, CY = 5, CW = 138, CH = 156, OX = 132, OY = 236;
const r = mulberry32(90);
const TILE = Array.from({length: CX * CY}, (_, i) => { const x = i % CX, y = Math.floor(i / CX); return {x, y, a: 0.06 + (x / CX) * 0.3 + y * 0.018 + r() * 0.05, b: 0.6 + (x / CX) * 0.26 + r() * 0.06, k: r()}; });
const Face: React.FC<{k: number; half: 0 | 1}> = ({k, half}) => {
  // k: 0 hijau naik, 1 kosong, 2 merah turun
  const c = k === 0 ? '#3fd18b' : '#ff4a3d';
  return (
    <g clipPath={`url(#w5h${half})`}>
      <rect x={-62} y={-71} width={124} height={142} rx={10} fill={half ? 'url(#w5b)' : 'url(#w5t)'} />
      {k !== 1 && <path transform={k === 2 ? 'scale(1 -1)' : ''} d="M0 -48L42 2H18V46H-18V2H-42Z" fill={c} />}
      {k === 1 && <rect x={-34} y={-7} width={68} height={14} fill="#f5c542" />}
    </g>
  );
};
const D = 0.022;
export const W005SplitFlapArrows: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2b2320, #14100f 70%)'}}>
      <svg width={W} height={H}>
        <defs>
          <clipPath id="w5h0"><rect x={-70} y={-80} width={140} height={78} /></clipPath><clipPath id="w5h1"><rect x={-70} y={2} width={140} height={78} /></clipPath>
          <linearGradient id="w5t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3c40" /><stop offset=".5" stopColor="#232427" /></linearGradient>
          <linearGradient id="w5b" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stopColor="#303135" /><stop offset="1" stopColor="#1a1b1d" /></linearGradient>
          <linearGradient id="w5w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a2c" /><stop offset=".5" stopColor="#55301b" /><stop offset="1" stopColor="#331b0f" /></linearGradient>
          <radialGradient id="w5l" cx=".5" cy="0" r=".9"><stop offset="0" stopColor="#ffe0a8" stopOpacity=".42" /><stop offset="1" stopColor="#ffe0a8" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 25}, (_, i) => <rect key={i} x={i * 80} y={0} width={77} height={H} fill={i % 2 ? '#2c211c' : '#271d19'} />)}
        <rect x={70} y={190} width={1780} height={850} rx={26} fill="url(#w5w)" /><rect x={70} y={190} width={1780} height={10} rx={5} fill="#b9825a" opacity={0.6} />
        <rect x={104} y={214} width={1712} height={800} rx={12} fill="#0b0b0c" />
        {TILE.map((q, i) => {
          const x = OX + q.x * CW + CW / 2, y = OY + q.y * CH + CH / 2 - 14;
          // langkah: naik -> kosong -> turun ... turun -> kosong -> naik
          const st = [[q.a, 0, 1], [q.a + D, 1, 2], [q.b, 2, 1], [q.b + D, 1, 0]];
          let from = 0, to = 0, u = 1;
          for (const [s, f, g] of st) if (t >= s) { from = f; to = g; u = Math.min(1, (t - s) / D); }
          const s1 = u < 0.5 ? Math.cos(u * Math.PI) : 0, s2 = u >= 0.5 ? -Math.cos(u * Math.PI) : 0;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <Face k={to} half={0} /><Face k={u < 1 ? from : to} half={1} />
              {u < 0.5 && <g transform={`scale(1 ${Math.max(0.01, s1)})`}><Face k={from} half={0} /></g>}
              {u >= 0.5 && u < 1 && <g transform={`scale(1 ${Math.max(0.01, s2)})`}><Face k={to} half={1} /></g>}
              <rect x={-64} y={-2} width={128} height={4} fill="#050505" /><rect x={-66} y={-12} width={7} height={24} rx={3} fill="#8d8f94" /><rect x={59} y={-12} width={7} height={24} rx={3} fill="#8d8f94" />
              <rect x={-54} y={-68} width={108} height={3} fill="#fff" opacity={0.16} />
            </g>
          );
        })}
        {[330, 960, 1590].map((x) => <g key={x}><path d={`M${x} 0V60`} stroke="#b98a3e" strokeWidth={8} /><path d={`M${x - 74} 108Q${x} 20 ${x + 74} 108Z`} fill="#c79a49" /><ellipse cx={x} cy={108} rx={62} ry={9} fill="#fff1cc" /><path d={`M${x - 70} 110L${x - 420} 1080H${x + 420}L${x + 70} 110Z`} fill="url(#w5l)" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
