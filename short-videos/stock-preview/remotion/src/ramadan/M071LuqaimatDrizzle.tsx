import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly 3D: timbunan luqaimat berputar, sirap kurma mengalir dari atas. */
type V = [number, number, number];
const nrm = (v: V): V => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const ICO: V[][] = (() => { const p = (1 + Math.sqrt(5)) / 2, v: V[] = ([[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]] as V[]).map(nrm); const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]; const mid = (a: V, b: V) => nrm([a[0] + b[0], a[1] + b[1], a[2] + b[2]]); return f.flatMap(([a, b, c]) => { const A = v[a], B = v[b], C = v[c], x = mid(A, B), y = mid(B, C), z = mid(C, A); return [[A, x, z], [B, y, x], [C, z, y], [x, y, z]] as V[][]; }); })();
const BALLS = (() => { const o: {c: V; r: number; s: number}[] = []; const lay = [[0, 0], [1, 7, 178], [2, 4, 96], [3, 1, 0]]; const r = mulberry32(8); [[-1, 1, 0, 0], [0, 8, 212, 0], [0, 4, 92, 0.3], [1, 5, 130, 0.5], [2, 3, 70, 0.2], [3, 1, 0, 0]].forEach(([l, n, d, a]) => { if (l < 0) return; for (let i = 0; i < n; i++) { const q = a + (i / n) * TAU; o.push({c: [Math.cos(q) * d, 78 + l * 118, Math.sin(q) * d], r: 80 + r() * 6, s: r() * 9 + lay.length * 0}); } }); return o; })();
const LT = nrm([-0.55, 0.75, 0.6]), PIT = 0.42;
const rgb = (a: number[], b: number[], f: number) => { const k = Math.max(0, Math.min(1, f)); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };
const FC = BALLS.flatMap((b, bi) => { const r = mulberry32(50 + bi); return ICO.map((tri) => { const c = nrm([tri[0][0] + tri[1][0] + tri[2][0], tri[0][1] + tri[1][1] + tri[2][1], tri[0][2] + tri[1][2] + tri[2][2]]); const az = Math.atan2(c[2], c[0]); const lim = 0.5 - 0.62 * Math.max(0, Math.sin(az * 3 + b.s)) ; return {p: tri.map((v) => [b.c[0] + v[0] * b.r, b.c[1] + v[1] * b.r, b.c[2] + v[2] * b.r] as V), n: c, y: b.c[1] + c[1] * b.r, sy: c[1] > lim, j: r()}; }); });
const CX = 1270, BY = 850;
const BGT = (() => { const r = mulberry32(4), g: number[][][] = []; for (let j = 0; j <= 7; j++) g.push(Array.from({length: 13}, (_, i) => [i * 170 - 60 + (r() - 0.5) * 100, j * 170 - 50 + (r() - 0.5) * 100])); const o: {d: string; c: string; k: number}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) [[g[j][i], g[j][i + 1], g[j + 1][i]], [g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]]].forEach((q) => { const x = (q[0][0] + q[1][0] + q[2][0]) / 3, y = (q[0][1] + q[1][1] + q[2][1]) / 3; const f = 1 - Math.hypot(x - 1200, y - 430) / 1250 + (r() - 0.5) * 0.12; o.push({d: `M${q.map((v) => v.join(' ')).join('L')}Z`, c: rgb([40, 18, 72], [168, 92, 178], f), k: r()}); }); return o; })();

export const M071LuqaimatDrizzle: React.FC = () => {
  const t = useT(), a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(PIT), sp = Math.sin(PIT);
  const pr = (v: V) => { const x = v[0] * ca - v[2] * sa, z = v[0] * sa + v[2] * ca, y = v[1] * cp - z * sp, d = v[1] * sp + z * cp, s = 1500 / (1500 - d); return [CX + x * s, BY - y * s, d]; };
  const rn = (v: V): V => [v[0] * ca - v[2] * sa, v[1], v[0] * sa + v[2] * ca];
  const faces = FC.map((f) => { const n = rn(f.n), vis = n[1] * sp + n[2] * cp; if (vis < -0.02) return null; const q = f.p.map(pr); const li = Math.max(0, n[0] * LT[0] + n[1] * LT[1] + n[2] * LT[2]); const fl = f.sy ? Math.pow(0.5 + 0.5 * Math.sin(TAU * (f.y / 260 + 3 * t + f.j * 0.25)), 6) : 0; const sh = 0.55 + 0.45 * Math.min(1, f.y / 420);
    const c = f.sy ? rgb([48, 12, 8], [178, 74, 22], (li * 0.75 + f.j * 0.1) * sh + fl * 0.75) : rgb([112, 44, 14], [255, 206, 104], (li * 0.95 + f.j * 0.14) * sh); return {d: `M${q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L')}Z`, c, z: (q[0][2] + q[1][2] + q[2][2]) / 3}; }).filter(Boolean).sort((x, y) => x!.z - y!.z);
  const N = 16, plate = (R: number, y: number, r2: number, y2: number, c0: number[], c1: number[]) => Array.from({length: N}, (_, i) => { const p = (k: number, R1: number, yy: number): V => [Math.cos((k / N) * TAU) * R1, yy, Math.sin((k / N) * TAU) * R1]; const q = [p(i, R, y), p(i + 1, R, y), p(i + 1, r2, y2), p(i, r2, y2)].map(pr), n = rn(nrm([Math.cos(((i + 0.5) / N) * TAU), 0.8, Math.sin(((i + 0.5) / N) * TAU)])); return {d: `M${q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L')}Z`, c: rgb(c0, c1, n[0] * LT[0] + n[1] * LT[1] + n[2] * LT[2]), z: q[0][2]}; }).sort((x, y) => x.z - y.z);
  const top = pr([0, 510, 0])[1];
  return (
    <AbsoluteFill style={{background: '#2c144e'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {BGT.map((b, i) => <path key={i} d={b.d} fill={b.c} stroke={b.c} strokeWidth={1.2} opacity={0.94 + 0.06 * wave(t, 1, b.k)} />)}
        <path d="M0 850L420 820L1000 838L1500 816L1920 850V1080H0Z" fill="#241042" /><path d="M0 850L420 820L700 1080H0ZM1000 838L1500 816L1300 1080H760Z" fill="#2f1656" /><path d="M1500 816L1920 850V1080H1660Z" fill="#371b63" />
        <path d={`M${CX - 420} ${BY + 30}L${CX - 100} ${BY + 190}L${CX + 330} ${BY + 176}L${CX + 530} ${BY + 60}L${CX + 300} ${BY - 40}Z`} fill="#14082a" opacity={0.7} />
        {plate(410, 34, 250, 0, [60, 120, 130], [220, 250, 240]).map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1} />)}
        {plate(376, 32, 0, 8, [30, 96, 110], [150, 220, 214]).map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1} />)}
        {faces.map((f, i) => <path key={i} d={f!.d} fill={f!.c} stroke={f!.c} strokeWidth={1.2} strokeLinejoin="round" />)}
        {/* sirap dituang */}
        {Array.from({length: 13}, (_, i) => { const n = 13, L = top + 60, u = i - (8 * t) % 1 , y0 = Math.max(-40, -40 + (u / (n - 1)) * L), y1 = Math.min(top + 6, -40 + ((u + 1) / (n - 1)) * L); if (y1 <= y0) return null; const w = (y: number) => 23 - (y / top) * 7, id = i - Math.floor(8 * t); const alt = ((id % 2) + 2) % 2; const x = (y: number) => CX + wave(t, 2, y / 1200) * 7; return <g key={i}><path d={`M${x(y0) - w(y0)} ${y0}L${x(y0)} ${y0}L${x(y1)} ${y1}L${x(y1) - w(y1)} ${y1}Z`} fill={alt ? '#a8481a' : '#c8662a'} /><path d={`M${x(y0)} ${y0}L${x(y0) + w(y0)} ${y0}L${x(y1) + w(y1)} ${y1}L${x(y1)} ${y1}Z`} fill={alt ? '#5c1c0c' : '#7a2a10'} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
