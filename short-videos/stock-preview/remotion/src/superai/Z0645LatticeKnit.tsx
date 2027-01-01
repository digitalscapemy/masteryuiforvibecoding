import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** struktur metamaterial terkait mengembang dan mengecut | auksetik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Vg: React.FC<{c?: string; o?: number}> = ({c = '#000000', o = 0.45}) => <><defs><radialGradient id="vgn" cx={0.5} cy={0.5} r={0.75}><stop offset={0.55} stopColor={c} stopOpacity={0} /><stop offset={1} stopColor={c} /></radialGradient></defs><rect width={W} height={H} fill="url(#vgn)" opacity={o} /></>;

const S0: React.FC = () => {
  const t = useT();
const th = 0.52 + 0.5 * wave(t, 1), L = 62, Hh = 168, ho = L * Math.cos(th) * 2, vo = Hh - 2 * L * Math.sin(th) * 1, nx = Math.ceil(2200 / ho) + 3, ny = 8, C = ['#ff8a2b', '#ffb259', '#ff6a3d'];
const cells: React.ReactNode[] = []; for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) { if ((i + j) % 2) continue; const x = 960 + i * ho / 2, y = 540 + j * (vo + Hh - vo) * 0 + j * (Hh - L * Math.sin(th)), h = Hh / 2; if (x < -120 || x > W + 120 || y < -200 || y > H + 200) continue; const w = ho / 2, s = L * Math.sin(th), d = Math.hypot(x - 960, y - 540), g = 0.5 + 0.5 * Math.cos(d / 170 - TAU * t * 2);
  cells.push(<g key={`${i},${j}`}><path d={`M${x - w} ${y - h}L${x} ${y - h + s}L${x + w} ${y - h}V${y + h}L${x} ${y + h - s}L${x - w} ${y + h}Z`} fill={cm('#122347', '#25478a', g)} stroke={C[mod(i + j * 2, 3)]} strokeWidth={13} strokeLinejoin="round" /><circle cx={x} cy={y - h + s} r={12} fill="#fff0d9" /><circle cx={x - w} cy={y - h} r={12} fill="#fff0d9" /><circle cx={x} cy={y} r={7 + 11 * g} fill="#7fd3ff" opacity={0.35 + 0.6 * g} /></g>); }
return <><rect width={W} height={H} fill="#0c1833" />{cells}<Vg c="#060d20" o={0.55} /></>;
};

export const Z0645LatticeKnit: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
