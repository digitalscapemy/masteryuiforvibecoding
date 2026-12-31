import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Persimpangan isometrik: kereta lalu ikut giliran, kemudian semua lampu isyarat berkelip tak keruan dan trafik berhenti. */
const S = 60, OX = 960, OY = -60;
const xy = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
const p = (x: number, y: number, z = 0) => xy(x, y, z).map((v) => v.toFixed(1)).join(' ');
const F = (...q: [number, number, number?][]) => 'M' + q.map((v) => p(v[0], v[1], v[2] ?? 0)).join('L') + 'Z';
type C3 = [string, string, string];
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: C3}> = ({x, y, z = 0, w, d, h, c}) => <g><path d={F([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={F([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={F([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const P0 = 8.4, P1 = 11.6; // jalan utama 8.4..11.6 pada kedua-dua paksi
const CC: C3[] = [['#ff7a6b', '#d84f43', '#ad362d'], ['#ffd65c', '#e0ac28', '#b3830f'], ['#6cc6ff', '#3a97d6', '#2572a8'], ['#ffffff', '#cfd6e0', '#a5afbd'], ['#8be08a', '#55b359', '#388a3f'], ['#c79bff', '#9a68dc', '#7446b0']];
const DK: C3 = ['#3a4150', '#282e3a', '#1c212b'], GL: C3 = ['#dff2ff', '#7fb8dc', '#5a93b8'];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Car: React.FC<{x: number; y: number; ax: 'x' | 'y'; c: C3; br: boolean; t: number}> = ({x, y, ax, c, br}) => { const L = 1.7, B = 0.82, w = ax === 'x' ? L : B, d = ax === 'x' ? B : L, x0 = x - w / 2, y0 = y - d / 2; return <g><path d={F([x0 - 0.05, y0 + 0.12], [x0 + w + 0.15, y0 + 0.12], [x0 + w + 0.15, y0 + d + 0.2], [x0 - 0.05, y0 + d + 0.2])} fill="#232936" opacity={0.35} /><Box x={x0} y={y0} z={0.14} w={w} d={d} h={0.36} c={c} />{ax === 'x' ? <Box x={x0 + 0.42} y={y0 + 0.08} z={0.5} w={0.86} d={d - 0.16} h={0.32} c={GL} /> : <Box x={x0 + 0.08} y={y0 + 0.42} z={0.5} w={w - 0.16} d={0.86} h={0.32} c={GL} />}{ax === 'x' ? <path d={F([x0 + 0.46, y0 + 0.12, 0.83], [x0 + 1.24, y0 + 0.12, 0.83], [x0 + 1.24, y0 + d - 0.12, 0.83], [x0 + 0.46, y0 + d - 0.12, 0.83])} fill={c[0]} /> : <path d={F([x0 + 0.12, y0 + 0.46, 0.83], [x0 + w - 0.12, y0 + 0.46, 0.83], [x0 + w - 0.12, y0 + 1.24, 0.83], [x0 + 0.12, y0 + 1.24, 0.83])} fill={c[0]} />}
  {(ax === 'x' ? [0.18, 1.5] : [0.18, 1.5]).map((q) => { const [a, b] = ax === 'x' ? xy(x0 + q, y0 + d, 0.16) : xy(x0 + w, y0 + q, 0.16); return <ellipse key={q} cx={a} cy={b} rx={9} ry={11} fill="#1c212b" />; })}{br && (() => { const q = ax === 'x' ? [xy(x0 + w, y0 + 0.15, 0.36), xy(x0 + w, y0 + d - 0.15, 0.36)] : [xy(x0 + 0.15, y0 + d, 0.36), xy(x0 + w - 0.15, y0 + d, 0.36)]; return q.map((v, i) => <circle key={i} cx={v[0]} cy={v[1]} r={6} fill="#fff4b8" />); })()}</g>; };
const Tree: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => { const [a, b] = xy(x, y); return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse cx={8} cy={3} rx={32} ry={14} fill="#232936" opacity={0.25} /><path d="M-4 0V-34H4V0Z" fill="#8a5f42" /><circle cx={1.5 * wave(t, 2, x * 0.1)} cy={-56} r={29} fill="#4aa862" /><circle cx={-8 + 1.5 * wave(t, 2, x * 0.1)} cy={-64} r={17} fill="#77cc84" /></g>; };

export const Y372JunctionChaos: React.FC = () => {
  const t = useT(), bad = ss(0.4, 0.43, t) * (1 - ss(0.78, 0.82, t)) > 0.5;
  // jarak: aliran A (paksi x) dan B (paksi y) dengan berhenti semasa kacau
  const GAPX = 24, dA = ((ss(0, 0.2, t) * 0.35 + ss(0.84, 1, t) * 0.65)) * GAPX, dB = ss(0.2, 0.42, t) * GAPX;
  const cars: {x: number; y: number; ax: 'x' | 'y'; c: C3; br: boolean}[] = [];
  const wrap = (v: number) => ((v % GAPX) + GAPX) % GAPX - 2;
  [[4.2, 0], [6.5, 1], [15.6, 2], [18.8, 3]].forEach(([o, k]) => cars.push({x: wrap(o + 2 + dA), y: 10.85, ax: 'x', c: CC[k], br: true}));
  [[4.9, 4], [14.2, 5], [17, 1]].forEach(([o, k]) => cars.push({x: wrap(o + 2 - dA), y: 9.2, ax: 'x', c: CC[k], br: false}));
  [[4.6, 3], [6.9, 5], [16, 0]].forEach(([o, k]) => cars.push({x: 9.2, y: wrap(o + 2 + dB), ax: 'y', c: CC[k], br: true}));
  [[13.6, 2], [16.2, 4], [4, 1]].forEach(([o, k]) => cars.push({x: 10.85, y: wrap(o + 2 - dB), ax: 'y', c: CC[k], br: false}));
  const gA = t < 0.18 || t > 0.86, gB = t > 0.2 && t < 0.4;
  const Sig: React.FC<{x: number; y: number; ax: 'x' | 'y'; k: number}> = ({x, y, ax, k}) => { const g = ax === 'x' ? gA : gB, st = bad ? Math.floor(t * 96 + k * 1.7) % 3 : g ? 2 : (ax === 'x' ? t < 0.22 : t > 0.38 && t < 0.42) ? 1 : 0, [a, b] = xy(x, y, 2.75), C = ['#ff4b45', '#ffc53a', '#4fe08a'][st]; return <g><path d={`M${p(x, y)}L${p(x, y, 2.1)}`} stroke="#282e3a" strokeWidth={10} strokeLinecap="round" /><rect x={a - 21} y={b - 42} width={42} height={98} rx={13} fill="#282e3a" /><rect x={a - 21} y={b - 42} width={11} height={98} rx={6} fill="#4b5465" />{['#ff4b45', '#ffc53a', '#4fe08a'].map((c, i) => <g key={c}>{i === st && <circle cx={a + 2} cy={b - 24 + i * 30} r={36} fill={c} opacity={0.3} />}<circle cx={a + 2} cy={b - 24 + i * 30} r={11} fill={i === st ? c : '#566072'} /></g>)}{bad && <path d={`M${a - 30} ${b - 62}l-14 -16M${a + 32} ${b - 62}l14 -16M${a + 1} ${b - 66}v-22`} stroke={C} strokeWidth={6} strokeLinecap="round" />}</g>; };
  const BLD: [number, number, number, number, number, C3][] = [[2.2, 2.2, 2.4, 2.2, 3.6, ['#ffd9b8', '#eeb489', '#cf9064']], [5.2, 3, 2.2, 2.8, 2.6, ['#cfe3f7', '#9fc0e0', '#7a9dc2']], [2.6, 5.4, 2, 2, 2.2, ['#f7c9d3', '#e19aab', '#bf7486']], [13, 2.6, 2.6, 2.6, 3.2, ['#d6ecd2', '#a6cfa0', '#7eac79']], [16.2, 4.6, 2.2, 2.6, 2.3, ['#ffe6a6', '#eac467', '#c79f42']], [3, 13, 2.6, 2.6, 2.4, ['#e0d3f5', '#b8a2de', '#927bba']], [5.3, 15.6, 2.2, 2.4, 1.8, ['#ffd9b8', '#eeb489', '#cf9064']]];
  const B = (i: number) => { const [x, y, w, d, h, c] = BLD[i]; return <g key={i}><Box x={x} y={y} w={w} d={d} h={h} c={c} /><Box x={x + 0.1} y={y + 0.1} z={h} w={w - 0.2} d={d - 0.2} h={0.12} c={['#fff', c[1], c[2]]} />{Array.from({length: Math.floor(h / 0.72)}, (_, j) => Array.from({length: Math.floor(w / 0.62)}, (_, k) => <path key={`${j}${k}`} d={F([x + 0.22 + k * 0.62, y + d + 0.01, 0.3 + j * 0.72], [x + 0.58 + k * 0.62, y + d + 0.01, 0.3 + j * 0.72], [x + 0.58 + k * 0.62, y + d + 0.01, 0.72 + j * 0.72], [x + 0.22 + k * 0.62, y + d + 0.01, 0.72 + j * 0.72])} fill={(j * 3 + k * 5 + i) % 4 ? '#5a7fa8' : '#fff0b0'} />))}</g>; };
  return (
    <AbsoluteFill style={{background: '#b9dfb0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#b4dca8" />{Array.from({length: 24}, (_, i) => <path key={i} d={F([i * 1.6 - 9, -9], [i * 1.6 - 8.2, -9], [i * 1.6 - 8.2, 30], [i * 1.6 - 9, 30])} fill="#a7d29b" opacity={0.6} />)}
        {/* kaki lima + jalan */}
        <path d={F([-9, P0 - 0.7], [32, P0 - 0.7], [32, P1 + 0.7], [-9, P1 + 0.7]) + F([P0 - 0.7, -9], [P1 + 0.7, -9], [P1 + 0.7, 32], [P0 - 0.7, 32])} fill="#ece6da" /><path d={F([-9, P0], [32, P0], [32, P1], [-9, P1])} fill="#6d7686" /><path d={F([P0, -9], [P1, -9], [P1, 32], [P0, 32])} fill="#6d7686" />
        {Array.from({length: 24}, (_, i) => { const q = -8 + i * 1.7; return q > P0 - 2.2 && q < P1 + 1.2 ? null : <g key={i}><path d={F([q, 9.95], [q + 0.9, 9.95], [q + 0.9, 10.05], [q, 10.05])} fill="#fff" /><path d={F([9.95, q], [10.05, q], [10.05, q + 0.9], [9.95, q + 0.9])} fill="#fff" /></g>; })}
        {[P0 - 1.15, P1 + 0.35].map((q) => Array.from({length: 6}, (_, i) => <g key={`${q}${i}`}><path d={F([q, P0 + 0.2 + i * 0.5], [q + 0.8, P0 + 0.2 + i * 0.5], [q + 0.8, P0 + 0.46 + i * 0.5], [q, P0 + 0.46 + i * 0.5])} fill="#fff" /><path d={F([P0 + 0.2 + i * 0.5, q], [P0 + 0.46 + i * 0.5, q], [P0 + 0.46 + i * 0.5, q + 0.8], [P0 + 0.2 + i * 0.5, q + 0.8])} fill="#fff" /></g>))}
        {bad && [0, 1, 2].map((i) => { const k = (t * 8 + i / 3) % 1, [a, b] = xy(10, 10); return <ellipse key={i} cx={a} cy={b} rx={60 + k * 260} ry={(60 + k * 260) * 0.57} fill="none" stroke="#ff4b45" strokeWidth={9 * (1 - k) + 1} opacity={1 - k} />; })}
        {B(0)}{B(1)}{B(2)}{B(3)}{B(4)}<Tree x={7.2} y={6.9} s={0.9} t={t} /><Tree x={13} y={6.6} s={1} t={t} /><Tree x={12.8} y={0.8} s={0.9} t={t} /><Tree x={7} y={1.6} s={0.8} t={t} />
        <Sig x={P0 - 0.35} y={P0 - 0.35} ax="x" k={0} /><Sig x={P1 + 0.35} y={P0 - 0.35} ax="y" k={1} />
        {cars.sort((a, b) => a.x + a.y - b.x - b.y).map((c, i) => <Car key={i} {...c} t={t} />)}
        {B(5)}{B(6)}<Sig x={P0 - 0.35} y={P1 + 0.35} ax="y" k={2} /><Sig x={P1 + 0.35} y={P1 + 0.35} ax="x" k={3} />
        {[[7.1, 12.8, 1], [6.6, 14.6, 0.8], [13.4, 13.2, 1.1], [15.4, 13.6, 0.9], [13.6, 15.4, 1], [16.6, 13, 0.8]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} t={t} />)}
      </svg>
    </AbsoluteFill>
  );
};
