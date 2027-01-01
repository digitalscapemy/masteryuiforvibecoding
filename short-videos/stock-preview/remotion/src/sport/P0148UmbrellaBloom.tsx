import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid payung dua warna kembang kuncup bergelombang dari tengah sambil berputar; titisan hujan dari atas. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const CO = [['#ff5f5f', '#ffffff'], ['#2f8f6a', '#f4f0dc'], ['#ffc93f', '#ffffff'], ['#3f8fe0', '#ffffff'], ['#1f2f4a', '#ffc93f'], ['#ff8a4a', '#fff3dc'], ['#8f6be0', '#ffffff']];
const UM = (() => { const o: number[][] = []; for (let j = -1; j < 5; j++) for (let i = -1; i < 7; i++) o.push([i * 330 + (j % 2 ? 165 : 0), j * 286 - 30, (((i * 3 + j * 5) % 7) + 7) % 7]); return o; })();

export const P0148UmbrellaBloom: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#24405c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" r={0.8} c={['#3f6a8f', '#1c3550']} /><RG id="sh" c={['#00000000', '#00000000', '#00000055']} o={[0, 0.5, 1]} /></defs><rect width={W} height={H} fill="url(#b)" />{A(70, (i) => { const k = fr(t * 4 + i * 0.137); return <circle key={i} cx={(i * 277) % W} cy={(i * 163) % H} r={4 + 34 * k} fill="none" stroke="#a9cdea" strokeWidth={3 * (1 - k)} opacity={1 - k} />; })}
        {UM.map(([x, y, c], i) => { const d = Math.hypot(x - 960, y - 540) / 1500, op = 0.16 + 0.84 * ss(0.08, 0.92, 0.5 - 0.5 * Math.cos(TAU * (t - d) + 5.7)), R = 190 * op, a = (c % 2 ? 1 : -1) * 90 * (t * 1) + 60 * op + i * 11, n = 8; return <g key={i} transform={`translate(${x} ${y})`}><circle cx={14 + 16 * op} cy={18 + 22 * op} r={R * 0.97} fill="#0c1c2e" opacity={0.35} /><g transform={`rotate(${a})`}>{A(n, (k) => { const g = (k / n) * TAU, h = ((k + 1) / n) * TAU, m = (g + h) / 2; return <g key={k}><path d={`M0 0L${Math.cos(g) * R} ${Math.sin(g) * R}Q${Math.cos(m) * R * (0.8 + 0.06 * op)} ${Math.sin(m) * R * (0.8 + 0.06 * op)} ${Math.cos(h) * R} ${Math.sin(h) * R}Z`} fill={CO[c][k % 2]} /><path d={`M0 0L${Math.cos(g) * R} ${Math.sin(g) * R}Q${Math.cos(m) * R * 0.83} ${Math.sin(m) * R * 0.83} ${Math.cos(m) * R * 0.84} ${Math.sin(m) * R * 0.84}Z`} fill="#000" opacity={0.09 + 0.12 * (1 - op)} /><path d={`M0 0L${Math.cos(g) * R * 1.03} ${Math.sin(g) * R * 1.03}`} stroke="#1f2f4a" strokeWidth={3} opacity={0.5} /><circle cx={Math.cos(g) * R * 1.03} cy={Math.sin(g) * R * 1.03} r={5} fill="#1f2f4a" /></g>; })}</g><circle r={R} fill="url(#sh)" opacity={0.5} /><circle r={13} fill="#1f2f4a" /><circle cx={-3} cy={-4} r={4} fill="#fff" opacity={0.7} /></g>; })}
        {A(46, (i) => { const r = mulberry32(i + 3), u = fr(t * (3 + (i % 3)) + r()), x = 960 + (r() - 0.5) * 2300 * (1.5 - 0.5 * u), y = 540 + (r() - 0.5) * 1400 * (1.5 - 0.5 * u), s = 1 - u; const g = Math.atan2(y - 540, x - 960); return <path key={i} d={`M${x} ${y}l${Math.cos(g) * 60 * s} ${Math.sin(g) * 60 * s}`} stroke="#e6f4ff" strokeWidth={2 + 5 * s} strokeLinecap="round" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
