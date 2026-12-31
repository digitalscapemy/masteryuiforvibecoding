import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Terowong wireframe gudang kosong: kamera maju melalui rak tanpa stok, hanya beberapa kotak kuning tertinggal. */
const F = 760, CX = 960, HY = 560, BAY = 2, REP = 6, SH = [1.5, 0.35, -0.8, -1.95];
const P = (x: number, y: number, z: number): [number, number] => [CX + (x * F) / z, HY + (y * F) / z];
const l = (a: [number, number], b: [number, number]) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
const p = (v: [number, number][]) => 'M' + v.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const LEFT = new Set(['0_1_0', '2_0_1', '3_2_0', '5_1_1']);
export const W316WarehouseAisle: React.FC = () => {
  const t = useT(), adv = t * BAY * REP, NZ = 0.62;
  const bays = Array.from({length: 22}, (_, i) => i + Math.floor(adv / BAY)).map((k) => ({k, z: k * BAY - adv + 0.0001})).reverse();
  return (
    <AbsoluteFill style={{background: '#04140f'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b316" cx=".5" cy=".52" r=".6"><stop offset="0" stopColor="#1d6b4e" /><stop offset=".25" stopColor="#0d3b2c" /><stop offset="1" stopColor="#030d0a" /></radialGradient><radialGradient id="g316"><stop offset="0" stopColor="#fff6c0" stopOpacity=".95" /><stop offset=".3" stopColor="#ffe36b" stopOpacity=".5" /><stop offset="1" stopColor="#ffd23a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b316)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={l(P(-1.6 + i * 0.4, 1.5, NZ), P(-1.6 + i * 0.4, 1.5, 44))} stroke="#2f9b71" strokeWidth={2} opacity={0.35} />)}
      <path d={l(P(-1.15, 1.5, NZ), P(-1.15, 1.5, 44)) + l(P(1.15, 1.5, NZ), P(1.15, 1.5, 44))} stroke="#ffd23a" strokeWidth={4} opacity={0.8} />
      {bays.map(({k, z}) => {
        const z0 = Math.max(NZ, z), z1 = z + BAY; if (z1 <= NZ) return null;
        const o = Math.min(1, Math.max(0, (42 - z) / 30)) ** 1.6, w = Math.min(7, 1.1 + 9 / Math.max(1, z)), m = ((k % REP) + REP) % REP, near = z > NZ;
        return <g key={k} opacity={o} fill="none" stroke="#56e0a4" strokeWidth={w} strokeLinejoin="round">
          <path d={l(P(-1.6, 1.5, z1), P(1.6, 1.5, z1))} strokeWidth={w * 0.5} opacity={0.5} />
          {[-1, 1].map((s) => <g key={s}>
            {SH.map((y, j) => <g key={j}><path d={l(P(s * 1.6, y, z0), P(s * 1.6, y, z1)) + l(P(s * 3, y, z0), P(s * 3, y, z1))} stroke={j ? '#ffd23a' : '#56e0a4'} opacity={j ? 0.85 : 0.7} />{near && <path d={l(P(s * 1.6, y, z), P(s * 3, y, z))} strokeWidth={w * 0.6} opacity={0.55} />}</g>)}
            {near && <path d={l(P(s * 1.6, 1.5, z), P(s * 1.6, -2.6, z)) + l(P(s * 3, 1.5, z), P(s * 3, -2.6, z))} />}
            {near && <path d={l(P(s * 1.6, 1.5, z), P(s * 3, 0.35, z)) + l(P(s * 3, 0.35, z), P(s * 1.6, -0.8, z)) + l(P(s * 1.6, -0.8, z), P(s * 3, -1.95, z))} strokeWidth={w * 0.45} opacity={0.35} />}
            {[0, 1, 2].map((j) => { if (!LEFT.has(`${m}_${j}_${s > 0 ? 1 : 0}`) || z < NZ + 0.2) return null; const a = z + 0.45, b = z + 1.25, y = SH[j], h = 0.62, x0 = s * 1.68, x1 = s * 2.4; return <g key={j} stroke="#ffd23a" fill="#5c4708" fillOpacity={0.75}><path d={p([P(x0, y - h, a), P(x1, y - h, a), P(x1, y, a), P(x0, y, a)])} /><path d={p([P(x0, y - h, a), P(x0, y - h, b), P(x0, y, b), P(x0, y, a)])} fill="#8b6c10" /></g>; })}
          </g>)}
          {near && <g>{(() => { const [x, y] = P(0, -2.35, z + 1), q = F / (z + 1); return <g stroke="none"><ellipse cx={x} cy={y} rx={q * 1.1} ry={q * 0.5} fill="url(#g316)" opacity={0.6} /><path d={p([P(-0.5, -2.35, z + 0.8), P(0.5, -2.35, z + 0.8), P(0.5, -2.35, z + 1.2), P(-0.5, -2.35, z + 1.2)])} fill="#fff8cf" /><ellipse cx={x} cy={P(0, 1.5, z + 1)[1]} rx={q * 1.1} ry={q * 0.2} fill="url(#g316)" opacity={0.32} /></g>; })()}</g>}
        </g>;
      })}
      <circle cx={CX} cy={HY - 8} r={120} fill="#0a2c21" opacity={0.35} />
    </svg></AbsoluteFill>
  );
};
