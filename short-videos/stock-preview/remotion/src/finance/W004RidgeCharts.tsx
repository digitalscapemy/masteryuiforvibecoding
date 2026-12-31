import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: banjaran gunung ialah carta luas; setiap puncak naik sedikit lalu merudum. Lapisan bergerak parallax. */
const mk = (seed: number, y: number, a: number, n: number, per: number) => {
  const r = mulberry32(seed), p: number[][] = []; let v = 0.2;
  for (let i = 0; i < n; i++) { const u = i / n, env = u < 0.34 ? u / 0.34 : 1 - (u - 0.34) / 0.66; v = env + (i % 2 ? 0.16 : -0.12) * (0.4 + r() * 0.8); p.push([(i + (i ? (r() - 0.5) * 0.5 : 0)) * per / n, y - a * v]); }
  const all = [-1, 0, 1, 2].flatMap((k) => p.map((q) => [q[0] + k * per, q[1]]));
  return {per, pts: p, d: 'M' + all.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')};
};
const L = [
  {...mk(5, 560, 250, 12, 1920), c: '#c9a4c4', e: '#e3c6d8', n: 1}, {...mk(9, 690, 290, 11, 1920), c: '#9a78b0', e: '#c3a0cc', n: 1},
  {...mk(21, 830, 300, 14, 1440), c: '#6b4f94', e: '#9777bb', n: 2}, {...mk(33, 960, 300, 10, 1280), c: '#432f6e', e: '#7255a0', n: 3}, {...mk(47, 1085, 230, 9, 1200), c: '#251a47', e: '#4e3a80', n: 4},
];
export const W004RidgeCharts: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f6b8a2 0%, #fbd3b4 34%, #fdeed6 62%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w4s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b0f38" stopOpacity=".34" /><stop offset="1" stopColor="#1b0f38" stopOpacity="0" /></linearGradient>
          <linearGradient id="w4f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fde6d6" stopOpacity=".55" /></linearGradient>
        </defs>
        {[310, 245, 185, 130].map((q, i) => <circle key={q} cx={1330} cy={400} r={q + 6 * wave(t, 1, i * 0.2)} fill={['#fbd9bd', '#fce3c8', '#fdf0d8', '#ef6f5e'][i]} opacity={i < 3 ? 0.6 : 1} />)}
        {[0, 1, 2].map((i) => { const x = ((i * 740 - t * 2220) % 2220 + 2220) % 2220 - 260, y = 150 + i * 62; return <g key={i} transform={`translate(${x} ${y})`}><path d="M4 12H250a30 30 0 0 0 0 -52a62 62 0 0 0 -112 -18a48 48 0 0 0 -84 24a28 28 0 0 0 -50 46Z" fill="#b06a72" opacity={0.18} transform="translate(8 12)" /><path d="M4 12H250a30 30 0 0 0 0 -52a62 62 0 0 0 -112 -18a48 48 0 0 0 -84 24a28 28 0 0 0 -50 46Z" fill="#fff6ea" opacity={0.92} /></g>; })}
        {L.map((l, i) => {
          const x = -t * l.per * (i < 1 ? 1 : l.n);
          return (
            <g key={i} transform={`translate(${((x % l.per) + l.per) % l.per - l.per} 0)`}>
              <path d={`${l.d}`} transform="translate(-6 -16)" fill="none" stroke="#2a1746" strokeOpacity={0.12} strokeWidth={26} strokeLinejoin="round" />
              <path d={`${l.d}V1200H-3000Z`} fill={l.c} />
              <path d={l.d} fill="none" stroke={l.e} strokeWidth={i < 2 ? 7 : 10} strokeLinejoin="round" />
              {[0, 1, 2].flatMap((k) => l.pts.map((p, j) => <circle key={k + '-' + j} cx={p[0] + k * l.per} cy={p[1]} r={(i < 2 ? 8 : 11) + (j % 2 ? 3 * wave(t, 3, j * 0.11) : 0)} fill={j % 3 === 1 ? '#ff7a62' : '#fff1de'} />))}
              <rect x={0} y={620 + i * 90} width={4000} height={420} fill="url(#w4f)" opacity={0.5} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
