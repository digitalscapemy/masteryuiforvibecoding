import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: onde-onde bergolek dalam kelapa parut, yang terbelah memancut gula melaka. */
const FLK = (seed: number, n: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const u = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - u * u); return {v: [q * Math.cos(a), u, q * Math.sin(a)], a: r() * 180, l: 0.6 + r() * 0.8}; }); };
const F1 = FLK(1, 150), F2 = FLK(2, 110);
const HEAP = (() => { const r = mulberry32(9); return Array.from({length: 860}, () => { const x = -40 + r() * 2000, m = 60 * Math.exp(-(((x - 640) / 520) ** 2)); return {x, y: 858 + r() * 110 - m * r(), a: r() * 180, l: 12 + r() * 18, c: ['#ffffff', '#fdf3e2', '#efe0c8'][Math.floor(r() * 3)]}; }).sort((a, b) => a.y - b.y); })();
const RAIN = (() => { const r = mulberry32(19); return Array.from({length: 46}, () => ({x: 60 + r() * 1300, ph: r(), k: 1 + Math.floor(r() * 2), a: r() * 360, l: 12 + r() * 14, e: 800 + r() * 100})); })();
const lump = (R: number, seed: number, amp = 0.022) => { const r = mulberry32(seed), h = Array.from({length: 5}, () => [(r() - 0.5) * amp * 2, r() * TAU]); let d = ''; for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, q = R * (1 + h.reduce((s, [m, p], k) => s + m * Math.sin((k + 2) * a + p), 0)); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; };
const BL = lump(100, 4), BH = lump(236, 5);
const Ball: React.FC<{R: number; rot: number; f: typeof F1; d: string}> = ({R, rot, f, d}) => (<g><path d={d} fill="url(#gr)" /><path d={`M${-R * 0.6} ${R * 0.2}Q${-R * 0.7} ${-R * 0.5} ${-R * 0.1} ${-R * 0.72}`} stroke="#dff5b0" strokeWidth={R * 0.09} fill="none" strokeLinecap="round" opacity={0.45} />
  {f.map((q, i) => { const c = Math.cos(rot), s = Math.sin(rot), x = q.v[0] * c - q.v[1] * s, y = q.v[0] * s + q.v[1] * c, z = q.v[2]; if (z < 0.05) return null; return <rect key={i} x={-R * 0.1 * q.l} y={-R * 0.024} width={R * 0.2 * q.l} height={R * 0.048} rx={R * 0.022} transform={`translate(${x * R * 0.97} ${y * R * 0.97}) rotate(${q.a + (rot * 180) / Math.PI}) scale(${0.4 + z * 0.6} 1)`} fill={y > 0.4 ? '#dccfb4' : '#fffaf0'} />; })}</g>);

export const M081OndeOnde: React.FC = () => {
  const t = useT(), sp = 0.5 - 0.5 * Math.cos(TAU * 2 * t), P = 290;
  return (
    <AbsoluteFill style={{background: '#f7c9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffe3bf" /><stop offset="0.6" stopColor="#f6b988" /><stop offset="1" stopColor="#d9845c" /></radialGradient>
          <radialGradient id="gr" cx="0.34" cy="0.26" r="0.85"><stop offset="0" stopColor="#b6e070" /><stop offset="0.5" stopColor="#6db23a" /><stop offset="1" stopColor="#2c6a24" /></radialGradient>
          <radialGradient id="sg" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#d9843a" /><stop offset="0.5" stopColor="#8c3f12" /><stop offset="1" stopColor="#4a1c06" /></radialGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a94c8" /><stop offset="1" stopColor="#2c5a92" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#7a4a2a" stopOpacity="0.5" /><stop offset="1" stopColor="#7a4a2a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 780C500 760 1200 800 1920 770V1080H0Z" fill="#c9704a" /><path d="M0 780C500 760 1200 800 1920 770" stroke="#f2a47a" strokeWidth={12} fill="none" />
        {/* dulang */}
        <rect x={-60} y={850} width={2060} height={150} rx={70} fill="url(#tr)" /><rect x={-60} y={850} width={2060} height={40} rx={20} fill="#8fc0e6" />
        {HEAP.filter((h) => h.y < 884).map((h, i) => <rect key={i} x={-h.l / 2} y={-3.4} width={h.l} height={7} rx={3} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} fill={h.c} />)}
        {/* bebola bergolek */}
        {Array.from({length: 11}, (_, j) => { const i = j - 2, x = -240 + i * P + P * 2 * t; if (x < -200 || x > 2100) return null; const rot = ((P * 2 * t) / 100) * 0 + (TAU * (i + 2 * t)) / 2, hop = Math.abs(Math.sin((x / P) * Math.PI)) * 24; return <g key={i} opacity={1}><ellipse cx={x + 12} cy={852} rx={96} ry={14} fill="url(#sh)" /><g transform={`translate(${x} ${756 - hop})`}><Ball R={100} rot={rot * 1} f={F2} d={BL} /></g></g>; })}
        {/* onde utama terbelah */}
        <ellipse cx={650} cy={930} rx={300} ry={36} fill="url(#sh)" />
        <g transform={`translate(640 694) scale(${1 + sp * 0.025} ${1 - sp * 0.03})`}>
          <Ball R={236} rot={0.4} f={F1} d={BH} />
          <path d="M-128 -120C-60 -196 70 -190 120 -112C170 -40 150 70 80 108C10 140 -90 128 -130 60C-164 0 -170 -66 -128 -120Z" fill="#9ed45c" stroke="#3f7f2c" strokeWidth={8} /><path d="M-104 -98C-50 -160 56 -154 98 -90C140 -28 122 54 64 84C4 110 -76 98 -108 42C-136 -8 -140 -56 -104 -98Z" fill="url(#sg)" />
          {/* lava gula */}
          <path d={`M-96 40C-92 96 -70 112 -56 ${128 + sp * 10}C-50 176 -58 ${206 + sp * 22} -20 ${218 + sp * 24}C26 ${228 + sp * 24} 32 ${190 + sp * 20} 30 150C34 116 78 100 88 36Z`} fill="#7a3410" /><path d={`M-74 60C-60 110 -36 120 -34 160L-32 ${186 + sp * 20}`} stroke="#f0a45a" strokeWidth={14} strokeLinecap="round" fill="none" />
          <path d="M-76 -70Q-40 -118 24 -112" stroke="#ffd09a" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} />
          {[0, 1, 2].map((i) => { const p = (2 * t + i / 3) % 1; return <circle key={i} cx={-40 + i * 42} cy={20 - p * 60} r={8 + p * 18} fill="none" stroke="#e09a58" strokeWidth={6} opacity={Math.sin(p * Math.PI)} />; })}
        </g>
        {/* percikan gula */}
        {Array.from({length: 11}, (_, i) => { const p = (2 * t + 0.35 + (i % 4) * 0.03) % 1, vx = (i - 5) * 64, x = 640 + vx * p * 1.3, y = 640 - (330 + (i % 3) * 80) * p + 660 * p * p, s = (15 + (i % 3) * 7) * Math.min(1, p * 7) * Math.min(1, (1 - p) * 5); return <g key={i} transform={`translate(${x} ${y})`}><circle r={s} fill="url(#sg)" /><circle cx={-s * 0.3} cy={-s * 0.35} r={s * 0.24} fill="#ffd9a8" /></g>; })}
        {HEAP.filter((h) => h.y >= 884).map((h, i) => <rect key={i} x={-h.l / 2} y={-3.4} width={h.l} height={7} rx={3} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} fill={h.c} />)}
        {RAIN.map((q, i) => { const p = (t * q.k + q.ph) % 1; return <rect key={i} x={-q.l / 2} y={-3.4} width={q.l} height={7} rx={3} transform={`translate(${q.x + Math.sin(p * 9 + i) * 14} ${-20 + p * (q.e + 20)}) rotate(${q.a + p * 360})`} fill="#fffaf0" opacity={Math.min(1, (1 - p) * 9)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
