import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** dinding herba dapur dengan lengan kecil memetik | lengan gelongsor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const PT = N(3).flatMap((r) => N(5).map((c) => ({r, c, k: (r * 5 + c * 3) % 4, s: 11 + r * 5 + c})));
const S0: React.FC = () => {
  const t = useT();
const SQ = [[4, 0], [1, 1], [3, 2], [0, 0]], q = t * 4, n = Math.floor(q), u = q - n, A = SQ[n], B = SQ[(n + 1) % 4], m = ss(0.5, 0.92, u), gx = (c: number) => 830 + c * 215, gy = (r: number) => 330 + r * 290, X = mix(gx(A[0]), gx(B[0]), m), Y = mix(gy(A[1]), gy(B[1]), m), rc = trap(u, 0.06, 0.2, 0.3, 0.46), gr = trap(u, 0.2, 0.25, 0.5, 0.62);
const pp = (d: string, f: string, k: string | number, o = 0.22) => <g key={k}><path d={d} fill="#3c2414" opacity={o} transform="translate(7 10)" /><path d={d} fill={f} /></g>;
const leaf = (k: number, s: number, x: number) => <>{N(9).map((i) => { const a = -64 + i * 16 + 4 * wave(t, 2, i * 0.1 + s * 0.07) + x * 0, L = (k === 1 ? 128 : 96) + (i * 37 % 30); return <g key={i} transform={`rotate(${a})`}>{k === 0 ? pp(`M0 0C-34 -30 -30 ${-L * 0.8} 0 ${-L}C30 ${-L * 0.8} 34 -30 0 0Z`, i % 2 ? '#3f8a4a' : '#66ad58', i, 0.15) : k === 1 ? <path d={`M0 0Q${6} ${-L * 0.6} ${i - 4} ${-L}`} stroke={i % 2 ? '#4f9a5a' : '#8cc06a'} strokeWidth={12} strokeLinecap="round" fill="none" /> : k === 2 ? <><path d={`M0 0V${-L}`} stroke="#5f7f4a" strokeWidth={6} />{N(4).map((j) => <circle key={j} cx={(j % 2 ? 1 : -1) * 13} cy={-L + j * 20} r={14} fill={(i + j) % 2 ? '#79a86a' : '#a6c98a'} />)}</> : pp(`M0 0Q-26 ${-L * 0.5} 0 ${-L}Q26 ${-L * 0.5} 0 0Z`, i % 2 ? '#8a5aa0' : '#5f9a6a', i, 0.15)}</g>; })}</>;
return <>
  <rect width={W} height={H} fill="#f4e6cf" />{pp('M-20 -20H640L600 1100H-20Z', '#f9efdd', 'bg')}{pp('M690 40L1890 20L1900 1060L680 1050Z', '#e7c9a0', 'pn')}<path d={N(7).map((i) => `M700 ${160 + i * 150}H1890`).join('')} stroke="#d9b688" strokeWidth={6} />
  {N(3).map((r) => pp(`M720 ${gy(r) + 128}L1870 ${gy(r) + 122}V${gy(r) + 148}L720 ${gy(r) + 152}Z`, '#a86a3c', `s${r}`))}
  {PT.map((p, i) => { const sel = SQ.findIndex((z) => z[0] === p.c && z[1] === p.r), w = sel >= 0 ? mod(t - sel / 4) : 1, sz = sel >= 0 ? 0.66 + 0.34 * ss(0.2, 0.95, w) + (w < 0.055 ? 0.34 * (1 - ss(0.03, 0.055, w)) * (1 - 0) : 0) : 1; return <g key={i} transform={`translate(${gx(p.c)} ${gy(p.r) + 124})`}><g transform={`translate(0 -84) scale(${Math.min(1, sz)})`}>{leaf(p.k, p.s, 0)}</g>{pp('M-58 -92H58L44 2H-44Z', ['#c8643c', '#e0a04a', '#4f8f8a', '#b04a36'][(p.c + p.r) % 4], 'p')}{pp('M-66 -106H66V-80H-66Z', sh(['#c8643c', '#e0a04a', '#4f8f8a', '#b04a36'][(p.c + p.r) % 4], 0.15), 'q')}<path d="M-30 -60Q0 -40 30 -60" stroke="#fff3df" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /></g>; })}
  {pp('M700 8H1900V40H700Z', '#3f5a64', 'rl')}{pp(`M${X - 62} 0H${X + 62}V64H${X - 62}Z`, '#26404a', 'cr')}<path d={`M${X} 60V${Y - 128}`} stroke="#26404a" strokeWidth={22} /><path d={`M${X - 4} 60V${Y - 128}`} stroke="#5f8490" strokeWidth={7} />{N(Math.max(1, Math.floor((Y - 190) / 60))).map((i) => <circle key={i} cx={X} cy={90 + i * 60} r={8} fill="#e0a04a" />)}
  <g transform={`translate(${X} ${Y - 128 + rc * 56})`}>{gr > 0 && <g transform={`translate(0 56) rotate(180) scale(0.62)`} opacity={Math.min(1, gr * 2)}>{N(4).map((i) => <g key={i} transform={`rotate(${180 - 36 + i * 24}) translate(0 20)`}>{pp('M0 0C-34 -30 -30 -76 0 -96C30 -76 34 -30 0 0Z', i % 2 ? '#3f8a4a' : '#66ad58', i, 0.15)}</g>)}</g>}{pp('M-34 -24H34V16H-34Z', '#e0703a', 'h')}<path d={`M-22 14L${-34 + 16 * gr} 44L${-16 + 10 * gr} 66M22 14L${34 - 16 * gr} 44L${16 - 10 * gr} 66`} stroke="#26404a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  <Gr c="#3c2414" o={0.14} n={900} />
</>;
};

export const Z0692GreenhouseKitchen: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
