import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: sinar putih masuk prisma, terpecah jadi spektrum yang mengalir ke daun; hijau dipantul keluar. */
const LEAD = '#14121a';
const SPEC = ['#e5383b', '#ff7b25', '#ffc61a', '#5fc93f', '#1fb7a6', '#2f7de1', '#6a3fd0'];
const r0 = mulberry32(369);
const PRX = [560, 330], LF = {x: 1290, y: 600};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
// jalur spektrum dari sisi prisma ke tepi daun
const A0 = [612, 430], A1 = [676, 560], B0 = [1200, 270], B1 = [1120, 900];
const strip = (i: number, u0: number, u1: number) => { const p = (k: number, u: number) => [lerp(lerp(A0[0], A1[0], k / 7), lerp(B0[0], B1[0], k / 7) + Math.sin((k / 7) * Math.PI) * -46, u), lerp(lerp(A0[1], A1[1], k / 7), lerp(B0[1], B1[1], k / 7), u)]; const a = p(i, u0), b = p(i, u1), c = p(i + 1, u1), d = p(i + 1, u0); return `M${a}L${b}L${c}L${d}Z`; };
const leafEdge = (v: number, s: number) => { const w = 268 * Math.sin(Math.PI * Math.min(1, Math.max(0, v)) ** 0.78) ** 0.95; return [s * w, 400 - v * 900]; };
const CELLS = (() => { const o: {d: string; v: number; s: number; j: number; c: number}[] = []; const n = 9; for (const s of [-1, 1]) for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) { const v0 = k / n, v1 = (k + 1) / n, f = (v: number, q: number) => { const e = leafEdge(Math.min(1, v + q * 0.34 * (1 - v)), s), m = [0, 400 - v * 900]; return [lerp(m[0], e[0], q), lerp(m[1], e[1], q)]; }; const a = f(v0, j / 3), b = f(v0, (j + 1) / 3), c = f(v1, (j + 1) / 3), d = f(v1, j / 3); o.push({d: `M${a}L${b}L${c}L${d}Z`, v: (v0 + v1) / 2, s, j, c: r0()}); } return o; })();
// latar: serpihan kaca segi tiga tak sekata
const GX = 15, GY = 9, PT = Array.from({length: GX * GY}, (_, i) => { const x = i % GX, y = Math.floor(i / GX), e = x === 0 || x === GX - 1 || y === 0 || y === GY - 1; return [(x / (GX - 1)) * W + (e ? 0 : (r0() - 0.5) * 84), (y / (GY - 1)) * H + (e ? 0 : (r0() - 0.5) * 84)]; });
const BG = (() => { const o: {d: string; x: number; y: number; c: number}[] = []; for (let y = 0; y < GY - 1; y++) for (let x = 0; x < GX - 1; x++) { const i = y * GX + x, q = [PT[i], PT[i + 1], PT[i + GX + 1], PT[i + GX]]; (r0() > 0.45 ? [[0, 1, 2, 3]] : r0() > 0.5 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]).forEach((t) => o.push({d: 'M' + t.map((k) => q[k].map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', x: q[0][0], y: q[0][1], c: r0()})); } return o; })();
const PAL = ['#1c3f6e', '#24548a', '#2c6a9c', '#183259', '#3a4f94', '#284a80'];

export const F369PrismLeaf: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="lt" cx="0.36" cy="0.42" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.08" /><stop offset="1" stopColor="#05030c" stopOpacity="0.62" /></radialGradient>
        <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.3" /></linearGradient>
        <linearGradient id="pz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5fbff" /><stop offset="0.5" stopColor="#a8d4ee" /><stop offset="1" stopColor="#d9c8f4" /></linearGradient>
        <filter id="tx" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.1 -0.42" /></filter>
      </defs>
      <rect width={W} height={H} fill={LEAD} />
      {BG.map((b, i) => <path key={i} d={b.d} fill={PAL[Math.floor(b.c * 6)]} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" style={{filter: `brightness(${(0.95 + 0.32 * wave(t, 1, -(b.x + b.y) / 1500 + b.c * 0.3)).toFixed(3)})`}} />)}
      {/* sinar putih masuk */}
      {[0, 1, 2, 3, 4, 5].map((k) => { const p = 0.5 + 0.5 * wave(t, 3, -k / 6); return <path key={k} d={`M${-20 + k * 92} ${120 + k * 45}L${72 + k * 92} ${165 + k * 45}L${60 + k * 92} ${225 + k * 45}L${-32 + k * 92} ${180 + k * 45}Z`} fill="#fffbe0" stroke={LEAD} strokeWidth={8} strokeLinejoin="round" opacity={0.72 + 0.28 * p} />; })}
      {/* spektrum bergerak */}
      {SPEC.map((c, i) => Array.from({length: 10}, (_, k) => { const p = 0.5 + 0.5 * wave(t, 3, -k / 5 + i * 0.05 - 0.2), g = i === 3; return <path key={`${i}${k}`} d={strip(i, k / 10, (k + 1) / 10)} fill={c} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" style={{filter: `brightness(${(0.72 + 0.62 * p).toFixed(3)})`}} opacity={g ? 1 : 1} />; }))}
      {/* prisma */}
      <g stroke={LEAD} strokeWidth={11} strokeLinejoin="round"><path d={`M${PRX[0] - 20} ${PRX[1] - 60}L${PRX[0] + 160} ${PRX[1] + 288}H${PRX[0] - 210}Z`} fill="url(#pz)" /><path d={`M${PRX[0] - 20} ${PRX[1] - 60}L${PRX[0] - 40} ${PRX[1] + 170}L${PRX[0] - 210} ${PRX[1] + 288}M${PRX[0] - 40} ${PRX[1] + 170}L${PRX[0] + 160} ${PRX[1] + 288}`} fill="none" strokeWidth={8} /></g>
      <path d={`M${PRX[0] - 34} ${PRX[1] - 10}L${PRX[0] - 54} ${PRX[1] + 160}L${PRX[0] - 160} ${PRX[1] + 236}Z`} fill="#fff" opacity={0.35 + 0.3 * wave(t, 3)} />
      {/* daun */}
      <g transform={`translate(${LF.x} ${LF.y}) rotate(16)`}>
        <path d={`M${Array.from({length: 41}, (_, i) => leafEdge(i / 40, -1)).join('L')}L${Array.from({length: 41}, (_, i) => leafEdge(1 - i / 40, 1)).join('L')}Z`} fill={LEAD} stroke={LEAD} strokeWidth={26} strokeLinejoin="round" />
        {CELLS.map((c, i) => { const abs = Math.max(0, wave(t, 3, -0.55 - (c.s < 0 ? (3 - c.j) : 3 + c.j) * 0.09 - c.v * 0.15)), h = 96 + c.c * 44 - c.j * 6 + (1 - c.v) * 14, l = 27 + c.c * 15 + (c.s > 0 ? 8 : 0) + abs * 20; return <path key={i} d={c.d} fill={`hsl(${h} ${62 + abs * 14}% ${l}%)`} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" />; })}
        <path d="M0 520V-500" stroke={LEAD} strokeWidth={22} strokeLinecap="round" /><path d="M0 510V-470" stroke="#e8f08a" strokeWidth={7} strokeLinecap="round" />
        {/* gula terhasil: butir kuning naik di urat tengah */}
        {[0, 1, 2, 3, 4, 5].map((k) => { const u = (t * 2 + k / 6) % 1; return <circle key={k} cy={-440 + u * 900} r={13 * Math.sin(Math.PI * u) + 1} fill="#ffd84a" stroke={LEAD} strokeWidth={4} opacity={Math.min(1, Math.sin(Math.PI * u) * 4)} />; })}
      </g>
      <rect width={W} height={H} filter="url(#tx)" opacity={0.16} />
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
