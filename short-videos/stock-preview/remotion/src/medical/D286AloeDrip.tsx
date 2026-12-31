import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: daun aloe vera dipotong, gel lutsinar berfaset menitis panjang ke dalam mangkuk; pokok aloe di belakang. */
const r = mulberry32(286);
type Q = [number, number];
const rgb = (c: number[], k: number) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`;
const NX = 14, NY = 8, GRID = Array.from({length: NY + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => [i * (W / NX) + (i && i < NX ? (r() - 0.5) * 90 : 0), j * (H / NY) + (j && j < NY ? (r() - 0.5) * 80 : 0)] as Q));
const BG: {p: Q[]; k: number; y: number; x: number; h: number}[] = [];
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) for (const p of [[GRID[j][i], GRID[j][i + 1], GRID[j + 1][i]], [GRID[j][i + 1], GRID[j + 1][i + 1], GRID[j + 1][i]]]) BG.push({p, k: 0.93 + r() * 0.14, y: (p[0][1] + p[1][1] + p[2][1]) / 3 / H, x: (p[0][0] + p[1][0] + p[2][0]) / 3 / W, h: r()});
const T: React.FC<{p: Q[]; c: string; o?: number}> = ({p, c, o = 1}) => <polygon points={p.map((v) => `${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(' ')} fill={c} stroke={c} strokeWidth={1.2} strokeLinejoin="round" opacity={o} />;
const RN = Array.from({length: 400}, () => 0.9 + r() * 0.2);
export const D286AloeDrip: React.FC = () => {
  const t = useT();
  // daun: tulang belakang melengkung dengan 4 jalur faset
  const leaf = (x0: number, y0: number, a0: number, len: number, w: number, bend: number, c: number[], sd: number, cut: boolean, key: string) => {
    const n = 9, sp: {x: number; y: number; a: number; w: number}[] = []; let x = x0, y = y0, a = a0; for (let i = 0; i <= n; i++) {const u = i / n; sp.push({x, y, a, w: cut ? w * (0.96 - 0.35 * (1 - u) ** 3 * 0 - 0.1 * (1 - u)) : w * (1 - u ** 1.6)}); a += (bend / n) * (0.5 + u); x += (Math.cos(a) * len) / n; y += (Math.sin(a) * len) / n;}
    const pt = (i: number, v: number): Q => {const s = sp[i]; return [s.x - Math.sin(s.a) * s.w * v, s.y + Math.cos(s.a) * s.w * v];}, V = [-1, -0.45, 0.1, 0.6, 1], out: React.ReactNode[] = [];
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {const li = [1.22, 1.04, 0.86, 0.66][cut ? 3 - k : k], q = (sd * 37 + i * 8 + k * 2) % 399, gl = Math.max(0, Math.cos(TAU * (2 * t - i / n * 0.7 - sd * 0.13))) ** 10 * 0.16; const A = pt(i, V[k]), B = pt(i, V[k + 1]), D = pt(i + 1, V[k]), E = pt(i + 1, V[k + 1]); out.push(<T key={`${i}${k}a`} p={[A, B, D]} c={rgb(c, li * RN[q] + gl)} />, <T key={`${i}${k}b`} p={[B, E, D]} c={rgb(c, (li + 0.05) * RN[q + 1] + gl)} />);}
    for (let i = 1; i < n; i++) for (const v of [-1, 1]) {const A = pt(i, v), s = sp[i], h = 15 * (s.w / w + 0.3); out.push(<T key={`s${i}${v}`} p={[[A[0] - Math.cos(s.a) * 9, A[1] - Math.sin(s.a) * 9], [A[0] + Math.cos(s.a) * 9, A[1] + Math.sin(s.a) * 9], [A[0] - Math.sin(s.a) * h * v + Math.cos(s.a) * 7, A[1] + Math.cos(s.a) * h * v + Math.sin(s.a) * 7]]} c={rgb([226, 240, 150], v < 0 ? 1 : 0.8)} />);}
    return <g key={key}>{out}</g>;
  };
  const CX = 1165, CY = 300, BY = 890; // hujung potongan dan permukaan mangkuk
  const c = (t * 2 + 0.2) % 1, st = Math.min(1, c / 0.6), f = Math.max(0, (c - 0.6) / 0.4), len = 60 + st ** 1.6 * 200 * (1 - f) , ty = CY + 100 + 60 + st ** 1.6 * 200 + f * f * 380, sz = 0.4 + st * 0.6;
  const drop = (x: number, y: number, s: number) => {const P: Q[] = [[0, -64], [-26, -14], [26, -14], [-34, 18], [0, 8], [34, 18], [-20, 44], [20, 44], [0, 54]].map(([a, b]) => [x + a * s, y + b * s]); return [[0, 1, 4, 1.18], [0, 4, 2, 1.02], [1, 3, 4, 1.1], [4, 5, 2, 0.9], [3, 6, 4, 0.98], [6, 8, 4, 0.9], [8, 7, 4, 0.82], [7, 5, 4, 0.76]].map(([a, b, d, k], i) => <T key={i} p={[P[a], P[b], P[d]]} c={rgb([196, 244, 190], k)} o={0.92} />);};
  const rip = ((c + 0.02) % 1);
  return (
    <AbsoluteFill style={{background: '#bfe6b4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {BG.map((b, i) => <T key={i} p={b.p} c={rgb([206 - b.y * 74 + (1 - b.x) * 22, 238 - b.y * 44, 190 - b.y * 66], b.k + 0.025 * wave(t, 1, b.h))} />)}
        {/* pokok aloe jauh */}
        {[[-2.7, 330, 0.5], [-2.3, 420, 0.35], [-1.9, 470, 0.16], [-1.5, 500, -0.06], [-1.1, 450, -0.26], [-0.72, 380, -0.42], [-0.35, 300, -0.55]].map(([a, l, b], i) => leaf(1680 + (i - 3) * 16, 930, a + wave(t, 1, i * 0.12) * 0.02, l, 46, b, i % 2 ? [96, 168, 104] : [116, 186, 116], i + 20, false, `b${i}`))}
        <T p={[[1560, 910], [1800, 910], [1770, 1080]]} c="#c97a50" /><T p={[[1560, 910], [1770, 1080], [1592, 1080]]} c="#dd9062" /><T p={[[1546, 884], [1814, 884], [1808, 920]]} c="#e8a274" /><T p={[[1546, 884], [1808, 920], [1552, 920]]} c="#d98a5c" />
        {/* meja */}
        <T p={[[0, 1000], [1920, 960], [1920, 1080]]} c="#86b87a" /><T p={[[0, 1000], [1920, 1080], [0, 1080]]} c="#79ab6f" />
        {/* daun utama dari kanan atas ke potongan */}
        {leaf(1990, -30, 2.62, 860, 118, 0.12, [78, 160, 84], 3, true, 'm')}
        {(() => {const a = 2.72, ux = -Math.sin(a), uy = Math.cos(a), P = Array.from({length: 11}, (_, i) => {const q = (i / 11) * TAU; return [CX + 30 + ux * Math.cos(q) * 116 + Math.cos(a) * Math.sin(q) * 42, CY + 14 + uy * Math.cos(q) * 116 + Math.sin(a) * Math.sin(q) * 42] as Q;}), I = P.map(([x, y]) => [CX + 30 + (x - CX - 30) * 0.8, CY + 14 + (y - CY - 14) * 0.8] as Q), O: Q = [CX + 30, CY + 14]; return <g>{P.map((p, i) => <React.Fragment key={i}><T p={[p, P[(i + 1) % 11], I[i]]} c={rgb([120, 196, 108], 0.86 + (i % 3) * 0.1)} /><T p={[P[(i + 1) % 11], I[(i + 1) % 11], I[i]]} c={rgb([120, 196, 108], 0.8 + (i % 2) * 0.12)} /><T p={[I[i], I[(i + 1) % 11], O]} c={rgb([208, 248, 196], 0.86 + ((i * 5) % 7) * 0.035 + 0.05 * wave(t, 2, i / 11))} /></React.Fragment>)}</g>;})()}
        {/* benang gel */}
        {(() => {const DX = CX + 68, y0 = CY + 112, n = 7, w = (u: number) => 25 * (1 - u) ** 1.5 + (f > 0 ? 0 : 6) , o: React.ReactNode[] = []; for (let i = 0; i < n; i++) {const a = i / n, b = (i + 1) / n, ya = y0 + a * len, yb = y0 + b * len; o.push(<T key={`a${i}`} p={[[DX - w(a), ya], [DX + w(a), ya], [DX - w(b), yb]]} c={rgb([196, 244, 190], 1.08 - (i % 2) * 0.1)} o={0.92} />, <T key={`b${i}`} p={[[DX + w(a), ya], [DX + w(b), yb], [DX - w(b), yb]]} c={rgb([196, 244, 190], 0.86 + (i % 2) * 0.08)} o={0.92} />);} return o;})()}
        {ty < BY - 10 && drop(CX + 68, ty, sz)}
        {/* mangkuk */}
        {(() => {const n = 14, top = Array.from({length: n + 1}, (_, i) => {const q = Math.PI * (i / n); return [CX - Math.cos(q) * 250, BY - 26 + Math.sin(q) * 46] as Q;}), bot = Array.from({length: n + 1}, (_, i) => {const q = Math.PI * (i / n); return [CX - Math.cos(q) * 130, BY + 118 + Math.sin(q) * 20] as Q;}), bk = Array.from({length: n + 1}, (_, i) => {const q = Math.PI * (i / n); return [CX - Math.cos(q) * 250, BY - 26 - Math.sin(q) * 46] as Q;}), gl = Array.from({length: 24}, (_, i) => {const q = (i / 24) * TAU, k = 1; return [CX + Math.cos(q) * 222 * k, BY - 20 + Math.sin(q) * 37 * k] as Q;}); return <g><T p={[[CX - 280, 1024], [CX + 300, 1024], [CX + 90, 1052]]} c="#5f9159" o={0.7} />{bk.slice(0, -1).map((p, i) => <T key={`k${i}`} p={[p, bk[i + 1], [CX, BY - 26]]} c={rgb([226, 214, 190], 0.78 + i * 0.012)} />)}{gl.map((p, i) => {const w = 0.92 + 0.1 * Math.sin(TAU * (rip * 1 - i * 0.0) + i * 2.3), m: Q = [CX + (p[0] - CX) * 0.5, BY - 20 + (p[1] - BY + 20) * 0.5 + Math.sin(TAU * (2 * t * 2) + i) * 2], nx = gl[(i + 1) % 24], m2: Q = [CX + (nx[0] - CX) * 0.5, BY - 20 + (nx[1] - BY + 20) * 0.5 + Math.sin(TAU * (2 * t * 2) + i + 1) * 2]; return <React.Fragment key={`g${i}`}><T p={[p, nx, m]} c={rgb([176, 232, 168], w)} /><T p={[nx, m2, m]} c={rgb([190, 240, 182], w + 0.03)} /><T p={[m, m2, [CX, BY - 20 + (rip < 0.2 ? Math.sin(rip * 5 * Math.PI) * 14 : 0)]]} c={rgb([206, 248, 196], w + 0.02)} /></React.Fragment>;})}{top.slice(0, -1).map((p, i) => <React.Fragment key={`t${i}`}><T p={[p, top[i + 1], bot[i]]} c={rgb([246, 236, 214], 1.03 - i * 0.03)} /><T p={[top[i + 1], bot[i + 1], bot[i]]} c={rgb([246, 236, 214], 0.98 - i * 0.03)} /></React.Fragment>)}</g>;})()}
      </svg>
    </AbsoluteFill>
  );
};
