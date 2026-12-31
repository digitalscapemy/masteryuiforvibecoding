import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro syiling tembaga atas batu basah: karat dan patina turquoise merebak dari tepi, kemudian surut; titisan air berkilau. */
const r = mulberry32(158), CX = 700, CY = 545, R = 430;
const BL = Array.from({length: 46}, () => { const a = r() * TAU, d = R * (0.98 - r() ** 1.6 * 0.9); return {x: CX + d * Math.cos(a), y: CY + d * Math.sin(a), s: 60 + r() * 130, ph: (1 - d / R) * 0.22 + r() * 0.05, k: r() > 0.55 ? 1 : 0, w: Array.from({length: 14}, () => 0.7 + r() * 0.55), sp: Array.from({length: 7}, () => [r() - 0.5, r() - 0.5, 3 + r() * 10])}; });
const STN = Array.from({length: 260}, () => ({x: r() * W, y: r() * H, s: 4 + r() * 38, l: 22 + r() * 16, a: r() * 180}));
const DP = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, s: 10 + r() * 30, p: r()}));
const blob = (b: any, k: number, t: number) => { const p = b.w.map((w: number, i: number) => { const a = (i / 14) * TAU, q = b.s * k * w * (1 + 0.04 * Math.sin(TAU * (t * 2 + i / 5))); return [b.x + q * Math.cos(a), b.y + q * Math.sin(a)]; }); return p.map((v: number[], i: number) => { const n = p[(i + 1) % 14], m = [(v[0] + n[0]) / 2, (v[1] + n[1]) / 2]; return i ? `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }).join('') + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
export const W058RustSpread: React.FC = () => {
  const t = useT(), gl = -0.9 + 1.1 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#3a4146'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w58c" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ffd9b0" /><stop offset=".3" stopColor="#e2925a" /><stop offset=".7" stopColor="#b05f30" /><stop offset="1" stopColor="#6d3416" /></radialGradient>
          <radialGradient id="w58r"><stop offset="0" stopColor="#8a3d14" /><stop offset=".6" stopColor="#6b2b0e" /><stop offset="1" stopColor="#43190a" /></radialGradient><radialGradient id="w58t"><stop offset="0" stopColor="#8fe0cc" /><stop offset=".6" stopColor="#3fa893" /><stop offset="1" stopColor="#1d6d62" /></radialGradient>
          <radialGradient id="w58s"><stop offset=".8" stopColor="#0c1012" stopOpacity=".75" /><stop offset="1" stopColor="#0c1012" stopOpacity="0" /></radialGradient>
          <linearGradient id="w58v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#000" stopOpacity=".5" /></linearGradient>
          <clipPath id="w58k"><circle cx={CX} cy={CY} r={R} /></clipPath>
        </defs>
        {STN.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s / 20})`} d="M-20 3L-9 -15L13 -13L21 5L5 17L-12 14Z" fill={`hsl(203 9% ${s.l}%)`} opacity={0.75} />)}<rect width={W} height={H} fill="url(#w58v)" />
        <circle cx={CX + 24} cy={CY + 34} r={R + 56} fill="url(#w58s)" /><circle cx={CX + 5} cy={CY + 9} r={R + 6} fill="#4a210c" /><circle cx={CX} cy={CY} r={R} fill="url(#w58c)" />
        {Array.from({length: 90}, (_, i) => <path key={i} transform={`rotate(${i * 4} ${CX} ${CY})`} d={`M${CX} ${CY - R + 3}v20`} stroke="#6d3416" strokeWidth={8} opacity={0.65} />)}
        <circle cx={CX} cy={CY} r={R - 36} fill="none" stroke="#6d3416" strokeWidth={9} /><circle cx={CX - 3} cy={CY - 4} r={R - 36} fill="none" stroke="#ffd9b0" strokeWidth={4} opacity={0.75} />
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU; return <circle key={i} cx={CX + (R - 72) * Math.cos(a)} cy={CY + (R - 72) * Math.sin(a)} r={10} fill="#c9743f" stroke="#6d3416" strokeWidth={4} />; })}
        <g fill="#c9743f" stroke="#6d3416" strokeWidth={8} strokeLinejoin="round">{[[-170, 150], [-85, 230], [0, 310], [85, 220], [170, 130]].map(([x, h], i) => <g key={i}><rect x={CX + x - 32} y={CY + 170 - h} width={64} height={h} rx={6} /><path d={`M${CX + x - 22} ${CY + 180 - h}V${CY + 156}`} stroke="#ffd9b0" strokeWidth={4} /></g>)}</g>
        <g clipPath="url(#w58k)">
          {BL.map((b, i) => { const v = (t - b.ph + 1) % 1, k = 0.12 + 0.95 * (0.5 - 0.5 * Math.cos(TAU * v)) ** 1.1; return <g key={i}><path d={blob(b, k * 1.13, t)} fill={b.k ? '#0f4a43' : '#2e1006'} opacity={0.6} /><path d={blob(b, k, t)} fill={b.k ? 'url(#w58t)' : 'url(#w58r)'} opacity={0.94} />{b.sp.map((s: number[], j: number) => <circle key={j} cx={b.x + s[0] * b.s * k * 1.3} cy={b.y + s[1] * b.s * k * 1.3} r={s[2] * k} fill={b.k ? (j % 2 ? '#c2f3e4' : '#17564d') : j % 2 ? '#c9682a' : '#2e1006'} opacity={0.75} />)}</g>; })}
          <path d={`M${CX + gl * 700 - 130} ${CY - 500}h120l300 1000h-120Z`} fill="#fff" opacity={0.12} />
        </g>
        <path d={`M${CX - 380} ${CY - 150}A408 408 0 0 1 ${CX - 130} ${CY - 388}`} stroke="#fff1dc" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} />
        {DP.map((d, i) => { const s = d.s * (1 + 0.05 * wave(t, 2, d.p)); return <g key={i} transform={`translate(${d.x} ${d.y})`}><ellipse cx={4} cy={6} rx={s} ry={s * 0.86} fill="#0c1012" opacity={0.4} /><ellipse rx={s} ry={s * 0.86} fill="#cfe4ea" opacity={0.22} /><path d={`M${-s * 0.6} ${s * 0.3}A${s * 0.72} ${s * 0.6} 0 0 0 ${s * 0.6} ${s * 0.25}`} stroke="#fff" strokeWidth={s * 0.13} strokeLinecap="round" fill="none" opacity={0.6} /><circle cx={-s * 0.34} cy={-s * 0.32} r={s * 0.17} fill="#fff" opacity={0.75 + 0.25 * wave(t, 3, d.p)} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
