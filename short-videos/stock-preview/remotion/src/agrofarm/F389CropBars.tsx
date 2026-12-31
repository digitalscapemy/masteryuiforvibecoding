import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Carta bar isometrik: setiap bar ialah blok tanah bertanaman yang naik turun seperti penyama, lapisan hijau menunjukkan hasil. */
const OX = 1010, OY = 330;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const L = (...a: [number, number, number][]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const NX = 6, NY = 4, C = 142, B = 112;
const LAY = [[['#f4efe6', '#dcd3c4', '#bfb3a0'], 1], [['#a9d9b0', '#86c293', '#5f9f73'], 0.72], [['#5fb878', '#409a5e', '#2b7748'], 0.42]] as const;
const TOPS = [['#8bc34a', '#6aa336'], ['#e3b94a', '#c4932c'], ['#4fae6a', '#2f8a4d'], ['#d9687a', '#b64759']];

const Crop: React.FC<{k: number; x: number; y: number; s: number; r: number}> = ({k, x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    {k === 0 && [-58, -26, 0, 28, 60].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 2C-11 -8 -11 -26 0 -36C11 -26 11 -8 0 2Z" fill={a % 4 ? '#8bc34a' : '#5f9e33'} />)}
    {k === 1 && <><path d="M-1.6 0L-1 -44H1L1.6 0Z" fill="#c4932c" />{[0, 1, 2, 3].map((q) => <g key={q}><path d={`M0 ${-40 - q * 8}q-9 -2 -8 -13q8 2 8 13Z`} fill="#f0cc62" /><path d={`M0 ${-40 - q * 8}q9 -2 8 -13q-8 2 -8 13Z`} fill="#d9a636" /></g>)}</>}
    {k === 2 && <><path d="M-2 0V-52H2V0Z" fill="#2f8a4d" /><path d="M0 -14C-18 -34 -26 -26 -30 -12C-20 -20 -8 -16 0 -6ZM0 -22C16 -44 26 -36 30 -20C20 -28 8 -24 0 -12Z" fill="#4fae6a" /><path d="M2 -30C12 -34 12 -50 5 -54C0 -48 0 -36 2 -30Z" fill="#f2c84b" /><path d="M0 -50l-7 -13M0 -50V-68M0 -50l7 -13" stroke="#d9b46a" strokeWidth={2.6} /></>}
    {k === 3 && <><path d="M0 0V-30" stroke="#3f8f4d" strokeWidth={3} /><path d="M0 -10q-14 -2 -16 -14q13 0 16 14M0 -16q14 -2 16 -14q-13 0 -16 14" fill="#5fae5c" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx={5.4} ry={8} cy={-8} transform={`translate(0 -36) rotate(${a})`} fill="#ef8797" />)}<circle cy={-36} r={4.6} fill="#ffd66b" /></>}
  </g>
);

export const F389CropBars: React.FC = () => {
  const t = useT();
  const h = (i: number, j: number) => 150 + 92 * wave(t, 1, -(i / NX) * 0.7 - j * 0.16) + 46 * wave(t, 2, i * 0.29 + j * 0.41) + i * 10;
  const cells = Array.from({length: NX * NY}, (_, n) => ({i: n % NX, j: Math.floor(n / NX)})).sort((a, b) => a.i + a.j - b.i - b.j);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.55" cy="0.45" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f1f5ee" /><stop offset="1" stopColor="#d3dfd2" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#4f7058" stopOpacity="0.4" /><stop offset="1" stopColor="#4f7058" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={P(NX * C / 2, NY * C / 2)[0]} cy={P(NX * C / 2, NY * C / 2)[1] + 60} rx={830} ry={390} fill="url(#sh)" />
      <path d={`M${L([-50, NY * C + 20, 0], [NX * C + 20, NY * C + 20, 0], [NX * C + 20, NY * C + 20, -30], [-50, NY * C + 20, -30])}Z`} fill="#dfe7dd" /><path d={`M${L([NX * C + 20, -50, 0], [NX * C + 20, NY * C + 20, 0], [NX * C + 20, NY * C + 20, -30], [NX * C + 20, -50, -30])}Z`} fill="#bccabb" /><path d={`M${L([-50, -50, 0], [NX * C + 20, -50, 0], [NX * C + 20, NY * C + 20, 0], [-50, NY * C + 20, 0])}Z`} fill="#ffffff" />
      {Array.from({length: NX + 1}, (_, i) => <path key={i} d={`M${L([i * C - 15, -50, 0], [i * C - 15, NY * C + 20, 0])}`} stroke="#dbe5da" strokeWidth={3} />)}{Array.from({length: NY + 1}, (_, i) => <path key={i} d={`M${L([-50, i * C - 15, 0], [NX * C + 20, i * C - 15, 0])}`} stroke="#dbe5da" strokeWidth={3} />)}
      {cells.map(({i, j}) => {
        const x = i * C, y = j * C, z = h(i, j), [k0, k1] = TOPS[j], x1 = x + B, y1 = y + B;
        return (
          <g key={`${i}-${j}`}>
            <path d={`M${L([x, y1, 0], [x1, y1, 0], [x1 + 30, y1 + 34, 0], [x + 24, y1 + 34, 0])}Z`} fill="#4f7058" opacity={0.16} />
            {LAY.map(([c, f], n) => { const a = n === 0 ? 0 : z * (1 - LAY[n][1]), b = n === 2 ? z - 16 : z * (1 - LAY[Math.min(2, n + 1)][1]); void f; return <g key={n}><path d={`M${L([x, y1, a], [x1, y1, a], [x1, y1, b], [x, y1, b])}Z`} fill={c[1]} /><path d={`M${L([x1, y, a], [x1, y1, a], [x1, y1, b], [x1, y, b])}Z`} fill={c[2]} /></g>; })}
            {/* tanah atas */}
            <path d={`M${L([x, y1, z - 16], [x1, y1, z - 16], [x1, y1, z], [x, y1, z])}Z`} fill="#8a5a3c" /><path d={`M${L([x1, y, z - 16], [x1, y1, z - 16], [x1, y1, z], [x1, y, z])}Z`} fill="#69412a" />
            <path d={`M${L([x, y, z], [x1, y, z], [x1, y1, z], [x, y1, z])}Z`} fill={k0} /><path d={`M${L([x + 8, y + 8, z], [x1 - 8, y + 8, z], [x1 - 8, y1 - 8, z], [x + 8, y1 - 8, z])}Z`} fill={k1} opacity={0.6} />
            {/* kilauan dan cahaya denyut mendaki sisi */}
            <path d={`M${L([x, y1, 0], [x, y1, z])}`} stroke="#fff" strokeWidth={3} opacity={0.6} />{(() => { const u = (t * 2 + i * 0.13 + j * 0.21) % 1, q = u * (z - 26); return <path d={`M${L([x + 8, y1, q], [x1 - 8, y1, q])}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * u)} />; })()}
            {[[24, 24], [58, 24], [92, 24], [24, 58], [58, 58], [92, 58], [24, 92], [58, 92], [92, 92]].map(([a, b], q) => { const [px, py] = P(x + a, y + b, z); return <Crop key={q} k={j} x={px} y={py} s={0.92} r={wave(t, 2, q * 0.11 + i * 0.2 + j * 0.3) * 5} />; })}
          </g>
        );
      })}
      <circle r={TAU * 0} />
    </svg>
  );
};
