import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Pandangan atas: tiga dulang semaian padi, palang nozel menyapu ulang-alik dan daun rebah ikut air. */
const COL = 24, ROW = 11, CW = 58, X0 = 262, Y0 = 122, CH = 58;
const TR = (() => { const r = mulberry32(12); return Array.from({length: COL * ROW}, (_, i) => ({n: 4 + Math.floor(r() * 3), a: r() * 360, s: 0.78 + r() * 0.42, c: Math.floor(r() * 4), ph: r(), i})); })();
const G = [['#8edb3a', '#5fae24'], ['#a6e84b', '#74bf2c'], ['#79c933', '#4c9620'], ['#b9ef63', '#86cb38']];
const Y = (r: number) => Y0 + r * CH + CH / 2 + Math.floor(r / 11) * 40;

export const F203SeedlingTray: React.FC = () => {
  const t = useT();
  const bx = 960 - Math.cos(t * Math.PI * 2) * 740, dir = Math.sin(t * Math.PI * 2);
  const wet = (x: number) => { const p = Math.acos(Math.max(-1, Math.min(1, (960 - x) / 740))) / (Math.PI * 2); return Math.max(pulse(t, p + 0.02, 0.05), pulse(t, 1 - p + 0.02, 0.05)); };
  const drops = Array.from({length: 150}, (_, i) => { const r = mulberry32(900 + i); return {y: 90 + r() * 760, d: (r() - 0.5) * 190, k: 12 + Math.floor(r() * 8), p: r(), l: 10 + r() * 20}; });
  return (
    <AbsoluteFill style={{background: '#22282b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bench" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9cfc8" /><stop offset="1" stopColor="#8d9791" /></linearGradient>
          <radialGradient id="lt" cx="0.25" cy="0.1" r="1"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.42" /><stop offset="0.6" stopColor="#fffbe0" stopOpacity="0" /><stop offset="1" stopColor="#0c1614" stopOpacity="0.42" /></radialGradient>
          <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7fafb" /><stop offset="0.4" stopColor="#c3ced3" /><stop offset="1" stopColor="#71818a" /></linearGradient>
          <radialGradient id="mist"><stop offset="0" stopColor="#eafcff" stopOpacity="0.6" /><stop offset="0.6" stopColor="#eafcff" stopOpacity="0.32" /><stop offset="1" stopColor="#eafcff" stopOpacity="0" /></radialGradient>
          <radialGradient id="soil"><stop offset="0" stopColor="#2b1c12" /><stop offset="1" stopColor="#4d3320" /></radialGradient>
          <pattern id="slat" width="44" height="1080" patternUnits="userSpaceOnUse"><rect width="44" height="1080" fill="url(#bench)" /><rect width="7" height="1080" fill="#59645f" /><rect x="7" width="3" height="1080" fill="#e8ede6" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#slat)" />
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${X0 - 14 + k * 8 * CW} ${Y0 - 14})`}>
            <rect x={14} y={20} width={8 * CW + 6} height={ROW * CH + 28} rx={14} fill="#0f1716" opacity={0.42} />
            <rect width={8 * CW - 4 + 22 - (k < 2 ? 18 : 0)} height={ROW * CH + 28} rx={12} fill="#2c3436" /><rect x={3} y={3} width={8 * CW - 2 + 14 - (k < 2 ? 18 : 0)} height={ROW * CH + 22} rx={10} fill="none" stroke="#5c6b6d" strokeWidth={3} />
          </g>
        ))}
        {TR.map((p) => {
          const c = p.i % COL, r = Math.floor(p.i / COL), x = X0 + c * CW + CW / 2, y = Y(r), w = wet(x);
          return (
            <g key={p.i} transform={`translate(${x} ${y})`}>
              <rect x={-24} y={-24} width={48} height={48} rx={8} fill="#171d1e" /><rect x={-21} y={-21} width={42} height={42} rx={7} fill="url(#soil)" />
              <rect x={-21} y={-21} width={42} height={42} rx={7} fill="#120a05" opacity={w * 0.5} />
              <circle cx={-10} cy={9} r={2.4} fill="#7a5a3c" /><circle cx={12} cy={-11} r={2} fill="#8f6d4a" />
            </g>
          );
        })}
        {TR.map((p) => {
          const c = p.i % COL, r = Math.floor(p.i / COL), x = X0 + c * CW + CW / 2, y = Y(r), w = wet(x), sw = wave(t, 2, p.ph) * 3.5;
          const q = w * 15 * dir;
          return (
            <g key={p.i} transform={`translate(${x} ${y}) scale(${p.s})`}>
              <ellipse cx={9} cy={12} rx={27} ry={22} fill="#07110a" opacity={0.36} />
              {Array.from({length: p.n}, (_, j) => {
                const a = (p.a + j * 360 / p.n) * Math.PI / 180, L = 35 + ((p.i * 7 + j * 5) % 13), tx = Math.cos(a) * L + q + sw, ty = Math.sin(a) * L + sw * 0.6, nx = -Math.sin(a) * 6.4, ny = Math.cos(a) * 6.4, mx = tx * 0.46, my = ty * 0.46;
                return <g key={j}><path d={`M0 0Q${mx + nx} ${my + ny} ${tx} ${ty}Q${mx - nx} ${my - ny} 0 0Z`} fill={G[p.c][0]} /><path d={`M0 0Q${mx - nx} ${my - ny} ${tx} ${ty}L0 0Z`} fill={G[p.c][1]} /></g>;
              })}
              <circle r={4} fill="#e9ffc0" />
              {w > 0.06 && [0, 1, 2].map((j) => { const a = p.a + j * 130; return <circle key={j} cx={Math.cos(a) * 20 + q * 0.6} cy={Math.sin(a) * 20} r={3.6 * w} fill="#f4ffff" opacity={0.95} />; })}
            </g>
          );
        })}
        {/* kabus dan palang */}
        <g transform={`translate(${bx} 0)`}>
          <ellipse cy={446} rx={150} ry={410} fill="url(#mist)" />
          {drops.map((d, i) => { const u = (t * d.k + d.p) % 1, e = u * d.d; return <path key={i} d={`M${e} ${d.y}l${d.d * 0.09} ${d.l * 0.3}`} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
          <rect x={20} y={44} width={30} height={840} rx={12} fill="#0a1413" opacity={0.3} />
          <rect x={-13} y={20} width={26} height={850} rx={12} fill="url(#bar)" />
          {Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(0 ${100 + i * 62})`}><rect x={-20} y={-11} width={40} height={22} rx={6} fill="#ff8a2a" /><rect x={-20} y={-11} width={40} height={8} rx={4} fill="#ffc06b" /><circle r={5} fill="#5d2a08" /></g>)}
          <rect x={-46} y={12} width={92} height={42} rx={10} fill="#37474d" /><rect x={-46} y={12} width={92} height={14} rx={7} fill="#62777e" />
          <rect x={-46} y={846} width={92} height={42} rx={10} fill="#37474d" /><rect x={-46} y={846} width={92} height={14} rx={7} fill="#62777e" />
          {[-28, 28].map((x) => <circle key={x} cx={x} cy={33} r={7} fill="#b7c6cb" />)}
        </g>
        <rect x={0} y={905} width={W} height={175} fill="#e8ece2" /><rect x={0} y={905} width={W} height={7} fill="#fff" /><rect x={0} y={893} width={W} height={12} fill="#4c5854" opacity={0.6} />
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
