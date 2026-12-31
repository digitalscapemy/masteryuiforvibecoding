import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const P = (x: number, y: number, z: number) => `${(1180 + (x - y) * 0.71).toFixed(1)} ${(740 + (x + y) * 0.41 - z * 0.82).toFixed(1)}`;
const poly = (...p: number[][]) => 'M' + p.map((q) => P(q[0], q[1], q[2])).join('L') + 'Z';
const COL = [['#4b46c9', '#332f9b', '#211e6e', '#17154f'], ['#7a5cf0', '#5a3fce', '#3e2a9c', '#2a1c70'], ['#c46bf2', '#9a45cf', '#6d2c9c', '#481b6c'], ['#ff9d6b', '#ea6f4c', '#b34a3a', '#7a2f2c']];

/** Peti berlapis: penutup terangkat dan dinding turun dari luar ke dalam, teras emas bercahaya, kemudian tertutup semula. */
export const Y010NestedBoxes: React.FC = () => {
  const t = useT();
  const u = (t + 0.42) % 1;
  const op = COL.map((_, i) => ss(0.04 + i * 0.09, 0.2 + i * 0.09, u) - ss(0.62 + (3 - i) * 0.08, 0.76 + (3 - i) * 0.08, u));
  const spin = t * 90, core = 58, cz = 112 + 70 * op[3] + wave(t, 2) * 14 + 40 * op[3];
  const cube = [0, 1, 2, 3].map((i) => { const a = ((spin + i * 90) * Math.PI) / 180; return [Math.cos(a) * core, Math.sin(a) * core]; });
  return (
    <AbsoluteFill style={{background: '#100d33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.6" cy="0.55" r="0.8"><stop offset="0" stopColor="#3a34a4" /><stop offset="0.5" stopColor="#1e1a66" /><stop offset="1" stopColor="#0b0828" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.25" stopColor="#ffc84d" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9d2e" stopOpacity="0" /></radialGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#ffcf6b" stopOpacity="0.55" /><stop offset="1" stopColor="#ffcf6b" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <g key={i} stroke="#6f68ff" strokeWidth={1.6} opacity={0.16}><path d={`M${P(-780 + i * 130, -780, 0)}L${P(-780 + i * 130, 780, 0)}`} /><path d={`M${P(-780, -780 + i * 130, 0)}L${P(780, -780 + i * 130, 0)}`} /></g>)}
        <path d={poly([-330, 330, 0], [330, 330, 0], [520, 520, 0], [-100, 560, 0])} fill="#05031a" opacity={0.4} />
        <ellipse cx={1180} cy={740} rx={640} ry={330} fill="url(#fl)" opacity={op[0] * op[3]} />
        {COL.map((c, i) => { const s = 300 - i * 62; return (
          <g key={i} strokeLinejoin="round">
            <path d={poly([-s, -s, i * 8], [s, -s, i * 8], [s, s, i * 8], [-s, s, i * 8])} fill={c[2]} stroke={c[0]} strokeWidth={3} />
            {(() => { const h = (s * 1.45) * (1 - op[i]) + 16; return <><path d={poly([-s, -s, i * 8], [s, -s, i * 8], [s, -s, i * 8 + h], [-s, -s, i * 8 + h])} fill={c[3]} stroke={c[1]} strokeWidth={3} /><path d={poly([-s, -s, i * 8], [-s, s, i * 8], [-s, s, i * 8 + h], [-s, -s, i * 8 + h])} fill={c[2]} stroke={c[1]} strokeWidth={3} /></>; })()}
          </g>); })}
        {/* teras */}
        <circle cx={1180} cy={740 - cz - 40} r={360} fill="url(#gl)" opacity={0.95} />
        {cube.map((p, i) => { const q = cube[(i + 1) % 4], n = (p[0] + q[0] + p[1] + q[1]) / 2; return n > 0 && <path key={i} d={`M${P(p[0], p[1], cz)}L${P(q[0], q[1], cz)}L${P(q[0], q[1], cz + 84)}L${P(p[0], p[1], cz + 84)}Z`} fill={`rgb(255,${Math.round(150 + (n / core) * 34 + (p[0] + q[0] > p[1] + q[1] ? -30 : 26))},52)`} stroke="#fff2bf" strokeWidth={2.5} strokeLinejoin="round" />; })}
        <path d={'M' + cube.map((p) => P(p[0], p[1], cz + 84)).join('L') + 'Z'} fill="#ffe68a" stroke="#fffbe0" strokeWidth={3} strokeLinejoin="round" />
        {/* dinding depan dari dalam ke luar */}
        {[3, 2, 1, 0].map((i) => { const c = COL[i], s = 300 - i * 62, b = i * 8, F = s * 1.45, h = F * (1 - op[i]) + 16, lz = b + F + 16 + op[i] * (70 + (3 - i) * 74), th = 26; return (
          <g key={i} strokeLinejoin="round">
            <path d={poly([-s, s, b], [s, s, b], [s, s, b + h], [-s, s, b + h])} fill={c[1]} stroke={c[0]} strokeWidth={3} /><path d={poly([s, -s, b], [s, s, b], [s, s, b + h], [s, -s, b + h])} fill={c[2]} stroke={c[1]} strokeWidth={3} />
            {h > s * 0.7 && <g opacity={Math.min(1, (h / s - 0.7) * 3)}><path d={poly([-s * 0.18, s, b + s * 0.35], [s * 0.18, s, b + s * 0.35], [s * 0.18, s, b + s * 0.68], [-s * 0.18, s, b + s * 0.68])} fill="#ffd76b" /><path d={`M${P(-s * 0.11, s, b + s * 0.68)}L${P(-s * 0.11, s, b + s * 0.85)}L${P(s * 0.11, s, b + s * 0.85)}L${P(s * 0.11, s, b + s * 0.68)}`} fill="none" stroke="#ffe9a8" strokeWidth={s * 0.06} /></g>}
          </g>); })}
        {[3, 2, 1, 0].map((i) => { const c = COL[i], s = 300 - i * 62 + 6, F = (s - 6) * 1.45, lz = i * 8 + F + 16 + op[i] * (60 + (3 - i) * 62) - (1 - op[i]) * 0, th = 26; return (
          <g key={i} strokeLinejoin="round" transform={`translate(0 ${wave(t, 2, i * 0.12) * 6 * op[i]})`}>
            <path d={poly([-s, s, lz], [s, s, lz], [s, s, lz + th], [-s, s, lz + th])} fill={c[1]} stroke={c[0]} strokeWidth={2.5} /><path d={poly([s, -s, lz], [s, s, lz], [s, s, lz + th], [s, -s, lz + th])} fill={c[2]} stroke={c[1]} strokeWidth={2.5} />
            <path d={poly([-s, -s, lz + th], [s, -s, lz + th], [s, s, lz + th], [-s, s, lz + th])} fill={c[0]} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} /><path d={poly([-s * 0.7, -s * 0.7, lz + th], [s * 0.7, -s * 0.7, lz + th], [s * 0.7, s * 0.7, lz + th], [-s * 0.7, s * 0.7, lz + th])} fill="none" stroke={c[2]} strokeWidth={5} />
          </g>); }).reverse().reverse()}
      </svg>
    </AbsoluteFill>
  );
};
