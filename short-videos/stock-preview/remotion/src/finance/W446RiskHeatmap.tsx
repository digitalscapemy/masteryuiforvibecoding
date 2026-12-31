import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Matriks risiko isometrik: blok naik turun dan bertukar warna, penanda risiko bergerak dari merah ke hijau. */
const N = 7, UX = 86, UY = 46, OX = 1150, OY = 330;
const P = (x: number, y: number, z = 0) => [OX + (x - y) * UX, OY + (x + y) * UY - z];
const pl = (...p: number[][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const ST: [number, [number, number, number]][] = [[0, [52, 178, 138]], [0.35, [150, 200, 96]], [0.55, [246, 200, 78]], [0.75, [242, 134, 62]], [1, [220, 58, 60]]];
const ramp = (v: number, k: number) => { const u = Math.min(1, Math.max(0, v)); for (let i = 1; i < ST.length; i++) if (u <= ST[i][0]) { const a = ST[i - 1], b = ST[i], f = (u - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((c, n) => Math.min(255, Math.round((c + (b[1][n] - c) * f) * k))).join(',')})`; } return ''; };
export const W446RiskHeatmap: React.FC = () => {
  const t = useT();
  const val = (x: number, y: number) => { const b = (x + (N - 1 - y)) / (2 * N - 2); return Math.min(1, Math.max(0, b * 0.86 + 0.07 + 0.17 * wave(t, 1, (x - y) * 0.09 + b * 0.5) + 0.07 * wave(t, 2, x * 0.21 + y * 0.13))); };
  const ht = (v: number) => 16 + v * v * 150;
  const mk = [[0, 0], [0.33, 0.4], [0.66, 0.7]].map(([ph, o]) => { const u = (t + ph) % 1, e = u * u * (3 - 2 * u), x = N - 0.7 - (N - 1.4) * e + 0.5 * Math.sin(u * 6.28), y = 0.7 + (N - 1.4) * e + o * Math.sin(u * 9.42) * 1.3; return {x: Math.min(N - 0.3, Math.max(0.3, x)), y: Math.min(N - 0.3, Math.max(0.3, y)), s: Math.min(1, Math.sin(Math.PI * u) * 5)}; });
  const cells = Array.from({length: N * N}, (_, i) => ({x: i % N, y: Math.floor(i / N)})).sort((a, b) => a.x + a.y - b.x - b.y);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a4a63" /><stop offset="1" stopColor="#1b2537" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b)" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${P(-9 + i, -9)}L${P(-9 + i, 16)}M${P(-9, -9 + i)}L${P(16, -9 + i)}`} stroke="#5d7090" strokeWidth={2} opacity={0.22} />)}
      <path d={pl(P(-0.5, -0.5, -60), P(N + 0.5, -0.5, -60), P(N + 0.5, N + 0.5, -60), P(-0.5, N + 0.5, -60))} fill="#0c1220" opacity={0.55} transform="translate(0 40)" /><path d={pl(P(-0.4, N + 0.4, -6), P(N + 0.4, N + 0.4, -6), P(N + 0.4, N + 0.4, -40), P(-0.4, N + 0.4, -40))} fill="#8796ae" /><path d={pl(P(N + 0.4, -0.4, -6), P(N + 0.4, N + 0.4, -6), P(N + 0.4, N + 0.4, -40), P(N + 0.4, -0.4, -40))} fill="#5a6a84" /><path d={pl(P(-0.4, -0.4, -6), P(N + 0.4, -0.4, -6), P(N + 0.4, N + 0.4, -6), P(-0.4, N + 0.4, -6))} fill="#dfe6f0" />
      {cells.map(({x, y}) => { const v = val(x, y), h = ht(v), g = 0.06, a = x + g, b = x + 1 - g, c = y + g, d = y + 1 - g, ms = mk.filter((m) => Math.floor(m.x) === x && Math.floor(m.y) === y); return <g key={`${x}${y}`}><path d={pl(P(a, d), P(b, d), P(b, d, h), P(a, d, h))} fill={ramp(v, 0.78)} /><path d={pl(P(b, c), P(b, d), P(b, d, h), P(b, c, h))} fill={ramp(v, 0.58)} /><path d={pl(P(a, c, h), P(b, c, h), P(b, d, h), P(a, d, h))} fill={ramp(v, 1.08)} /><path d={`M${P(a, d, h)}L${P(a, c, h)}L${P(b, c, h)}`} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.45} />
        {ms.map((m, i) => { const q = P(m.x, m.y, h); return <g key={i} transform={`translate(${q[0]} ${q[1]}) scale(${m.s})`}><ellipse rx={26} ry={13} fill="#101828" opacity={0.4} /><ellipse rx={40 + 8 * wave(t, 6, i * 0.3)} ry={20 + 4 * wave(t, 6, i * 0.3)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} /><g transform={`translate(0 ${-12 - 8 * Math.abs(wave(t, 4, i * 0.2))})`}><path d="M0 0C-12 -34 -44 -52 -44 -88A44 44 0 1 1 44 -88C44 -52 12 -34 0 0Z" fill="#fff" stroke="#1b2537" strokeWidth={5} /><circle cy={-88} r={24} fill={ramp(v, 1)} /><path d="M-26 -108A34 34 0 0 1 -6 -120" stroke="#c7d3e4" strokeWidth={7} fill="none" strokeLinecap="round" /></g></g>; })}</g>; })}
      {/* skala warna */}
      <g transform="translate(110 640)">{Array.from({length: 9}, (_, i) => <rect key={i} x={i * 40} y={0} width={36} height={26} rx={5} fill={ramp(i / 8, 1.05)} />)}<path d={`M${160 + 150 * wave(t, 1, 0.25)} -8l-12 -20h24Z`} fill="#fff" /></g>
      <g transform="translate(110 730)">{[0, 1, 2].map((i) => { const w = 180 + 110 * wave(t, 1, i * 0.33); return <g key={i} transform={`translate(0 ${i * 46})`}><rect width={356} height={18} rx={9} fill="#0f1728" opacity={0.6} /><rect width={w} height={18} rx={9} fill={ramp(w / 330, 1)} /></g>; })}</g>
    </svg></AbsoluteFill>
  );
};
