import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Engraving: sturgeon berenang di tempat, seluruh bentuk dibina daripada garis silang yang ketebalannya mengikut cahaya. */
const INK = '#16324a', PAP = '#f1e8d3', N = 150, LEN = 1420;
const r = mulberry32(20);
const FOX = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 6 + r() * 40, o: 0.03 + r() * 0.08}));
/** Profil atas/bawah badan sebagai pecahan u dari muncung (0) ke pangkal ekor (1). */
const top = (u: number) => (u < 0.17 ? 12 + 62 * Math.pow(u / 0.17, 1.35) : 74 + 34 * Math.sin(((u - 0.17) / 0.83) * Math.PI * 0.86) - 62 * Math.pow((u - 0.17) / 0.83, 1.9));
const bot = (u: number) => (u < 0.17 ? 8 + 50 * Math.pow(u / 0.17, 0.9) : 58 + 52 * Math.sin(((u - 0.17) / 0.83) * Math.PI * 0.8) - 62 * Math.pow((u - 0.17) / 0.83, 1.6));
export const F349SturgeonEngraving: React.FC = () => {
  const t = useT();
  const mid = (u: number): [number, number] => [1730 - u * LEN, 545 + Math.sin(TAU * (2 * t - u * 0.95)) * (8 + 88 * u * u) + 10 * wave(t, 1)];
  const nrm = (u: number): [number, number] => { const a = mid(Math.max(0, u - 0.01)), b = mid(Math.min(1.3, u + 0.01)), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / d, -(b[0] - a[0]) / d]; };
  /** v: -1 belakang (atas), 1 perut. */
  const P = (u: number, v: number, ex = 0): [number, number] => { const m = mid(u), n = nrm(u), h = (v < 0 ? top(u) : bot(u)) * v + ex * Math.sign(v || 1); return [m[0] + n[0] * h, m[1] + n[1] * h]; };
  const f = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const us = Array.from({length: 71}, (_, i) => i / 70);
  const outline = `M${us.map((u) => f(P(u, -1))).join('L')}L${us.slice().reverse().map((u) => f(P(u, 1))).join('L')}Z`;
  /** Sirip: berus garis dari pangkal ke bucu. */
  const fin = (u0: number, u1: number, v: number, L: number, back: number, n: number, ph: number, amp: number) => { const q = Array.from({length: n + 1}, (_, i) => { const k = i / n, a = P(u0 + (u1 - u0) * k, v), l = L * Math.pow(Math.sin(Math.PI * (0.16 + 0.74 * k)), 0.7) * (1 - 0.45 * k), sw = Math.sin(TAU * (2 * t - ph - k * 0.12)) * amp; return [a, [a[0] - back - k * 30, a[1] + (v < 0 ? -1 : 1) * l + sw]] as [[number, number], [number, number]]; }); return <g><path d={`M${q.map((z) => f(z[0])).join('L')}L${q.slice().reverse().map((z) => f(z[1])).join('L')}Z`} fill={PAP} stroke={INK} strokeWidth={5} strokeLinejoin="round" />{q.map((z, i) => <path key={i} d={`M${f(z[0])}Q${(z[0][0] + z[1][0]) / 2 + 9} ${(z[0][1] + z[1][1]) / 2} ${f(z[1])}`} stroke={INK} strokeWidth={i % 2 ? 2.2 : 3.6} fill="none" />)}</g>; };
  const tail = Array.from({length: 21}, (_, i) => { const k = i / 20, up = k < 0.62, a = P(0.955 + 0.04 * k, -1 + 2 * k), s = Math.sin(TAU * (2 * t - 1.05)) * 46; return [a, up ? [a[0] - 270 + k * 250, a[1] - 208 + k * 300 + s] : [a[0] - 120 - (k - 0.62) * 60, a[1] + 20 + (k - 0.62) * 250 + s * 0.8]] as [[number, number], [number, number]]; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PAP}}>
      <defs><radialGradient id="pg" cx="0.5" cy="0.48" r="0.8"><stop offset="0.4" stopColor="#fffaf0" stopOpacity="0.7" /><stop offset="1" stopColor="#b99a63" stopOpacity="0.4" /></radialGradient><clipPath id="bd"><path d={outline} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#pg)" />{FOX.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#a97b3c" opacity={q.o} />)}
      {/* air: garis ukiran mendatar beralun, renggang dekat ikan */}
      {Array.from({length: 52}, (_, j) => { const y = 24 + j * 20.6, near = Math.exp(-(((y - 550) / 215) ** 4)), top2 = y < 250 || y > 850; const w = near > 0.4 ? 1.3 : top2 ? 1.5 : 2.4; return <path key={j} d={`M-20 ${y}` + Array.from({length: 49}, (_, i) => { const x = -20 + i * 41; return `L${x} ${(y + 7 * Math.sin(TAU * (x / 640 + (j % 3 === 0 ? 1 : 2) * t + j * 0.13)) + 3 * Math.sin(TAU * (x / 270 + 3 * t))).toFixed(1)}`; }).join('')} stroke={INK} strokeWidth={w} fill="none" opacity={near > 0.4 ? 0.2 : 0.42} strokeDasharray={`${130 + (j * 61) % 210} ${24 + (j * 17) % 60} ${40 + (j * 29) % 90} ${18 + (j * 13) % 44}`} strokeDashoffset={((j * 97) % 300)} />; })}
      {/* sirip jauh */}
      <g opacity={0.65}>{fin(0.24, 0.31, 0.8, 96, 104, 10, 0.3, 16)}</g>
      {/* ekor */}
      <path d={`M${tail.map((z) => f(z[0])).join('L')}L${tail.slice().reverse().map((z) => f(z[1])).join('L')}Z`} fill={PAP} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />{tail.map((z, i) => <path key={i} d={`M${f(z[0])}L${f(z[1])}`} stroke={INK} strokeWidth={i % 2 ? 2.2 : 3.8} />)}
      {fin(0.72, 0.84, -1, 118, 84, 15, 0.7, 11)}{fin(0.75, 0.84, 1, 100, 76, 12, 0.72, 11)}{fin(0.6, 0.68, 1, 92, 78, 10, 0.55, 11)}
      {/* badan */}
      <path d={outline} fill={PAP} />
      <g clipPath="url(#bd)" fill="none" stroke={INK}>
        {Array.from({length: N}, (_, i) => { const u = (i + 0.5) / N, w = 1.5 + 2.6 * Math.max(0, Math.sin(TAU * (u * 2.2 - 2 * t * 0)) * 0.4 + 0.5); return <g key={i}><path d={`M${f(P(u, -1))}Q${f(P(u + 0.012, -0.55))} ${f(P(u, -0.1 + 0.16 * ((i % 3) - 1)))}`} strokeWidth={w * 1.25} /><path d={`M${f(P(u, 1))}Q${f(P(u + 0.01, 0.8))} ${f(P(u, 0.62 - 0.1 * (i % 2)))}`} strokeWidth={1.8} /></g>; })}
        {Array.from({length: 11}, (_, k) => { const v = -0.95 + k * 0.085; return <path key={k} d={`M${us.map((u) => f(P(u, v))).join('L')}`} strokeWidth={3.4 - k * 0.26} opacity={0.9} strokeDasharray={k > 5 ? `${30 - k * 2} ${6 + k}` : undefined} />; })}
        {[0.72, 0.82, 0.92].map((v) => <path key={v} d={`M${us.map((u) => f(P(u, v))).join('L')}`} strokeWidth={1.8} strokeDasharray="22 9" />)}
      </g>
      <path d={outline} fill="none" stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
      {/* perisai tulang (scute) tiga baris */}
      {([[-1.03, 13, 0.19, 0.7, 1.2], [-0.12, 25, 0.21, 0.95, 0.92], [0.76, 11, 0.24, 0.6, 0.85]] as const).map(([v, n, u0, u1, s], q) => Array.from({length: n}, (_, i) => { const u = u0 + ((u1 - u0) * i) / (n - 1), p = P(u, v), m = nrm(u), a = (Math.atan2(m[1], m[0]) * 180) / Math.PI - 90, k = s * (1.05 - 0.5 * Math.abs(i / (n - 1) - 0.3)); return <g key={`${q}${i}`} transform={`translate(${f(p)}) rotate(${a}) scale(${k})`}><path d={q === 0 ? 'M-32 12C-20 -6 -6 -30 12 -34C10 -16 22 0 34 12C12 20 -12 20 -32 12Z' : 'M-24 0L0 -21L24 0L0 21Z'} fill={PAP} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={q === 0 ? 'M-14 8L8 -20M-2 11L12 -8M10 12L18 2' : 'M-13 0H13M-7 -8H7M-7 8H7'} stroke={INK} strokeWidth={2.6} /></g>; }))}
      {/* kepala */}
      <path d={`M${f(P(0.145, -0.86))}Q${f(P(0.198, -0.1))} ${f(P(0.158, 0.9))}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${f(P(0.158, -0.7))}Q${f(P(0.212, -0.1))} ${f(P(0.172, 0.75))}`} stroke={INK} strokeWidth={3} fill="none" />
      <circle cx={P(0.105, -0.3)[0]} cy={P(0.105, -0.3)[1]} r={17} fill={PAP} stroke={INK} strokeWidth={5} /><circle cx={P(0.105, -0.3)[0]} cy={P(0.105, -0.3)[1]} r={9} fill={INK} /><circle cx={P(0.105, -0.3)[0] + 4} cy={P(0.105, -0.3)[1] - 4} r={3} fill={PAP} />
      {[0.05, 0.057, 0.066].map((u, i) => { const p = P(u, 1), s = wave(t, 3, i * 0.12) * 7; return <path key={i} d={`M${f(p)}q${-8} 26 ${-14 + s} 52`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}<path d={`M${f(P(0.09, 1))}q-10 20 -30 16q-10 -6 -8 -16`} stroke={INK} strokeWidth={5} fill={PAP} strokeLinejoin="round" />
      {fin(0.2, 0.29, 0.86, 128, 128, 14, 0.12, 22)}
      {/* bingkai garis dua */}
      <rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={INK} strokeWidth={6} /><rect x={56} y={56} width={W - 112} height={H - 112} fill="none" stroke={INK} strokeWidth={2} />
    </svg>
  );
};
