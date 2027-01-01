import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** jubin lengkung modular membentuk 2028: jubin berputar ke tempat. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jubin: n sisi atas/kanan/bawah/kiri yang disambung (q = kanan+bawah, dst). */
const M: Record<string, string[]> = {2: ['qe', '.v', 'qc', 'v.', 'zh'], 0: ['qe', 'vv', 'vv', 'vv', 'zc'], 8: ['qe', 'vv', 'tT', 'vv', 'zc']};
const S = 132, a = S / 2, B: Record<string, string> = {v: `M0 ${-a}V${a}`, h: `M${-a} 0H${a}`, q: `M0 ${a}A${a} ${a} 0 0 1 ${a} 0`, e: `M${-a} 0A${a} ${a} 0 0 1 0 ${a}`, z: `M0 ${-a}A${a} ${a} 0 0 0 ${a} 0`, c: `M${-a} 0A${a} ${a} 0 0 0 0 ${-a}`, t: `M0 ${-a}V${a}M0 0H${a}`, T: `M0 ${-a}V${a}M0 0H${-a}`};
const ON = new Map<string, string>(); ['2', '0', '2', '8'].forEach((d, j) => M[d].forEach((r, y) => [...r].forEach((k, x) => k !== '.' && ON.set(`${2 + j * 3 + x}-${y + 2}`, k))));

export const N0979PillTileYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#fff1e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fff1e6" />
{rep(15 * 9, (i) => { const gx = i % 15, gy = Math.floor(i / 15), k = ON.get(`${gx}-${gy}`), q = ss(0, 1, (md(t - gx * 0.035 - gy * 0.03) - 0.05) / 0.2), r = k ? 360 * q : 90 * ((i * 7) % 4) + 180 * q;
  return <g key={i} transform={`translate(${gx * S + 36} ${gy * S + 12})`}><g transform={`rotate(${r})`}><rect x={-a + 2} y={-a + 2} width={S - 4} height={S - 4} rx={12} fill={k ? (gx % 3 ? '#ff7a3c' : '#ff8d4f') : i % 2 ? '#ffe0d0' : '#ffe8db'} />
  {k ? <path d={B[k]} fill="none" stroke="#fff7ef" strokeWidth={46} /> : <path d={`M0 ${-a}A${a} ${a} 0 0 1 ${-a} 0M0 ${a}A${a} ${a} 0 0 1 ${a} 0`} fill="none" stroke={i % 3 ? '#ffc7d2' : '#ffd0b5'} strokeWidth={26} />}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
