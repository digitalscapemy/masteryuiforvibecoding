import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Diorama isometrik: robot merumpai beroda empat jalan atas barisan salad; laser memadam rumpai satu demi satu. */
const S = 1.02, OX = 1080, OY = 246;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (...a: [number, number, number][]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (
  <g>
    <path d={`M${pts([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[1]} />
    <path d={`M${pts([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])}Z`} fill={c[2]} />
    <path d={`M${pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[0]} />
  </g>
);
const LX = 900, LY = 560, GAP = 75, N = LX / GAP; // tanaman sepanjang x
const ROWS = [70, 210, 350, 490];
const WEEDS = (() => { const r = mulberry32(3); return Array.from({length: N}, (_, i) => ({row: [140, 280, 420][i % 3], off: (r() - 0.5) * 20})); })();

const Lettuce: React.FC<{x: number; y: number; s: number; t: number; ph: number; red: boolean}> = ({x, y, s, t, ph, red}) => {
  const [a, b] = P(x, y), c = red ? ['#8f3b57', '#b9546c', '#e58a93'] : ['#3f9a4e', '#69bf5c', '#b3e07e'];
  return (
    <g transform={`translate(${a} ${b}) scale(${s})`}>
      <ellipse cx={8} cy={5} rx={36} ry={16} fill="#5b3a2a" opacity={0.4} />
      <g transform={`rotate(${wave(t, 2, ph) * 2})`}>
        {[-78, -46, -16, 16, 46, 78].map((q) => <path key={q} transform={`rotate(${q})`} d="M0 4C-20 -8 -18 -36 0 -44C18 -36 20 -8 0 4Z" fill={c[0]} />)}
        {[-52, -18, 18, 52].map((q) => <path key={q} transform={`translate(0 2) rotate(${q})`} d="M0 2C-15 -6 -14 -28 0 -34C14 -28 15 -6 0 2Z" fill={c[1]} />)}
        {[-24, 0, 24].map((q) => <path key={q} transform={`translate(0 3) rotate(${q})`} d="M0 0C-9 -4 -9 -18 0 -23C9 -18 9 -4 0 0Z" fill={c[2]} />)}
      </g>
    </g>
  );
};
const Wheel: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const [a, b] = P(x, y, 42);
  return (
    <g transform={`translate(${a} ${b})`}>
      <g transform="matrix(0.866 0.5 0 1 -20 -11)"><circle r={42} fill="#20262f" /></g>
      <g transform="matrix(0.866 0.5 0 1 0 0)"><circle r={42} fill="#343c48" /><circle r={42} fill="none" stroke="#161b22" strokeWidth={9} strokeDasharray={`${(TAU * 42) / 24}`} strokeDashoffset={t * ((TAU * 42) / 12) * 24} />
        <circle r={24} fill="#f4f1e8" /><g transform={`rotate(${-t * 720})`}>{[0, 60, 120, 180, 240, 300].map((q) => <path key={q} transform={`rotate(${q})`} d="M-3 -6L-2 -22H2L3 -6Z" fill="#ff8a4c" />)}</g><circle r={8} fill="#ff6a3c" /></g>
    </g>
  );
};

export const F353WeedRobot: React.FC = () => {
  const t = useT(), K = 6, adv = -t * K * GAP; // 6 petak setiap loop
  const RX = 700; // titik laser
  const item = (i: number) => { const u = (((i * GAP + adv) % LX) + LX) % LX; return {u, s: Math.min(1, u / 60, (LX - u) / 60)}; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.55" cy="0.5" r="0.8"><stop offset="0" stopColor="#fff6e2" /><stop offset="1" stopColor="#f3d9b8" /></radialGradient>
        <linearGradient id="soil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b27b55" /><stop offset="1" stopColor="#8e5b3e" /></linearGradient>
        <radialGradient id="hit"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ff7a9a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3d6e" stopOpacity="0" /></radialGradient>
        <radialGradient id="fs"><stop offset="0" stopColor="#9c6b45" stopOpacity="0.45" /><stop offset="1" stopColor="#9c6b45" stopOpacity="0" /></radialGradient>
        <clipPath id="top"><path d={`M${pts([0, 0, 0], [LX, 0, 0], [LX, LY, 0], [0, LY, 0])}Z`} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={P(LX / 2, LY / 2)[0]} cy={P(LX, LY)[1] - 90} rx={820} ry={150} fill="url(#fs)" />
      <path d={`M${pts([0, LY, 0], [LX, LY, 0], [LX, LY, -78], [0, LY, -78])}Z`} fill="#6e432f" /><path d={`M${pts([LX, 0, 0], [LX, LY, 0], [LX, LY, -78], [LX, 0, -78])}Z`} fill="#52301f" />
      <path d={`M${pts([0, LY, -46], [LX, LY, -46], [LX, LY, -78], [0, LY, -78])}Z`} fill="#8d6a4c" /><path d={`M${pts([LX, 0, -46], [LX, LY, -46], [LX, LY, -78], [LX, 0, -78])}Z`} fill="#6b4d37" />
      <path d={`M${pts([0, 0, 0], [LX, 0, 0], [LX, LY, 0], [0, LY, 0])}Z`} fill="url(#soil)" />
      <g clipPath="url(#top)">
        {ROWS.map((y) => <path key={y} d={`M${pts([0, y - 44, 0], [LX, y - 44, 0], [LX, y + 44, 0], [0, y + 44, 0])}Z`} fill="#7a4b32" />)}
        {ROWS.map((y) => <path key={y} d={`M${pts([0, y - 44, 0], [LX, y - 44, 0], [LX, y - 34, 0], [0, y - 34, 0])}Z`} fill="#c99368" opacity={0.7} />)}
        {Array.from({length: 180}, (_, i) => { const u = ((((i * 37) % LX) + adv * 2 + LX * 9) % LX), y = (i * 83) % LY, [a, b] = P(u, y); return <ellipse key={i} cx={a} cy={b} rx={3 + (i % 4)} ry={2 + (i % 3)} fill={i % 2 ? '#5d3823' : '#d3a077'} opacity={0.7} />; })}
        <path d={`M${pts([260, 100, 0], [640, 100, 0], [640, 460, 0], [260, 460, 0])}Z`} fill="#3f2415" opacity={0.28} />
      </g>
      {/* tanaman + rumpai di bawah robot, ikut kedalaman */}
      {ROWS.slice(0, 4).map((y, ri) => (
        <g key={y}>
          {Array.from({length: N}, (_, i) => i).map((i) => ({i, ...item(i)})).sort((a, b) => a.u - b.u).map(({i, u, s}) => <Lettuce key={i} x={u} y={y} s={s * 0.95} t={t} ph={i * 0.17} red={ri % 2 === 1} />)}
          {WEEDS.map((w, i) => {
            if (w.row !== y + 70) return null;
            const {u, s} = item(i + 0.5), d = Math.max(0, Math.min(1, (RX - u) / 30)), k = s * (1 - d) , [a, b] = P(u, w.row + w.off);
            return <g key={i}>{d > 0 && d <= 1 && s > 0.4 && <ellipse cx={a} cy={b} rx={15 * s} ry={7 * s} fill="#2b1810" opacity={0.6} />}<g transform={`translate(${a} ${b}) scale(${k * 0.95})`}>{[-62, -36, -10, 14, 40, 66].map((q, n) => <path key={q} transform={`rotate(${q})`} d={`M-4 0Q-3 -22 ${n % 2 ? 4 : -4} -42Q5 -20 4 0Z`} fill={n % 2 ? '#c5b13a' : '#9c9a2f'} />)}</g></g>;
          })}
          {y === 210 && <Wheel x={300} y={150} t={t} />}{y === 210 && <Wheel x={600} y={150} t={t} />}
        </g>
      ))}
      {/* badan robot */}
      <g transform={`translate(0 ${wave(t, 6) * 1.6})`}>
        {[[300, 140], [600, 140], [300, 430], [600, 430]].map(([x, y]) => <Box key={`${x}${y}`} x={x - 9} y={y} z={60} w={18} d={18} h={92} c={['#e9e4d8', '#c9c1b2', '#a89f90']} />)}
        <Box x={262} y={128} z={146} w={376} d={334} h={26} c={['#41505f', '#2f3a47', '#222b35']} />
        <Box x={282} y={150} z={172} w={336} d={290} h={66} c={['#fffdf6', '#e8e0d0', '#cbbfaa']} />
        <path d={`M${pts([300, 168, 239], [540, 168, 239], [540, 422, 239], [300, 422, 239])}Z`} fill="#1f4d7a" />
        {[1, 2, 3].map((k) => <path key={k} d={`M${pts([300 + k * 60, 168, 239], [300 + k * 60, 422, 239])}M${pts([300, 168 + k * 63.5, 239], [540, 168 + k * 63.5, 239])}`} stroke="#7fc0e8" strokeWidth={2.4} />)}
        <path d={`M${pts([300, 168, 239], [380, 168, 239], [300, 300, 239])}Z`} fill="#fff" opacity={0.18} />
        <path d={`M${pts([282, 440, 190], [618, 440, 190], [618, 440, 202], [282, 440, 202])}Z`} fill="#ff7a40" />
        {[140, 280, 420].map((y) => <Box key={y} x={640} y={y - 12} z={142} w={34} d={24} h={24} c={['#ff8a4c', '#e06a34', '#b94f22']} />)}
        <path d={`M${pts([618, 190, 188], [618, 400, 188], [618, 400, 220], [618, 190, 220])}Z`} fill="#26323d" />
        {[230, 360].map((y, i) => { const [a, b] = P(618, y, 204); return <ellipse key={y} cx={a} cy={b} rx={9} ry={12} fill="#7dffd8" opacity={0.65 + 0.35 * wave(t, 4, i * 0.1)} />; })}
        {(() => { const [a, b] = P(580, 300, 238); return <g><path d={`M${a} ${b}V${b - 78}`} stroke="#8b949c" strokeWidth={7} /><ellipse cx={a} cy={b - 80} rx={24} ry={11} fill="#ff7a40" /><path d={`M${a - 24} ${b - 80}V${b - 98}A24 11 0 0 1 ${a + 24} ${b - 98}V${b - 80}A24 11 0 0 1 ${a - 24} ${b - 80}Z`} fill="#26323d" /><ellipse cx={a} cy={b - 98} rx={24} ry={11} fill="#51606e" /><circle cx={a + Math.sin(TAU * t * 8) * 18} cy={b - 88 + 5} r={4.5} fill="#7dffd8" opacity={0.5 + 0.5 * wave(t, 8, 0.25)} /></g>; })()}
      </g>
      <Wheel x={300} y={470} t={t} /><Wheel x={600} y={470} t={t} />
      {/* laser */}
      {[140, 280, 420].map((row, n) => {
        const o = WEEDS.reduce((m, w, i) => { if (w.row !== row) return m; const {u} = item(i + 0.5); return Math.max(m, Math.exp(-(((u - RX + 12) / 20) ** 2))); }, 0), A = P(RX - 10, row), B = P(668, row, 150);
        return o > 0.03 && <g key={n} opacity={o}><path d={`M${B}L${A}`} stroke="#ff3d6e" strokeWidth={11} opacity={0.35} strokeLinecap="round" /><path d={`M${B}L${A}`} stroke="#fff" strokeWidth={3.5} /><circle cx={A[0]} cy={A[1]} r={48} fill="url(#hit)" /></g>;
      })}
    </svg>
  );
};
