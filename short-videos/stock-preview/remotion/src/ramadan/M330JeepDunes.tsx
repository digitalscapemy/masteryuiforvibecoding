import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Diorama isometrik: 4x4 mainan mengelilingi litar bukit pasir, debu di belakang tayar. */
const N = 36, G = 15, OX = 1060, OY = 236;
const hgt = (x: number, y: number) => { const e = Math.min(1, Math.min(x, y, N - x, N - y) / 5); return e * (52 + 30 * Math.sin(x / 4.6 + 0.6) * Math.cos(y / 5.2) + 24 * Math.sin((x + y) / 6.4 + 1) + 46 * Math.exp(-(((x - 18) / 5) ** 2) - ((y - 18) / 5) ** 2)) + 10; };
const iso = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * G * 1.5, OY + (x + y) * G * 0.78 - z * 1.15];
const poly = (p: [number, number][]) => `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
const track = (a: number): [number, number] => [18 + 11.4 * Math.cos(a) + 1.1 * Math.cos(3 * a), 18 + 11.4 * Math.sin(a)];
const LIT = [-0.62, 0.3, 0.72];
const CELLS = Array.from({length: N * N}, (_, i) => { const x = i % N, y = Math.floor(i / N), z = [hgt(x, y), hgt(x + 1, y), hgt(x + 1, y + 1), hgt(x, y + 1)], dx = (z[1] - z[0] + z[2] - z[3]) / 2 / G, dy = (z[3] - z[0] + z[2] - z[1]) / 2 / G, l = Math.hypot(dx, dy, 1), v = (-dx * LIT[0] - dy * LIT[1] + LIT[2]) / l;
  const k = Math.max(0, Math.min(1, (v - 0.2) / 0.85)), mix = (a: number[], b: number[]) => a.map((q, j) => Math.round(q + (b[j] - q) * k)); 
  return {d: poly([iso(x, y, z[0]), iso(x + 1, y, z[1]), iso(x + 1, y + 1, z[2]), iso(x, y + 1, z[3])]), c: `rgb(${mix([188, 88, 62], [255, 216, 138]).map((q) => q).join(',')})`, s: x + y + 1}; }).sort((a, b) => a.s - b.s);
type V3 = [number, number, number];
const Car: React.FC<{a: number; t: number}> = ({a, t}) => {
  const [x, y] = track(a), [x1, y1] = track(a + 0.05), [x0, y0] = track(a - 0.05), h = Math.atan2(y1 - y0, x1 - x0), f = [Math.cos(h), Math.sin(h)], s = [-f[1], f[0]], zAt = (u: number, v: number) => hgt(x + u * f[0] + v * s[0], y + u * f[1] + v * s[1]);
  const zf = zAt(1.3, 0), zb = zAt(-1.3, 0), zl = zAt(0, 0.8), zr = zAt(0, -0.8), z0 = (zf + zb) / 2 + Math.abs(wave(t, 14)) * 2.4, pit = (zf - zb) / 2.6, rol = (zl - zr) / 1.6;
  const K = 1.6, P = (u: number, v: number, w: number) => iso(x + K * (u * f[0] + v * s[0]), y + K * (u * f[1] + v * s[1]), z0 + K * (w + u * pit * 0.8 + v * rol * 0.8));
  const face = (q: V3[]) => { const p = q.map((k) => P(...k)); let A = 0; p.forEach((k, i) => { const n = p[(i + 1) % p.length]; A += k[0] * n[1] - n[0] * k[1]; }); return {p, vis: A > 0}; };
  const shade = (c: number[], k: number) => `rgb(${c.map((q) => Math.round(Math.min(255, q * k))).join(',')})`;
  const box = (u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, c: number[], key: string, tp = 0) => { const U0 = u0 + tp, U1 = u1 - tp, Va = v0 + tp * 0.5, Vb = v1 - tp * 0.5; const L = (n: [number, number]) => { const wx = n[0] * f[0] + n[1] * s[0], wy = n[0] * f[1] + n[1] * s[1]; return 0.78 - 0.2 * (wx * 0.9) + 0.12 * wy; };
    const F: [V3[], number][] = [[[[u0, v1, w0], [u1, v1, w0], [U1, Vb, w1], [U0, Vb, w1]], L([0, 1])], [[[u1, v0, w0], [u0, v0, w0], [U0, Va, w1], [U1, Va, w1]], L([0, -1])], [[[u1, v1, w0], [u1, v0, w0], [U1, Va, w1], [U1, Vb, w1]], L([1, 0])], [[[u0, v0, w0], [u0, v1, w0], [U0, Vb, w1], [U0, Va, w1]], L([-1, 0])], [[[U0, Va, w1], [U0, Vb, w1], [U1, Vb, w1], [U1, Va, w1]], 1.08]];
    return <g key={key}>{F.map(([q, k], i) => { const g = face(q); const o = face([...q].reverse()); return g.vis || o.vis ? {i, q: g, k} : null; }).map((g, i) => { if (!g) return null; const fr = F[i][0], n = i === 4 ? [0, 0, 1] : i === 0 ? [0, 1, 0] : i === 1 ? [0, -1, 0] : i === 2 ? [1, 0, 0] : [-1, 0, 0], wx = n[0] * f[0] + n[1] * s[0], wy = n[0] * f[1] + n[1] * s[1]; if (i < 4 && wx + wy <= 0.02) return null; void fr; return <path key={i} d={poly(g.q.p)} fill={shade(c, F[i][1])} stroke={shade(c, F[i][1])} strokeWidth={1} strokeLinejoin="round" />; })}</g>; };
  const wheel = (u: number, v: number, key: string) => { const c = P(u, v, 5), R = Array.from({length: 20}, (_, i) => { const q = (i / 20) * TAU; return P(u + 0.52 * Math.cos(q), v, 6 + 9.2 * Math.sin(q)); }), R2 = Array.from({length: 20}, (_, i) => { const q = (i / 20) * TAU; return P(u + 0.52 * Math.cos(q), v * 0.7, 6 + 9.2 * Math.sin(q)); }), hub = Array.from({length: 12}, (_, i) => { const q = (i / 12) * TAU; return P(u + 0.26 * Math.cos(q), v * 1.01, 6 + 4.6 * Math.sin(q)); }); const vis = s[0] * Math.sign(v) + s[1] * Math.sign(v) > 0; void c; return <g key={key}><path d={poly(R2)} fill="#231c2c" stroke="#231c2c" strokeWidth={5} /><path d={poly(R)} fill="#3a3044" stroke="#231c2c" strokeWidth={3} />{vis && <path d={poly(hub)} fill="#f2ead8" />}</g>; };
  const near = s[0] + s[1] > 0 ? 1 : -1, Y = [246, 190, 52], D = [70, 62, 84], WN = [116, 196, 210];
  return (
    <g>
      <path d={poly([[1.9, 0.95], [1.9, -0.95], [-1.9, -0.95], [-1.9, 0.95]].map(([u, v]) => { const X = x + 1.6 * (u * f[0] + v * s[0]) + 0.9, Yy = y + 1.6 * (u * f[1] + v * s[1]) - 0.1; return iso(X, Yy, hgt(X, Yy)); }))} fill="#7a2f34" opacity={0.4} />
      {[1.12, -1.12].map((u) => wheel(u, -near * 0.94, `f${u}`))}
      {box(-1.75, 1.75, -0.8, 0.8, 7, 17, D, 'c')}{box(-1.7, 1.7, -0.84, 0.84, 13, 27, Y, 'b')}
      {box(-1.5, 0.55, -0.76, 0.76, 27, 44, WN, 'w', 0.16)}{box(-1.36, 0.42, -0.72, 0.72, 43, 47, [250, 246, 232], 'r')}
      {box(-1.15, 0.2, -0.5, 0.5, 48, 52, D, 'k')}{box(-1.0, -0.4, -0.42, 0.42, 52, 62, [200, 70, 58], 'g1')}{box(-0.3, 0.1, -0.42, 0.3, 52, 59, [64, 150, 140], 'g2')}
      {[1.12, -1.12].map((u) => wheel(u, near * 0.94, `n${u}`))}
      {f[0] + f[1] > 0 && [-0.5, 0.5].map((v) => { const p = P(1.74, v, 21); return <circle key={v} cx={p[0]} cy={p[1]} r={6.5} fill="#fff6cf" />; })}
    </g>
  );
};
export const M330JeepDunes: React.FC = () => {
  const t = useT(), a = TAU * t, [cx, cy] = track(a), dep = cx + cy + 3;
  const edge = (k: 'x' | 'y') => { const p = Array.from({length: N + 1}, (_, i) => (k === 'x' ? iso(i, N, hgt(i, N)) : iso(N, N - i, hgt(N, N - i)))), b = k === 'x' ? [iso(N, N, -90), iso(0, N, -90)] : [iso(N, 0, -90), iso(N, N, -90)]; return poly([...p, ...b]); };
  const Cactus = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const p = iso(x, y, hgt(x, y)); return <g transform={`translate(${p[0]} ${p[1]}) scale(${s}) rotate(${wave(t, 2, ph) * 2})`}><ellipse cx={14} cy={2} rx={34} ry={10} fill="#7a2f34" opacity={0.35} /><path d="M0 0V-92M0 -34H-30V-66M0 -48H28V-78" stroke="#2f8f7c" strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M-4 0V-92M-34 -38V-66M24 -50V-78" stroke="#6cc7a4" strokeWidth={4.5} strokeLinecap="round" fill="none" /></g>; };
  const Dust = Array.from({length: 26}, (_, i) => { const u = (i + 0.5) / 26, j = (t * 60 + i) % 1, q = track(a - 0.24 - u * 0.75), k = Math.sin(i * 7.3), p = iso(q[0] + k * 0.5 * u, q[1] + Math.cos(i * 5.1) * 0.5 * u, hgt(q[0], q[1]) + 6 + u * 26); void j; return <circle key={i} cx={p[0]} cy={p[1]} r={(12 + u * 30) * (1 - u * 0.5)} fill="#ffe9bd" opacity={0.6 * (1 - u)} />; });
  const front = Math.cos(a) - Math.sin(a) + 0 > -9;
  void front;
  return (
    <AbsoluteFill style={{background: '#2c8f93'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.56" cy="0.45" r="0.8"><stop offset="0" stopColor="#5cc4b8" /><stop offset="1" stopColor="#1c6f7e" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#0b3a48" stopOpacity="0.6" /><stop offset="1" stopColor="#0b3a48" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={OX} cy={960} rx={940} ry={170} fill="url(#sh)" />
        <path d={edge('x')} fill="#c96a48" /><path d={edge('y')} fill="#9c4640" />
        {[0.3, 0.6].map((k) => <g key={k}><path d={`M${iso(0, N, 6 - 90 * k).join(' ')}L${iso(N, N, 6 - 90 * k).join(' ')}L${iso(N, 0, 6 - 90 * k).join(' ')}`} stroke="#7a2f34" strokeWidth={5} fill="none" opacity={0.4} /></g>)}
        {CELLS.filter((c) => c.s < dep).map((c, i) => <path key={i} d={c.d} fill={c.c} stroke={c.c} strokeWidth={1} />)}
        {[-1.3, 1.3].map((v) => { const p = Array.from({length: 40}, (_, i) => { const q = track(a - 0.12 - i * 0.035), n = track(a - 0.085 - i * 0.035), l = Math.hypot(n[0] - q[0], n[1] - q[1]), X = q[0] - ((n[1] - q[1]) / l) * v, Y = q[1] + ((n[0] - q[0]) / l) * v; return iso(X, Y, hgt(X, Y)); }); return p.slice(1).map((q, i) => (track(a - 0.12 - i * 0.035)[0] + track(a - 0.12 - i * 0.035)[1] < dep ? <path key={`${v}${i}`} d={`M${p[i].join(' ')}L${q.join(' ')}`} stroke="#8a3f3c" strokeWidth={10} strokeLinecap="round" opacity={0.42 * (1 - i / 39)} /> : null)); })}
        {Cactus({x: 5, y: 8, s: 0.9, ph: 0.1})}{Cactus({x: 9, y: 4, s: 0.7, ph: 0.5})}
        <Car a={a} t={t} />{Dust}
        {CELLS.filter((c) => c.s >= dep).map((c, i) => <path key={i} d={c.d} fill={c.c} stroke={c.c} strokeWidth={1} />)}
        {[-1.3, 1.3].map((v) => { const p = Array.from({length: 40}, (_, i) => { const q = track(a - 0.12 - i * 0.035), n = track(a - 0.085 - i * 0.035), l = Math.hypot(n[0] - q[0], n[1] - q[1]), X = q[0] - ((n[1] - q[1]) / l) * v, Y = q[1] + ((n[0] - q[0]) / l) * v; return iso(X, Y, hgt(X, Y)); }); return p.slice(1).map((q, i) => (track(a - 0.12 - i * 0.035)[0] + track(a - 0.12 - i * 0.035)[1] >= dep ? <path key={`${v}${i}`} d={`M${p[i].join(' ')}L${q.join(' ')}`} stroke="#8a3f3c" strokeWidth={10} strokeLinecap="round" opacity={0.42 * (1 - i / 39)} /> : null)); })}
        {Cactus({x: 32, y: 27, s: 1.1, ph: 0.3})}{Cactus({x: 26, y: 33, s: 0.85, ph: 0.7})}
        {(() => { const p = iso(18, 18, hgt(18, 18)); return <g transform={`translate(${p[0]} ${p[1] + 14})`}><ellipse cx={26} cy={4} rx={118} ry={30} fill="#7a2f34" opacity={0.36} /><path d="M-88 -8L0 34L88 -8L76 -66L0 -26L-76 -66Z" fill="#fff2d8" /><path d="M0 34L88 -8L76 -66L0 -26Z" fill="#dcbf9c" /><path d="M-24 22V-34L-52 -49V9Z" fill="#8f3f3c" /><path d="M-96 -58L0 -158L0 -14Z" fill="#d9583f" /><path d="M96 -58L0 -158L0 -14Z" fill="#a93c38" /><path d="M-64 -43L0 -158L-32 -29ZM64 -43L0 -158L32 -29Z" fill="#fff2d8" opacity={0.9} /><path d="M0 -158V-206" stroke="#5a2f38" strokeWidth={6} /><path d={`M2 -204Q${26} ${-212 + wave(t, 4) * 6} ${64} ${-188 + wave(t, 4, -0.3) * 9}Q${26} ${-184 + wave(t, 4, -0.1) * 5} 2 -174Z`} fill="#f7c64a" /></g>; })()}
        {[[250, 230, 1.1], [560, 130, 0.7], [1660, 180, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`}><path d="M-120 24A30 30 0 0 1 -100 -32A56 56 0 0 1 0 -50A46 46 0 0 1 84 -30A28 28 0 0 1 116 24Z" fill="#e9fbf4" /><path d="M-120 24A30 30 0 0 1 -134 0Q0 14 128 0A28 28 0 0 1 116 24Z" fill="#a9ddd6" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
