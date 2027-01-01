import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, hold, rnd, arr, F, Shuttle, LINES, Svg, RG} from './bm';

const NX = 8, NY = 4, S = 150, OX = 110, OY = 240, q0 = rnd(21);
const EH = arr(NY + 1, () => arr(NX, () => (q0() > 0.5 ? 1 : -1))), EV = arr(NY, () => arr(NX + 1, () => (q0() > 0.5 ? 1 : -1)));
const edge = (x0: number, y0: number, x1: number, y1: number, k: number) => { if (!k) return `L${x1} ${y1}`; const dx = x1 - x0, dy = y1 - y0, nx = -dy * k, ny = dx * k, P = (a: number, b: number) => `${F(x0 + dx * a + nx * b)} ${F(y0 + dy * a + ny * b)}`; return `L${P(0.37, 0)}C${P(0.43, 0.06)} ${P(0.3, 0.2)} ${P(0.5, 0.22)}C${P(0.7, 0.2)} ${P(0.57, 0.06)} ${P(0.63, 0)}L${x1} ${y1}`; };
const PC = arr(NX * NY, (i) => { const x = i % NX, y = Math.floor(i / NX), a = x * S, b = y * S; const d = `M${a} ${b}` + edge(a, b, a + S, b, y ? EH[y][x] : 0) + edge(a + S, b, a + S, b + S, x < NX - 1 ? EV[y][x + 1] : 0) + edge(a + S, b + S, a, b + S, y < NY - 1 ? -EH[y + 1][x] : 0) + edge(a, b + S, a, b, x ? -EV[y][x] : 0) + 'Z'; return {d, x, y, cx: a + S / 2, cy: b + S / 2, dx: (q0() - 0.5) * 200 + (x - 3.5) * 50, dy: (q0() - 0.5) * 120 + (y - 1.5) * 70, r: (q0() - 0.5) * 70, o: q0()}; });
const kx = (NX * S - 40) / 13.4, ky = (NY * S - 40) / 6.1;
export const P0408CourtPuzzlePieces: React.FC = () => {
  const t = mod(useT() + 0.5);
  return (
    <AbsoluteFill><Svg bg="#12264d">
      <defs><RG id="g" s={[[0, '#2b4f96'], [1, '#0e1f42']]} r={0.75} />{PC.map((p, i) => <clipPath key={i} id={`c${i}`}><path d={p.d} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="url(#g)" />
      <path d={arr(40, (i) => `M${i * 50} 0V${H}`).join('') + arr(22, (i) => `M0 ${i * 50}H${W}`).join('')} stroke="#fff" opacity={0.045} strokeWidth={2} />
      {[...PC].sort((a, b) => b.o - a.o).map((p) => { const i = PC.indexOf(p), e = 1 - hold(t, 0.04 + p.o * 0.2, 0.2 + p.o * 0.2, 0.62 + p.o * 0.16, 0.8 + p.o * 0.18), f = `translate(${F(OX + p.dx * e)} ${F(OY + p.dy * e)}) rotate(${F(p.r * e)} ${p.cx} ${p.cy})`, k = 4 + e * 26; return (
        <g key={i}><g transform={`translate(${k * 0.6} ${k}) ${f}`}><path d={p.d} fill="#050d20" opacity={0.42 - e * 0.14} /></g>
          <g transform={f}><path d={p.d} fill={(p.x + p.y) % 2 ? '#2f7fd6' : '#2a75c9'} /><g clipPath={`url(#c${i})`}>{LINES.map((l, j) => <rect key={j} x={20 + (l[0] + 6.7) * kx - 3} y={20 + (l[1] + 3.05) * ky - 3} width={(l[2] - l[0]) * kx + 6} height={(l[3] - l[1]) * ky + 6} fill="#fff" />)}<path d={`M${NX * S / 2} 0V${NY * S}`} stroke="#ffc93d" strokeWidth={9} strokeDasharray="14 8" /></g><path d={p.d} fill="none" stroke="#bfe0ff" strokeWidth={2.5} opacity={0.55} /></g></g>); })}
      <g><ellipse cx={1660} cy={826} rx={130} ry={20} fill="#050d20" opacity={0.4} /><Shuttle x={1640} y={640 + 16 * wave(t, 1)} s={3.3} rot={78} tilt={0.35} spin={TAU * t} pal={{band: '#ffc93d'}} /></g>
    </Svg></AbsoluteFill>
  );
};
