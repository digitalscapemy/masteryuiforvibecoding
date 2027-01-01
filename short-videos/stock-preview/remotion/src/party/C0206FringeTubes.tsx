import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** tiub kembung berjumbai meliuk | tiup angin meliuk liar | tapak pembukaan | depan | poster pop | merah, kuning, biru langit | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
const T = [[330, '#ff3b3b', 0, 1], [700, '#ffd02e', 0.3, 0.86], [1180, '#2f6bff', 0.62, 0.94], [1560, '#ff5fb0', 0.15, 1.05]] as [number, string, number, number][];
const rays = Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU, b = ((i + 0.5) / 18) * TAU; return pl([[960, 1180], [960 + 2200 * Math.cos(a), 1180 + 2200 * Math.sin(a)], [960 + 2200 * Math.cos(b), 1180 + 2200 * Math.sin(b)]]); });

export const C0206FringeTubes: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#ffe9c9" /><g fill="#ffdca6" transform={`rotate(${t * 20} 960 1180)`}>{rays.map((d, i) => <path key={i} d={d} />)}</g>
    {many(34, 9, (r) => [r() * W, r(), r() * 360, r()]).map((p, i) => { const u = md(p[1] + t); return <rect key={i} x={-9} y={-5} width={18} height={10} fill={['#ff3b3b', '#2f6bff', '#16b99a', '#ffd02e'][i % 4]} transform={`translate(${p[0] + wave(t, 2, p[3]) * 30} ${-30 + u * 960}) rotate(${p[2] + t * 720 * (i % 2 ? 1 : -1)})`} />; })}
    <path d="M0 900H1920V1080H0Z" fill="#16b99a" /><path d="M0 900H1920V924H0Z" fill="#0d8f78" />{Array.from({length: 13}, (_, i) => <path key={i} d={pl([[i * 160 - 40, 1080], [i * 160 + 30, 924], [i * 160 + 80, 924], [i * 160 + 50, 1080]])} fill="#0d8f78" opacity={0.3} />)}
    {T.map(([x, c, ph, s], k) => {
      const n = 15, mid = Array.from({length: n}, (_, j) => { const u = j / (n - 1), A = 165 * u * u * s; return [x + Math.sin(TAU * (3 * t - u * 0.85 + ph)) * A + Math.sin(TAU * (5 * t - u * 1.5 + ph * 2)) * A * 0.3, 884 - u * 620 * s + Math.abs(Math.sin(TAU * (3 * t + ph))) * 80 * u * u]; });
      const nrm = mid.map((m, j) => { const a = mid[Math.max(0, j - 1)], b = mid[Math.min(n - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
      const w = (j: number) => 54 * s * (1 - 0.12 * (j / n)) * (1 + 0.06 * Math.sin(TAU * (4 * t - j * 0.2)));
      const L = mid.map((m, j) => [m[0] + nrm[j][0] * w(j), m[1] + nrm[j][1] * w(j)]), R = mid.map((m, j) => [m[0] - nrm[j][0] * w(j), m[1] - nrm[j][1] * w(j)]), e = mid[n - 1], a = Math.atan2(mid[n - 1][1] - mid[n - 2][1], mid[n - 1][0] - mid[n - 2][0]), dk = mix(c, '#2a0636', 0.28);
      return <g key={k}><Sh x={x} y={948} r={180} k={0.18} o={0.5} c="#04372e" /><g stroke="#2b1238" strokeWidth={7} strokeLinejoin="round"><path d={sp(L) + 'L' + sp([...R].reverse()).slice(1) + 'Z'} fill={c} />
        {Array.from({length: 7}, (_, i) => { const b = a + (i - 3) * 0.3 + Math.sin(TAU * (6 * t + i * 0.17 + ph)) * 0.3, q = [e[0] + nrm[n - 1][0] * (3 - i) * 15 * s, e[1] + nrm[n - 1][1] * (3 - i) * 15 * s]; return <path key={i} d={`M${q[0] + nrm[n - 1][0] * 13} ${q[1] + nrm[n - 1][1] * 13}Q${q[0] + Math.cos(a) * 60} ${q[1] + Math.sin(a) * 60} ${q[0] + Math.cos(b) * 128 * s} ${q[1] + Math.sin(b) * 128 * s}Q${q[0] + Math.cos(a) * 40} ${q[1] + Math.sin(a) * 40} ${q[0] - nrm[n - 1][0] * 13} ${q[1] - nrm[n - 1][1] * 13}Z`} fill={i % 2 ? '#fff' : c} strokeWidth={3.5} />; })}</g>
        <path d={sp(R.slice(1, -1).map((p, j) => [p[0] + nrm[j + 1][0] * 15, p[1] + nrm[j + 1][1] * 15]))} stroke={dk} strokeWidth={17} fill="none" opacity={0.6} /><path d={sp(L.slice(1, -1).map((p, j) => [p[0] - nrm[j + 1][0] * 20, p[1] - nrm[j + 1][1] * 20]))} stroke="#fff" strokeWidth={9} fill="none" opacity={0.65} strokeLinecap="round" />
        {[4, 7, 10].map((j) => <path key={j} d={`M${L[j][0]} ${L[j][1]}Q${mid[j][0]} ${mid[j][1] + 16} ${R[j][0]} ${R[j][1]}`} stroke="#fff" strokeWidth={22} fill="none" />)}
        <g stroke="#2b1238" strokeWidth={7}><rect x={x - 88} y={872} width={176} height={82} rx={14} fill="#45315c" /><circle cx={x} cy={914} r={28} fill="#ffd02e" /></g>{[0, 1, 2].map((i) => <ellipse key={i} cx={x} cy={914} rx={24} ry={7} fill="#45315c" transform={`rotate(${t * 3600 + i * 60} ${x} 914)`} />)}</g>; })}
  </Svg></AbsoluteFill>;
};
