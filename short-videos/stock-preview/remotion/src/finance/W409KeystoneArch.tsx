import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lakaran pensel: batu kunci merah diturunkan melengkapkan gerbang batu, lalu diangkat semula. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const CX = 760, CY = 760, R0 = 330, R1 = 500, N = 11;
type Pt = [number, number];
const jit = (seed: number, p: Pt[], a = 3) => { const r = mulberry32(seed); return p.map(([x, y]) => [x + (r() - 0.5) * a, y + (r() - 0.5) * a] as Pt); };
const poly = (p: Pt[]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
/** Arsiran di dalam segi empat p (sisi 0-1 dan 3-2) ketumpatan n. */
const hatch = (seed: number, p: Pt[], n: number, dir = 0) => { const r = mulberry32(seed); let d = ''; for (let i = 0; i < n; i++) { const u = (i + r() * 0.7) / n, v = Math.min(1, u + 0.1 + r() * 0.12); const L = (a: Pt, b: Pt, k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; const a = dir ? L(p[0], p[3], u) : L(p[0], p[1], u), b = dir ? L(p[1], p[2], v) : L(p[3], p[2], v); const e = 0.86 + r() * 0.14; d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${(a[0] + (b[0] - a[0]) * e).toFixed(1)} ${(a[1] + (b[1] - a[1]) * e).toFixed(1)}`; } return d; };
const VOUS = Array.from({length: N}, (_, i) => { const a = Math.PI + (i / N) * Math.PI, b = Math.PI + ((i + 1) / N) * Math.PI, g = 0.006, q = (an: number, r: number): Pt => [CX + Math.cos(an) * r, CY + Math.sin(an) * r]; const p = jit(i + 1, [q(a + g, R0), q(b - g, R0), q(b - g, R1), q(a + g, R1)]); return {p, key: i === 5, h: hatch(i + 30, p, 15), h2: hatch(i + 60, p, i > 5 ? 16 : 5, 1), m: (a + b) / 2}; });
const BLK = (() => { const o: {p: Pt[]; h: string; h2: string}[] = []; [-1, 1].forEach((s) => { for (let j = 0; j < 4; j++) { const x0 = s < 0 ? CX - R1 - 6 : CX + R0 - 6, y = CY + 4 + j * 62; const cut = j % 2 ? 0.42 : 0.62; [[x0, x0 + 182 * cut], [x0 + 182 * cut + 5, x0 + 182]].forEach(([a, b], k) => { const p = jit(j * 9 + k + (s > 0 ? 50 : 0) + 100, [[a, y], [b, y], [b, y + 56], [a, y + 56]]); o.push({p, h: hatch(j * 7 + k + 200 + s, p, 13), h2: hatch(j * 5 + k + 300 + s, p, s > 0 ? 9 : 4, 1)}); }); } }); return o; })();
const GRASS = (() => { const r = mulberry32(44); return Array.from({length: 150}, () => [r() * W, 1000 + r() * 70, 14 + r() * 34, (r() - 0.5) * 20, r()]); })();
export const W409KeystoneArch: React.FC = () => {
  const t = useT(), dn = S((t - 0.32) * 26) * (1 - S((t - 0.82) * 46)), lift = (1 - dn) * 215, gap = (1 - dn) * 10, sw = wave(t, 2) * 3 * (1 - dn), boil = Math.floor(t * 40) % 4;
  const k = VOUS[5], kc: Pt = [CX, CY - R1];
  const imp = Math.max(0, 1 - Math.abs(t - 0.47) / 0.1);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="pp" cx="0.45" cy="0.4" r="0.8"><stop offset="0" stopColor="#fbf7ee" /><stop offset="1" stopColor="#e6ddcb" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 331) % 1920} cy={(i * 197) % 1080} r={1 + (i % 3)} fill="#b8a98d" opacity={0.25} />)}
      <g fill="none" stroke="#4a4a50" strokeLinecap="round" strokeLinejoin="round">
        {/* bukit + awan */}
        <path d="M0 860C200 780 330 800 480 850M1040 850C1220 740 1420 700 1600 770C1740 820 1840 800 1920 770" strokeWidth={3} opacity={0.55} />
        <path d={Array.from({length: 40}, (_, i) => `M${1130 + i * 20} ${810 - Math.sin(i / 13) * 70 + (i % 3) * 8}l-34 52`).join('')} strokeWidth={2} opacity={0.3} />
        {[[1450, 220, 1.1], [240, 170, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 30} ${y}) scale(${s})`} opacity={0.5} strokeWidth={3}><path d="M-150 30C-190 20 -170 -24 -132 -14C-120 -62 -50 -70 -30 -28C0 -58 60 -44 60 -8C110 -20 140 10 116 32Z" /><path d="M-120 44l-30 26M-70 44l-30 26M-20 44l-30 26M30 44l-30 26M80 44l-30 26" /></g>)}
        <path d="M0 1012C400 1000 1200 1022 1920 1006" strokeWidth={4} />
      </g>
      {/* tiang + gerbang */}
      {BLK.map((b, i) => <g key={i}><path d={poly(b.p)} fill="#f7f2e6" stroke="#2f2f36" strokeWidth={4} strokeLinejoin="round" /><path d={b.h} stroke="#55555c" strokeWidth={1.7} opacity={0.6} /><path d={b.h2} stroke="#3c3c44" strokeWidth={1.7} opacity={0.6} /></g>)}
      {VOUS.map((v, i) => v.key ? null : <g key={i} transform={`translate(${(i < 5 ? -1 : 1) * gap * (1 - Math.abs(i - 5) / 7)} ${gap * 0.5})`}><path d={poly(v.p)} fill="#f7f2e6" stroke="#2f2f36" strokeWidth={4.5} strokeLinejoin="round" /><path d={v.h} stroke="#55555c" strokeWidth={1.8} opacity={0.65} /><path d={v.h2} stroke="#33333b" strokeWidth={1.8} opacity={0.6} /><path d={poly(v.p)} transform={`translate(${boil % 2 ? 1.5 : -1} ${boil > 1 ? 1 : -1.5})`} fill="none" stroke="#2f2f36" strokeWidth={1.6} opacity={0.6} /></g>)}
      {/* perancah kayu */}
      <g fill="none" stroke="#7a6a55" strokeWidth={5} strokeLinecap="round" opacity={0.85 - dn * 0.35}><path d={`M${CX - R0 + 14} ${CY}A${R0 - 14} ${R0 - 14} 0 0 1 ${CX + R0 - 14} ${CY}`} strokeWidth={9} /><path d={`M${CX - R0 + 14} ${CY}H${CX + R0 - 14}M${CX} ${CY - R0 + 16}V1006M${CX - 170} ${CY - 268}V1006M${CX + 170} ${CY - 268}V1006M${CX - 170} ${CY}L${CX} ${CY - 220}L${CX + 170} ${CY}M${CX - 170} 1000L${CX} ${CY + 20}L${CX + 170} 1000`} /></g>
      {/* batu kunci */}
      <g transform={`translate(0 ${-lift}) rotate(${sw} ${kc[0]} ${kc[1] - 200})`}>
        <path d={`M${kc[0]} -700V${kc[1] - 92}`} stroke="#2f2f36" strokeWidth={6} strokeDasharray="16 5" /><circle cx={kc[0]} cy={kc[1] - 82} r={14} fill="none" stroke="#2f2f36" strokeWidth={6} />
        <path d={`M${kc[0]} ${kc[1] - 68}L${k.p[3][0]} ${k.p[3][1]}M${kc[0]} ${kc[1] - 68}L${k.p[2][0]} ${k.p[2][1]}`} stroke="#2f2f36" strokeWidth={4} />
        <path d={poly(k.p)} fill="#d9432f" stroke="#2f2f36" strokeWidth={5} strokeLinejoin="round" /><path d={k.h} stroke="#7d1a14" strokeWidth={2.2} opacity={0.75} /><path d={k.h2} stroke="#7d1a14" strokeWidth={2} opacity={0.4} /><path d={`M${k.p[0][0] + 8} ${k.p[0][1] - 10}L${k.p[3][0] + 14} ${k.p[3][1] + 12}`} stroke="#ff9a80" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      </g>
      <g stroke="#2f2f36" strokeWidth={4} strokeLinecap="round" opacity={imp}>{[-1, 1].map((s) => [0, 1, 2].map((i) => { const a = -Math.PI / 2 + s * (0.34 + i * 0.13), r = R1 + 24 + (1 - imp) * 30; return <path key={`${s}${i}`} d={`M${CX + Math.cos(a) * r} ${CY + Math.sin(a) * r}l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} />; }))}</g>
      {[[-90, 0.1], [70, 0.5], [130, 0.3], [-150, 0.7]].map(([x, p], i) => { const u = Math.min(1, Math.max(0, (t - 0.46 - p * 0.05) / 0.2)); return u > 0 && u < 1 ? <path key={i} d="M-8 4L-3 -8L8 -4L5 7Z" transform={`translate(${CX + x} ${CY - R0 + u * u * 560}) rotate(${u * 300})`} fill="#f7f2e6" stroke="#2f2f36" strokeWidth={3} opacity={1 - u} /> : null; })}
      <path d={GRASS.map(([x, y, h, l, p]) => `M${x} ${y}q${l * 0.3} ${-h * 0.5} ${l + wave(t, 2, p) * 6} ${-h}`).join('')} stroke="#55555c" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d={Array.from({length: 60}, (_, i) => { const x = 1180 + (i % 30) * 15, y = 1018 + Math.floor(i / 30) * 14; return `M${x} ${y}l-26 14`; }).join('')} stroke="#55555c" strokeWidth={2} opacity={0.35 + 0 * TAU} />
    </svg></AbsoluteFill>
  );
};
