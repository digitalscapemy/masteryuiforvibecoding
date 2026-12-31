import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mesin arked isometrik mengamuk: skrin bertukar corak, butang berkelip, token melompat keluar dari slot. */
const S = 60, OX = 640, OY = 560;
const xy = (x: number, y: number, z = 0) => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
const p = (x: number, y: number, z = 0) => xy(x, y, z).map((v) => v.toFixed(1)).join(' ');
const F = (...q: [number, number, number][]) => 'M' + q.map((v) => p(...v)).join('L') + 'Z';
const TK = (() => { const r = mulberry32(19); return Array.from({length: 22}, () => ({p: r(), vx: 1.2 + r() * 3.6, vy: (r() - 0.35) * 3.4, h: 1.4 + r() * 2.4, k: 1 + Math.floor(r() * 2), s: r()})); })();
const FL = (() => { const o: [number, number, number][] = []; for (let i = -1; i < 27; i++) for (let j = -1; j < 14; j++) o.push([i, j, (i + j + 40) % 2]); return o; })();
// profil sisi (y,z) mesin; muka depan di y+
const PROF: [number, number][] = [[0, 0], [3.1, 0], [3.1, 2.7], [3.5, 3.1], [3.5, 3.4], [2.35, 3.95], [1.75, 6.5], [2.6, 6.9], [2.6, 7.9], [0, 7.9]];

export const Y348ArcadeHaywire: React.FC = () => {
  const t = useT(), sh = wave(t, 22) * 2.2, XW = 3.6;
  const face = (i: number) => { const a = PROF[i], b = PROF[i + 1]; return F([0, a[0], a[1]], [XW, a[0], a[1]], [XW, b[0], b[1]], [0, b[0], b[1]]); };
  const on = (u: number, a: [number, number], b: [number, number], v: number) => p(u * XW, a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v);
  const sA = PROF[5], sB = PROF[6], kA = PROF[4], kB = PROF[5], cell = (i: number, j: number) => { const u0 = 0.1 + i * 0.08, v0 = 0.1 + j * 0.1; return `M${on(u0, sA, sB, v0)}L${on(u0 + 0.074, sA, sB, v0)}L${on(u0 + 0.074, sA, sB, v0 + 0.09)}L${on(u0, sA, sB, v0 + 0.09)}Z`; };
  const mode = Math.floor(t * 4 + 0.5) % 4;
  return (
    <AbsoluteFill style={{background: '#ff7f66'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a80" /><stop offset="1" stopColor="#f0604f" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff1c4" stopOpacity="0.75" /><stop offset="1" stopColor="#fff1c4" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#wl)" /><path d={`M${p(-1.2, -1.2, 11)}L${p(27, -1.2, 11)}L${p(27, -1.2, 0)}L${p(-1.2, -1.2, 0)}Z`} fill="#f4735f" /><path d={`M${p(-1.2, -1.2, 11)}L${p(-1.2, 14, 11)}L${p(-1.2, 14, 0)}L${p(-1.2, -1.2, 0)}Z`} fill="#ff8b74" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${p(i * 2, -1.2, 0)}L${p(i * 2, -1.2, 11)}M${p(-1.2, i * 2, 0)}L${p(-1.2, i * 2, 11)}`} stroke="#ffb09c" strokeWidth={3} opacity={0.5} />)}
        {FL.filter(([i, j]) => Math.abs(xy(i, j)[0] - 960) < 1080 && xy(i, j)[1] < 1160).map(([i, j, k], n) => <path key={n} d={F([i - 0.2, j - 0.2, 0], [i + 0.8, j - 0.2, 0], [i + 0.8, j + 0.8, 0], [i - 0.2, j + 0.8, 0])} fill={k ? '#2a3a6e' : '#f7ead2'} />)}
        {/* neon dinding: bintang & petir */}
        {[[7, 7.4, 0], [10.4, 6.2, 1]].map(([x, z, k]) => { const [a, b] = xy(x, -1.15, z), o = 0.55 + 0.45 * wave(t, 4, k * 0.5); return <g key={k} transform={`matrix(0.866 0.5 0 1 ${a} ${b})`} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={k ? 'M14 -70L-34 12H-2L-14 74L36 -12H4Z' : 'M0 -66L19 -20L66 -18L30 12L42 58L0 32L-42 58L-30 12L-66 -18L-19 -20Z'} stroke="#fff1c4" strokeWidth={26} opacity={0.22 * o} /><path d={k ? 'M14 -70L-34 12H-2L-14 74L36 -12H4Z' : 'M0 -66L19 -20L66 -18L30 12L42 58L0 32L-42 58L-30 12L-66 -18L-19 -20Z'} stroke={k ? '#ffe066' : '#fff7e6'} strokeWidth={10} opacity={0.4 + 0.6 * o} /></g>; })}
        {/* bayang */}
        <path d={F([-0.3, 0, 0], [4.2, 0, 0], [5.4, 4.6, 0], [0.6, 4.6, 0])} fill="#121b40" opacity={0.4} />
        <g transform={`translate(${sh} ${-Math.abs(sh) * 0.5}) `}>
          {/* sisi kanan */}
          <path d={'M' + PROF.map(([y, z]) => p(XW, y, z)).join('L') + 'Z'} fill="#16224f" /><path d={'M' + [[0.3, 0.4], [2.8, 0.4], [2.8, 2.7], [1.6, 3.6], [1.2, 6.4], [0.3, 7.4]].map(([y, z]) => p(XW, y, z)).join('L') + 'Z'} fill="#24367a" /><path d={'M' + [[0.7, 6.2], [1.5, 4.8], [1.1, 4.7], [2.1, 2.6], [0.9, 4.1], [1.25, 4.2]].map(([y, z]) => p(XW, y, z)).join('L') + 'Z'} fill="#ffe066" />
          {/* muka-muka depan */}
          <path d={face(1)} fill="#31479c" /><path d={face(2)} fill="#1b2a63" /><path d={face(3)} fill="#f7ead2" /><path d={face(4)} fill="#25367c" /><path d={face(5)} fill="#131c42" /><path d={face(6)} fill="#0e1533" /><path d={face(7)} fill="#fff1c4" /><path d={face(8)} fill="#3f58b8" />
          {/* papan tajuk menyala tanpa teks */}
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${p(0.25 + i * 0.36, 2.61, 7.05)}L${p(0.5 + i * 0.36, 2.61, 7.05)}L${p(0.5 + i * 0.36, 2.61, 7.75)}L${p(0.25 + i * 0.36, 2.61, 7.75)}Z`} fill={['#ff5a4a', '#ffb23f', '#2ec4b6'][(i + Math.floor(t * 24)) % 3]} />)}
          {/* skrin */}
          {Array.from({length: 80}, (_, n) => { const i = n % 10, j = Math.floor(n / 10), a = Math.sin(i * 0.9 + 6.283 * 4 * t) + Math.sin(j * 0.8 - 6.283 * 3 * t), b = ((i * 7 + j * 13 + Math.floor(t * 40) * 11) % 17) / 17; const c = mode % 2 ? (b < 0.33 ? '#ff4d5e' : b < 0.5 ? '#ffe066' : b < 0.62 ? '#fff' : '#1a1030') : a > 0.8 ? '#ffe066' : a > 0 ? '#2ec4b6' : a > -0.9 ? '#2d6cdf' : '#7a3fd0'; return <path key={n} d={cell(i, j)} fill={c} />; })}
          {mode % 2 === 1 && (() => { const q = [0.5, 0.5]; const [a, b] = on(q[0], sA, sB, q[1]).split(' ').map(Number); return <g transform={`matrix(0.866 0.5 0 1 ${a} ${b}) scale(${1 + 0.08 * wave(t, 12)})`}><path d="M0 -54L54 40H-54Z" fill="#ff2f45" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><path d="M0 -20V12M0 26v1" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>; })()}
          {/* konsol: kayu ria + butang */}
          {(() => { const [a, b] = on(0.22, kA, kB, 0.5).split(' ').map(Number), w = 20 * wave(t, 9), z = 9 * wave(t, 7); return <g><ellipse cx={a} cy={b} rx={26} ry={15} fill="#131c42" /><path d={`M${a} ${b}L${a + w} ${b - 56 + z}`} stroke="#8fa3e0" strokeWidth={12} strokeLinecap="round" /><circle cx={a + w} cy={b - 64 + z} r={21} fill="#ff4d5e" /><circle cx={a + w - 7} cy={b - 71 + z} r={6} fill="#fff" opacity={0.8} /></g>; })()}
          {[[0.48, 0.35], [0.62, 0.35], [0.76, 0.35], [0.52, 0.72], [0.66, 0.72], [0.8, 0.72]].map(([u, v], i) => { const [a, b] = on(u, kA, kB, v).split(' ').map(Number), d = Math.sin(6.283 * (8 * t + i * 0.37)) > 0; return <g key={i}><ellipse cx={a} cy={b} rx={17} ry={10} fill="#131c42" /><ellipse cx={a} cy={b - (d ? 7 : 2)} rx={13} ry={8} fill={d ? ['#ffe066', '#ff4d5e', '#2ec4b6'][i % 3] : '#8b93b8'} /></g>; })}
          {/* pintu syiling */}
          <path d={F([0.9, 3.12, 0.5], [2.7, 3.12, 0.5], [2.7, 3.12, 2.3], [0.9, 3.12, 2.3])} fill="#1b2a63" stroke="#8fa3e0" strokeWidth={4} />{[1.3, 2].map((x) => <path key={x} d={F([x, 3.13, 1.6], [x + 0.35, 3.13, 1.6], [x + 0.35, 3.13, 2.05], [x, 3.13, 2.05])} fill={wave(t, 8, x) > 0 ? '#ff4d5e' : '#ffb23f'} />)}<path d={F([1.2, 3.13, 0.7], [2.4, 3.13, 0.7], [2.4, 3.13, 1.25], [1.2, 3.13, 1.25])} fill="#0b112b" />
        </g>
        {/* timbunan token di lantai */}
        {Array.from({length: 26}, (_, i) => { const a = i * 2.4, r = 0.25 + (i / 26) * 1.9, [x, y] = xy(2 + Math.cos(a) * r, 4.7 + Math.sin(a) * r * 0.8, 0.05); return <g key={i}><ellipse cx={x} cy={y + 5} rx={20} ry={12} fill="#a86512" /><ellipse cx={x} cy={y} rx={20} ry={12} fill="#ffc94a" /><path d={`M${x} ${y - 6}l7 6 -7 6 -7 -6Z`} fill="#e0922a" /></g>; })}
        {/* token melompat */}
        {TK.map((q, i) => { const k = (t * q.k * 2 + q.p) % 1, z = 1 + q.h * 4 * k * (1 - k) - k * 1, [x, y] = xy(1.8 + q.vx * k, 3.2 + (1.6 + q.vy) * k, Math.max(0.05, z)), sp = Math.cos(k * 22 + q.s * 6), o = Math.min(1, k * 12) * Math.min(1, (1 - k) * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${q.s * 60 - 30}) scale(${o})`}><ellipse rx={21} ry={Math.max(4, 21 * Math.abs(sp))} cy={4} fill="#a86512" /><ellipse rx={21} ry={Math.max(4, 21 * Math.abs(sp))} fill="#ffd769" /><path d={`M0 ${-10 * Math.abs(sp)}L10 0L0 ${10 * Math.abs(sp)}L-10 0Z`} fill="#e0922a" /></g>; })}
        <circle cx={xy(2, 2.4, 5)[0]} cy={xy(2, 2.4, 5)[1]} r={330} fill="url(#gl)" opacity={0.22 + 0.1 * wave(t, 8)} />
      </svg>
    </AbsoluteFill>
  );
};
