import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Simpulan trefoil: tiub licin dilukis sebagai segmen terisih kedalaman (bayang, badan, kilau), paket bercahaya mengalir di permukaannya. */
const N = 330, CX = 1210, CY = 520, S = 126;
const K = (u: number, a: number, b: number): [number, number, number] => { const q = u * TAU, r = 2.1 + 0.72 * Math.cos(3 * q); let x = r * Math.cos(2 * q), y = r * Math.sin(2 * q), z = 0.7 * Math.sin(3 * q); [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)]; [y, z] = [y * 0.88 - z * 0.47, y * 0.47 + z * 0.88]; const d = 1 / (1 - z * 0.055); return [CX + x * S * d, CY + y * S * d, z]; };
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), A = [[255, 122, 96], [255, 176, 148], [96, 146, 240], [168, 200, 255]];
const col = (u: number) => { const k = (((u % 1) + 1) % 1) * 4, i = Math.floor(k), f = k - i; return mix(A[i], A[(i + 1) % 4], f * f * (3 - 2 * f)); };
export const Y500TrefoilKnot: React.FC = () => {
  const t = useT(), a = (TAU / 3) * t, b = 0.25 * wave(t, 1), P = Array.from({length: N + 2}, (_, i) => K(i / N, a, b));
  const SG = Array.from({length: N}, (_, i) => ({i, p: P[i], q: P[i + 1], z: (P[i][2] + P[i + 1][2]) / 2})).sort((m, n) => m.z - n.z);
  const PK = Array.from({length: 9}, (_, i) => { const u = (t / 3 + i / 9) % 1, p = K(u, a, b), n = K(u + 0.004, a, b); return {i, p, z: p[2] + 0.34, an: (Math.atan2(n[1] - p[1], n[0] - p[0]) * 360) / TAU}; });
  const all = [...SG.map((s) => ({z: s.z, s, k: null as null | (typeof PK)[number]})), ...PK.map((k) => ({z: k.z, s: null as null | (typeof SG)[number], k}))].sort((m, n) => m.z - n.z);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f7f4f4'}}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f6f0f0" /><stop offset="1" stopColor="#d5def2" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#4a4f78" stopOpacity="0.42" /><stop offset="1" stopColor="#4a4f78" stopOpacity="0" /></radialGradient><radialGradient id="ha"><stop offset="0" stopColor="#ffd9c8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd9c8" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX - 90} cy={CY - 60} r={600} fill="url(#ha)" opacity={0.6} /><path d="M0 930C500 890 1300 950 1920 900V1080H0Z" fill="#fff" opacity={0.6} /><ellipse cx={CX} cy={972} rx={400 + 26 * wave(t, 1)} ry={48} fill="url(#sh)" />
      {[[1660, 180, 70], [760, 220, 46], [1720, 800, 52]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + 15 * wave(t, 1, i * 0.3)})`}><circle r={r} fill={i % 2 ? '#8fb4f4' : '#ffb29c'} opacity={0.5} /><circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.26} fill="#fff" opacity={0.85} /></g>)}
      {all.map(({s, k}, n) => { if (k) return <g key={`k${k.i}`} transform={`translate(${k.p[0]} ${k.p[1]}) rotate(${k.an})`}><ellipse rx={64} ry={36} fill="url(#gl)" opacity={0.75} /><rect x={-25} y={-13} width={50} height={26} rx={12} fill="#fff" /><circle cx={9} r={5} fill="#ff7a60" /></g>;
        const {p, q, i, z} = s!, w = 72 * (1 + z * 0.06), li = 0.8 + 0.1 * z, c = col((i / N) * 3), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, e = 2.4 / L, x0 = p[0] - dx * e, y0 = p[1] - dy * e, x1 = q[0] + dx * e, y1 = q[1] + dy * e, up = [-0.42, -0.72], nx = -dy / L, ny = dx / L, dt = nx * up[0] + ny * up[1], hl = Math.abs(dt), ox = nx * dt * 1.2, oy = ny * dt * 1.2, rg = (v: number[], m: number) => `rgb(${v.map((h) => Math.min(255, Math.round(h * m)))})`, ln = (o: number, sw: number, st: string, op = 1) => <path d={`M${(x0 + ox * w * o).toFixed(1)} ${(y0 + oy * w * o).toFixed(1)}L${(x1 + ox * w * o).toFixed(1)} ${(y1 + oy * w * o).toFixed(1)}`} stroke={st} strokeWidth={sw} opacity={op} />;
        return <g key={n} fill="none">{ln(0, w + 9, rg(c, 0.5 * li))}{ln(0.02, w, rg(c, 0.7 * li))}{ln(0.07, w * 0.8, rg(c, 0.88 * li))}{ln(0.14, w * 0.56, rg(c, 1.02 * li))}{ln(0.2, w * 0.32, rg(mix(c, [255, 255, 255], 0.35), 1.05 * li))}{ln(0.24, w * 0.13, '#fff', 0.35 + 0.6 * hl)}{ln(-0.4, w * 0.08, '#fff', 0.28)}</g>; })}
    </svg>
  );
};
