import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: antibodi Y kertas meluncur masuk, melekat pada paku virus, kemudian undur bergilir. */
const r = mulberry32(302);
const VX = 1330, VY = 540, VR = 265;
const N = 14, SP = Array.from({length: N}, (_, i) => (i / N) * 360 + 6);
const blob = (R: number, j: number, seed: number) => { const q = mulberry32(seed), n = 16, p = Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, d = R * (1 + (q() - 0.5) * j); return [Math.cos(a) * d, Math.sin(a) * d]; }); return p.map(([x, y], i) => { const b = p[(i + 1) % n]; return `${i ? 'Q' + x + ' ' + y + ' ' : 'M'}${(x + b[0]) / 2} ${(y + b[1]) / 2}`; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; };
const CELLS = [blob(1, 0.2, 4), blob(1, 0.24, 9), blob(1, 0.22, 14)];
const layer = (y: number, a: number, s: number) => { let d = `M-60 ${H + 40}L-60 ${y}`; for (let x = -60; x <= W + 60; x += 120) d += `Q${x + 30} ${y - a * Math.sin(x / 170 + s) - a} ${x + 60} ${y - a * Math.sin(x / 210 + s) * 0.6}T${x + 120} ${y - a * Math.sin((x + 120) / 260 + s) * 0.7}`; return d + `L${W + 60} ${H + 40}Z`; };
const LAY = [layer(975, 16, 0.4), layer(1020, 14, 2.1), layer(1058, 10, 3.9)];
const FIBER = Array.from({length: 320}, () => [r() * W, r() * H, (r() - 0.5) * 16, (r() - 0.5) * 10]);
/** Y kertas: hujung lengan di y=0 (muncung ke bawah = ke arah virus). */
const Y = 'M-17 -196L-17 -108L-66 -48L-78 -58L-92 -40L-60 -10L-44 -26L-38 -34L0 -78L38 -34L44 -26L60 -10L92 -40L78 -58L66 -48L17 -108L17 -196Q0 -210 -17 -196Z';
const Body: React.FC<{c: string; c2: string}> = ({c, c2}) => (<g><path d={Y} transform="translate(9 14)" fill="#5b2a22" opacity={0.25} /><path d={Y} fill={c} stroke={c} strokeWidth={14} strokeLinejoin="round" /><path d={Y} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} transform="translate(-1 -2)" /><path d="M-46 -24L-6 -72M46 -24L6 -72" stroke={c2} strokeWidth={9} strokeLinecap="round" /><path d="M-6 -188V-116M6 -188V-116" stroke={c2} strokeWidth={5} strokeLinecap="round" strokeDasharray="14 12" /></g>);
const AB = [{i: 5, p: 0}, {i: 7, p: 0.17}, {i: 9, p: 0.36}, {i: 11, p: 0.55}, {i: 3, p: 0.74}, {i: 0, p: 0.87}];

export const D302AntibodyDock: React.FC = () => {
  const t = useT(), spin = 7 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="d302a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdeedd" /><stop offset="1" stopColor="#f6cfae" /></linearGradient>
        <radialGradient id="d302s"><stop offset="0.72" stopColor="#6b2f24" stopOpacity="0.42" /><stop offset="1" stopColor="#6b2f24" stopOpacity="0" /></radialGradient>
        <linearGradient id="d302v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f08a6c" /><stop offset="1" stopColor="#d4553f" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#d302a)" />
      <circle cx={VX} cy={VY - 20} r={560} fill="#fbdcc1" /><circle cx={VX} cy={VY - 20} r={470} fill="#f9cfae" /><circle cx={VX} cy={VY - 20} r={385} fill="#f6c09b" />
      {[[230, 860, 150, 0], [560, 985, 105, 1], [1780, 170, 120, 2], [90, 200, 90, 1]].map(([x, y, s, k], i) => <g key={i} transform={`translate(${x + 12 * wave(t, 1, i * 0.27)} ${y + 10 * wave(t, 1, i * 0.4)}) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 6})`}><path d={CELLS[k]} fill="#6b2f24" opacity={0.18} transform="translate(.07 .1)" /><path d={CELLS[k]} fill="#f4a98c" /><path d={CELLS[k]} transform="scale(.8)" fill="#ef957a" /><circle cx={0.12} cy={0.05} r={0.32} fill="#c84f45" /><circle cx={0.07} cy={0} r={0.24} fill="#de6d5b" /></g>)}
      <g transform={`translate(${VX} ${VY}) rotate(${spin})`}>
        <circle cx={14} cy={24} r={VR * 1.24} fill="url(#d302s)" />
        {SP.map((a, i) => <g key={i} transform={`rotate(${a})`}><path d={`M0 ${VR - 20}V${VR + 62}`} stroke="#8e2f2b" strokeWidth={24} /><path d={`M-42 ${VR + 58}Q0 ${VR + 28} 42 ${VR + 58}Q46 ${VR + 88} 0 ${VR + 92}Q-46 ${VR + 88} -42 ${VR + 58}Z`} fill="#b23c34" /><path d={`M-34 ${VR + 58}Q0 ${VR + 36} 34 ${VR + 58}`} stroke="#e8836b" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        <circle r={VR} fill="#a93a31" /><circle r={VR - 18} cx={-3} cy={-5} fill="url(#d302v)" />
        <circle r={VR - 78} cx={4} cy={8} fill="#8e2f2b" /><circle r={VR - 88} fill="#5e1f28" />
        {/* RNA berlingkar kertas */}
        <path d={Array.from({length: 90}, (_, i) => { const a = i * 0.42, d = 22 + i * 1.45, w = 8 * Math.sin(i * 1.3 + Math.PI * 2 * 2 * t); return `${i ? 'L' : 'M'}${(Math.cos(a) * (d + w)).toFixed(1)} ${(Math.sin(a) * (d + w)).toFixed(1)}`; }).join('')} fill="none" stroke="#f7c59f" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        {AB.map(({i, p}, k) => {
          const u = (t + p) % 1, near = u < 0.3 ? 1 - Math.pow(1 - u / 0.3, 3) : u < 0.78 ? 1 : 1 - Math.pow((u - 0.78) / 0.22, 2.4);
          const d = VR + 68 + (1 - near) * 640, sway = (1 - near) * 34;
          return <g key={k} transform={`rotate(${SP[i] + sway * 0.5}) translate(${sway * 2} ${d}) rotate(${180 + sway + 3 * wave(t, 3, p)})`} opacity={Math.min(1, near * 5)}><Body c={k % 2 ? '#23607f' : '#2f8199'} c2={k % 2 ? '#7fc4cf' : '#bfe6e2'} /></g>;
        })}
      </g>
      {LAY.map((d, i) => <g key={i} transform={`translate(${14 * wave(t, 1, i * 0.22)} 0)`}><path d={d} fill="#6b2f24" opacity={0.16} transform="translate(0 -14)" /><path d={d} fill={['#efa27f', '#dd7a5e', '#b94f43'][i]} /></g>)}
      {FIBER.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#fff' : '#7a3a2c'} strokeWidth={1.2} opacity={0.14} />)}
    </svg>
  );
};
