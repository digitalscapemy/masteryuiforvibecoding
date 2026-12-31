import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Hujung sejadah bergulung tersusun rapat; setiap pilin berputar seperti gear. Op art. */
const R = mulberry32(88), RAD = 131;
const PAL = [['#b3202f', '#f4e4c4', '#1c2a4a'], ['#1f3b6d', '#f0d9a8', '#8e1b2b'], ['#e9dcc0', '#a8242f', '#24406e'], ['#0f5a55', '#f2dfb6', '#b3202f'], ['#c98a2e', '#5b1220', '#f6ead0'], ['#5b1220', '#e7b65a', '#f4e4c4']];
const spiral = (turns: number, r0: number, r1: number) => { const n = turns * 26; return Array.from({length: n + 1}, (_, i) => { const u = i / n, a = u * turns * TAU, r = r0 + (r1 - r0) * u; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(''); };
const CELLS = (() => {
  const o: {x: number; y: number; p: string[]; turns: number; dir: number; k: number; a: number; row: number; col: number}[] = [], dy = RAD * Math.sqrt(3);
  for (let j = 0; j < 6; j++) for (let i = -1; i < 9; i++) {
    const x = i * RAD * 2 + (j % 2 ? RAD : 0) + 30, y = H - RAD * 0.62 - j * dy;
    o.push({x, y, p: PAL[(i * 2 + j * 3 + 12) % PAL.length], turns: 5 + Math.floor(R() * 3), dir: (i + j) % 2 ? 1 : -1, k: 1 + ((i + j * 2 + 9) % 3 === 0 ? 1 : 0), a: R() * 360, row: j, col: i});
  }
  return o;
})();
export const M409RugRollSpirals: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="ed" cx="0.4" cy="0.34" r="0.7"><stop offset="0" stopColor="#fff" stopOpacity={0.22} /><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#08040a" stopOpacity={0.55} /></radialGradient>
          <linearGradient id="cp" x1="0" x2="1"><stop offset="0" stopColor="#120610" stopOpacity={0.94} /><stop offset="0.3" stopColor="#120610" stopOpacity={0.86} /><stop offset="0.52" stopColor="#120610" stopOpacity={0.25} /><stop offset="0.62" stopColor="#120610" stopOpacity={0} /></linearGradient>
          <linearGradient id="tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120610" stopOpacity={0.35} /><stop offset="0.4" stopColor="#120610" stopOpacity={0} /><stop offset="1" stopColor="#120610" stopOpacity={0.3} /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#140812" />
        {CELLS.map((c, i) => {
          const g = (RAD - 14) / c.turns, r1 = RAD - g * 0.5 - 1;
          return (
            <g key={i} transform={`translate(${c.x} ${c.y})`}>
              <circle r={RAD - 1} fill={c.p[2]} />
              <g transform={`rotate(${c.a + c.dir * c.k * 360 * t})`}>
                <path d={spiral(c.turns, 6, r1)} stroke={c.p[0]} strokeWidth={g * 0.98} fill="none" strokeLinecap="round" />
                <path d={spiral(c.turns, 6, r1)} stroke={c.p[1]} strokeWidth={g * 0.34} fill="none" />
                <path d={spiral(c.turns, 6, r1)} stroke={c.p[2]} strokeWidth={g * 0.34} strokeDasharray={`${g * 0.3} ${g * 0.62}`} fill="none" />
                {/* jumbai di hujung gulungan */}
                {Array.from({length: 7}, (_, k) => { const q = 0.02 + k * 0.028, r = r1 + 1; return <path key={k} d={`M${Math.cos(q) * (r - g * 0.3)} ${Math.sin(q) * (r - g * 0.3)}L${Math.cos(q + 0.1) * (RAD - 3)} ${Math.sin(q + 0.1) * (RAD - 3)}`} stroke="#fbf0d4" strokeWidth={4} strokeLinecap="round" />; })}
              </g>
              <circle r={RAD - 1} fill="url(#ed)" /><circle r={RAD - 2} fill="none" stroke="#0c050b" strokeWidth={4} />
              <path d={`M${-RAD * 0.62} ${-RAD * 0.68}A${RAD * 0.92} ${RAD * 0.92} 0 0 1 ${RAD * 0.3} ${-RAD * 0.87}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.35} />
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#cp)" /><rect width={W} height={H} fill="url(#tp)" />
      </svg>
    </AbsoluteFill>
  );
};
