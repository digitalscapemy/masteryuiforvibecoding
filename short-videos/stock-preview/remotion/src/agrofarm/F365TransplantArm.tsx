import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: gantri robot memetik anak benih dari dulang dan menanamnya dalam pasu; dua tali sawat maju seiring. */
const OX = 830, OY = 300, S = 1;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const L = (...a: [number, number, number][]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => (
  <g><path d={`M${L([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[1]} /><path d={`M${L([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])}Z`} fill={c[2]} /><path d={`M${L([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[0]} /></g>
);
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const Plug: React.FC<{x: number; y: number; t: number; i: number; s?: number; soil?: boolean}> = ({x, y, t, i, s = 1, soil}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {soil && <><path d="M-17 -2L-11 34C-8 40 8 40 11 34L17 -2Z" fill="#5d3a26" /><path d="M-17 -2L-11 34C-9 37 -5 38 -2 38L-3 0Z" fill="#8a5a3c" /></>}
    <ellipse rx={17} ry={8} fill="#7a4e34" />
    <g transform={`rotate(${wave(t, 2, i / 3) * 2.5})`}><path d="M-2.5 0C-3 -22 -2 -34 0 -50L4 -50C3 -34 3 -20 3 0Z" fill="#8cc63f" />
      {[[-66, 1], [64, 1], [-24, 0.86], [26, 0.82], [0, 0.6]].map(([a, k], j) => <g key={j} transform={`translate(1 ${j < 2 ? -30 : -46}) rotate(${a}) scale(${k})`}><path d="M0 0C-20 -14 -20 -40 0 -56C20 -40 20 -14 0 0Z" fill={j % 2 ? '#43a047' : '#66bb4a'} /><path d="M0 0C20 -14 20 -40 0 -56Z" fill="#a5d86a" opacity={0.7} /></g>)}</g>
  </g>
);
const Pot: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M-46 -52L-34 6C-30 24 30 24 34 6L46 -52Z" fill="#e8743b" /><path d="M-46 -52L-34 6C-31 16 -18 21 -8 21L-14 -44Z" fill="#ff9c5e" /><path d="M20 -44L16 19C26 17 33 12 34 6L46 -52Z" fill="#b9501f" /><ellipse cy={-54} rx={50} ry={25} fill="#ff9c5e" /><ellipse cy={-53} rx={41} ry={19} fill="#4f3020" /><ellipse cy={-50} rx={36} ry={15} fill="#6f4730" /></g>;

const G = 130, N = 9, X0 = -60; // jarak pasu/dulang
export const F365TransplantArm: React.FC = () => {
  const t = useT(), c = t * 3, n = Math.floor(c), u = c - n; // tiga kitaran setiap loop
  const YA = 60, YB = 420, XP = X0 + G * 4;
  const mv = ss(0.24, 0.44, u) - ss(0.68, 0.94, u), hy = YA + (YB - YA) * mv;
  const dz = (ss(0.0, 0.09, u) - ss(0.13, 0.24, u)) + (ss(0.44, 0.53, u) - ss(0.57, 0.68, u)), hz = 250 - dz * 118, hold = u > 0.11 && u < 0.55;
  const shA = ss(0.26, 0.48, u) * G, shB = ss(0.7, 0.92, u) * G;
  const zA = 96, belt = (y: number, w: number) => (<g><Box x={X0 - 40} y={y - w / 2} z={40} w={G * N + 20} d={w} h={26} c={['#4b5b66', '#8fa0aa', '#6d7f8a']} /><path d={`M${L([X0 - 40, y - w / 2 + 12, 66], [X0 - 20 + G * N, y - w / 2 + 12, 66], [X0 - 20 + G * N, y + w / 2 - 12, 66], [X0 - 40, y + w / 2 - 12, 66])}Z`} fill="#2f3c45" /></g>);
  const legs = (y: number, w: number) => [X0, X0 + G * 4, X0 + G * 8.4].map((x) => <g key={x}><Box x={x} y={y - w / 2 + 8} z={-70} w={16} d={16} h={112} c={['#dfe7ea', '#b8c6cc', '#93a5ad']} /><Box x={x} y={y + w / 2 - 24} z={-70} w={16} d={16} h={112} c={['#dfe7ea', '#b8c6cc', '#93a5ad']} /></g>);
  const ridge = (y: number, w: number, sh: number) => Array.from({length: N * 2 + 1}, (_, i) => { const x = X0 - 40 + i * (G / 2) + (sh % (G / 2)); return x < X0 - 24 + G * N && <path key={i} d={`M${L([x, y - w / 2 + 14, 66.5], [x, y + w / 2 - 14, 66.5])}`} stroke="#51626d" strokeWidth={5} />; });
  const idx = Array.from({length: N + 1}, (_, i) => i - 1);
  const [gx, gy] = P(XP, hy, hz);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.45" cy="0.5" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d3e6e4" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#3f6b6b" stopOpacity="0.35" /><stop offset="1" stopColor="#3f6b6b" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g stroke="#bcd7d4" strokeWidth={2}>{Array.from({length: 26}, (_, i) => <path key={i} d={`M${L([-900 + i * 130, -900, -70], [-900 + i * 130, 2000, -70])}M${L([-900, -900 + i * 130, -70], [2400, -900 + i * 130, -70])}`} />)}</g>
      <ellipse cx={P(450, 250)[0]} cy={P(450, 250, -90)[1]} rx={860} ry={390} fill="url(#sh)" />
      {/* gantri: tiang belakang */}
      <Box x={XP - 24} y={-130} z={-70} w={48} d={40} h={500} c={['#fff', '#eef3f3', '#c4d3d5']} />
      {legs(YA, 130)}{belt(YA, 130)}{ridge(YA, 130, shA)}
      {idx.map((i) => {
        const x = X0 + 30 + i * G + shA - 30, k = Math.min(1, Math.max(0, (x - X0 + 40) / 50)) * Math.min(1, Math.max(0, (X0 + G * (N - 0.55) - x) / 40)); if (k <= 0) return null;
        const [a, b] = P(x, YA, 66), full = i < 4 || (i === 4 && !(u > 0.11));
        return <g key={i} opacity={k}><Box x={x - 48} y={YA - 44} z={66} w={96} d={88} h={30} c={['#37474f', '#546e7a', '#263238']} /><ellipse cx={a} cy={b - 30} rx={27} ry={14} fill="#1b262c" />{full && <Plug x={a} y={b - 32} t={t} i={i - n} s={1.05} />}</g>;
      })}
      {legs(YB, 150)}{belt(YB, 150)}{ridge(YB, 150, shB)}
      {/* bila lengan di atas dulang (belakang pasu) lukis dahulu */}
      {idx.map((i) => {
        const x = X0 + i * G + shB, k = Math.min(1, Math.max(0, (x - X0 + 40) / 50)) * Math.min(1, Math.max(0, (X0 + G * (N - 0.55) - x) / 40)); if (k <= 0) return null;
        const [a, b] = P(x, YB, 66), full = i > 4 || (i === 4 && u >= 0.55);
        return <g key={i} opacity={k}><ellipse cx={a + 6} cy={b + 4} rx={50} ry={24} fill="#10181c" opacity={0.4} /><Pot x={a} y={b - 8} />{full && <Plug x={a} y={b - 60} t={t} i={i - n + 1} s={1.05 + Math.max(0, (x - XP) / G) * 0.13} />}</g>;
      })}
      {/* pengepala */}
      <g>
        {hold && <Plug x={gx} y={gy + 20} t={t} i={4 - n} s={1.05} soil />}
        {[-1, 1].map((d) => <path key={d} d={`M${gx + d * 24} ${gy - 62}L${gx + d * (hold ? 21 : 34)} ${gy - 10}L${gx + d * (hold ? 13 : 27)} ${gy + 26}`} stroke="#263238" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
        <Box x={XP - 34} y={hy - 34} z={hz + 58} w={68} d={68} h={34} c={['#ffb27d', '#ff8a4c', '#d9601f']} />
        <Box x={XP - 13} y={hy - 13} z={hz + 92} w={26} d={26} h={Math.max(4, 372 - hz - 92)} c={['#fff', '#dfe8ea', '#a9bcc2']} />
      </g>
      {/* rasuk atas + kereta */}
      <Box x={XP - 24} y={-130} z={372} w={48} d={740} h={42} c={['#ffffff', '#e8eff0', '#bccdd0']} /><path d={`M${L([XP + 24, -130, 388], [XP + 24, 610, 388])}`} stroke="#ff8a4c" strokeWidth={8} />
      <Box x={XP - 46} y={hy - 50} z={364} w={92} d={100} h={62} c={['#ffb27d', '#ff8a4c', '#d9601f']} />{(() => { const [a, b] = P(XP + 46, hy, 394); return <ellipse cx={a} cy={b} rx={9} ry={12} fill={hold ? '#9dffb0' : '#fff3c4'} />; })()}
      <Box x={XP - 24} y={570} z={-70} w={48} d={40} h={442} c={['#fff', '#eef3f3', '#c4d3d5']} />
    </svg>
  );
};
