import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hologram: 11 hirisan imbasan otak paksi bertindan, terbuka seperti kipas; satu demi satu menyala dan diunjur ke skrin kiri. */
const r = mulberry32(386), N = 11, CX = 1260;
const sc = (i: number) => 0.55 + 0.45 * Math.sin(((i + 1.2) / (N + 1.4)) * Math.PI) ** 0.7;
// kontur otak paksi + lipatan
const OUT = Array.from({length: 73}, (_, k) => { const a = (k / 72) * TAU, R = 1 + 0.035 * Math.sin(a * 13) + 0.02 * Math.sin(a * 21 + 1); return [Math.cos(a) * 232 * R * (1 + 0.05 * Math.cos(a)), Math.sin(a) * 178 * R]; });
const path = (p: number[][], q = 1) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${(x * q).toFixed(1)} ${(y * q).toFixed(1)}`).join('') + 'Z';
const FD = Array.from({length: N}, () => Array.from({length: 26}, (_, k) => { const a = (k / 26) * TAU + r() * 0.1, d0 = 0.96, d1 = 0.6 + r() * 0.16, b = (r() - 0.5) * 0.3; return `M${(Math.cos(a) * 232 * d0).toFixed(0)} ${(Math.sin(a) * 178 * d0).toFixed(0)}Q${(Math.cos(a + b) * 232 * 0.82).toFixed(0)} ${(Math.sin(a + b) * 178 * 0.82).toFixed(0)} ${(Math.cos(a + b * 0.4) * 232 * d1).toFixed(0)} ${(Math.sin(a + b * 0.4) * 178 * d1).toFixed(0)}`; }).join(''));
const VT = ['M-50 -12C-90 -40 -120 -34 -128 -52C-96 -70 -46 -46 -14 -20ZM-50 12C-90 40 -120 34 -128 52C-96 70 -46 46 -14 20Z', 'M30 -12C70 -36 110 -28 118 -48C88 -62 40 -44 8 -20ZM30 12C70 36 110 28 118 48C88 62 40 44 8 20Z'];
const PT = Array.from({length: 70}, () => ({x: r(), p: r(), s: 1.5 + r() * 3, k: 1 + Math.floor(r() * 2)}));

export const D386SliceStack: React.FC = () => {
  const t = useT(), g = 0.5 - 0.5 * Math.cos(TAU * t), gap = 46 + 16 * g;
  const sel = (i: number) => Math.max(0, Math.cos(TAU * (t - i / N) * 1)) ** 18;
  const Slice: React.FC<{i: number; v: number}> = ({i, v}) => <g fill="none" strokeLinejoin="round"><path d={path(OUT)} fill={v > 0.03 ? '#2fe6ff' : '#5a3fd0'} fillOpacity={0.13 + 0.3 * v} stroke={v > 0.4 ? '#d9fbff' : '#6fd8ff'} strokeWidth={4.5} strokeOpacity={0.45 + 0.55 * v} /><path d={FD[i]} stroke="#b9a5ff" strokeWidth={8} opacity={0.2 + 0.4 * v} strokeLinecap="round" /><path d={FD[i]} stroke="#e9f9ff" strokeWidth={2.6} opacity={0.25 + 0.6 * v} strokeLinecap="round" /><path d="M-224 0H224" stroke="#e9f9ff" strokeWidth={3} opacity={0.3 + 0.4 * v} />{i > 2 && i < 9 && <path d={VT.join('')} fill="#0a0b2a" stroke="#8fe9ff" strokeWidth={3} opacity={0.6 + 0.4 * v} transform={`scale(${0.7 + 0.07 * (5 - Math.abs(5.5 - i))})`} />}<ellipse cx={96} cy={-70} rx={26} ry={20} fill="#ff5fc8" opacity={i > 3 && i < 8 ? 0.35 + 0.5 * v : 0} /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.65" cy="0.55" r="0.8"><stop offset="0" stopColor="#2a1c7a" /><stop offset="0.5" stopColor="#120f3f" /><stop offset="1" stopColor="#060618" /></radialGradient><linearGradient id="b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4fe6ff" stopOpacity="0.4" /><stop offset="1" stopColor="#7a5cff" stopOpacity="0" /></linearGradient><radialGradient id="p"><stop offset="0" stopColor="#dffcff" /><stop offset="0.4" stopColor="#4fe6ff" stopOpacity="0.7" /><stop offset="1" stopColor="#4fe6ff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 21}, (_, i) => <path key={i} d={`M${CX} 760L${CX + (i - 10) * 260} 1100`} stroke="#6a5cff" strokeWidth={2} opacity={0.35} />)}{[800, 846, 906, 984, 1080].map((y, i) => <path key={i} d={`M0 ${y}H${W}`} stroke="#6a5cff" strokeWidth={2} opacity={0.12 + i * 0.05} />)}
      <path d={`M${CX - 180} 930L${CX - 420} 90H${CX + 420}L${CX + 180} 930Z`} fill="url(#b)" opacity={0.7 + 0.15 * wave(t, 3)} /><ellipse cx={CX} cy={936} rx={330} ry={74} fill="#0d0c30" stroke="#6fd8ff" strokeWidth={5} /><ellipse cx={CX} cy={926} rx={250} ry={52} fill="url(#p)" opacity={0.7} />{[0, 1, 2].map((k) => { const q = (t * 3 + k / 3) % 1; return <ellipse key={k} cx={CX} cy={926} rx={120 + 200 * q} ry={26 + 44 * q} fill="none" stroke="#8fe9ff" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}
      {/* susunan: bawah ke atas */}
      {Array.from({length: N}, (_, i) => { const v = sel(i), y = 496 - (i - (N - 1) / 2) * gap, s = sc(i) * 1.28, w = 9 * wave(t, 1, i * 0.05); return <g key={i} transform={`translate(${CX + w + v * -34} ${y}) matrix(${s} ${0.07 * s} ${-0.34 * s} ${0.36 * s} 0 0)`}><Slice i={i} v={v} /></g>; })}
      {[-1, 1].map((d) => <path key={d} d={`M${CX + d * 370} ${496 - 6 * gap}V${496 + 6 * gap}`} stroke="#6fd8ff" strokeWidth={3} strokeDasharray="6 14" opacity={0.6} />)}{(() => { let cy = 0, w = 0; for (let i = 0; i < N; i++) { const v = sel(i); cy += v * (496 - (i - 5) * gap); w += v; } const y = cy / Math.max(0.001, w); return <g opacity={Math.min(1, w)}><path d={`M${CX - 370} ${y}l-24 -14v28ZM${CX + 370} ${y}l24 -14v28Z`} fill="#4fe6ff" /><path d={`M${CX - 396} ${y}L640 540`} stroke="#4fe6ff" strokeWidth={3} strokeDasharray="10 12" opacity={0.6} /></g>; })()}
      {/* paparan rata hirisan terpilih */}
      <g transform="translate(380 540)"><rect x={-262} y={-230} width={524} height={460} rx={26} fill="#0d0c30" opacity={0.7} stroke="#6a5cff" strokeWidth={4} /><path d="M-262 -190V-204Q-262 -230 -236 -230H-190M262 190V204Q262 230 236 230H190" stroke="#4fe6ff" strokeWidth={9} fill="none" strokeLinecap="round" />{Array.from({length: N}, (_, i) => { const v = sel(i); return v > 0.02 ? <g key={i} opacity={v} transform={`scale(${sc(i)})`}><Slice i={i} v={0.7} /></g> : null; })}<path d={`M-240 ${-180 + 360 * ((t * 3) % 1)}H240`} stroke="#4fe6ff" strokeWidth={4} opacity={0.7 * Math.sin(Math.PI * ((t * 3) % 1))} />{Array.from({length: N}, (_, i) => <circle key={i} cx={-150 + i * 30} cy={206} r={6} fill="#4fe6ff" opacity={0.25 + 0.75 * sel(i)} />)}</g>
      {PT.map((p, i) => { const q = (t * p.k + p.p) % 1; return <circle key={i} cx={CX + (p.x - 0.5) * (360 + 420 * q)} cy={930 - q * 860} r={p.s} fill="#bff6ff" opacity={0.7 * Math.sin(Math.PI * q)} />; })}
    </svg>
  );
};
