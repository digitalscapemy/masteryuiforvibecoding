import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const M = 9; // modul: jejari = gigi * M / 2
const gear = (n: number) => { const R = (n * M) / 2, o = R + M * 0.95, i = R - M * 1.05; let d = ''; for (let k = 0; k < n; k++) for (const [q, a] of [[i, 0.0], [i, 0.22], [o, 0.34], [o, 0.6], [i, 0.72]]) { const g = ((k + a - 0.47) / n) * TAU; d += `${d ? 'L' : 'M'}${(Math.cos(g) * q).toFixed(1)} ${(Math.sin(g) * q).toFixed(1)}`; } return d + 'Z'; };
/** n gigi, arah turutan. Satu pusingan loop = 12 gigi * k, jadi setiap gear berputar bilangan gigi integer. */
type G = {x: number; y: number; n: number; s: number; m: string; sp: number; ph: number};
const T: G[] = [];
const add = (from: number, ang: number, n: number, m: string, sp: number) => { if (from < 0) { T.push({x: 0, y: 0, n, s: 1, m, sp, ph: 0}); return; } const p = T[from], a = (ang * Math.PI) / 180, d = ((p.n + n) * M) / 2; const s = -p.s; const rel = (a / TAU) * p.n - (p.ph / 360) * p.n * 1; const ph = ((a + Math.PI) / TAU) * 360 - (180 / n) + 0 * rel; const mesh = (((a / TAU) * 360 - p.ph) / (360 / p.n)) % 1; T.push({x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, n, s, m, sp, ph: ph + mesh * (360 / n)}); };
add(-1, 0, 48, 'a', 5); add(0, -38, 24, 'b', 4); add(1, 30, 36, 'c', 6); add(0, 62, 30, 'c', 5); add(0, 150, 20, 'b', 5); add(4, 215, 40, 'a', 5); add(3, 10, 24, 'b', 4); add(0, -112, 24, 'c', 4); add(5, 300, 18, 'b', 3); add(2, 78, 28, 'a', 7);
const PAL: Record<string, string[]> = {a: ['#fbe0a0', '#c8923c', '#6e450f'], b: ['#ffc7a0', '#c46a3a', '#5e2a12'], c: ['#f0ead8', '#a39a83', '#4d4636']};
/** Mekanisme jam dalam mangga: rangkaian gear bersambung berputar, sesendal menolak palang kunci keluar masuk. */
export const Y036ClockworkLock: React.FC = () => {
  const t = useT(), teeth = 48 * t, CX = 1010, CY = 520;
  const push = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#1c130c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.45" r="0.8"><stop offset="0" stopColor="#6b4a2a" /><stop offset="0.5" stopColor="#38241a" /><stop offset="1" stopColor="#130b07" /></radialGradient>
          {Object.entries(PAL).map(([k, c]) => <linearGradient key={k} id={k} gradientUnits="userSpaceOnUse" x1="-160" y1="-160" x2="160" y2="160"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>)}
          <radialGradient id="rb" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd0c4" /><stop offset="0.4" stopColor="#e0304a" /><stop offset="1" stopColor="#5e0a1a" /></radialGradient>
          <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6e2" /><stop offset="0.4" stopColor="#b3a88c" /><stop offset="1" stopColor="#4d4636" /></linearGradient>
          <radialGradient id="v" cx="0.55" cy="0.48" r="0.75"><stop offset="0.45" stopColor="#0c0604" stopOpacity="0" /><stop offset="1" stopColor="#0c0604" stopOpacity="0.8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={CX} cy={CY} r={90 + i * 62} fill="none" stroke="#d9a86a" strokeWidth={12} opacity={0.045} />)}
        {/* plat dan rivet */}
        <path d="M420 60H1660Q1700 60 1700 100V960Q1700 1010 1650 1010H440Q400 1010 400 970V90Q400 60 420 60Z" fill="none" stroke="#d9a86a" strokeWidth={10} opacity={0.5} /><path d="M420 60H1660Q1700 60 1700 100V960Q1700 1010 1650 1010H440Q400 1010 400 970V90Q400 60 420 60Z" fill="#2a1a10" opacity={0.55} />
        {[[440, 100], [1660, 100], [440, 970], [1660, 970], [1050, 84], [1050, 990]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={20} fill="#130b07" /><circle cx={x - 2} cy={y - 2} r={16} fill="#d9a86a" /><path d={`M${x - 12} ${y - 7}l20 10`} stroke="#4a2c10" strokeWidth={5} /></g>)}
        {/* palang kunci */}
        <g transform={`translate(${-150 * push} 0)`}>{[300, 780].map((y) => <g key={y}><rect x={150} y={y + 12} width={440} height={76} rx={10} fill="#0c0604" opacity={0.55} /><rect x={140} y={y} width={450} height={76} rx={10} fill="url(#bar)" /><rect x={150} y={y + 8} width={426} height={9} rx={4} fill="#fff" opacity={0.6} /></g>)}<rect x={540} y={300} width={56} height={556} rx={12} fill="#0c0604" opacity={0.45} transform="translate(10 14)" /><rect x={540} y={300} width={56} height={556} rx={12} fill="url(#bar)" />{Array.from({length: 20}, (_, i) => <path key={i} d={`M596 ${330 + i * 26}l14 6v10l-14 6Z`} fill="#a39a83" />)}</g>
        <rect x={384} y={40} width={34} height={990} rx={8} fill="#7a5426" /><rect x={384} y={40} width={12} height={990} rx={6} fill="#f0c888" opacity={0.6} />{[290, 770].map((y) => <rect key={y} x={378} y={y} width={46} height={96} rx={8} fill="none" stroke="#f0c888" strokeWidth={6} />)}
        {T.map((g, i) => ({g, i})).sort((a, b) => a.g.n - b.g.n).reverse().map(({g, i}) => {
          const R = (g.n * M) / 2, rot = g.ph + (g.s * teeth * 360) / g.n, x = CX + g.x, y = CY + g.y, c = PAL[g.m];
          return (
            <g key={i}>
              <g transform={`translate(${x + 12} ${y + 16}) rotate(${rot})`} opacity={0.5}><path d={gear(g.n)} fill="#0c0604" /></g>
              <g transform={`translate(${x} ${y}) scale(${R / 170})`}><g transform={`scale(${170 / R}) rotate(${rot})`}><path d={gear(g.n)} fill={c[1]} stroke={c[2]} strokeWidth={2} strokeLinejoin="round" /></g></g>
              <circle cx={x} cy={y} r={R - M * 1.6} fill={`url(#${g.m})`} transform={`translate(${x} ${y}) scale(${(R - M * 1.6) / 160}) translate(${-x} ${-y})`} style={{display: 'none'}} />
              <g transform={`translate(${x} ${y}) scale(${(R - M * 1.7) / 160})`}><circle r={160} fill={`url(#${g.m})`} /><circle r={156} fill="none" stroke="#fff" strokeWidth={4} opacity={0.4} /><circle r={128} fill="#1f130b" opacity={0.85} /><circle r={128} fill="none" stroke={c[2]} strokeWidth={6} /></g>
              <g transform={`translate(${x} ${y}) rotate(${rot})`}>{Array.from({length: g.sp}, (_, k) => <path key={k} d={`M${R * 0.1} ${-R * 0.11}Q${R * 0.4} ${-R * 0.03} ${(R - M * 1.7) * 0.86} ${-R * 0.1}V${R * 0.1}Q${R * 0.4} ${R * 0.03} ${R * 0.1} ${R * 0.11}Z`} fill={c[1]} stroke={c[2]} strokeWidth={2} transform={`rotate(${(k * 360) / g.sp})`} />)}</g>
              <circle cx={x} cy={y} r={R * 0.24} fill={c[2]} /><circle cx={x - 1} cy={y - 1} r={R * 0.21} fill={c[0]} /><circle cx={x} cy={y} r={R * 0.12} fill="url(#rb)" />
            </g>
          );
        })}
        <path d="M0 0H700L200 1080H0Z" fill="#fff0c8" opacity={0.05 + 0.02 * wave(t, 1)} /><rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
