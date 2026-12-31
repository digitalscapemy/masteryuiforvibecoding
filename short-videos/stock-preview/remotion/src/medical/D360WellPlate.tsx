import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: pipet 8 saluran turun ke plat 96 telaga lajur demi lajur, warna muncul mengikut lajur, kemudian pudar. */
const C = 0.866, OX = 900, OY = 560, U = 66;
const iso = (x: number, y: number, z = 0) => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => { const [a, b] = iso(q[0], q[1], q[2]); return `${a.toFixed(1)} ${b.toFixed(1)}`; }).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z, a, b, h, c}) => (<g strokeLinejoin="round" strokeWidth={8}><path d={P([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} stroke={c[1]} /><path d={P([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} stroke={c[2]} /><path d={P([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} stroke={c[0]} /></g>);
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const COLS = 12, X0 = -COLS * U / 2, Y0 = -4 * U;
const hue = (i: number, j: number) => `hsl(${(200 + i * 22) % 360} ${58 + j * 4}% ${58 + j * 2.4}%)`;

export const D360WellPlate: React.FC = () => {
  const t = useT(), q = Math.min(COLS, Math.max(0, (t - 0.02) / 0.84) * COLS), k = Math.min(COLS - 1, Math.floor(q)), f = Math.min(1, q - k), ret = SM((t - 0.87) / 0.13);
  const cx = t > 0.87 ? (COLS - 1) * (1 - ret) : Math.min(COLS - 1, k + SM((f - 0.68) / 0.32)), dn = t > 0.86 || t < 0.02 ? 0 : SM(f / 0.24) * (1 - SM((f - 0.44) / 0.24)), fade = 1 - SM((t - 0.88) / 0.11);
  const px = X0 + (cx + 0.5) * U, lift = 120 - dn * 92;
  const tips = (<g>{Array.from({length: 8}, (_, j) => { const [a, b] = iso(px, Y0 + (j + 0.5) * U, 46 + lift); return <g key={j} transform={`translate(${a} ${b})`}><path d="M-13 -104L-4 0H4L13 -104Z" fill="#fff" fillOpacity={0.75} stroke="#a9b8c6" strokeWidth={2.5} /><path d={`M-10 ${-78}L-4 -4H4L10 -78Z`} fill={hue(Math.min(COLS - 1, Math.round(cx)), j)} opacity={dn > 0.5 && f > 0.3 ? 0.25 : 0.85} /></g>; })}
    <Box x={px - 26} y={Y0 + 4} z={46 + lift + 100} a={52} b={8 * U - 8} h={54} c={['#ffffff', '#dbe5ee', '#c2d1de']} /><Box x={px - 26} y={Y0 + 4} z={46 + lift + 132} a={52} b={8 * U - 8} h={12} c={['#ff9f6b', '#ef7f48', '#d66a35']} /><Box x={px - 34} y={Y0 + 3.4 * U} z={46 + lift + 158} a={68} b={76} h={210} c={['#ffffff', '#e6eef5', '#c9d7e3']} /><Box x={px - 22} y={Y0 + 3.4 * U + 12} z={46 + lift + 372 - dn * 26} a={44} b={50} h={40} c={['#ffb98f', '#ef7f48', '#d66a35']} /></g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfcfe" /><stop offset="1" stopColor="#d3dfec" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 17}, (_, i) => <g key={i} stroke="#c3d2e2" strokeWidth={2} opacity={0.55}><path d={P([[-1700 + i * 210, -1700], [-1700 + i * 210, 1700]])} /><path d={P([[-1700, -1700 + i * 210], [1700, -1700 + i * 210]])} /></g>)}
      <path d={P([[X0 - 20, Y0 + 30, -20], [X0 + COLS * U + 130, Y0 + 30, -20], [X0 + COLS * U + 130, Y0 + 8 * U + 130, -20], [X0 - 20, Y0 + 8 * U + 130, -20]])} fill="#6f8aa6" opacity={0.25} />
      {/* takungan reagen kiri + rak hujung kanan */}
      <Box x={X0 + COLS * U + 90} y={Y0 + 10} z={-20} a={130} b={8 * U - 20} h={56} c={['#ffffff', '#dbe5ee', '#c2d1de']} />{Array.from({length: 4}, (_, i) => <path key={i} d={P([[X0 + COLS * U + 106, Y0 + 26 + i * 126, 37], [X0 + COLS * U + 204, Y0 + 26 + i * 126, 37], [X0 + COLS * U + 204, Y0 + 134 + i * 126, 37], [X0 + COLS * U + 106, Y0 + 134 + i * 126, 37]])} fill={hue(i * 3, 3)} opacity={0.85 + 0.1 * wave(t, 2, i * 0.2)} />)}
      <Box x={X0 - 34} y={Y0 - 34} z={-20} a={COLS * U + 68} b={8 * U + 68} h={24} c={['#eaf1f7', '#cfdce8', '#b5c7d7']} /><Box x={X0 - 14} y={Y0 - 14} z={4} a={COLS * U + 28} b={8 * U + 28} h={42} c={['#ffffff', '#dfe9f2', '#c6d5e3']} />
      {Array.from({length: 8}, (_, j) => Array.from({length: COLS}, (_, i) => { const [a, b] = iso(X0 + (i + 0.5) * U, Y0 + (j + 0.5) * U, 46), v = (i < k ? 1 : i === k ? SM((f - 0.26) / 0.2) : 0) * fade, rp = i === k ? Math.max(0, 1 - Math.abs(f - 0.42) / 0.16) : 0; return <g key={`${i}${j}`}><ellipse cx={a} cy={b} rx={33} ry={19} fill="#a9bccd" /><ellipse cx={a} cy={b + 3} rx={29} ry={16} fill="#e9f0f6" />{v > 0.01 && <><ellipse cx={a} cy={b + 3} rx={29 * v} ry={16 * v} fill={hue(i, j)} /><ellipse cx={a - 8} cy={b - 2} rx={9 * v} ry={4 * v} fill="#fff" opacity={0.6} /></>}{rp > 0 && <ellipse cx={a} cy={b + 3} rx={10 + 18 * rp} ry={5 + 10 * rp} fill="none" stroke="#fff" strokeWidth={3} opacity={rp} />}</g>; }))}
      {tips}
    </svg>
  );
};
void TAU;
