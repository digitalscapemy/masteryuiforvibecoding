import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: enzim ATP sintase sebagai motor; cincin c berputar, batang condong, kepala tiga pasang berdenyut, proton mengalir turun. */
const r = mulberry32(369), CX = 1230, MY = 640;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a: string, b: string, u: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`; };
const pt = (p: number[][]) => p.map((q) => q.slice(0, 2).map((v) => v.toFixed(1)).join(',')).join(' ');
const BGT = Array.from({length: 15}, (_, i) => Array.from({length: 9}, (_, j) => [i * 150 - 90 + (r() - 0.5) * 80, j * 150 - 60 + (r() - 0.5) * 80, r()]));
const PR = Array.from({length: 26}, () => ({x: (r() - 0.5) * 900, p: r(), k: 1 + Math.floor(r() * 2), s: r()}));
/** Prisma silinder bersegi: n sisi, cahaya dari kiri. */
const Cyl: React.FC<{R: number; r2: number; y0: number; y1: number; n: number; a: number; lo: string; hi: string; alt?: [string, string]; e?: number}> = ({R, r2, y0, y1, n, a, lo, hi, alt, e = 0.3}) => {
  const F = Array.from({length: n}, (_, i) => { const q = a + (i / n) * TAU, w = q + TAU / n, m = (q + w) / 2; return {i, z: Math.sin(m), l: 0.5 - 0.42 * Math.cos(m) + 0.12 * Math.sin(m), p: [[Math.cos(q) * R, y0 + Math.sin(q) * R * e], [Math.cos(w) * R, y0 + Math.sin(w) * R * e], [Math.cos(w) * r2, y1 + Math.sin(w) * r2 * e], [Math.cos(q) * r2, y1 + Math.sin(q) * r2 * e]]}; }).filter((f) => f.z > -0.1).sort((x, y) => x.z - y.z);
  return <g strokeLinejoin="round">{F.map((f) => { const [A, B] = alt && f.i % 2 ? alt : [lo, hi], c1 = mix(A, B, f.l), c2 = mix(A, B, f.l - 0.13); return <g key={f.i}><polygon points={pt([f.p[0], f.p[1], f.p[2]])} fill={c1} stroke={c1} strokeWidth={1.5} /><polygon points={pt([f.p[0], f.p[2], f.p[3]])} fill={c2} stroke={c2} strokeWidth={1.5} /></g>; })}<polygon points={pt(Array.from({length: n}, (_, i) => { const q = a + (i / n) * TAU; return [Math.cos(q) * R, y0 + Math.sin(q) * R * e]; }))} fill={mix(lo, hi, 0.95)} /></g>;
};

export const D369AtpMotor: React.FC = () => {
  const t = useT(), a = TAU * t * 1, sh = 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="g"><stop offset="0" stopColor="#ffb35a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb35a" stopOpacity="0" /></radialGradient><linearGradient id="v"><stop offset="0" stopColor="#0c1c4a" stopOpacity="0.55" /><stop offset="0.5" stopColor="#0c1c4a" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="#16306e" />{BGT.slice(0, -1).map((c, i) => c.slice(0, -1).map((p, j) => { const q = BGT[i + 1][j], s = BGT[i][j + 1], u = BGT[i + 1][j + 1], f = (k: number) => mix('#0f2358', '#3a6fc4', 0.18 + 0.4 * (j / 8) + 0.25 * k + 0.05 * wave(t, 1, k) - 0.02 * Math.abs(i - 8)); return <g key={`${i}${j}`}><polygon points={pt([p, q, s])} fill={f(p[2])} stroke={f(p[2])} /><polygon points={pt([q, u, s])} fill={f(u[2])} stroke={f(u[2])} /></g>; }))}
      <circle cx={CX} cy={430} r={620} fill="url(#g)" />
      {/* membran low-poly */}
      {Array.from({length: 27}, (_, i) => { const x = i * 76 - 20; if (Math.abs(x - CX - 40) < 230) return null; const b = 7 * wave(t, 1, i * 0.05), z = i % 2 ? 14 : 0; return [-1, 1].map((d) => { const y = MY + d * 92 + b + z, c = d < 0 ? ['#7fd0d6', '#2f8fa3'] : ['#5fb4c0', '#1f6f86']; return <g key={`${i}${d}`}>{[-14, 14].map((o) => <polygon key={o} points={pt([[x + o - 6, y - d * 20], [x + o + 6, y - d * 20], [x + o + 4 * wave(t, 2, i * 0.13), y - d * 88]])} fill="#f3d49a" opacity={0.85} />)}<polygon points={pt([[x - 34, y], [x, y - 32], [x, y + 32]])} fill={c[0]} /><polygon points={pt([[x + 34, y], [x, y - 32], [x, y + 32]])} fill={c[1]} /></g>; }); })}
      <g transform={`translate(${CX} 0)`}>
        {/* proton di kiri subunit a: turun melalui */}
        {/* stator b belakang */}
        <polygon points={pt([[216, MY - 60], [250, MY - 74], [236, 200], [206, 210]])} fill="#2a9a86" /><polygon points={pt([[250, MY - 74], [272, MY - 56], [256, 214], [236, 200]])} fill="#176a5e" />
        {/* cincin c berputar */}
        <Cyl R={148} r2={148} y0={MY - 118} y1={MY + 118} n={20} a={a} lo="#1f4fa8" hi="#8fc4ff" alt={['#c2501f', '#ffc07a']} />
        {/* subunit a */}
        <polygon points={pt([[128, MY - 104], [226, MY - 122], [248, MY + 88], [150, MY + 116]])} fill="#3fb89f" /><polygon points={pt([[226, MY - 122], [290, MY - 88], [300, MY + 74], [248, MY + 88]])} fill="#1f7f6e" /><polygon points={pt([[128, MY - 104], [226, MY - 122], [180, MY]])} fill="#6fdcc2" />
        {/* batang condong: ikut putaran */}
        <g transform={`translate(${sh * 0.3 * Math.cos(a)} 0)`}><Cyl R={34} r2={46} y0={330} y1={MY - 104} n={6} a={a} lo="#7a3a12" hi="#ffd9a0" /></g>
        <Cyl R={74} r2={86} y0={MY - 160} y1={MY - 104} n={9} a={a} lo="#8a4012" hi="#ffb86b" />
        {/* kepala: 6 kelopak alfa/beta, membesar mengikut sudut batang */}
        {Array.from({length: 6}, (_, i) => { const q = (i / 6) * TAU + 0.5, z = Math.sin(q); return {i, q, z}; }).sort((m, n) => m.z - n.z).map(({i, q, z}) => { const op = Math.max(0, Math.cos(a - q)), x = Math.cos(q) * (118 + 16 * op), y = 300 + z * 38, w = 82, be = i % 2, lo = be ? '#a83a1c' : '#c98a1c', hi = be ? '#ff9a6b' : '#ffe08a', L = 0.55 - 0.32 * Math.cos(q) * -1 * -1; return <g key={i} transform={`translate(${x} ${y})`} strokeLinejoin="round">{[[[-w, -20], [-w * 0.4, -128], [0, -20], L + 0.35], [[-w * 0.4, -128], [w * 0.45, -122], [0, -20], L + 0.22], [[w * 0.45, -122], [w, -10], [0, -20], L - 0.05], [[-w, -20], [0, -20], [-w * 0.5, 104], L + 0.1], [[0, -20], [w * 0.5, 98], [-w * 0.5, 104], L - 0.08], [[0, -20], [w, -10], [w * 0.5, 98], L - 0.26]].map((f, k) => <polygon key={k} points={pt(f.slice(0, 3) as number[][])} fill={mix(lo, hi, f[3] as number)} stroke={mix(lo, hi, f[3] as number)} strokeWidth={2} />)}{be ? <circle cy={6} r={17 * op} fill="#fff6d0" opacity={0.95} /> : null}</g>; })}
        {/* ATP keluar: tiga segi tiga bersambung */}
        {[0, 1, 2].map((k) => { const q = (t * 1 - (((k * 2 + 1) / 6) + 0.5 / TAU) + 2) % 1, e = q, x = Math.cos(((k * 2 + 1) / 6) * TAU + 0.5) * 150 * (1 + 2.4 * e) , y = 300 - 260 * e * (1 - 0.3 * e) + 20; return <g key={k} transform={`translate(${x} ${y}) rotate(${e * 220})`} opacity={Math.min(1, q * 12) * Math.min(1, (1 - q) * 3)}><polygon points="0,-24 24,-6 15,22 -15,22 -24,-6" fill="#6fdcc2" />{[0, 1, 2].map((j) => <polygon key={j} points={pt([[30 + j * 30, 8], [44 + j * 30, -16], [58 + j * 30, 8]])} fill={['#ffe08a', '#ffc04a', '#ff8a4a'][j]} />)}</g>; })}
      </g>
      {/* proton: atas -> cincin -> bawah */}
      {PR.map((p, i) => { const q = (t * p.k + p.p) % 1, x0 = CX + 176 + p.x * 0.6, u = q < 0.4 ? q / 0.4 : 1, x = q < 0.4 ? x0 + (CX + 176 - x0) * u * u : CX + 176 - (q > 0.6 ? 0 : 0) + (q > 0.6 ? p.x * 0.5 * ((q - 0.6) / 0.4) ** 1.5 : 0), y = q < 0.4 ? 1040 - 300 * u : q < 0.6 ? 740 - ((q - 0.4) / 0.2) * 210 : 530 - 0; const Y = q > 0.6 ? 530 - ((q - 0.6) / 0.4) * 120 : y; return <g key={i} transform={`translate(${x} ${Y}) rotate(${q * 360})`} opacity={Math.min(1, q * 6) * Math.min(1, (1 - q) * 4)}><polygon points="0,-17 15,-8 15,9 0,17 -15,9 -15,-8" fill="#ff6f8f" /><polygon points="0,-17 15,-8 0,0 -15,-8" fill="#ffc2cf" /><path d="M-7 2H7M0 -5V9" stroke="#fff" strokeWidth={3.5} /></g>; })}
      <rect width={W} height={H} fill="url(#v)" />
    </svg>
  );
};
