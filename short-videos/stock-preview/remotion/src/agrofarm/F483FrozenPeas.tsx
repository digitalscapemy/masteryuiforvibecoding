import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro sejuk: kacang pea melantun atas dulang getar terowong beku, kabus ais dan hablur salji terapung. */
type P = {x: number; y: number; s: number; h: number; k: number; p: number; a: number; r: number; f: number};
const mk = (seed: number, n: number, y0: number, y1: number, s0: number, s1: number, h: number): P[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => ({x: ((i + 0.2 + r() * 0.7) / n) * (W + 200) - 100, y: y0 + r() * (y1 - y0), s: s0 + r() * (s1 - s0), h: h * (0.45 + r() * 0.9), k: 3 + Math.floor(r() * 4), p: r(), a: r() * 360, r: (r() > 0.5 ? 1 : -1), f: r()})).sort((a, b) => a.y - b.y); };
const BACK = mk(1, 34, 640, 690, 24, 32, 90), MID = mk(2, 22, 760, 830, 50, 62, 190), FRONT = mk(3, 11, 950, 1020, 88, 112, 260);
const ICE = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => ({x: r() * W, y: r() * 800, s: 0.35 + r() * 0.9, k: r() > 0.5 ? 1 : -1, p: r(), a: r() * 60})); })();
const DUST = (() => { const r = mulberry32(10); return Array.from({length: 90}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 1 + r() * 3.4, d: r()})); })();
const Flake: React.FC = () => <g stroke="#f2fcff" strokeWidth={5} strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0V-58M0 -24L-14 -38M0 -24L14 -38M0 -42L-10 -52M0 -42L10 -52" /></g>)}<path d="M0 -13L11 -6.5V6.5L0 13L-11 6.5V-6.5Z" fill="#c9f1ff" /></g>;
const Pea: React.FC<{q: P; t: number; floor: number}> = ({q, t}) => {
  const u = (t * q.k + q.p) % 1, h = 4 * u * (1 - u) * q.h, sq = Math.max(0, 1 - h / (q.s * 0.7)) * 0.13, near = 1 - Math.min(1, h / q.h), x = q.x + 10 * wave(t, 1, q.p);
  return (
    <g><ellipse cx={x + q.s * 0.25} cy={q.y + q.s * 0.92} rx={q.s * (0.75 + 0.25 * near)} ry={q.s * 0.2} fill="#0c4a5c" opacity={0.16 + 0.34 * near} />
      <g transform={`translate(${x} ${q.y - h + q.s * sq}) scale(${(1 + sq) * q.s} ${(1 - sq) * q.s})`}><circle r={1} fill="url(#pea)" /><g transform={`rotate(${q.a + q.r * 360 * t * (q.k > 4 ? 2 : 1)})`}><path d="M-0.5 0.42C-0.2 0.6 0.24 0.6 0.5 0.4" stroke="#3f8a1f" strokeWidth={0.05} fill="none" opacity={0.7} strokeLinecap="round" /><circle cx={0.44} cy={-0.5} r={0.08} fill="#4d9a26" />
        {[[-0.6, -0.1], [-0.3, 0.55], [0.2, -0.66], [0.62, 0.2], [0.05, 0.1], [-0.15, -0.35], [0.4, 0.55], [0.3, -0.15]].map(([a, b], i) => <path key={i} d={`M${a - 0.07} ${b}L${a} ${b - 0.06}L${a + 0.08} ${b + 0.01}L${a} ${b + 0.06}Z`} fill="#f4fdff" opacity={0.35 + 0.35 * ((i * 0.37 + q.f) % 1)} />)}</g>
        <path d="M-0.92 0.1A0.93 0.93 0 0 1 0.42 -0.83" stroke="#eefcff" strokeWidth={0.1} fill="none" strokeLinecap="round" opacity={0.65} /><ellipse cx={-0.36} cy={-0.42} rx={0.24} ry={0.15} transform="rotate(-36 -0.36 -0.42)" fill="#fff" opacity={0.85} /><path d="M0.9 0.3A0.95 0.95 0 0 1 0.1 0.94" stroke="#bff3ff" strokeWidth={0.07} fill="none" opacity={0.75} strokeLinecap="round" /></g></g>
  );
};

export const F483FrozenPeas: React.FC = () => {
  const t = useT(), v = 2.4 * wave(t, 40);
  return (
    <AbsoluteFill style={{background: '#bfe9f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa9cc" /><stop offset="0.45" stopColor="#a5dcef" /><stop offset="0.62" stopColor="#e6f9ff" /><stop offset="1" stopColor="#8fcde0" /></linearGradient>
          <radialGradient id="pea" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#d9f58a" /><stop offset="0.4" stopColor="#8fd03f" /><stop offset="0.8" stopColor="#4c9a28" /><stop offset="1" stopColor="#2d7030" /></radialGradient>
          <radialGradient id="fog"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3f2fb" /><stop offset="1" stopColor="#5fb0c9" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* terowong: gelang perspektif */}
        {Array.from({length: 7}, (_, i) => { const s = 1.5 ** i * 0.17; return <path key={i} d={`M${960 - 900 * s} ${620 + 60 * s}V${600 - 330 * s}Q${960 - 900 * s} ${600 - 560 * s} ${960 - 620 * s} ${600 - 560 * s}H${960 + 620 * s}Q${960 + 900 * s} ${600 - 560 * s} ${960 + 900 * s} ${600 - 330 * s}V${620 + 60 * s}`} stroke="#e9fbff" strokeWidth={5 + 13 * s} fill="none" opacity={0.28 + i * 0.05} />; })}
        {[420, 960, 1500].map((x, i) => <path key={i} d={`M${x - 40} -10L${x - 230} 760H${x + 230}L${x + 40} -10Z`} fill="url(#lt)" opacity={0.5 + 0.22 * wave(t, 1, i * 0.33)} />)}
        {Array.from({length: 9}, (_, i) => { const q = (i / 9 + t) % 1; return <ellipse key={i} cx={-300 + q * 2520} cy={560 + ((i * 53) % 110)} rx={360} ry={90 + (i % 3) * 26} fill="url(#fog)" opacity={0.7 * Math.sin(Math.PI * q)} />; })}
        {ICE.slice(0, 15).map((f, i) => <g key={i} transform={`translate(${f.x + 40 * wave(t, 1, f.p)} ${f.y * 0.7 + 30 * wave(t, 1, f.p + 0.25)}) rotate(${f.a + 60 * f.k * t}) scale(${f.s * 0.6})`} opacity={0.6}><Flake /></g>)}
        {/* dulang bergetar */}
        <g transform={`translate(0 ${v})`}><path d="M0 640H1920V1080H0Z" fill="url(#fl)" />{Array.from({length: 12}, (_, r) => { const y = 662 + r * r * 3.1 + r * 6, s = 0.35 + r * 0.085; return Array.from({length: Math.ceil(30 / (s * 1.6))}, (_, i) => <ellipse key={`${r}${i}`} cx={(i - 0.5 + (r % 2) * 0.5) * 92 * s * 1.12} cy={y} rx={19 * s} ry={6.4 * s} fill="#2f7f99" opacity={0.4} />); })}<path d="M0 641H1920" stroke="#fff" strokeWidth={6} /></g>
        {BACK.map((q, i) => <Pea key={i} q={q} t={t} floor={0} />)}
        {Array.from({length: 7}, (_, i) => { const q = (i / 7 + t) % 1; return <ellipse key={i} cx={2220 - q * 2520} cy={742 + ((i * 41) % 50)} rx={400} ry={64} fill="url(#fog)" opacity={0.65 * Math.sin(Math.PI * q)} />; })}
        {MID.map((q, i) => <Pea key={i} q={q} t={t} floor={0} />)}
        {FRONT.map((q, i) => <Pea key={i} q={q} t={t} floor={0} />)}
        {ICE.slice(15).map((f, i) => <g key={i} transform={`translate(${f.x + 60 * wave(t, 1, f.p)} ${120 + f.y + 46 * wave(t, 1, f.p + 0.25)}) rotate(${f.a + 60 * f.k * t}) scale(${f.s * 1.25})`} opacity={0.85}><Flake /></g>)}
        {DUST.map((d, i) => { const q = (d.p + t * d.k) % 1; return <circle key={i} cx={d.x + 50 * Math.sin(TAU * (t + d.d))} cy={-20 + q * 1120} r={d.s} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
