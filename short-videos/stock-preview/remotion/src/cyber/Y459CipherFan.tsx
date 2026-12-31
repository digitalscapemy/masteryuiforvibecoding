import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut: tiga kipas lipat biru berlapis terbuka dan tertutup bergilir; corak titik emas hanya nampak bila terbuka. */
const N = 16, OPEN = 168;
const Fan: React.FC<{x: number; y: number; R: number; o: number; rot: number; c: [string, string, string, string]; k: number}> = ({x, y, R, o, rot, c, k}) => {
  const st = 1.6 + ((OPEN - 1.6 * N) / N) * o, tot = st * N, p = (r: number, a: number) => { const q = ((a - 90) * Math.PI) / 180; return `${(r * Math.cos(q)).toFixed(1)} ${(r * Math.sin(q)).toFixed(1)}`; }, r1 = R * 0.36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g transform="translate(16 26)" opacity={0.28}><path d={`M${p(r1, -tot / 2)}L${p(R, -tot / 2)}A${R} ${R} 0 ${tot > 180 ? 1 : 0} 1 ${p(R, tot / 2)}L${p(r1, tot / 2)}A${r1} ${r1} 0 ${tot > 180 ? 1 : 0} 0 ${p(r1, -tot / 2)}Z`} fill="#0a1f33" /></g>
      {Array.from({length: N + 1}, (_, i) => { const a = -tot / 2 + i * st; return <path key={i} d={`M${p(20, a - 1.5)}L${p(r1 + 30, a - 1.2)}L${p(r1 + 30, a + 1.2)}L${p(20, a + 1.5)}Z`} fill={i % 2 ? '#c98f3a' : '#e8b45a'} />; })}
      {Array.from({length: N}, (_, i) => { const a = -tot / 2 + i * st, m = a + st / 2, zig = R * (i % 2 ? 0.985 : 1.0); return <g key={i}><path d={`M${p(r1, a)}L${p(zig, a)}L${p(R * 1.012, m)}L${p(r1, m)}Z`} fill={c[0]} /><path d={`M${p(r1, m)}L${p(R * 1.012, m)}L${p(zig, a + st)}L${p(r1, a + st)}Z`} fill={c[1]} />
        <path d={`M${p(R * 0.86, a)}L${p(R * 0.9, m)}L${p(R * 0.86, a + st)}L${p(R * 0.8, a + st)}L${p(R * 0.84, m)}L${p(R * 0.8, a)}Z`} fill={c[2]} /><path d={`M${p(R * 0.46, a)}L${p(R * 0.5, m)}L${p(R * 0.46, a + st)}L${p(R * 0.43, a + st)}L${p(R * 0.47, m)}L${p(R * 0.43, a)}Z`} fill={c[2]} />
        {o > 0.15 && [0.56, 0.64, 0.72].map((q, j) => ((i * 5 + j * 3 + k) % 4 !== 0) && <g key={j}>{(i + j) % 3 ? <circle cx={+p(R * q, m).split(' ')[0]} cy={+p(R * q, m).split(' ')[1]} r={R * 0.026 * Math.min(1, o * 1.5)} fill={c[3]} /> : <path d={`M${p(R * (q - 0.03), m)}L${p(R * (q + 0.03), m)}`} stroke={c[3]} strokeWidth={R * 0.03 * Math.min(1, o * 1.5)} strokeLinecap="round" />}</g>)}</g>; })}
      <path d={`M${p(20, -tot / 2 - 2)}L${p(R * 1.01, -tot / 2 - 0.8)}L${p(R * 1.01, -tot / 2 + 1)}L${p(20, -tot / 2 + 3)}Z`} fill="#8a5a1c" /><path d={`M${p(20, tot / 2 - 3)}L${p(R * 1.01, tot / 2 - 1)}L${p(R * 1.01, tot / 2 + 0.8)}L${p(20, tot / 2 + 2)}Z`} fill="#8a5a1c" />
      <circle r={26} fill="#a86f26" /><circle r={16} fill="#ffdc8f" /><circle cx={-4} cy={-4} r={5} fill="#fff" />
    </g>
  );
};
export const Y459CipherFan: React.FC = () => {
  const t = useT(), o = (p: number) => { const k = 0.5 - 0.5 * Math.cos(TAU * (t + p)); return 0.06 + 0.94 * Math.min(1, Math.max(0, (k - 0.08) / 0.7)); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dcebf2'}}>
      <rect width={W} height={H} fill="#e4f0f5" />
      {[['#cfe3ec', 1500, 960], ['#b4d3e2', 1330, 800], ['#8fbcd3', 1160, 640]].map(([c, rx, ry], i) => <g key={i}><ellipse cx={330} cy={1010} rx={+rx + 8 * wave(t, 1, i * 0.2)} ry={+ry} fill="#0a1f33" opacity={0.1} transform="translate(14 -10)" /><ellipse cx={330} cy={1010} rx={+rx + 8 * wave(t, 1, i * 0.2)} ry={+ry} fill={c as string} /></g>)}
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${1300 + i * 100} ${900 + (i % 2) * 70}q50 -34 100 0t100 0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} transform={`translate(${16 * wave(t, 1, i * 0.13)} 0)`} />)}
      <Fan x={1010} y={700} R={470} o={o(0.12)} rot={24 + 2 * wave(t, 1)} c={['#2f7fa8', '#256a90', '#164866', '#ffd36a']} k={1} />
      <Fan x={420} y={560} R={430} o={o(0.45)} rot={-26 + 2 * wave(t, 1, 0.3)} c={['#4fa8c8', '#3f92b4', '#1f5f80', '#fff0c4']} k={2} />
      <Fan x={700} y={1000} R={560} o={o(0.74)} rot={-3 + 2 * wave(t, 1, 0.6)} c={['#174a70', '#103a5a', '#ffc95a', '#ffe3a0']} k={0} />
      {[[1500, 250, 40], [1660, 420, 26], [1420, 480, 20], [1760, 210, 18]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + 10 * wave(t, 1, i * 0.25)})`}><circle r={r} fill="#0a1f33" opacity={0.18} cx={6} cy={9} /><circle r={r} fill={i % 2 ? '#2f7fa8' : '#ffc95a'} /></g>)}
    </svg>
  );
};
