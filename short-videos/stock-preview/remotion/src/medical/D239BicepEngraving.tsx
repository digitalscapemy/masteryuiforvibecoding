import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ukiran anatomi lama: biseps mengecut dan mengangkat tulang lengan bawah, triseps memanjang di belakang. Arsiran ikut bentuk. */
const INK = '#2d2118', r = mulberry32(37);
const SPOT = Array.from({length: 40}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 24, o: 0.03 + r() * 0.07}));
type Q = [number, number];
export const D239BicepEngraving: React.FC = () => {
  const t = useT(), f = 0.5 - 0.5 * Math.cos(TAU * (3 * t + 0.3)), a = -14 + f * -82, ra = (a * Math.PI) / 180;
  // siku di (0,0); humerus menegak naik ke (0,-560)
  const F = (x: number, y: number): Q => [x * Math.cos(ra) - y * Math.sin(ra), x * Math.sin(ra) + y * Math.cos(ra)];
  // otot antara dua titik dengan perut tebal; arsiran melintang
  const muscle = (A: Q, B: Q, w: number, bulge: number, side: number, col: string, hi: string) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), n: Q = [-dy / L, dx / L], N = 34;
    const cen = (u: number): Q => [A[0] + dx * u + n[0] * side * bulge * Math.sin(u * Math.PI), A[1] + dy * u + n[1] * side * bulge * Math.sin(u * Math.PI)], wd = (u: number) => 11 + w * Math.max(0, Math.sin(Math.min(1, Math.max(0, (u - 0.1) / 0.8)) * Math.PI)) ** 1.15;
    const P = (u: number, v: number): string => {const c = cen(u), q = wd(u); return `${(c[0] + n[0] * v * q).toFixed(1)} ${(c[1] + n[1] * v * q).toFixed(1)}`;};
    const us = Array.from({length: N + 1}, (_, i) => i / N);
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={'M' + us.map((u) => P(u, 1)).join('L') + 'L' + us.slice().reverse().map((u) => P(u, -1)).join('L') + 'Z'} fill="#eadfc4" stroke={INK} strokeWidth={7} />
        <path d={'M' + us.slice(4, 31).map((u) => P(u, 0.97)).join('L') + 'L' + us.slice(4, 31).reverse().map((u) => P(u, -0.97)).join('L') + 'Z'} fill={col} />
        {[-0.72, -0.44, -0.16, 0.12, 0.4, 0.68].map((v) => <path key={v} d={'M' + us.slice(4, 31).map((u) => P(u, v)).join('L')} stroke={v < -0.1 ? hi : INK} strokeWidth={v < -0.1 ? 4 : 2.6} fill="none" opacity={0.75} />)}
        {Array.from({length: 40}, (_, i) => {const u = 0.13 + (i / 40) * 0.74; return <path key={i} d={`M${P(u, 0.95)}Q${P(u + 0.012, 0.5)} ${P(u, 0.12 + (i % 3) * 0.12)}`} stroke={INK} strokeWidth={2.2} fill="none" opacity={0.75} />;})}
        {[-0.5, 0, 0.5].map((v) => <path key={v} d={`M${P(0.005, v)}L${P(0.12, v)}M${P(0.88, v)}L${P(0.995, v)}`} stroke={INK} strokeWidth={2.4} opacity={0.7} />)}
      </g>
    );
  };
  const hatch = (x0: number, x1: number, y0: number, y1: number, n: number, vert: boolean) => Array.from({length: n}, (_, i) => {const k = i / n; return vert ? <path key={i} d={`M${x0} ${y0 + (y1 - y0) * k}Q${(x0 + x1) / 2} ${y0 + (y1 - y0) * k + 6} ${x1} ${y0 + (y1 - y0) * k - 3}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.65} /> : <path key={i} d={`M${x0 + (x1 - x0) * k} ${y0}Q${x0 + (x1 - x0) * k + 5} ${(y0 + y1) / 2} ${x0 + (x1 - x0) * k - 3} ${y1}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.65} />;});
  const ins = F(150, -16), tri = F(-58, 8);
  return (
    <AbsoluteFill style={{background: '#eadfc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pg" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#f7eed8" /><stop offset="0.7" stopColor="#e9dab8" /><stop offset="1" stopColor="#c2a673" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {SPOT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#8a6430" opacity={s.o} />)}
        <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={INK} strokeWidth={4} /><rect x={60} y={60} width={W - 120} height={H - 120} fill="none" stroke={INK} strokeWidth={1.6} />
        <g transform="translate(560 800) scale(1.02)">
          <path d={`M330 0A330 330 0 0 0 ${Math.cos(-1.75) * 330} ${Math.sin(-1.75) * 330}`} stroke={INK} strokeWidth={2.4} fill="none" strokeDasharray="4 12" />
          {muscle([-46, -540], tri, 46 - f * 16, 74 - f * 14, -1 * -1, '#b9685a', '#e8a794')}
          {/* humerus */}
          <path d="M-26 -470C-24 -330 -20 -200 -30 -90C-40 -50 -66 -30 -62 4C-58 40 -20 46 0 40C24 46 60 36 60 0C62 -34 36 -52 30 -90C22 -200 26 -330 28 -470C66 -490 76 -560 30 -590C-10 -614 -70 -600 -76 -556C-80 -516 -50 -486 -26 -470Z" fill="#f6ecd2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {hatch(6, 24, -460, -100, 44, true)}{hatch(20, 54, -580, -490, 11, true)}{hatch(24, 54, -36, 26, 9, true)}
          {/* ulna + radius */}
          <g transform={`rotate(${a})`}>
            <path d="M-70 -20C-80 20 -50 50 0 56C120 56 300 34 470 34C500 34 500 8 474 6C300 -2 150 6 70 0C40 40 -20 40 -40 -10C-50 -34 -66 -36 -70 -20Z" fill="#f6ecd2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M66 -34C76 -52 104 -48 108 -34C180 -34 320 -40 440 -46C486 -52 500 -14 484 0C440 6 260 -8 108 -12C98 0 72 -2 66 -34Z" fill="#f6ecd2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {hatch(110, 470, 22, 34, 46, false)}{hatch(120, 470, -22, -8, 44, false)}
            {/* karpus */}
            {[[506, -30], [512, 6], [540, -38], [546, -6], [540, 26], [576, -24], [578, 12]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={20} ry={17} fill="#f6ecd2" stroke={INK} strokeWidth={5} />)}
          </g>
          {muscle([24, -560], ins, 52 + f * 40, 74 + f * 46, 1 * -1, '#c4493c', '#f0a08c')}
          <circle r={13} fill="#c4493c" stroke={INK} strokeWidth={4} />
        </g>
        {/* petunjuk + hiasan kosong */}
        {[[590, 330, 1330, 280], [640, 520, 1330, 470], [620, 800, 1330, 800]].map(([x, y, a2, b2], i) => <g key={i} fill="none" stroke={INK} strokeWidth={2.2}><path d={`M${x} ${y}L${a2 - 80} ${b2}H${a2}`} strokeDasharray="9 6" /><path d={`M${a2 + 8} ${b2}l12 -8l12 8l-12 8Z`} fill="#c4493c" transform={`rotate(${t * 360} ${a2 + 20} ${b2})`} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
