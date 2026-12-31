import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik voxel: tulang sedang dibina daripada bata kalsium, kren mengangkat bata lapis demi lapis, kemudian ia dibongkar semula. */
const C = Math.cos(Math.PI / 6), S = 0.5, U = 44;
const P = (x: number, y: number, z: number): [number, number] => [(x - y) * C * U, ((x + y) * S - z) * U];
type V = [number, number, number];
// tulang mendatar sepanjang paksi x (z = tinggi)
const VOX: V[] = [];
for (let x = 0; x < 15; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 4; z++) {
  const end = x < 3 || x > 11, X = x < 7 ? x : 14 - x;
  const knob = end && (Math.hypot(X - 1.1, (y < 3 ? y - 1.1 : y - 4.9), (z - 1.5) * 0.9) < 1.95);
  const shaft = X >= 2 && Math.hypot(y - 3, (z - 1.5) * 1.0) < 1.7;
  if (knob || shaft) VOX.push([x, y, z]);
}
VOX.sort((a, b) => a[2] - b[2] || a[0] + a[1] - (b[0] + b[1]));
const N = VOX.length, sm = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k);};
const Cube: React.FC<{p: [number, number]; s?: number; o?: number; k: number}> = ({p, s = 1, k}) => {
  const a = U * C, b = U * S, c = k % 7 === 3 ? ['#ffe07a', '#f0b63a', '#d1901f'] : ['#ffffff', '#dbe7f2', '#b3c7db'];
  return <g transform={`translate(${p[0]} ${p[1]}) scale(${s})`} strokeLinejoin="round"><path d={`M0 ${-U}L${a} ${-U + b}L0 ${-U + 2 * b}L${-a} ${-U + b}Z`} fill={c[0]} /><path d={`M${-a} ${-U + b}L0 ${-U + 2 * b}V${2 * b}L${-a} ${b}Z`} fill={c[1]} /><path d={`M${a} ${-U + b}L0 ${-U + 2 * b}V${2 * b}L${a} ${b}Z`} fill={c[2]} /><path d={`M${-a} ${-U + b}L0 ${-U + 2 * b}L${a} ${-U + b}M0 ${-U + 2 * b}V${2 * b}`} stroke="#8fa9c2" strokeWidth={1.6} fill="none" opacity={0.6} /><ellipse cy={-U + b} rx={13} ry={7} fill="#fff" opacity={0.6} /></g>;
};
export const D235CalciumCrane: React.FC = () => {
  const t = useT(), c = (t + 0.55) % 1, n = N * (c < 0.8 ? sm(c / 0.78) : 1 - sm((c - 0.84) / 0.15));
  const cur = [0, 0, 0]; let tw = 0;
  VOX.forEach((v, i) => {const w = Math.exp(-(((i - n) / 7) ** 2)) + 1e-9; tw += w; v.forEach((q, k) => {cur[k] += q * w;});});
  const hook = P(cur[0] / tw, cur[1] / tw, cur[2] / tw + 6.6);
  const ang = wave(t, 1) * 3;
  // turutan lukis: jauh dahulu
  const order = VOX.map((v, i) => ({v, i})).filter((o) => o.i < n + 1).sort((a, b) => a.v[0] + a.v[1] + a.v[2] * 0.001 - (b.v[0] + b.v[1] + b.v[2] * 0.001) || a.v[2] - b.v[2]);
  const mast: [number, number] = [P(-3, 9, 0)[0], P(-3, 9, 0)[1]];
  const topY = mast[1] - 830, hx = hook[0];
  return (
    <AbsoluteFill style={{background: '#8fd3f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6cc3ef" /><stop offset="1" stopColor="#d3f0fb" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[220, 170, 1], [1650, 150, 1.2], [1420, 320, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} d="M-130 30C-150 -4 -104 -26 -80 -14C-66 -54 -4 -56 10 -20C40 -44 92 -24 88 6C118 4 130 30 112 30Z" fill="#fff" opacity={0.85} />)}
        <g transform="translate(900 600) scale(0.8)">
          {/* tapak */}
          {(() => {const q = (x: number, y: number, z: number) => P(x, y, z).join(' '); return <g><path d={`M${q(-5, 12, 0)}L${q(20, 12, 0)}L${q(20, 12, -1)}L${q(-5, 12, -1)}Z`} fill="#5fae8c" /><path d={`M${q(20, -4, 0)}L${q(20, 12, 0)}L${q(20, 12, -1)}L${q(20, -4, -1)}Z`} fill="#43896d" /><path d={`M${q(-5, -4, 0)}L${q(20, -4, 0)}L${q(20, 12, 0)}L${q(-5, 12, 0)}Z`} fill="#8fd6ac" /><path d={`M${q(-1.4, -1, 0)}L${q(16.4, -1, 0)}L${q(16.4, 8.4, 0)}L${q(-1.4, 8.4, 0)}Z`} fill="#f2dfb1" /><path d={`M${q(-1.4, -1, 0)}L${q(16.4, -1, 0)}L${q(16.4, 8.4, 0)}L${q(-1.4, 8.4, 0)}Z`} fill="none" stroke="#e08a2e" strokeWidth={8} strokeDasharray="30 22" />
            {Array.from({length: 13}, (_, i) => <path key={i} d={`M${q(i + 1, 0, 0)}L${q(i + 1, 7.4, 0)}`} stroke="#d3ba82" strokeWidth={2} />)}</g>;})()}
          {order.map(({v, i}) => {const k = sm(n - i), z = v[2] + (1 - k) * 4.6; return k > 0.001 ? <Cube key={i} p={P(v[0], v[1], z)} k={i} /> : null;})}
          {/* longgokan bata */}
          {[[17.4, 1, 0], [18.4, 1, 0], [17.4, 2, 0], [18.4, 2, 0], [17.4, 1, 1], [18.2, 1.8, 1]].map((v, i) => <Cube key={i} p={P(v[0], v[1], v[2])} k={i + 1} />)}
          {/* kren */}
          <g strokeLinecap="round">
            <path d={`M${mast[0] - 24} ${mast[1]}V${topY}M${mast[0] + 24} ${mast[1]}V${topY}`} stroke="#ff9a2e" strokeWidth={13} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${mast[0] + (i % 2 ? 24 : -24)} ${mast[1] - i * 58}L${mast[0] + (i % 2 ? -24 : 24)} ${mast[1] - (i + 1) * 58}`} stroke="#e07c14" strokeWidth={8} />)}
            <path d={`M${mast[0] - 200} ${topY}H1130M${mast[0]} ${topY - 60}H1100`} stroke="#ff9a2e" strokeWidth={13} /><path d={`M${mast[0]} ${topY - 60}L${mast[0] - 200} ${topY}M1100 ${topY - 60}L1130 ${topY}`} stroke="#ff9a2e" strokeWidth={11} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${mast[0] + i * 56} ${topY - (i % 2) * 60}L${mast[0] + (i + 1) * 56} ${topY - ((i + 1) % 2) * 60}`} stroke="#e07c14" strokeWidth={6} />)}
            <rect x={mast[0] - 230} y={topY - 16} width={86} height={70} rx={8} fill="#5b6f82" /><rect x={mast[0] - 42} y={topY - 4} width={84} height={76} rx={10} fill="#ffd257" /><rect x={mast[0] - 4} y={topY + 8} width={38} height={34} rx={5} fill="#7fd0ef" />
            <rect x={hx - 34} y={topY - 4} width={68} height={24} rx={8} fill="#44566a" /><path d={`M${hx - 14} ${topY + 18}V${hook[1] - 60}M${hx + 14} ${topY + 18}V${hook[1] - 60}`} stroke="#44566a" strokeWidth={4} />
            <g transform={`translate(${hx} ${hook[1] - 60}) rotate(${ang})`}><rect x={-22} y={-8} width={44} height={30} rx={8} fill="#44566a" /><path d="M0 22V34M0 34L-34 62M0 34L34 62" stroke="#44566a" strokeWidth={5} /><Cube p={[0, 100]} k={3} /></g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
