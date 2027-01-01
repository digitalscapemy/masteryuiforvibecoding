import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** pahat mengukir garis blok kayu jadi matahari | alur tumbuh, serpih */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const CX = 1260, CY = 760, LN = (() => { const o: number[][] = []; for (let i = 0; i < 31; i++) { const a = Math.PI + (i / 30) * Math.PI, r0 = 250 + (i % 2) * 20, r1 = i % 2 ? 560 : 690; o.push(i % 2 ? [a, r0, r1] : [a, r1, r0]); } return o; })();
const S0: React.FC = () => {
  const t = (useT() + 0.5) % 1;
const B = 0.84, q = Math.min(0.9999, t / B) * LN.length, n = Math.floor(q), f = q - n, fl = 1 - ss(0.88, 0.98, t), pt = (a: number, r: number) => [CX + Math.cos(a) * r, CY + Math.sin(a) * r], wed = (a: number, r0: number, r1: number) => { const A = Math.min(r0, r1), D = Math.max(r0, r1), w = 0.03; return `M${pt(a - w, A).join(' ')}Q${pt(a, A - 12).join(' ')} ${pt(a + w, A).join(' ')}L${pt(a + w * 0.16, D).join(' ')}L${pt(a - w * 0.16, D).join(' ')}Z`; };
const L = LN[n], cr = mix(L[1], L[2], f), P = t < B ? pt(L[0], cr) : [mix(pt(LN[30][0], LN[30][2])[0], pt(LN[0][0], LN[0][1])[0], ss(B, 1, t)), mix(pt(LN[30][0], LN[30][2])[1], pt(LN[0][0], LN[0][1])[1], ss(B, 1, t)) - 80 * Math.sin(Math.PI * ss(B, 1, t))], ta = L[0] * 180 / Math.PI + (L[2] > L[1] ? 180 : 0);
return <>
  <rect width={W} height={H} fill="#1d1a1a" /><path d={N(30).map((i) => `M-10 ${i * 38}C480 ${i * 38 + 24 * Math.sin(i)} 1200 ${i * 38 - 30 * Math.cos(i * 1.3)} 1940 ${i * 38 + 10}`).join('')} stroke="#2b2626" strokeWidth={7} fill="none" /><path d="M-10 890H1930V1100H-10Z" fill="#171414" />
  <g opacity={fl}>{LN.slice(0, n).map((l, i) => <path key={i} d={wed(l[0], l[1], l[2])} fill={i % 2 ? '#e9c48a' : '#f2dcb0'} />)}{t < B && <path d={wed(L[0], L[1], cr)} fill="#f2dcb0" />}</g>
  <path d={`M${CX - 210} ${CY}A210 210 0 0 1 ${CX + 210} ${CY}Z`} fill="#e04a2c" /><path d={N(9).map((i) => `M${CX - 190 + i * 8} ${CY - 20 - i * 20}H${CX + 190 - i * 8}`).join('')} stroke="#f27a4c" strokeWidth={7} strokeLinecap="round" strokeDasharray="70 18" />
  {N(6).map((i) => <path key={i} d={`M${-40 - mod(t * (i % 2 ? 2 : 1), 1) * 240} ${CY + 24 + i * 46}${N(10).map(() => 'q60 -22 120 0t120 0').join('')}`} stroke={i % 2 ? '#e9c48a' : '#f2dcb0'} strokeWidth={9 - i * 0.6} fill="none" strokeLinecap="round" pathLength={2400} strokeDasharray={`${150 - i * 10} ${90 + i * 10}`} />)}
  {N(9).map((i) => { const u = mod(t * 6 + i / 9), s = i % 2 ? 1 : -1; return <path key={i} d={`M0 0q16 -22 32 0q-12 18 -24 4q4 -12 12 -4`} stroke="#f2dcb0" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(${P[0] + s * u * (50 + i * 12)} ${P[1] - 60 * u + 170 * u * u}) rotate(${u * 300 * s})`} opacity={t < B ? 1 - u : 0} />; })}
  <g transform={`translate(${P[0]} ${P[1]}) rotate(${ta + 0})`}><g transform="rotate(0)"><path d="M0 0L64 -15L150 -11V11L64 15Z" fill="#cfd8de" /><path d="M0 0L64 -15L150 -11V-3L60 -3Z" fill="#fff" /><path d="M146 -19Q176 -22 190 -17C260 -40 330 -36 350 0C330 36 260 40 190 17Q176 22 146 19Z" fill="#b5602f" /><path d="M196 -14C256 -32 310 -28 332 -6" stroke="#e39a62" strokeWidth={8} fill="none" strokeLinecap="round" /><rect x={146} y={-20} width={22} height={40} rx={5} fill="#e0b04a" /></g></g>
  <Gr c="#f2dcb0" o={0.13} n={600} />
</>;
};

export const Z0710GougeSunrise: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
