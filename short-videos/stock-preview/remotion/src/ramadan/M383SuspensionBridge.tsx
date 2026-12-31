import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jambatan gantung bandar waktu malam: ratusan lampu pada kabel berlari membentuk gelombang warna, trafik lalu, pantulan di selat. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(3831);
const T1 = {x: 560, s: 1.25}, T2 = {x: 1500, s: 0.72}; // dua menara, perspektif serong
const dk = (x: number) => 700 - (x / W) * 74; // aras jalan
const top = (x: number) => (x === 560 ? 170 : 330);
const cab = (x: number): number => { if (x < T1.x) { const u = (T1.x - x) / 700; return 170 + u * 640 - Math.sin(Math.min(1, u) * Math.PI) * -40; } if (x > T2.x) { const u = (x - T2.x) / 520; return 330 + u * 320 + Math.sin(Math.min(1, u) * Math.PI) * 22; } const u = (x - T1.x) / (T2.x - T1.x); return 170 + (330 - 170) * u + Math.sin(u * Math.PI) ** 0.92 * (330 - u * 40); };
const hue = (v: number) => { const a = [[54, 214, 240], [255, 205, 92], [255, 92, 140]], q = ((v % 1) + 1) % 1 * 3, i = Math.floor(q), f = q - i, b = a[(i + 1) % 3]; return a[i].map((c, k) => Math.round(c + (b[k] - c) * f)).join(','); };
const CITY = N(60, (i) => ({x: i * 33 - 10, w: 26 + r() * 24, h: 24 + r() * 90, p: r()})), STAR = N(110, () => ({x: r() * W, y: r() * 520, s: 0.8 + r() * 1.8, p: r(), k: 1 + Math.floor(r() * 3)}));
const RIP = N(150, () => ({x: r() * W, y: 790 + r() ** 1.4 * 290, l: 30 + r() * 110, p: r()}));
export const M383SuspensionBridge: React.FC = () => {
  const t = useT(), bulbs = N(116, (i) => { const x = 10 + i * 16.6; return {x, y: cab(x), i}; }).filter((b) => b.y < dk(b.x) - 4);
  const Tower = ({q}: {q: typeof T1}) => { const y0 = top(q.x), yb = dk(q.x), w = 62 * q.s, c = 17 * q.s; return <g><path d={`M${q.x - w} ${yb + 130 * q.s}L${q.x - w * 0.78} ${y0}h${c}L${q.x - w + c * 1.5} ${yb + 130 * q.s}ZM${q.x + w} ${yb + 130 * q.s}L${q.x + w * 0.78} ${y0}h${-c}L${q.x + w - c * 1.5} ${yb + 130 * q.s}Z`} fill="#33407e" /><path d={`M${q.x - w} ${yb + 130 * q.s}L${q.x - w * 0.78} ${y0}h${c * 0.4}L${q.x - w + c * 0.6} ${yb + 130 * q.s}Z`} fill="#8fa6e8" />{[0.02, 0.24, 0.5, 0.76].map((u, k) => { const y = y0 + (yb - y0) * u, ww = w * (0.78 + 0.18 * u); return <g key={k}><rect x={q.x - ww} y={y} width={ww * 2} height={15 * q.s} fill="#2a366e" /><rect x={q.x - ww} y={y} width={ww * 2} height={4 * q.s} fill={`rgb(${hue(t * 2 - u * 0.6)})`} opacity={0.85} />{k < 3 && <path d={`M${q.x - ww} ${y + 15 * q.s}L${q.x + ww} ${y + (yb - y0) * 0.235}M${q.x + ww} ${y + 15 * q.s}L${q.x - ww} ${y + (yb - y0) * 0.235}`} stroke="#4a5aa0" strokeWidth={5 * q.s} opacity={0.6} />}</g>; })}<circle cx={q.x} cy={y0 - 34 * q.s} r={56 * q.s} fill="url(#gl)" opacity={0.75 + 0.2 * wave(t, 2)} /><path transform={`translate(${q.x} ${y0 - 36 * q.s}) scale(${0.27 * q.s}) rotate(-20)`} d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe9a8" /><path d={`M${q.x} ${y0}v${-12 * q.s}`} stroke="#ffe9a8" strokeWidth={5 * q.s} /></g>; };
  return (
    <AbsoluteFill style={{background: '#070b26'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a24" /><stop offset="0.62" stopColor="#1d2a66" /><stop offset="1" stopColor="#5a4a8c" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#232c66" /><stop offset="1" stopColor="#050818" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={790} fill="url(#s)" />{STAR.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#e6ecff" opacity={Math.max(0.08, 0.5 + 0.45 * wave(t, q.k, q.p))} />)}
        {/* bandar jauh dan masjid */}
        <g>{CITY.map((b, i) => <g key={i}><rect x={b.x} y={782 - b.h} width={b.w} height={b.h} fill="#141c4c" />{N(3, (k) => <rect key={k} x={b.x + 5 + (k % 2) * 12} y={790 - b.h + k * 17} width={5} height={8} fill="#ffd08a" opacity={b.p > 0.3 ? 0.35 + 0.4 * wave(t, 1, b.p + k * 0.3) : 0.1} />)}</g>)}<g transform="translate(1040 784)" fill="#0e1540"><path d="M-110 0V-70H-86C-92 -124 -30 -136 0 -184C30 -136 92 -124 86 -70H110V0Z" /><path d="M-150 0V-170H-156V-180H-149L-142 -236L-135 -180H-128V-170H-134V0ZM150 0V-170H156V-180H149L142 -236L135 -180H128V-170H134V0Z" /></g>{N(6, (i) => <rect key={i} x={950 + i * 32} y={738} width={11} height={24} rx={5} fill="#ffcf7a" opacity={0.85} />)}</g>
        <rect y={782} width={W} height={300} fill="url(#w)" />
        {/* pantulan lampu */}
        {bulbs.filter((_, i) => i % 2 === 0).map((b) => { const c = hue(t * 2 - b.i / 58), y = 792 + (dk(b.x) - b.y) * 0.36; return N(3, (k) => <ellipse key={b.i + '-' + k} cx={b.x + wave(t, 2, k * 0.3 + b.i * 0.07) * (5 + k * 4)} cy={y + k * 17} rx={9 - k * 2} ry={5 + k * 3} fill={`rgb(${c})`} opacity={0.42 - k * 0.11} />); })}
        {RIP.map((q, i) => <path key={i} d={`M${q.x + wave(t, 1, q.p) * 26} ${q.y}h${q.l}`} stroke={i % 3 ? '#6f86d8' : '#ffd9a0'} strokeWidth={2 + (q.y - 780) / 120} strokeLinecap="round" opacity={0.12 + 0.16 * wave(t, 2, q.p)} />)}
        <Tower q={T2} />
        {/* kabel + penggantung */}
        <path d={'M' + N(98, (i) => `${i * 20} ${cab(i * 20).toFixed(1)}`).join('L')} stroke="#5f74c4" strokeWidth={6} fill="none" />{bulbs.filter((_, i) => i % 2).map((b) => { const c = hue(t * 2 - b.i / 58 + 0.1), v = ((t * 3 + b.i / 40) % 1); return <g key={b.i}><path d={`M${b.x} ${b.y}V${dk(b.x)}`} stroke="#5f74c4" strokeWidth={2.4} opacity={0.5} /><path d={`M${b.x} ${b.y}V${dk(b.x)}`} stroke={`rgb(${c})`} strokeWidth={4.4} strokeDasharray={`${(dk(b.x) - b.y) * 0.3} ${(dk(b.x) - b.y) * 0.7}`} strokeDashoffset={-v * (dk(b.x) - b.y)} strokeLinecap="round" opacity={0.75} /></g>; })}
        {/* jalan */}
        <path d={`M-20 ${dk(0)}L1940 ${dk(1940)}V${dk(1940) + 22}L-20 ${dk(0) + 40}Z`} fill="#2a366e" /><path d={`M-20 ${dk(0)}L1940 ${dk(1940)}`} stroke="#a8b8f0" strokeWidth={4} /><path d={`M-20 ${dk(0) + 40}L1940 ${dk(1940) + 22}`} stroke={`rgb(${hue(t * 2)})`} strokeWidth={6} />{N(33, (i) => <path key={i} d={`M${i * 60} ${dk(i * 60) + 4}l30 ${30 - i * 0.4}l30 ${-32 + i * 0.4}`} stroke="#4a5aa0" strokeWidth={4} fill="none" />)}
        {/* trafik */}
        {N(22, (i) => { const d = i % 2 ? 1 : -1, u = ((d > 0 ? t : -t) * (1 + (i % 3 === 0 ? 1 : 0)) + i / 22 + 2) % 1, x = -80 + u * 2080, k = 1.15 - u * 0.45, c = d > 0 ? '255,90,80' : '255,244,210', L = 70 * k; return <g key={i}><path d={`M${x - d * L} ${dk(x - d * L) - 9 * k + (d > 0 ? 5 : -3)}L${x} ${dk(x) - 9 * k + (d > 0 ? 5 : -3)}`} stroke={`rgba(${c},0.42)`} strokeWidth={8 * k} strokeLinecap="round" /><circle cx={x} cy={dk(x) - 9 * k + (d > 0 ? 5 : -3)} r={6.4 * k} fill={`rgb(${c})`} /></g>; })}
        <Tower q={T1} />
        {bulbs.map((b) => { const c = hue(t * 2 - b.i / 58), o = 0.62 + 0.38 * wave(t, 4, -b.i / 12), s = 1.25 - (b.x / W) * 0.6; return <g key={b.i}><circle cx={b.x} cy={b.y} r={20 * s} fill={`rgb(${c})`} opacity={0.14 * o} /><circle cx={b.x} cy={b.y} r={10 * s} fill={`rgb(${c})`} opacity={0.42 * o} /><circle cx={b.x} cy={b.y} r={4.6 * s} fill="#fff" opacity={0.95} /></g>; })}
        {/* bot kecil */}
        {[[0.1, 900, 1.1, 1], [0.6, 838, 0.6, -1]].map(([p, y, s, d], i) => { const u = (d * t + p + 1) % 1, x = -160 + u * 2240; return <g key={i} transform={`translate(${x} ${y + wave(t, 3, p) * 3}) scale(${d * s} ${s})`}><path d="M-80 0C-66 32 60 32 92 -8L70 -4H-74Z" fill="#0a1030" stroke="#5f74c4" strokeWidth={4} /><path d="M-40 -4V-36H36V-4Z" fill="#1d2a66" />{N(3, (k) => <rect key={k} x={-32 + k * 23} y={-28} width={14} height={14} fill="#ffd98a" />)}<path d="M-80 34h150" stroke="#ffd98a" strokeWidth={4} opacity={0.42} strokeDasharray="22 14" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
