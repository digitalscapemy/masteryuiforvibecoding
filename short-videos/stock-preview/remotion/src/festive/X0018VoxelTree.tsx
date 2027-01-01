import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 640, CY = 800, U = 30;
const I = (x: number, y: number, z: number) => [CX + (x - y) * U * 0.866, CY + (x + y) * U * 0.5 - z * U];
type Vx = {x: number; y: number; z: number; c: string; q: number};
const COLS = (() => { const m = new Map<string, Vx>(), r = mulberry32(12), put = (x: number, y: number, z: number, c: string) => m.set(`${x},${y},${z}`, {x, y, z, c, q: r()});
  for (let z = 1; z < 3; z++) for (let x = -1; x < 1; x++) for (let y = -1; y < 1; y++) put(x, y, z, '#8a5a3a');
  const R = [6.6, 5.9, 4.9, 5.3, 4.5, 3.6, 4.1, 3.3, 2.5, 2.9, 2.1, 1.4, 1.6, 0.9];
  R.forEach((rad, k) => { const z = 3 + k; for (let x = -7; x < 7; x++) for (let y = -7; y < 7; y++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > rad) continue; const edge = d > rad - 1.15, h = r(); put(x, y, z, edge && (k === 2 || k === 5 || k === 8 || k === 11) && h > 0.15 ? '#f7fcff' : edge && h > 0.9 ? ['#ff5f5a', '#ffd34f', '#5ab8ff', '#ff8fd0'][Math.floor(r() * 4)] : ['#2fa866', '#279a5c', '#38b871'][Math.floor(r() * 3)]); } });
  ([[-1, -1, 17], [0, -1, 17], [-1, 0, 17], [0, 0, 17], [-1, -1, 18], [0, 0, 18], [0, -1, 18], [-1, 0, 18]]).forEach(([x, y, z]) => put(x, y, z, '#ffd94a'));
  return [...m.values()].filter((v) => !(m.has(`${v.x + 1},${v.y},${v.z}`) && m.has(`${v.x},${v.y + 1},${v.z}`) && m.has(`${v.x},${v.y},${v.z + 1}`))).sort((a, b) => a.z - b.z || a.x + a.y - b.x - b.y); })();
const Cube: React.FC<{x: number; y: number; z: number; c: string; s?: number}> = ({x, y, z, c, s = 1}) => { const e = s / 2, a = x + 0.5, b = y + 0.5, f = (i: number, j: number, k: number) => I(a + i * e, b + j * e, z + k * s); return <g><path d={poly([f(-1, -1, 1), f(1, -1, 1), f(1, 1, 1), f(-1, 1, 1)])} fill={mix(c, '#ffffff', 0.28)} /><path d={poly([f(-1, 1, 1), f(1, 1, 1), f(1, 1, 0), f(-1, 1, 0)])} fill={c} /><path d={poly([f(1, -1, 1), f(1, 1, 1), f(1, 1, 0), f(1, -1, 0)])} fill={mix(c, '#12305c', 0.34)} /></g>; };
const ISL = (() => { const o: Vx[] = []; const r = mulberry32(2); for (let z = -4; z <= 0; z++) for (let x = -9; x < 9; x++) for (let y = -9; y < 9; y++) { const d = Math.hypot(x + 0.5, y + 0.5), R = [3, 5, 7, 8.6, 9.2][z + 4] + Math.sin(x * 2.1 + y) * 0.5; if (d < R && d > (z === 0 ? 0 : R - 1.8)) o.push({x, y, z, c: z === 0 ? '#eef8ff' : z === -1 ? '#cfe3f2' : ['#9a7358', '#87624a'][Math.floor(r() * 2)], q: 0}); } return o.filter((v) => v.z === 0 || v.x + v.y > -2); })();
export const X0018VoxelTree: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.6), fl = 9 * wave(t, 1);
  return (
    <Svg bg="#9fdcf7">
      <defs><LG id="b" c={['#57b7ee', '#a5e0f8 .6', '#e6f8fd']} /><RG id="s" c={['#2f7fb8 0 .4', '#2f7fb8 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1600} cy={190} r={260} fill="#fff" opacity={0.16} /><circle cx={1600} cy={190} r={120} fill="#fff7cf" />
      {[[0.1, 260, 1], [0.55, 480, 1.3], [0.8, 830, 0.9], [0.35, 920, 1.5]].map(([p, y, s], i) => <g key={i} transform={`translate(${mod(p + t) * (W + 700) - 350} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><rect x={-110} y={0} width={220} height={34} /><rect x={-60} y={-30} width={130} height={34} /><rect x={-10} y={-56} width={60} height={30} /><rect x={-110} y={24} width={220} height={12} fill="#cfeaf8" /></g>)}
      <g transform={`translate(0 ${fl})`}>
        {ISL.map((v, i) => <Cube key={i} {...v} />)}<ellipse cx={CX} cy={CY - 6} rx={200} ry={100} fill="url(#s)" opacity={ss(0.1, 0.4, u) - ss(0.8, 0.95, u)} />
        {COLS.map((v, i) => { const d = v.z * 0.0175 + v.q * 0.06, a = ss(d, d + 0.07, u), e = ss(0.74 + (18 - v.z) * 0.008 + v.q * 0.03, 0.8 + (18 - v.z) * 0.008 + v.q * 0.03, u), k = a - e; if (k < 0.02) return null; const wv = u > 0.48 && u < 0.72 ? 0.35 * Math.max(0, Math.sin(Math.PI * cl((u - 0.48 - v.z * 0.008) / 0.06))) : 0; return <Cube key={i} x={v.x} y={v.y} z={v.z + (1 - a) * 9 + e * 7 + wv} c={v.c} s={Math.min(1, k * 1.15)} />; })}
      </g>
      <Snow t={t} n={60} s={3} r={[3, 6]} />
    </Svg>
  );
};
