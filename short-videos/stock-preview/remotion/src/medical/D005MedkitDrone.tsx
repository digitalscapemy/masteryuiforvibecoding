import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Dron low-poly membawa kotak ubat; permukaan bumi segi tiga bergerak satu petak. */
const NX = 15, NZ = 9, CW = 220;
const HGT = L(NX * NZ, 21, (r, i) => { const x = i % NX, d = Math.min(Math.abs(x - 7), 7); return (d < 1.5 ? 0 : (d - 1) * 34) * (0.5 + r() * 0.8) + r() * 12; });
const TREES = L(70, 33, (r) => ({x: r() * NX, z: r() * NZ, s: 0.6 + r() * 0.7}));
const hAt = (i: number, j: number) => HGT[mod(j, NZ) * NX + Math.min(NX - 1, Math.max(0, i))];
export const D005MedkitDrone: React.FC = () => {
  const t = useT(), sh = t * NZ;
  const pr = (x: number, y: number, z: number): [number, number] => { const d = 620 + z * 190, k = 900 / d; return [960 + (x - 7) * CW * k, 330 + (430 - y) * k]; };
  const rows = N(NZ + 2).map((n) => { const j = n - 1; const z0 = j - mod(sh), jj = Math.floor(sh) + j; return {z0, jj}; }).reverse();
  const rot = t * 360 * 40;
  const Rotor: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => <g transform={`translate(${x} ${y}) scale(${k} ${k * 0.3})`}><circle r={118} fill="#e4f2ef" opacity={0.28} /><circle r={118} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} /><g transform={`rotate(${rot})`}><path d="M-116 -10L0 -7L116 -12V8L0 9L-116 10Z" fill="#25343a" /></g><circle r={15} fill="#25343a" /></g>;
  return (
    <Sv bg="#cfe9e0">
      <defs><G id="sky" v s="0 #6fb9c9, .45 #bfe3da, 1 #f7efcf" /><G id="hz" v s="0 #eaf3df 0, .35 #eaf3df .95, 1 #eaf3df 0" /></defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <path d="M0 400L180 270L330 360L520 210L700 350L880 280L1090 380L1300 230L1480 340L1690 190L1920 360V520H0Z" fill="#9cc9c2" /><path d="M520 210L700 350L560 330ZM1300 230L1480 340L1330 330ZM1690 190L1920 360L1720 330ZM180 270L330 360L200 340Z" fill="#83b5b1" />
      {rows.map(({z0, jj}) => (
        <g key={jj}>
          {N(NX - 1).map((i) => {
            const a = pr(i, hAt(i, jj), z0), b = pr(i + 1, hAt(i + 1, jj), z0), c = pr(i, hAt(i, jj + 1), z0 + 1), d = pr(i + 1, hAt(i + 1, jj + 1), z0 + 1);
            const river = i === 6 || i === 7, sl = (hAt(i + 1, jj) - hAt(i, jj)) / 150, f = Math.min(1, Math.max(0, z0 / NZ)) * 0.75;
            const col = (e: number) => mix(river ? mix('#3aa6b4', '#8fdcd8', 0.4 + e) : mix('#2f7f55', '#a5cf6a', 0.45 + sl + e), '#eaf3df', f);
            const c1 = col(mod(i * 0.37 + mod(jj, NZ) * 0.61) * 0.25 - 0.1), c2 = col(mod(i * 0.71 + mod(jj, NZ) * 0.23) * 0.25 - 0.16);
            return <g key={i}><path d={P([a, b, c])} fill={c1} stroke={c1} /><path d={P([b, d, c])} fill={c2} stroke={c2} /></g>;
          })}
          {TREES.filter((q) => Math.floor(q.z) === mod(jj, NZ) && Math.abs(q.x - 7) > 1.6).map((q, k) => { const z = z0 + mod(q.z), g = hAt(Math.round(q.x), jj) * 0.8, [x, y] = pr(q.x, g, z), s = (q.s * 900) / (620 + z * 190) * 1.1, f = (z / NZ) * 0.7; return z > -0.6 ? <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -110L-34 6H0Z" fill={mix('#3f9a62', '#eaf3df', f)} /><path d="M0 -110L34 6H0Z" fill={mix('#236b48', '#eaf3df', f)} /></g> : null; })}
        </g>
      ))}
      <rect y={330} width={W} height={260} fill="url(#hz)" />
      <g transform={`translate(${1210 + 26 * wave(t, 1)} ${400 + 18 * wave(t, 2)}) rotate(${2.4 * wave(t, 1, 0.2)})`}>
        <path d="M-300 -86L0 -20L300 -86M-210 34L0 0L210 34" stroke="#33464d" strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M-300 -92L0 -28L300 -92" stroke="#7b9197" strokeWidth={6} fill="none" />
        <Rotor x={-300} y={-112} k={1} /><Rotor x={300} y={-112} k={1} /><path d="M-300 -112v30M300 -112v30M-210 6v30M210 6v30" stroke="#33464d" strokeWidth={14} />
        <path d="M-120 -30L-60 -74H60L120 -30L84 30H-84Z" fill="#f7fbfa" /><path d="M-120 -30L0 -14L120 -30L84 30H-84Z" fill="#c4d6d6" /><path d="M0 -14L120 -30L84 30H0Z" fill="#a9c0c1" /><path d="M-60 -74H60L0 -46Z" fill="#fff" /><circle cx={0} cy={6} r={16} fill="#1f2f36" /><circle cx={-4} cy={2} r={5} fill="#8fd8e6" />
        <path d="M-70 30L-86 74M70 30L86 74" stroke="#33464d" strokeWidth={9} />
        <path d="M-120 74H30V200H-120Z" fill="#35b184" /><path d="M30 74L120 54V174L30 200Z" fill="#1d7f5d" /><path d="M-120 74L-30 54H120L30 74Z" fill="#7fdcb5" /><path d={plus(-45, 137, 38)} fill="#fff" /><path d="M-120 112H30L120 92" stroke="#fff" strokeOpacity={0.25} strokeWidth={5} fill="none" />
        <Rotor x={-210} y={0} k={1.18} /><Rotor x={210} y={0} k={1.18} />
        <circle cx={-96} cy={-34} r={8} fill="#ff6a4d" opacity={0.4 + 0.6 * pulse(mod(t * 8), 0.5, 0.2)} /><circle cx={96} cy={-34} r={8} fill="#7dff8a" />
      </g>
    </Sv>
  );
};
