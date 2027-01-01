import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {Dig, Svg, clamp, mix, mod, sm, word} from './kit0104';
/** Muncung aising menulis 2028 berulang: biru atas krim, kemudian krim atas biru. */
const G = word({y: 335, h: 380, font: 'script', gap: 40}), AL = G.map((g) => g.pts(4)), LN = AL.map((a) => a.length * 4), TOT = LN.reduce((a, b) => a + b, 0);
export const N0023IcingPipe: React.FC = () => {
  const t = useT(), h = mod(t * 2), first = mod(t) < 0.5, e = h, d = e * TOT; let acc = 0, tip = AL[0][0];
  const seg = AL.map((a, i) => { const f = clamp((d - acc) / LN[i]); if (f > 0) tip = a[Math.min(a.length - 1, Math.floor(f * (a.length - 1)))]; acc += LN[i]; return f; });
  const A = first ? ['#3f9fc4', '#8fd6ee', '#d8f5ff'] : ['#d98aa4', '#ffc4d4', '#fff0f4'], B = first ? ['#d98aa4', '#ffc4d4', '#fff0f4'] : ['#3f9fc4', '#8fd6ee', '#d8f5ff'];
  const scal = (r: number, k: number) => `${Array.from({length: 241}, (_, i) => { const a = (i / 240) * TAU, q = r + k * Math.abs(Math.sin(a * 18)); return `${i ? 'L' : 'M'}${(960 + Math.cos(a) * q * 1.82).toFixed(1)} ${(530 + Math.sin(a) * q).toFixed(1)}`; }).join('')}Z`;
  return (
    <AbsoluteFill style={{background: '#8a5a3c'}}>
      <Svg>
        <defs><radialGradient id="bis" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#f6cf8d" /><stop offset="0.75" stopColor="#e3a658" /><stop offset="1" stopColor="#b87432" /></radialGradient><linearGradient id="bag" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#e3ecf0" /><stop offset="1" stopColor="#b7c6cf" /></linearGradient><linearGradient id="noz" x1="0" x2="1"><stop offset="0" stopColor="#8a97a3" /><stop offset="0.35" stopColor="#fff" /><stop offset="0.7" stopColor="#aab6c0" /><stop offset="1" stopColor="#616d79" /></linearGradient></defs>
        {Array.from({length: 9}, (_, i) => <g key={i}><rect y={i * 122} width={W} height={118} fill={i % 2 ? '#94633f' : '#a06d47'} /><path d={`M0 ${i * 122 + 40}Q500 ${i * 122 + 20} 960 ${i * 122 + 52}T1920 ${i * 122 + 38}M0 ${i * 122 + 82}Q600 ${i * 122 + 100} 1100 ${i * 122 + 76}T1920 ${i * 122 + 90}`} stroke="#7d5132" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
        {Array.from({length: 240}, (_, i) => { const r = mulberry32(i); return <circle key={i} cx={r() * W} cy={r() * H} r={2 + r() * 11} fill="#fff8ec" opacity={0.1 + r() * 0.25} />; })}
        <path d={scal(468, 26)} fill="#3d200e" opacity={0.4} transform="translate(14 24)" /><path d={scal(468, 26)} fill="url(#bis)" /><path d={scal(426, 0)} fill="none" stroke="#fff6e6" strokeWidth={15} strokeDasharray="1 31" strokeLinecap="round" />
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 400), a = r() * TAU, q = Math.sqrt(r()) * 400; return <circle key={i} cx={960 + Math.cos(a) * q * 1.8} cy={530 + Math.sin(a) * q} r={5} fill="#b8742f" opacity={0.5} />; })}
        <Dig g={G} w={78} c="#7c4618" dx={7} dy={13} opacity={0.5} />
        <Dig g={G} w={72} c={B[0]} /><Dig g={G} w={58} c={B[1]} dx={-3} dy={-4} /><Dig g={G} w={12} c={B[2]} dx={-13} dy={-15} />
        {G.map((g, i) => seg[i] > 0.002 && <g key={i}><Dig g={[g]} w={74} c={A[0]} strokeDasharray={`${seg[i] * LN[i]} 9999`} /><Dig g={[g]} w={60} c={A[1]} dx={-3} dy={-4} strokeDasharray={`${seg[i] * LN[i]} 9999`} /><Dig g={[g]} w={12} c={A[2]} dx={-13} dy={-15} strokeDasharray={`${seg[i] * LN[i]} 9999`} /></g>)}
        {(() => { const k = 1 - sm(0, 0.03, h) * (1 - sm(0.97, 1, h)), x = mix(tip.x, 960, k * 0), y = tip.y - 4; const X = mix(x, mix(AL[3][AL[3].length - 1].x, AL[0][0].x, h < 0.5 ? 0.5 + sm(0, 0.03, h) * 0.5 : 0.5 * sm(0.97, 1, h)), k), Y = mix(y, 560, k) - k * 90; return (
          <g transform={`translate(${X} ${Y}) rotate(${24 + wave(t, 6) * 2})`}><path d="M-17 0L-52 -150L52 -150L17 0L8 -12L0 0L-8 -12Z" fill="url(#noz)" /><path d="M-66 -140L66 -140L190 -560Q60 -640 -150 -560Z" fill="url(#bag)" /><path d="M-30 -150Q0 -360 -70 -560M30 -150Q40 -360 90 -580" stroke="#a9bac4" strokeWidth={6} fill="none" /><rect x={-70} y={-158} width={140} height={26} rx={12} fill="#cfdbe2" /></g>); })()}
      </Svg>
    </AbsoluteFill>
  );
};
