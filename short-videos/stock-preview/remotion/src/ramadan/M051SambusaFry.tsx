import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sambusa segi tiga berpusing dalam minyak panas, pandang atas. */
const C = {x: 1235, y: 545}, N = 6;
const BUB = (() => { const r = mulberry32(5); return Array.from({length: 46}, () => { const e = Math.floor(r() * 3), f = r(); const P = [[0, -128], [118, 84], [-118, 84]]; const a = P[e], b = P[(e + 1) % 3]; const o = 1.02 + r() * 0.2; return {x: (a[0] + (b[0] - a[0]) * f) * o, y: (a[1] + (b[1] - a[1]) * f) * o, r: 4 + r() * 13, k: 3 + Math.floor(r() * 4), ph: r()}; }); })();
const FREE = (() => { const r = mulberry32(9); return Array.from({length: 170}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 455; return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 2.5 + r() * 9, k: 2 + Math.floor(r() * 4), ph: r()}; }); })();
const SPK = (() => { const r = mulberry32(3); return Array.from({length: 26}, () => ({x: (r() - 0.5) * 150, y: (r() - 0.35) * 130, r: 3 + r() * 9, o: 0.15 + r() * 0.3})); })();
const SEED = (() => { const r = mulberry32(31); return Array.from({length: 60}, () => ({x: 40 + r() * 560, y: 780 + r() * 280, a: r() * 180, s: 0.7 + r() * 0.7})); })();
const TRI = 'M0 -122Q14 -122 22 -106L112 66Q122 86 98 90Q0 104 -98 90Q-122 86 -112 66L-22 -106Q-14 -122 0 -122Z';

const Sambusa: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d={TRI} fill="#4a1c04" opacity={0.5} transform="translate(10 16) scale(1.06)" />
    {BUB.map((b, i) => { const p = (t * b.k + b.ph) % 1, s = Math.sin(p * Math.PI); return <circle key={i} cx={b.x} cy={b.y} r={b.r * s} fill="#ffe9a8" fillOpacity={0.35} stroke="#fff3c9" strokeWidth={1.6} strokeOpacity={0.9 * s} />; })}
    <path d={TRI} fill="url(#crust)" stroke="#8a4409" strokeWidth={4} />
    <path d="M0 -100L88 72Q0 86 -88 72Z" fill="url(#puff)" />
    <path d="M0 -96C-14 -30 -30 20 -80 68M4 -90C20 -20 40 30 82 66" stroke="#a65a12" strokeWidth={3} fill="none" opacity={0.5} />
    {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-90 + i * 15} 74l7 15`} stroke="#9a4f0c" strokeWidth={4} strokeLinecap="round" />)}
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M${15 + i * 8.6} ${-94 + i * 16}l13 -4`} stroke="#9a4f0c" strokeWidth={4} strokeLinecap="round" />)}
    {SPK.map((s, i) => Math.abs(s.x) < (s.y + 100) * 0.42 && <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 3 ? '#8c4308' : '#ffe2a0'} opacity={s.o} />)}
    <path d="M-10 -70C-26 -20 -44 14 -62 44" stroke="#fff0c0" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

export const M051SambusaFry: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#211d1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.3" cy="0.25" r="1"><stop offset="0" stopColor="#4a4340" /><stop offset="0.6" stopColor="#292423" /><stop offset="1" stopColor="#141111" /></radialGradient>
          <radialGradient id="oil" cx="0.42" cy="0.38" r="0.66"><stop offset="0" stopColor="#ffc94d" /><stop offset="0.55" stopColor="#ec9a1f" /><stop offset="0.86" stopColor="#b8620d" /><stop offset="1" stopColor="#6b3206" /></radialGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9a39e" /><stop offset="0.35" stopColor="#4a4543" /><stop offset="0.7" stopColor="#1c1918" /><stop offset="1" stopColor="#6f6864" /></linearGradient>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#141110" /><stop offset="1" stopColor="#57504c" /></linearGradient>
          <linearGradient id="crust" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd276" /><stop offset="0.55" stopColor="#e2942f" /><stop offset="1" stopColor="#a9560f" /></linearGradient>
          <radialGradient id="puff" cx="0.4" cy="0.5" r="0.6"><stop offset="0" stopColor="#ffe19a" /><stop offset="1" stopColor="#e2942f" stopOpacity="0" /></radialGradient>
          <radialGradient id="chut" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#a5c74a" /><stop offset="1" stopColor="#4d7a1f" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.7" stopColor="#000" stopOpacity="0.65" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 84 + 20}C500 ${i * 84 - 20} 900 ${i * 84 + 60} 1920 ${i * 84}`} stroke="#fff" strokeOpacity={0.025} strokeWidth={3 + (i % 4) * 5} fill="none" />)}
        {SEED.map((s, i) => <ellipse key={i} rx={9 * s.s} ry={3.2 * s.s} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} fill={i % 2 ? '#b98646' : '#8a5d2b'} />)}
        <g transform="translate(200 985)"><circle r={215} cx={16} cy={20} fill="url(#sh)" /><circle r={180} fill="#d9cfc2" /><circle r={158} fill="#a89c8d" /><circle r={148} fill="url(#chut)" />
          <g transform={`rotate(${wave(t, 1) * 6})`}><path d="M-60 -40C0 -90 80 -40 50 20C30 60 -40 50 -30 5" stroke="#d9ec8f" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" /></g></g>
        <ellipse cx={C.x + 26} cy={C.y + 40} rx={680} ry={680} fill="url(#sh)" />
        <path d={`M${C.x + 380} ${C.y - 400}L1880 -40L1990 70L${C.x + 460} ${C.y - 320}Z`} fill="url(#rim)" />
        <circle cx={C.x} cy={C.y} r={590} fill="url(#rim)" /><circle cx={C.x} cy={C.y} r={566} fill="url(#wall)" /><circle cx={C.x} cy={C.y} r={500} fill="url(#oil)" />
        <circle cx={C.x} cy={C.y} r={494} fill="none" stroke="#ffd98a" strokeWidth={4} opacity={0.5} />
        <g transform={`translate(${C.x} ${C.y})`}>
          {[0, 1, 2].map((i) => <path key={i} d={`M${-360 + i * 30} ${-150 + i * 150}C-160 ${-240 + i * 150 + wave(t, 1, i * 0.3) * 40} 100 ${-60 + i * 150 + wave(t, 2, i * 0.4) * 30} ${350 - i * 20} ${-160 + i * 150}`} stroke="#fff0b5" strokeWidth={26} opacity={0.13} fill="none" strokeLinecap="round" />)}
          {FREE.map((b, i) => { const p = (t * b.k + b.ph) % 1, s = Math.sin(p * Math.PI); return <circle key={i} cx={b.x} cy={b.y} r={b.r * s} fill="#fff" fillOpacity={0.12} stroke="#ffeeb8" strokeOpacity={0.7 * s} strokeWidth={1.5} />; })}
          {Array.from({length: N}, (_, i) => { const u = i + t, a = (u / N) * TAU; return <g key={i} transform={`translate(${Math.cos(a) * 325} ${Math.sin(a) * 325}) rotate(${(u / N) * 720 + wave(u, 1) * 8}) scale(${1 + 0.03 * wave(u, 2)})`}><Sambusa t={t} /></g>; })}
          <g transform={`rotate(${-360 * t})`}><Sambusa t={t} /></g>
        </g>
        <path d={`M${C.x - 420} ${C.y - 390}A574 574 0 0 1 ${C.x + 60} ${C.y - 574}`} stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
