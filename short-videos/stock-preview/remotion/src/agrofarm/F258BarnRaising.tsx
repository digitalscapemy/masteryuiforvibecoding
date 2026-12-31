import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bangsal isometrik dibina sendiri: asas, tiang, kekuda, dinding, bumbung jatuh ke tempat, kemudian terangkat semula. */
type V = [number, number, number];
const S = 51, O = {x: 960, y: 610};
const pr = ([x, y, z]: V): [number, number] => [O.x + (x - y) * S * 0.866, O.y + (x + y) * S * 0.5 - z * S];
const poly = (p: V[]) => 'M' + p.map((v) => pr(v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const eo = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v === 1 ? 1 : 1 - 2 ** (-9 * v) * Math.cos(v * 7.5) ; };
const L = 4, D = 2.6, WH = 2.6, RH = 2.2; // separuh panjang (x), separuh lebar (y), tinggi dinding, tinggi bumbung
const rnd = mulberry32(258);
const Box: React.FC<{a: V; b: V; c: [string, string, string]}> = ({a, b, c}) => { const [x0, y0, z0] = a, [x1, y1, z1] = b; return <g><path d={poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} fill={c[0]} /><path d={poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} fill={c[1]} /><path d={poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} fill={c[2]} /></g>; };
const WOOD: [string, string, string] = ['#f3cf95', '#dba562', '#b97f44'];
const line = (a: V, b: V, w: number, c: string) => { const [x, y] = pr(a), [X, Y] = pr(b); return <path d={`M${x} ${y}L${X} ${Y}`} stroke={c} strokeWidth={w} strokeLinecap="round" />; };
const TREE = Array.from({length: 11}, (_, i) => ({x: [-7.5, -6, -7.8, 6.6, 8, 7.4, -3, 1, 4.2, -9, 9][i], y: [-5, -7, 1, -6, -3.4, 3.8, -7.4, -8, -7, 4.5, 0.5][i], s: 0.8 + rnd() * 0.5}));

export const F258BarnRaising: React.FC = () => {
  const t = (useT() + 0.6) % 1;
  /** kemunculan bahagian ke-k (0..19): masuk 0.04-0.5, keluar terbalik 0.72-0.98 */
  const k = (i: number) => { const a = 0.03 + i * 0.023, b = 0.97 - i * 0.013; return t < 0.6 ? eo((t - a) / 0.13) : 1 - Math.min(1, Math.max(0, (t - b + 0.09) / 0.09)) ** 2; };
  const Part: React.FC<{i: number; h?: number; children: React.ReactNode}> = ({i, h = 420, children}) => { const v = k(i); return v <= 0.001 ? null : <g transform={`translate(0 ${-(1 - v) * h})`} opacity={Math.min(1, Math.max(0, v) * 2.5)}>{children}</g>; };
  const xs = [-L, -L / 2, 0, L / 2, L];
  const red = ['#e25a41', '#d34b35'], roofN = 8;
  return (
    <AbsoluteFill style={{background: '#f7e3bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b258" cx=".5" cy=".55" r=".75"><stop offset="0" stopColor="#fff4d8" /><stop offset="1" stopColor="#efcf9a" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b258)" />
        {/* pulau rumput */}
        <path d={poly([[-10.4, -9, -1], [10.4, -9, -1], [10.4, 6.4, -1], [-10.4, 6.4, -1]])} fill="#c79a5e" opacity={0.35} transform="translate(0 40)" />
        <Box a={[-10, -8.6, -0.9]} b={[10, 6, 0]} c={['#a9cf6a', '#a5703f', '#855530']} /><path d={poly([[-10, 6, -0.28], [10, 6, -0.28], [10, 6, 0], [-10, 6, 0]])} fill="#7fae4a" /><path d={poly([[10, -8.6, -0.28], [10, 6, -0.28], [10, 6, 0], [10, -8.6, 0]])} fill="#6b9a3f" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={poly([[-10, -8.6 + i * 2.1, 0], [10, -8.6 + i * 2.1, 0], [10, -7.55 + i * 2.1, 0], [-10, -7.55 + i * 2.1, 0]])} fill="#b7da78" opacity={0.6} />)}
        <path d={poly([[-1.2, D, 0], [1.2, D, 0], [1.6, 6, 0], [-1.6, 6, 0]])} fill="#ecd39a" />
        {TREE.filter((o) => o.y < 0 || o.x < -6).map((o, i) => { const [x, y] = pr([o.x, o.y, 0]), s = o.s, w = wave(t, 2, i * 0.13) * 5; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={22} cy={8} rx={50} ry={18} fill="#6f9a44" opacity={0.6} /><rect x={-7} y={-40} width={14} height={42} fill="#94613a" /><path d={`M-48 -34L${w} -150L48 -34Q0 -14 -48 -34Z`} fill="#4d8b57" /><path d={`M0 -22L${w} -150L48 -34Q26 -24 0 -22Z`} fill="#3a7048" /><path d={`M-36 -84L${w * 1.3} -190L36 -84Q0 -66 -36 -84Z`} fill="#62a264" /><path d={`M0 -73L${w * 1.3} -190L36 -84Q18 -75 0 -73Z`} fill="#478353" /></g>; })}
        {/* bayang bangsal */}
        <path d={poly([[-L, -D, 0], [L, -D, 0], [L + 2.6, D - 1, 0], [L + 2.6, D + 0.4, 0], [L, D, 0], [-L, D, 0]])} fill="#6f9a44" opacity={0.55 * Math.max(0, Math.min(1, k(8)))} />
        <Part i={0}><Box a={[-L - 0.2, -D - 0.2, 0]} b={[L + 0.2, D + 0.2, 0.22]} c={['#d9d2c5', '#b5aca0', '#968d84']} /></Part>
        {/* tiang belakang dan kekuda */}
        {xs.map((x, i) => <Part key={`a${i}`} i={1 + i * 0.6}><Box a={[x - 0.1, -D, 0.2]} b={[x + 0.1, -D + 0.2, WH]} c={WOOD} /></Part>)}
        <Part i={3.6}><Box a={[-L, -D, WH]} b={[L, -D + 0.2, WH + 0.2]} c={WOOD} /></Part>
        {xs.map((x, i) => <Part key={`k${i}`} i={5 + i * 0.7}>{line([x, -D, WH + 0.1], [x, 0, WH + RH], 13, '#c98f4f')}{line([x, D, WH + 0.1], [x, 0, WH + RH], 13, '#e9bd7c')}{line([x, -D, WH + 0.1], [x, D, WH + 0.1], 13, '#d9a666')}{line([x, 0, WH + 0.1], [x, 0, WH + RH], 9, '#c98f4f')}</Part>)}
        {xs.map((x, i) => <Part key={`b${i}`} i={2.4 + i * 0.6}><Box a={[x - 0.1, D - 0.2, 0.2]} b={[x + 0.1, D, WH]} c={WOOD} /></Part>)}
        <Part i={4.4}><Box a={[-L, D - 0.2, WH]} b={[L, D, WH + 0.2]} c={WOOD} /></Part>
        {/* dinding hadapan (y = D): papan menegak */}
        {Array.from({length: 16}, (_, i) => { const x0 = -L + i * 0.5, door = x0 >= -1 && x0 < 1; return <Part key={`w${i}`} i={9 + i * 0.22} h={300}><path d={poly([[x0, D, door ? 1.9 : 0.2], [x0 + 0.48, D, door ? 1.9 : 0.2], [x0 + 0.48, D, WH + 0.1], [x0, D, WH + 0.1]])} fill={red[i % 2]} /></Part>; })}
        {/* dinding sisi (x = L), tebar layar */}
        {Array.from({length: 11}, (_, i) => { const w = (2 * D) / 11, y0 = -D + i * w, zt = (y: number) => WH + RH * (1 - Math.abs(y) / D); return <Part key={`g${i}`} i={12 + i * 0.2} h={300}><path d={poly([[L, y0, 0.2], [L, y0 + w * 0.95, 0.2], [L, y0 + w * 0.95, zt(y0 + w * 0.95)], ...(y0 < 0 && y0 + w > 0 ? [[L, 0, WH + RH] as V] : []), [L, y0, zt(y0)]])} fill={i % 2 ? '#b33a2a' : '#a63325'} /></Part>; })}
        <Part i={14.4} h={200}>{[[-L, -L + 0.18], [L - 0.18, L]].map(([a, b], i) => <path key={i} d={poly([[a, D, 0.2], [b, D, 0.2], [b, D, WH + 0.1], [a, D, WH + 0.1]])} fill="#fff3df" />)}<path d={poly([[L, -0.7, 2.7], [L, 0.7, 2.7], [L, 0.7, 3.7], [L, -0.7, 3.7]])} fill="#f3e0c6" /><path d={poly([[L, -0.55, 2.85], [L, 0.55, 2.85], [L, 0.55, 3.55], [L, -0.55, 3.55]])} fill="#5a2018" />{line([L, -0.55, 2.85], [L, 0.55, 3.55], 6, '#f3e0c6')}{line([L, 0.55, 2.85], [L, -0.55, 3.55], 6, '#f3e0c6')}</Part>
        <Part i={14.8} h={200}>{[[-1, 0], [0, 1]].map(([a, b], i) => <g key={i}><path d={poly([[a, D + 0.03, 0.2], [b, D + 0.03, 0.2], [b, D + 0.03, 1.95], [a, D + 0.03, 1.95]])} fill="#b9402e" stroke="#fff3df" strokeWidth={6.5} strokeLinejoin="round" />{line([a + 0.08, D + 0.03, 0.28], [b - 0.08, D + 0.03, 1.86], 8, '#fff3df')}{line([b - 0.08, D + 0.03, 0.28], [a + 0.08, D + 0.03, 1.86], 8, '#fff3df')}</g>)}{[-2.9, 2.1].map((x) => <g key={x}><path d={poly([[x, D + 0.02, 1.1], [x + 0.8, D + 0.02, 1.1], [x + 0.8, D + 0.02, 1.95], [x, D + 0.02, 1.95]])} fill="#ffe9a8" stroke="#fff3df" strokeWidth={6.5} /></g>)}</Part>
        {/* bumbung: cerun hadapan sahaja nampak + tepi */}
        {Array.from({length: roofN}, (_, i) => { const w = (2 * L + 0.8) / roofN, x0 = -L - 0.4 + i * w; return <Part key={`r${i}`} i={15.4 + i * 0.45} h={360}><path d={poly([[x0, -D - 0.45, WH - 0.28], [x0 + w - 0.02, -D - 0.45, WH - 0.28], [x0 + w - 0.02, 0, WH + RH + 0.12], [x0, 0, WH + RH + 0.12]])} fill={i % 2 ? '#7f97ab' : '#8aa2b5'} /><path d={poly([[x0, D + 0.45, WH - 0.28], [x0 + w - 0.02, D + 0.45, WH - 0.28], [x0 + w - 0.02, 0, WH + RH + 0.12], [x0, 0, WH + RH + 0.12]])} fill={i % 2 ? '#5d7286' : '#6b8296'} />{line([x0 + w / 2, D + 0.4, WH - 0.24], [x0 + w / 2, 0.05, WH + RH + 0.08], 2.5, '#8ba0b2')}{i === roofN - 1 && <><path d={poly([[L + 0.4, D + 0.45, WH - 0.28], [L + 0.4, 0, WH + RH + 0.12], [L + 0.4, 0, WH + RH - 0.12], [L + 0.4, D + 0.45, WH - 0.5]])} fill="#fff3df" /><path d={poly([[L + 0.4, -D - 0.45, WH - 0.28], [L + 0.4, 0, WH + RH + 0.12], [L + 0.4, 0, WH + RH - 0.12], [L + 0.4, -D - 0.45, WH - 0.5]])} fill="#e4d2bb" /></>}</Part>; })}
        {TREE.filter((o) => o.y >= 0 && o.x > 0).map((o, i) => { const [x, y] = pr([o.x, o.y, 0]), w = wave(t, 2, i * 0.3) * 3; return <g key={i} transform={`translate(${x} ${y}) scale(${o.s})`}><ellipse cx={18} cy={6} rx={46} ry={16} fill="#6f9a44" opacity={0.6} /><rect x={-7} y={-34} width={14} height={36} fill="#94613a" /><circle cx={w} cy={-74} r={50} fill="#5f9f57" /><circle cx={w - 14} cy={-88} r={30} fill="#83bd68" /></g>; })}
        {/* longgokan papan */}
        <g>{[0, 1, 2].map((i) => <Box key={i} a={[-7.6 + i * 0.12, 3.2, i * 0.22]} b={[-4.4 + i * 0.1, 4.6 - i * 0.2, 0.2 + i * 0.22]} c={WOOD} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
