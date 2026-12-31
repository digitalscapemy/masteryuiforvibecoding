import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(154), G = 96, CX = 17, RY = 9;
const C = Array.from({length: CX * RY}, (_, n) => ({i: n % CX, j: Math.floor(n / CX), k: Math.floor(r() * 5), e: r()}));
const SRC = [[4, 5, 0.0], [12, 3, 0.1]];
const when = (i: number, j: number, e: number) => Math.min(...SRC.map(([a, b, t0]) => t0 + (Math.abs(a - i) + Math.abs(b - j) * 1.05 + e * 1.6) * 0.03));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Jangkitan merebak nod demi nod pada grid peranti, kemudian gelombang tampalan hijau memulihkannya. */
export const Y054SpreadGrid: React.FC = () => {
  const t = useT(), u = (t + 0.3) % 1;
  const st = C.map((c) => { const a = 0.05 + when(c.i, c.j, c.e), h = 0.6 + (c.i + (RY - 1 - c.j) * 0.6) * 0.013; const inf = ss(a, a + 0.03, u) - ss(h, h + 0.03, u); return {...c, inf, pop: Math.exp(-(((u - a - 0.02) / 0.02) ** 2)), heal: Math.exp(-(((u - h - 0.02) / 0.022) ** 2)), a}; });
  const X = (i: number) => 192 + i * G, Y = (j: number) => 156 + j * G, at = (i: number, j: number) => st[j * CX + i];
  const col = (v: number, h: number) => `rgb(${Math.round(38 + 214 * v + 60 * h)},${Math.round(108 - 50 * v + 140 * h)},${Math.round(150 - 80 * v + 20 * h)})`;
  return (
    <AbsoluteFill style={{background: '#071226'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#12294f" /><stop offset="1" stopColor="#040a18" /></radialGradient><radialGradient id="r"><stop offset="0" stopColor="#ff4a5a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff4a5a" stopOpacity="0" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#6bffb0" stopOpacity="0.85" /><stop offset="1" stopColor="#6bffb0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {st.map((c, n) => <g key={n}>{[[1, 0], [0, 1]].map(([a, b]) => { if (c.i + a >= CX || c.j + b >= RY) return null; const d = at(c.i + a, c.j + b), v = Math.min(c.inf, d.inf); return <path key={a} d={`M${X(c.i)} ${Y(c.j)}L${X(d.i)} ${Y(d.j)}`} stroke={v > 0.5 ? '#ff5a68' : '#2b5a86'} strokeWidth={v > 0.5 ? 5 : 3} opacity={0.8} />; })}</g>)}
        {st.map((c, n) => { if (c.i + 1 >= CX) return null; const p = (t * (2 + (c.k % 2)) + c.e) % 1; return c.k < 3 && <circle key={n} cx={X(c.i) + G * p} cy={Y(c.j)} r={4.5} fill={c.inf > 0.5 ? '#ffb0b8' : '#7fd0ff'} opacity={Math.sin(Math.PI * p)} />; })}
        {st.map((c, n) => {
          const v = c.inf, s = 1 + 0.34 * c.pop + 0.24 * c.heal + 0.05 * v * wave(t, 8, c.e), x = X(c.i), y = Y(c.j), f = v > 0.5 ? '#fff' : '#bfe4ff';
          return (
            <g key={n} transform={`translate(${x} ${y})`}>
              {v > 0.02 && <circle r={74} fill="url(#r)" opacity={v * 0.75} />}{c.heal > 0.02 && <circle r={90} fill="url(#g)" opacity={c.heal} />}
              <g transform={`scale(${s})`}><rect x={-30} y={-30} width={60} height={60} rx={15} fill="#030814" opacity={0.5} transform="translate(4 6)" /><rect x={-30} y={-30} width={60} height={60} rx={15} fill={col(v, c.heal)} stroke={v > 0.5 ? '#ffc0c6' : '#5fa8d8'} strokeWidth={2.5} />
                {v > 0.5 ? <g transform={`rotate(${wave(t, 6, c.e) * 9})`}><ellipse cy={3} rx={10} ry={14} fill={f} /><circle cy={-13} r={7} fill={f} /><path d="M-10 -4L-20 -10M10 -4L20 -10M-10 4H-21M10 4H21M-9 11L-18 19M9 11L18 19M-3 -19L-8 -25M3 -19L8 -25" stroke={f} strokeWidth={3.4} strokeLinecap="round" /><path d="M0 -8V17" stroke="#d83a4a" strokeWidth={3} /></g>
                  : c.heal > 0.4 ? <path d="M-14 0L-4 11L15 -11" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  : [<g key={0} fill="none" stroke={f} strokeWidth={4}><rect x={-17} y={-15} width={34} height={22} rx={3} /><path d="M-8 15H8" strokeLinecap="round" /></g>, <g key={1} fill="none" stroke={f} strokeWidth={4}><rect x={-10} y={-18} width={20} height={36} rx={5} /><path d="M-3 12H3" /></g>, <g key={2} fill={f}><rect x={-17} y={-15} width={34} height={8} rx={3} /><rect x={-17} y={-4} width={34} height={8} rx={3} /><rect x={-17} y={7} width={34} height={8} rx={3} /></g>, <g key={3} fill="none" stroke={f} strokeWidth={4}><path d="M-14 -4A20 20 0 0 1 14 -4M-8 4A11 11 0 0 1 8 4" strokeLinecap="round" /><circle cy={11} r={3} fill={f} /></g>, <g key={4} fill="none" stroke={f} strokeWidth={4}><path d="M-16 -13H-3L2 -7H16V14H-16Z" strokeLinejoin="round" /></g>][c.k]}
              </g>
            </g>
          );
        })}
        {(() => { const p = (u - 0.6) / 0.34; return p > 0 && p < 1 && <path d={`M${-560 + p * 2300} -50L${10 + p * 2300} 1130`} stroke="#6bffb0" strokeWidth={10} opacity={0.35 * Math.sin(Math.PI * p)} />; })()}
        <rect x={40} y={40} width={W - 80} height={H - 80} rx={24} fill="none" stroke="#2b5a86" strokeWidth={3} strokeDasharray="60 20" strokeDashoffset={-t * 240} opacity={0.7} /><circle r={0} strokeDashoffset={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
