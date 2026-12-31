import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bank kecil sebagai domino isometrik: jatuh berturutan, kemudian bangun dari hujung. */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const N = 9, S = 118, U = 1.08;
type P3 = [number, number, number];
const iso = ([x, y, z]: P3) => [1000 + (x - y) * 0.866 * U, 590 + (x + y) * 0.5 * U - z * U] as const;
const poly = (p: P3[]) => 'M' + p.map((q) => iso(q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const COL = [['#ff7d6b', '#d9564c', '#ffb09f'], ['#fbe6c4', '#dcbb8d', '#fff6e2'], ['#2fa6a0', '#1d7a7b', '#6fd0c6']];

const Bank: React.FC<{x: number; a: number; c: string[]}> = ({x, a, c}) => {
  const ca = Math.cos(a), sa = Math.sin(a);
  // tempatan: d = tebal (0 depan .. -44 belakang), y lebar, z tinggi; engsel di tepi belakang bawah, rebah ke -x
  const T = (d: number, y: number, z: number): P3 => { const u = d + 44; return [x - 44 + u * ca - z * sa, y, u * sa + z * ca]; };
  const box = (d0: number, d1: number, y0: number, y1: number, z0: number, z1: number, f: string, s: string, tp: string) => <>
    <path d={poly([T(d0, y1, z0), T(d1, y1, z0), T(d1, y1, z1), T(d0, y1, z1)])} fill={s} />
    <path d={poly([T(d0, y0, z1), T(d0, y1, z1), T(d1, y1, z1), T(d1, y0, z1)])} fill={tp} />
    {a > 0.2 && <path d={poly([T(d0, y0, z0), T(d0, y1, z0), T(d1, y1, z0), T(d1, y0, z0)])} fill={s} />}
    <path d={poly([T(d1, y0, z0), T(d1, y1, z0), T(d1, y1, z1), T(d1, y0, z1)])} fill={f} /></>;
  const R = 92;
  return (
    <g>
      <path d={poly([[x + 8, -R, 0], [x + 8, R, 0], [x - 44 - 210 * sa, R + 26, 0], [x - 44 - 210 * sa, -R + 26, 0]])} fill="#7b2f3b" opacity={0.28} />
      {box(-44, 4, -R - 6, R + 6, 0, 16, c[0], c[1], c[2])}
      {box(-44, -8, -R + 4, R - 4, 16, 142, '#42304a', c[1], c[2])}
      {[-72, -36, 0, 36, 72].map((y) => <g key={y}><path d={poly([T(-8, y + 9, 16), T(0, y + 9, 16), T(0, y + 9, 142), T(-8, y + 9, 142)])} fill={c[1]} /><path d={poly([T(0, y - 9, 16), T(0, y + 9, 16), T(0, y + 9, 142), T(0, y - 9, 142)])} fill={c[2]} /></g>)}
      {box(-44, 4, -R - 4, R + 4, 142, 160, c[0], c[1], c[2])}
      <path d={poly([T(-44, R + 4, 160), T(4, R + 4, 160), T(4, 0, 214), T(-44, 0, 214)])} fill={c[1]} />
      <path d={poly([T(4, -R - 4, 160), T(4, R + 4, 160), T(4, 0, 214)])} fill={c[0]} /><path d={poly([T(4, -R + 22, 167), T(4, R - 22, 167), T(4, 0, 202)])} fill={c[1]} />
      <path d={poly([T(-44, -R - 4, 160), T(4, -R - 4, 160), T(4, 0, 214), T(-44, 0, 214)])} fill={c[2]} opacity={a > 0.6 ? 0 : 1} />
      <path d={poly([T(4, -9, 176), T(4, 9, 176), T(4, 9, 190), T(4, -9, 190)])} fill={c[2]} />
    </g>
  );
};

export const W203BankDominoes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6b79a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3c6" /><stop offset="0.55" stopColor="#f9b99a" /><stop offset="1" stopColor="#e5806f" /></linearGradient>
          <radialGradient id="pf"><stop offset="0" stopColor="#fff3e2" stopOpacity="0.9" /><stop offset="1" stopColor="#fff3e2" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 15}, (_, i) => <path key={i} d={poly([[-900 + i * 140, -900, 0], [-898 + i * 140, -900, 0], [-898 + i * 140, 900, 0], [-900 + i * 140, 900, 0]])} fill="#fff" opacity={0.28} />)}
        {Array.from({length: 15}, (_, i) => <path key={i} d={poly([[-1000, -900 + i * 140, 0], [1200, -900 + i * 140, 0], [1200, -898 + i * 140, 0], [-1000, -898 + i * 140, 0]])} fill="#fff" opacity={0.28} />)}
        <path d={poly([[-640, -150, 0], [600, -150, 0], [600, 150, 0], [-640, 150, 0]])} fill="#fff0dc" /><path d={poly([[600, -150, 0], [600, 150, 0], [600, 150, -26], [600, -150, -26]])} fill="#d98f78" /><path d={poly([[-640, 150, 0], [600, 150, 0], [600, 150, -26], [-640, 150, -26]])} fill="#c97468" />
        {Array.from({length: N}, (_, k) => {
          const i = N - 1 - k, x = 520 - i * S, last = i === N - 1, f = 0.06 + i * 0.045, up = 0.6 + (N - 1 - i) * 0.03, max = last ? 1.5 : 0.98;
          const hit = Math.exp(-(((t - f - 0.13) / 0.025) ** 2)) * 0.05;
          return <g key={i}><Bank x={x} a={max * (ss(f, f + 0.12, t) - ss(up, up + 0.12, t)) - hit} c={COL[i % 3]} />
            {(() => { const u = (t - f - 0.1) / 0.14; if (u < 0 || u > 1) return null; const [px, py] = iso([x - 150, 120, 0]); return [0, 1, 2].map((q) => <circle key={q} cx={px + (q - 1) * 34 * (1 + u)} cy={py - u * 34} r={16 + u * 34} fill="url(#pf)" opacity={(1 - u) * 0.8} />); })()}</g>;
        })}
        {(() => { const p = ss(0.0, 0.06, t) - ss(0.1, 0.24, t), [x, y] = iso([640 - p * 62, 0, 176 + wave(t, 2) * 3]); return <g><ellipse cx={x} cy={iso([640 - p * 62, 0, 0])[1]} rx={42} ry={20} fill="#7b2f3b" opacity={0.25} /><circle cx={x} cy={y} r={38} fill="#ffd15c" /><circle cx={x} cy={y} r={26} fill="none" stroke="#d99a2b" strokeWidth={5} /><path d={`M${x - 24} ${y - 18}A30 30 0 0 1 ${x + 6} ${y - 30}`} stroke="#fff4c9" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
