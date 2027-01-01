import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const PA = [[0, 0], [0, 2], [1, 2], [1, 0], [3, 0], [3, 1], [2, 1], [2, 4], [0, 4], [0, 5], [4, 5], [4, 3], [5, 3], [5, 5], [7, 5], [7, 4], [6, 4], [6, 2], [4, 2], [4, 0], [7, 0], [7, 1], [9, 1], [9, 3], [8, 3], [8, 5], [10, 5], [10, 0], [11, 0], [11, 5]];
const NX = 12, NY = 6, CS = 140, CELL = PA.slice(1).flatMap((b, i) => { const a = PA[i], n = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); return Array.from({length: n}, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }).concat([PA[PA.length - 1]]);
const E = new Set<string>(); CELL.slice(1).forEach((b, i) => { const a = CELL[i]; E.add(`${a}|${b}`); E.add(`${b}|${a}`); }); const ON = new Set(CELL.map((c) => `${c}`));
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (!ON.has(`${i},${j}`)) for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const k = `${i + a},${j + b}`; if (i + a >= 0 && i + a < NX && j + b >= 0 && j + b < NY) { E.add(`${i},${j}|${k}`); E.add(`${k}|${i},${j}`); ON.add(`${i},${j}`); break; } }
const WL: number[][] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (i < NX - 1 && !E.has(`${i},${j}|${i + 1},${j}`)) WL.push([i + 1, j, i + 1, j + 1]); if (j < NY - 1 && !E.has(`${i},${j}|${i},${j + 1}`)) WL.push([i, j + 1, i + 1, j + 1]); }
const X0 = 120, Y0 = 120;
/** Guli bergolek melalui labirin kayu yang condong menuju lubang keluar. */
export const N0745MazeMarble: React.FC = () => {
  const t = useT();
  const q = ss(0.02, 0.9, t) * 0.25 + cl((t - 0.02) / 0.88) * 0.75, p = along(CELL, q), a = along(CELL, cl(q + 0.004)), b = along(CELL, cl(q - 0.004)), dx = a[0] - b[0], dy = a[1] - b[1], m = Math.hypot(dx, dy) || 1, dr = ss(0.9, 0.95, t), ap = ss(0.95, 1, t), bx = X0 + (p[0] + 0.5) * CS, by = Y0 + (p[1] + 0.5) * CS, tx = wave(t, 3) * 7, ty = wave(t, 2, 0.2) * 7;
  const mx = ap > 0 ? X0 + 0.5 * CS : bx, my = ap > 0 ? Y0 + 0.5 * CS : by, ms = ap > 0 ? ap : 1 - dr;
  return (
    <AbsoluteFill style={{background: '#2a5a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w" width="300" height="80" patternUnits="userSpaceOnUse"><rect width="300" height="80" fill="#ecc892" /><path d="M0 14Q100 4 170 16T300 12M0 40Q100 30 170 42T300 36M0 64Q90 58 300 66" stroke="#d9ae70" strokeWidth="4" fill="none" /></pattern><radialGradient id="b" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#bfe6ff" /><stop offset="0.45" stopColor="#2f86e0" /><stop offset="1" stopColor="#0c3270" /></radialGradient><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b5713a" /><stop offset="1" stopColor="#7a4420" /></linearGradient></defs>
<rect width={W} height={H} fill="#2f6494" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 190 - 200} 0L${i * 190 + 200} 1080`} stroke="#3b73a6" strokeWidth={40} opacity={0.5} />)}<rect x={60} y={60} width={1800} height={960} rx={30} fill="#0c2440" opacity={0.5} transform={`translate(${16 - tx} ${24 - ty})`} /><rect x={60} y={60} width={1800} height={960} rx={30} fill="url(#f)" /><rect x={X0 - 14} y={Y0 - 14} width={NX * CS + 28} height={NY * CS + 28} rx={10} fill="#5c3218" /><rect x={X0} y={Y0} width={NX * CS} height={NY * CS} fill="url(#w)" />
<path d={`M${pt(CELL.map((c) => [X0 + (c[0] + 0.5) * CS, Y0 + (c[1] + 0.5) * CS]))}`} stroke="#2f86e0" strokeWidth={9} strokeDasharray="0.1 28" strokeLinecap="round" fill="none" opacity={0.35} />{[[0, 0, '#3fae6a'], [11, 5, '#14181c']].map(([i, j, c]: any) => <g key={i}><circle cx={X0 + (i + 0.5) * CS} cy={Y0 + (j + 0.5) * CS} r={50} fill={i ? '#8a5a30' : '#d9f0dc'} /><circle cx={X0 + (i + 0.5) * CS} cy={Y0 + (j + 0.5) * CS} r={41} fill={c} /></g>)}<circle cx={X0 + 11.5 * CS} cy={Y0 + 5.5 * CS} r={58 + 10 * wave(t, 4)} fill="none" stroke="#ffb52e" strokeWidth={7} opacity={0.7} />
<g strokeLinecap="round"><path d={WL.map((w) => `M${X0 + w[0] * CS} ${Y0 + w[1] * CS}L${X0 + w[2] * CS} ${Y0 + w[3] * CS}`).join('')} stroke="#6b4424" strokeWidth={24} opacity={0.4} transform={`translate(${9 - tx} ${14 - ty})`} /><path d={WL.map((w) => `M${X0 + w[0] * CS} ${Y0 + w[1] * CS}L${X0 + w[2] * CS} ${Y0 + w[3] * CS}`).join('')} stroke="#8a4f24" strokeWidth={24} /><path d={WL.map((w) => `M${X0 + w[0] * CS} ${Y0 + w[1] * CS}L${X0 + w[2] * CS} ${Y0 + w[3] * CS}`).join('')} stroke="#c98a4e" strokeWidth={13} transform="translate(-2 -3)" /></g>
<g opacity={cl(ms * 3)}><ellipse cx={mx + 12 - tx} cy={my + 18 - ty} rx={38 * ms} ry={34 * ms} fill="#4a2c12" opacity={0.45} /><g transform={`translate(${mx} ${my}) scale(${ms})`}><circle r={38} fill="url(#b)" /><g transform={`rotate(${q * 2600 * (dx + dy > 0 ? 1 : 1)})`}><path d="M-26 -8Q0 -26 26 -6M-22 16Q2 2 24 16" stroke="#dff2ff" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" /></g><ellipse cx={-13} cy={-16} rx={10} ry={6} fill="#fff" opacity={0.9} transform="rotate(-34 -13 -16)" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
