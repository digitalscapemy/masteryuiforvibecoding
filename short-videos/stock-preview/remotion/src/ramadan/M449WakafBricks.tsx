import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Voxel: bongkah mainan jatuh satu demi satu membina masjid kecil, kemudian terangkat semula. */
const U = 38, C = 0.866, S = 0.5, OX = 960, OY = 580;
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
type B = {x: number; y: number; z: number; c: number; o: number};
const PAL = [['#fff6e6', '#ecd9bd', '#d3b993'], ['#5cc2b4', '#3f9f94', '#2c7d76'], ['#ffc94f', '#e8a52c', '#c27f17'], ['#f07f6a', '#d45c4c', '#ad4038'], ['#8fd07a', '#6db25a', '#4f9142'], ['#5a6fd0', '#4354ad', '#31408a']];
const BK: B[] = (() => {
  const o: B[] = [], put = (x: number, y: number, z: number, c: number) => o.push({x, y, z, c, o: 0});
  for (let z = 0; z < 5; z++) for (let x = -4; x <= 4; x++) for (let y = -3; y <= 3; y++) {
    const edge = Math.abs(x) === 4 || Math.abs(y) === 3; if (!edge && z < 4) continue; if (x < 0 && y < 3 && z < 4 && !(x === 4) && !(y === 3) && !(x === -4 && false)) { if (y === -3 || x === -4) continue; } // belakang tak nampak
    if (y === 3 && Math.abs(x) <= 1 && z < 3 && !(Math.abs(x) === 1 && z === 2)) { if (x === 0 || z < 2) continue; }
    const win = (y === 3 && Math.abs(x) === 3 && (z === 1 || z === 2)) || (x === 4 && Math.abs(y) % 2 === 0 && (z === 1 || z === 2)); if (z === 4 && !edge && !(Math.abs(x) <= 3)) continue; put(x, y, z, z === 4 && edge ? 1 : win ? 5 : 0);
  }
  for (let x = -4; x <= 4; x += 2) put(x, 3, 5, 1); for (let y = -3; y <= 1; y += 2) put(4, y, 5, 1);
  // kubah
  [[2.6, 5], [2.5, 6], [2.0, 7], [1.2, 8]].forEach(([r, z]) => { for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (Math.hypot(x, y) <= r && (x + y > -2 || Math.hypot(x, y) > r - 1)) put(x, y, z, 2); }); put(0, 0, 9, 2); put(0, 0, 10, 3);
  // menara
  [[6, 4], [-6, 4]].forEach(([mx, my]) => { for (let z = 0; z < 10; z++) put(mx, my, z, z === 7 ? 1 : z % 4 === 2 ? 3 : 0); [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([a, b]) => put(mx + a, my + b, 7, 1)); put(mx, my, 10, 2); put(mx, my, 11, 2); });
  const s = o.sort((a, b) => a.z - b.z || (a.x + a.y) - (b.x + b.y)); s.forEach((b, i) => { b.o = i / s.length; }); return s;
})();
const TREES = [[-8, 0], [8, -2], [-7, 7], [7, 7]];
export const M449WakafBricks: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const P = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * U * C, OY + (x + y) * U * S - z * U * 0.98];
  const face = (p: [number, number][]) => 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const box = (x: number, y: number, z: number, c: string[], k: React.Key, op = 1, h = 1, st = true) => { const a = 0.5, q = (u: number, v: number, w: number) => P(x + u, y + v, z + w), [tx, ty] = P(x, y, z + h); return <g key={k} opacity={op} strokeLinejoin="round"><path d={face([q(-a, a, 0), q(a, a, 0), q(a, a, h), q(-a, a, h)])} fill={c[1]} stroke={c[1]} strokeWidth={1.2} /><path d={face([q(a, -a, 0), q(a, a, 0), q(a, a, h), q(a, -a, h)])} fill={c[2]} stroke={c[2]} strokeWidth={1.2} /><path d={face([q(-a, -a, h), q(a, -a, h), q(a, a, h), q(-a, a, h)])} fill={c[0]} stroke={c[0]} strokeWidth={1.2} />{st && <g><ellipse cx={tx} cy={ty - 1} rx={12.5} ry={7.2} fill={c[2]} opacity={0.55} /><ellipse cx={tx} cy={ty - 5} rx={12.5} ry={7.2} fill={c[0]} stroke={c[1]} strokeWidth={1.6} /></g>}<path d={face([q(-a, a, 0), q(a, a, 0), q(a, a, h), q(-a, a, h)])} fill="none" stroke="#5a3a20" strokeWidth={1.2} opacity={0.22} /></g>; };
  const items = BK.map((b, i) => { const a = 0.03 + b.o * 0.36, d = ss((t - a) / 0.055), e = 0.62 + (1 - b.o) * 0.27, u = ss((t - e) / 0.055), v = d * (1 - u); if (v <= 0.001) return null; const q = (t - a - 0.055) / 0.04, bn = q > 0 && q < 1 ? 0.14 * Math.sin(q * Math.PI) * (1 - q) : 0; return {b, i, z: b.z + (1 - v) * 9 + bn, v}; }).filter((q): q is NonNullable<typeof q> => !!q);
  const drw = items.sort((p, q) => p.b.x + p.b.y + p.b.z * 0.001 - (q.b.x + q.b.y + q.b.z * 0.001) || p.z - q.z);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe9ff" /><stop offset="1" stopColor="#ffe9f0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* awan bongkah */}
        {[[260, 230, 0], [1600, 180, 0.4], [1720, 560, 0.7], [170, 660, 0.2]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, p)} ${y + 8 * wave(t, 1, p + 0.25)})`}>{[[-70, 14, 46], [-24, -12, 60], [36, 0, 54], [84, 18, 38]].map(([a, b, s], k) => <g key={k}><rect x={a - s} y={b - s * 0.6} width={s * 2} height={s * 1.2} rx={18} fill="#fff" /></g>)}<rect x={-110} y={26} width={230} height={20} rx={10} fill="#dff1fb" /></g>)}
        <ellipse cx={OX} cy={OY + 290} rx={800} ry={190} fill="#7fa8c9" opacity={0.25} />
        {/* tapak */}
        {(() => { const q = (x: number, y: number, z: number) => P(x, y, z), a = 9.6; return <g><path d={face([q(-a, a, -0.7), q(a, a, -0.7), q(a, a, 0), q(-a, a, 0)])} fill="#5fa84e" /><path d={face([q(a, -a, -0.7), q(a, a, -0.7), q(a, a, 0), q(a, -a, 0)])} fill="#4a8a40" /><path d={face([q(-a, -a, 0), q(a, -a, 0), q(a, a, 0), q(-a, a, 0)])} fill="#93d67e" /></g>; })()}
        {Array.from({length: 19}, (_, i) => Array.from({length: 19}, (_, j) => { const x = i - 9, y = j - 9, [a, b] = P(x, y, 0), path = Math.abs(x) <= 1 && y > 3; return <g key={`${i}_${j}`}>{path && <path d={face([P(x - 0.5, y - 0.5, 0), P(x + 0.5, y - 0.5, 0), P(x + 0.5, y + 0.5, 0), P(x - 0.5, y + 0.5, 0)])} fill="#f3dcb4" />}<ellipse cx={a} cy={b - 3} rx={12} ry={6.8} fill={path ? '#fbeccd' : '#a6e291'} stroke={path ? '#d9b984' : '#74bd60'} strokeWidth={1.4} /></g>; }))}
        {/* bayang tapak bangunan */}
        <path d={face([P(-4.5, -3.5, 0), P(4.9, -3.5, 0), P(4.9, 3.9, 0), P(-4.5, 3.9, 0)])} fill="#3f7a3a" opacity={0.16} />
        {TREES.filter(([x, y]) => x + y < 0).map(([x, y], i) => <g key={i}>{box(x, y, 0, ['#b97a4a', '#96592f', '#74421f'], 'a', 1, 1, false)}{[1, 2, 3].map((z) => box(x, y, z, PAL[4], z))}</g>)}
        {drw.map((q) => box(q.b.x, q.b.y, q.z, PAL[q.b.c], q.i, Math.min(1, q.v * 5)))}
        {TREES.filter(([x, y]) => x + y >= 0).map(([x, y], i) => <g key={i}>{box(x, y, 0, ['#b97a4a', '#96592f', '#74421f'], 'a', 1, 1, false)}{[1, 2, 3].map((z) => box(x, y, z, PAL[4], z))}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
