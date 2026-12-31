import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minimal: deretan tirus ais di tepi bumbung membentuk carta bar yang makin menurun; setiap satu menitis, mencair dan memanjang semula. */
const r = mulberry32(371);
const N = 15, IC = Array.from({length: N}, (_, i) => ({x: 118 + i * 120, L: 640 - i * 37 + (i % 3 === 1 ? 46 : i % 3 === 2 ? -30 : 0), w: 42 + r() * 10, p: (i * 0.618) % 1}));
const SN = Array.from({length: 46}, () => ({x: r() * W, p: r(), s: 2 + r() * 5, w: r()}));
export const W371IcicleBars: React.FC = () => {
  const t = useT(), len = (q: (typeof IC)[0]) => q.L * (0.94 + 0.06 * wave(t, 1, q.p));
  return (
    <AbsoluteFill style={{background: '#dcebf5'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b371" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4fafe" /><stop offset=".55" stopColor="#cfe3f0" /><stop offset="1" stopColor="#8fb6d2" /></linearGradient><linearGradient id="i371" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset=".3" stopColor="#d3ecf9" stopOpacity=".85" /><stop offset=".62" stopColor="#7fbfe4" stopOpacity=".85" /><stop offset="1" stopColor="#eaf7fd" stopOpacity=".95" /></linearGradient><linearGradient id="r371" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd8d4" /><stop offset=".3" stopColor="#ff8a84" /><stop offset=".62" stopColor="#d6303c" /><stop offset="1" stopColor="#ffb0aa" /></linearGradient><linearGradient id="e371" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d6f8c" /><stop offset="1" stopColor="#2e4a64" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b371)" />{[0, 1, 2].map((i) => <circle key={i} cx={1560} cy={720} r={150 + i * 110 + 10 * wave(t, 1, -i * 0.15)} fill="#fff" opacity={0.17} />)}
      {[240, 400, 560, 720].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#6f9cbd" strokeWidth={2} strokeDasharray="3 15" opacity={0.6} />)}
      {IC.map((q, i) => { const L = len(q), y = 104, last = i >= N - 3, w = q.w; return <g key={i}>
        <path d={`M${q.x - w + 22} ${y + 20}C${q.x - w * 0.6 + 22} ${y + L * 0.4} ${q.x - w * 0.24 + 22} ${y + L * 0.75} ${q.x + 22} ${y + L + 20}C${q.x + w * 0.24 + 22} ${y + L * 0.75} ${q.x + w * 0.6 + 22} ${y + L * 0.4} ${q.x + w + 22} ${y + 20}Z`} fill="#4d7a9c" opacity={0.15} />
        <path d={`M${q.x - w} ${y}C${q.x - w * 0.72} ${y + L * 0.32} ${q.x - w * 0.4} ${y + L * 0.36} ${q.x - w * 0.42} ${y + L * 0.5}C${q.x - w * 0.36} ${y + L * 0.7} ${q.x - w * 0.12} ${y + L * 0.9} ${q.x} ${y + L}C${q.x + w * 0.12} ${y + L * 0.9} ${q.x + w * 0.36} ${y + L * 0.72} ${q.x + w * 0.4} ${y + L * 0.5}C${q.x + w * 0.44} ${y + L * 0.36} ${q.x + w * 0.72} ${y + L * 0.3} ${q.x + w} ${y}Z`} fill={last ? 'url(#r371)' : 'url(#i371)'} />
        {[0.24, 0.43, 0.6, 0.76].map((u, k) => <ellipse key={u} cx={q.x} cy={y + L * u} rx={w * (0.66 - u * 0.52)} ry={7 - k} fill="none" stroke="#fff" strokeWidth={3} opacity={0.55} />)}<path d={`M${q.x - w * 0.5} ${y + 26}C${q.x - w * 0.36} ${y + L * 0.36} ${q.x - w * 0.22} ${y + L * 0.5} ${q.x - w * 0.12} ${y + L * 0.72}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
        {(() => { const u = (t * 2 + q.p) % 1; if (u < 0.45) { const g = u / 0.45; return <path d={`M${q.x} ${y + L - 10 * g}q${-11 * g} ${22 * g} 0 ${30 * g}q${11 * g} ${-8 * g} 0 ${-30 * g}Z`} fill={last ? '#e23a45' : '#8fcdec'} stroke="#fff" strokeWidth={2} />; } const g = (u - 0.45) / 0.55, Y = y + L + g * g * 1100; return Y < 1010 ? <path d={`M${q.x} ${Y - 14}q-12 22 0 31q12 -9 0 -31Z`} fill={last ? '#e23a45' : '#8fcdec'} stroke="#fff" strokeWidth={2} /> : null; })()}
        {(() => { const u = (t * 2 + q.p) % 1, y0 = (1010 - y - L) / 1100, g0 = Math.sqrt(Math.max(0, y0)) * 0.55 + 0.45, d = (u - g0 + 1) % 1; return d < 0.25 ? <ellipse cx={q.x} cy={1022} rx={10 + d * 260} ry={2 + d * 34} fill="none" stroke={last ? '#e23a45' : '#5fa9cf'} strokeWidth={4} opacity={(0.25 - d) * 4} /> : null; })()}</g>; })}
      {/* bumbung + salji */}
      <path d="M0 0H1920V96H0Z" fill="url(#e371)" />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V92`} stroke="#22384d" strokeWidth={4} opacity={0.5} />)}<path d={`M0 0H1920V70${Array.from({length: 16}, (_, i) => `Q${1920 - i * 120 - 60} ${112 + (i % 3) * 14} ${1920 - (i + 1) * 120} ${74 + (i % 2) * 12}`).join('')}Z`} fill="#fff" /><path d={`M1920 70${Array.from({length: 16}, (_, i) => `Q${1920 - i * 120 - 60} ${112 + (i % 3) * 14} ${1920 - (i + 1) * 120} ${74 + (i % 2) * 12}`).join('')}`} stroke="#b9d6e8" strokeWidth={9} fill="none" />
      <path d="M0 1010H1920V1080H0Z" fill="#fff" opacity={0.42} />
      {SN.map((s, i) => { const q = (t + s.p) % 1; return <circle key={i} cx={s.x + 40 * Math.sin(TAU * q + s.w * 6)} cy={90 + q * 1010} r={s.s} fill="#fff" opacity={0.9 * Math.min(1, q * 12)} />; })}
    </svg></AbsoluteFill>
  );
};
