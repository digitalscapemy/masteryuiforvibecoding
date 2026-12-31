import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: tali ternakan kupang berpusing perlahan di tengah, setiap kupang membuka dan menutup bergilir. */
const ROWS = 9, PER = 10, r = mulberry32(12);
type M = {y: number; a: number; s: number; tilt: number; ph: number; c: number};
const MUS: M[] = Array.from({length: ROWS}, (_, j) => Array.from({length: PER / 2}, () => ({y: 60 + j * 118 + (r() - 0.5) * 40, a: r() * 0.05, s: 0.92 + r() * 0.35, tilt: (r() - 0.5) * 50, ph: r(), c: Math.floor(r() * 3)})).flatMap((m, i) => [0, 1].map((h) => ({...m, a: m.a + i / PER + h / 2 + (j % 2) * 0.05})))).flat();
const C = [['#33417f', '#5a6cb8', '#1d2550'], ['#26315f', '#4c5da6', '#151b3d'], ['#4a3f7c', '#7d6fb8', '#2a2350']];
export const F319MusselRope: React.FC = () => {
  const t = useT();
  const rot = t / 2; // simetri 2
  const sway = wave(t, 1) * 14;
  const items = MUS.map((m) => { const a = TAU * (m.a + rot); return {...m, z: Math.cos(a), x: 960 + Math.sin(a) * 178, an: Math.sin(a)}; }).sort((p, q) => p.z - q.z);
  const Mus = (m: (typeof items)[number], i: number) => {
    const op = Math.max(0, wave(t, 2, m.ph)) ** 1.5 * 17, c = C[m.c], k = m.s * (0.82 + 0.26 * m.z), sh = 0.5 + 0.5 * m.z;
    const v = 'M0 74C-46 60 -58 4 -40 -40C-28 -70 -8 -82 6 -84C22 -50 26 20 0 74Z', w = 'M0 74C46 60 58 4 40 -40C28 -70 8 -82 -6 -84C-22 -50 -26 20 0 74Z';
    return <g key={i} transform={`translate(${m.x + sway * (m.y / 1000)} ${m.y}) rotate(${m.tilt + m.an * 58}) scale(${k * (1 - Math.abs(m.an) * 0.18)} ${k})`}>
      <ellipse cx={8} cy={14} rx={62} ry={84} fill="#0c1230" opacity={0.32} />
      <path d="M0 66C-26 40 -30 -20 0 -70C30 -20 26 40 0 66Z" fill="#f7a35a" transform={`scale(${0.5 + op / 17} 1)`} /><path d="M0 50C-12 30 -14 -14 0 -50" stroke="#ffd0a0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={op / 17} />
      <g transform={`rotate(${op} 0 74)`}><path d={w} fill={c[2]} /><path d={w} fill={c[0]} transform="translate(-2 -3) scale(0.95)" /><path d="M14 52C34 30 38 -10 26 -46M8 36C22 16 24 -14 14 -52" stroke={c[1]} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} /></g>
      <g transform={`rotate(${-op} 0 74)`}><path d={v} fill={c[2]} /><path d={v} fill={c[0]} transform="translate(-3 -3) scale(0.94)" /><path d="M-14 54C-40 34 -46 -8 -30 -42" stroke={c[1]} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-28 -20C-26 -40 -18 -54 -8 -62" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.45 + 0.3 * sh} /></g>
      <path d={v + w} fill="#0c1230" opacity={(1 - sh) * 0.45} />
    </g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f2c9a5'}}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#ffe6c9" /><stop offset="0.55" stopColor="#f5b98d" /><stop offset="1" stopColor="#d97c5c" /></radialGradient>
        <linearGradient id="rp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b98a55" /><stop offset="0.4" stopColor="#f6dfb1" /><stop offset="1" stopColor="#9a6a3a" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* tompok plastisin latar + cap jari */}
      {Array.from({length: 24}, (_, i) => { const x = (i * 487) % 1960, y = (i * 311) % 1100, s = 90 + (i * 53) % 120; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`} opacity={0.35}><path d={`M${-s} 0C${-s} ${-s * 0.6} ${-s * 0.2} ${-s * 0.8} ${s * 0.4} ${-s * 0.6}C${s * 1.1} ${-s * 0.3} ${s} ${s * 0.5} ${s * 0.3} ${s * 0.6}C${-s * 0.3} ${s * 0.8} ${-s} ${s * 0.5} ${-s} 0Z`} fill={i % 2 ? '#ffd9b4' : '#eca37c'} />{[0.3, 0.5, 0.7].map((k) => <path key={k} d={`M${-s * k} 0A${s * k} ${s * k * 0.6} 0 0 1 ${s * k} 0`} stroke="#fff3e0" strokeWidth={4} fill="none" opacity={0.6} />)}</g>; })}
      {/* rumpai plastisin tepi */}
      {[90, 210, 330, 1600, 1720, 1840].map((x, i) => { const h = 420 + ((i * 83) % 260), n = 7; const p = Array.from({length: n + 1}, (_, k) => [x + Math.sin(k * 0.9 + i) * 26 + wave(t, 1, i * 0.17 - k * 0.09) * 7 * k, 1100 - (h * k) / n]); return <g key={i} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${p.map((q) => q.join(' ')).join('L')}`} stroke="#8a3d3a" strokeWidth={54} opacity={0.3} transform="translate(14 14)" /><path d={`M${p.map((q) => q.join(' ')).join('L')}`} stroke={['#2f8f7c', '#e0604f', '#3fa88a'][i % 3]} strokeWidth={50} /><path d={`M${p.map((q) => `${q[0] - 11} ${q[1]}`).join('L')}`} stroke="#fff" strokeWidth={9} opacity={0.35} />{p.slice(1).map((q, k) => <circle key={k} cx={q[0] + (k % 2 ? 16 : -14)} cy={q[1]} r={9} fill="#fff" opacity={0.25} stroke="none" />)}</g>; })}
      {/* bayang tali */}
      <path d={`M850 -20C840 400 ${860 + sway} 800 ${880 + sway} 1100H${1120 + sway}C${1130 + sway} 800 1130 400 1120 -20Z`} fill="#7e3a35" opacity={0.28} transform="translate(90 40)" />
      {items.filter((m) => m.z < 0).map(Mus)}
      {/* tali berpintal */}
      <path d={`M906 -20C906 400 ${906 + sway * 0.6} 800 ${906 + sway} 1100H${1014 + sway}C${1014 + sway * 0.6} 800 1014 400 1014 -20Z`} fill="url(#rp)" />
      {Array.from({length: 17}, (_, i) => { const y = -90 + ((i + rot * 4) % 17) * 72; return <path key={i} d={`M${906 + sway * (y / 1080)} ${y + 40}C${936 + sway * (y / 1080)} ${y + 44} ${986 + sway * (y / 1080)} ${y + 10} ${1014 + sway * (y / 1080)} ${y - 22}`} stroke="#8d6034" strokeWidth={12} fill="none" strokeLinecap="round" />; })}
      {items.filter((m) => m.z >= 0).map(Mus)}
      {/* buih plastisin */}
      {Array.from({length: 18}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.29) % 1, x = (i % 2 ? 1300 : 520) + ((i * 71) % 170) - 60 + wave(t, 2, i * 0.3) * 14, R = 12 + (i * 7) % 24; return <g key={i} transform={`translate(${x} ${1120 - u * 1200}) scale(${Math.min(1, u * 7, (1 - u) * 7)})`}><circle r={R} fill="#9a4a40" opacity={0.25} cx={7} cy={9} /><circle r={R} fill="#bfe6e0" /><circle cx={-R * 0.3} cy={-R * 0.35} r={R * 0.3} fill="#fff" /></g>; })}
    </svg>
  );
};
void H;
