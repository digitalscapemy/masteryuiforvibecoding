import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir benang: gelang cendawan pada kain linen hijau, cendawan timbul bergilir mengikut bulatan; tengah kosong. */
const r = mulberry32(435);
const CX = 960, CY = 540;
const N = 16;
type S = [string, string, string];
/** Isian satin: garis benang selari dalam bentuk. */
const Satin: React.FC<{id: string; c: S; ang: number; b: [number, number, number, number]; gap?: number}> = ({id, c, ang, b, gap = 5.2}) => {
  const L = Math.hypot(b[2], b[3]) * 0.6, n = Math.ceil((2 * L) / gap);
  return <g clipPath={`url(#${id})`}><rect x={b[0]} y={b[1]} width={b[2]} height={b[3]} fill={c[1]} /><g transform={`translate(${b[0] + b[2] / 2} ${b[1] + b[3] / 2}) rotate(${ang})`}>{Array.from({length: n}, (_, i) => { const y = -L + i * gap; return <g key={i}><path d={`M${-L} ${y}H${L}`} stroke={c[i % 3 === 0 ? 0 : 1]} strokeWidth={gap * 0.72} /><path d={`M${-L} ${y + gap * 0.5}H${L}`} stroke={c[2]} strokeWidth={1.1} opacity={0.75} /></g>; })}</g></g>;
};
const CAP = ['M-74 0C-80 -66 -40 -104 0 -106C40 -104 80 -66 74 0C44 14 -44 14 -74 0Z', 'M-58 0C-50 -50 -26 -116 0 -124C26 -116 50 -50 58 0C30 12 -30 12 -58 0Z', 'M-86 -6C-70 -50 -30 -70 0 -70C30 -70 70 -50 86 -6C50 12 -50 12 -86 -6Z'];
const STEM = 'M-19 -6C-15 30 -20 62 -28 84C-10 96 12 96 28 84C20 62 15 30 19 -6Z';
const PALS: S[] = [['#f47b63', '#d8452f', '#8f2217'], ['#ffd98a', '#eaa63c', '#a96a1c'], ['#f7c3cf', '#e07f9d', '#a2476a'], ['#f3e6cf', '#cfae86', '#8f6b48']];
const LEAFC: S[] = [['#a9d97a', '#6fae4a', '#3d7430'], ['#c9ec9c', '#93c464', '#557f38']];
const sprigs = Array.from({length: 30}, (_, i) => { const a = (i / 30) * TAU + 0.08, out = i % 2; return {a, d: out ? 1.27 + r() * 0.05 : 0.73 - r() * 0.03, s: 0.7 + r() * 0.35, k: i % 3, p: r()}; });
const grass = Array.from({length: 620}, () => { const x = r() * W, y = r() * H, d = Math.hypot((x - CX) / 1.42, y - CY); return {x, y, d, a: -90 + (r() - 0.5) * 60, l: 12 + r() * 18, c: Math.floor(r() * 3)}; }).filter((g) => g.d > 292);
const corner = [[90, 110], [250, 60], [70, 280], [1830, 110], [1670, 60], [1850, 290], [90, 970], [250, 1030], [70, 800], [1830, 970], [1670, 1030], [1850, 800]];

export const F435FairyRing: React.FC = () => {
  const t = useT();
  const grow = (i: number) => { const u = (((t * 2 - i / N) % 1) + 1) % 1, e = u < 0.22 ? u / 0.22 : u < 0.62 ? 1 : 1 - (u - 0.62) / 0.38, q = e * e * (3 - 2 * e); return 0.5 + 0.5 * q + (u < 0.32 ? 0.13 * Math.sin((u / 0.32) * Math.PI) : 0); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#2f6b4f" /><path d="M0 3H6M6 9H12" stroke="#4a8a68" strokeWidth="4.4" /><path d="M3 6V12M9 0V6" stroke="#3b7a5a" strokeWidth="4.4" /><path d="M0 0H12M0 6H12M0 0V12M6 0V12" stroke="#1f4f3a" strokeWidth="0.9" /></pattern>
          <radialGradient id="vg" cx="0.42" cy="0.38" r="0.8"><stop offset="0" stopColor="#f2ffd9" stopOpacity="0.26" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#05231a" stopOpacity="0.6" /></radialGradient>
          {CAP.map((d, i) => <clipPath key={i} id={`c${i}`}><path d={d} /></clipPath>)}<clipPath id="st"><path d={STEM} /></clipPath><clipPath id="lf"><path d="M0 0C-26 -20 -28 -62 0 -92C28 -62 26 -20 0 0Z" /></clipPath><clipPath id="pt"><path d="M0 0C-20 -12 -22 -44 0 -56C22 -44 20 -12 0 0Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        {grass.map((g, i) => <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a + 7 * wave(t, 2, -g.x / 1300 + g.y / 1500)})`}><path d={`M0 2H${g.l}`} stroke="#123a2a" strokeWidth={5} strokeLinecap="round" opacity={0.6} /><path d={`M0 0H${g.l}`} stroke={['#7fbf62', '#a7d67c', '#5a9c56'][g.c]} strokeWidth={4} strokeLinecap="round" /></g>)}
        {/* jahitan larian bergerak */}
        <ellipse cx={CX} cy={CY} rx={420} ry={284} fill="none" stroke="#123a2a" strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-t * 44 * 4 + 1} pathLength={44 * 50} transform="translate(1 4)" opacity={0.6} /><ellipse cx={CX} cy={CY} rx={420} ry={284} fill="none" stroke="#f6e9b8" strokeWidth={6.5} strokeDasharray="26 18" strokeDashoffset={-t * 44 * 4} strokeLinecap="round" pathLength={44 * 50} />
        {sprigs.map((s, i) => <g key={i} transform={`translate(${CX + Math.cos(s.a) * 590 * s.d} ${CY + Math.sin(s.a) * 372 * s.d}) rotate(${(s.a * 180) / Math.PI + (s.d > 1 ? 90 : -90) + 5 * wave(t, 2, s.p)}) scale(${s.s * 0.8})`}>
          {s.k < 2 ? <>{[[-34, -8], [34, -8], [0, 0]].map(([a, y], k) => <g key={k} transform={`translate(0 ${y}) rotate(${a})`}><path d="M0 0C-26 -20 -28 -62 0 -92C28 -62 26 -20 0 0Z" fill="#0e2f22" opacity={0.4} transform="translate(4 7)" /><Satin id="lf" c={LEAFC[(k + s.k) % 2]} ang={k % 2 ? 34 : -34} b={[-30, -94, 60, 96]} /><path d="M0 0V-84" stroke="#2f6b34" strokeWidth={3} /></g>)}</> : <>{Array.from({length: 5}, (_, k) => <g key={k} transform={`rotate(${k * 72})`}><Satin id="pt" c={i % 4 ? ['#fff', '#f1ecf7', '#b9aecb'] : ['#c9b6f5', '#9a7fdd', '#5c449e']} ang={90} b={[-24, -58, 48, 60]} gap={4.4} /></g>)}{Array.from({length: 7}, (_, k) => <circle key={k} cx={Math.cos(k * 2.4) * 6 * Math.sqrt(k / 2)} cy={Math.sin(k * 2.4) * 6 * Math.sqrt(k / 2)} r={4.6} fill={k % 2 ? '#ffd45e' : '#f0a92e'} stroke="#a96a1c" strokeWidth={1} />)}</>}
        </g>)}
        {Array.from({length: N}, (_, i) => ({i, a: (i / N) * TAU - Math.PI / 2})).sort((p, q) => Math.sin(p.a) - Math.sin(q.a)).map(({i, a}) => {
          const g = grow(i), k = i % 3, p = PALS[i % 4], x = CX + Math.cos(a) * 600, y = CY + Math.sin(a) * 372 + 30;
          return <g key={i} transform={`translate(${x} ${y + 60}) rotate(${Math.cos(a) * 12 + 2 * wave(t, 2, i * 0.1)}) scale(${g * 1.02} ${g * 1.04}) translate(0 -84)`}>
            <path d={`${CAP[k]}${STEM}`} fill="#0b2a1e" opacity={0.42} transform="translate(8 13)" />
            <Satin id="st" c={['#fffaf0', '#ecdcc2', '#b39c7c']} ang={86} b={[-30, -8, 60, 104]} />
            <Satin id={`c${k}`} c={p} ang={i % 2 ? 72 : 106} b={[-90, -128, 180, 144]} />
            <path d={CAP[k]} fill="none" stroke={p[2]} strokeWidth={4} strokeDasharray="9 2.4" />
            {(k === 2 ? [[-40, -28], [0, -46], [38, -26], [-4, -16]] : [[-36, -34], [4, -70], [36, -36], [-6, -24]]).map(([a1, b1], q) => <g key={q}>{Array.from({length: 5}, (_, z) => <path key={z} d={`M${a1 - 9 + Math.abs(z - 2) * 2.4} ${b1 - 8 + z * 4}h${18 - Math.abs(z - 2) * 4.8}`} stroke={z % 2 ? '#fff' : '#ece4d4'} strokeWidth={4.2} strokeLinecap="round" />)}</g>)}
          </g>;
        })}
        {corner.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37 + 4 * wave(t, 1, i * 0.1)}) scale(0.95)`}>{Array.from({length: 6}, (_, k) => <g key={k} transform={`rotate(${k * 60})`}><Satin id="lf" c={LEAFC[(k + i) % 2]} ang={k % 2 ? 30 : -30} b={[-30, -94, 60, 96]} /></g>)}<circle r={13} fill={PALS[i % 3][1]} stroke={PALS[i % 3][2]} strokeWidth={3} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
