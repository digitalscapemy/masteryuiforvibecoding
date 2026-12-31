import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Injap aorta dari atas sebagai mandala: tiga daun membuka dan menutup di tengah gelang corak emas dan delima. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const P = (r: number, a: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
export const D115ValveBloom: React.FC = () => {
  const t = useT(), u = (t * 6) % 1, op = ss(0.04, 0.26, u) * (1 - ss(0.44, 0.66, u)), RR = 236;
  const leaf = (i: number) => {
    // tepi bebas daun: dari komisura ke komisura melalui pusat (tertutup) atau rapat ke dinding (terbuka)
    const a = (i / 3) * TAU, b = a + TAU / 3, m = (a + b) / 2, inn = 6 + op * 150;
    const c1 = P(inn * 0.9 + 60 * (1 - op) * 0 + op * 60, a + 0.12 + op * 0.2), c2 = P(inn * 0.9 + op * 60, b - 0.12 - op * 0.2), mid = P(inn, m);
    const edge = `M${P(RR, a)}Q${c1} ${mid}Q${c2} ${P(RR, b)}`, arc = `A${RR} ${RR} 0 0 0 ${P(RR, a)}Z`;
    return (
      <g key={i}>
        <path d={edge + arc} fill="url(#lf)" stroke="#8c1538" strokeWidth={5} strokeLinejoin="round" />
        {[0.32, 0.54, 0.76].map((k) => { const r = inn + (RR - inn) * k; return <path key={k} d={`M${P(RR - 8, a + 0.1 + k * 0.22)}Q${P(r * 0.98, m)} ${P(RR - 8, b - 0.1 - k * 0.22)}`} stroke="#c9566c" strokeWidth={3.5} fill="none" opacity={0.6} />; })}
        <path d={edge} stroke="#fff1df" strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={Math.sin(m) * inn} cy={-Math.cos(m) * inn} r={8} fill="#fff1df" />
      </g>
    );
  };
  const petals = (n: number, r0: number, r1: number, w: number, rot: number, f: string, s: string) => <g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i / n) * 360})`} d={`M0 ${-r0}C${w} ${-(r0 + (r1 - r0) * 0.3)} ${w} ${-(r0 + (r1 - r0) * 0.75)} 0 ${-r1}C${-w} ${-(r0 + (r1 - r0) * 0.75)} ${-w} ${-(r0 + (r1 - r0) * 0.3)} 0 ${-r0}Z`} fill={f} stroke={s} strokeWidth={3.5} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#3b0a22'}}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1050"><stop offset="0" stopColor="#8a1a40" /><stop offset="0.5" stopColor="#5a1030" /><stop offset="1" stopColor="#2a0619" /></radialGradient>
          <radialGradient id="lf" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="236"><stop offset="0" stopColor="#ffd3c4" /><stop offset="0.5" stopColor="#f59a96" /><stop offset="1" stopColor="#d1506a" /></radialGradient>
          <radialGradient id="dp"><stop offset="0" stopColor="#1c0210" /><stop offset="0.7" stopColor="#5a0c26" /><stop offset="1" stopColor="#8e1836" /></radialGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9b0" /><stop offset="0.5" stopColor="#d9a343" /><stop offset="1" stopColor="#8f5f1e" /></linearGradient>
        </defs>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => { const k = (i / 3 + t * 6) % 1; return <circle key={i} r={320 + k * 640} fill="none" stroke="#ffcf8a" strokeWidth={4} opacity={0.22 * (1 - k)} />; })}
        {petals(36, 455, 540 + 8 * op, 20, 10 * t * 3, 'none', '#a86a3a')}
        {petals(24, 385, 480, 34, -15 * t * 2, '#6f1536', '#d9a343')}
        {petals(24, 350, 420, 22, -15 * t * 2 + 7.5, '#a82447', '#ffd88f')}
        <circle r={352} fill="#4a0d28" stroke="url(#au)" strokeWidth={9} />
        {Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU + (TAU / 48) * 4 * t, g = 0.5 + 0.5 * wave(t, 6, i / 12); return <circle key={i} cx={Math.sin(a) * 326} cy={-Math.cos(a) * 326} r={6 + 3 * g} fill={i % 2 ? '#ffd88f' : '#ff7b86'} />; })}
        {petals(18, 262, 312, 18, 20 * t * 2, '#d9445f', '#ffc7a6')}
        <circle r={266} fill="#e88990" stroke="url(#au)" strokeWidth={10} /><circle r={250} fill="#b3314f" /><circle r={RR} fill="url(#dp)" />
        {/* sel merah menyembur dari lubang bila injap terbuka */}
        {Array.from({length: 18}, (_, i) => { const a = i * 2.399, k = (u * 0.9 + (i % 5) * 0.03), r = 12 + (i % 6) * 21 * (0.35 + op); return op > 0.03 ? <g key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${i * 40 + u * 120}) scale(${0.5 + 0.8 * k})`} opacity={Math.min(1, op * 1.4)}><ellipse rx={24} ry={17} fill="#ff6a5e" /><ellipse rx={11} ry={6.5} fill="#b81f36" /></g> : null; })}
        {[0, 1, 2].map(leaf)}
        <circle r={RR + 3} fill="none" stroke="#ffb7a8" strokeWidth={8} opacity={0.8} />
        {[0, 1, 2].map((i) => <circle key={i} cx={Math.sin((i / 3) * TAU) * RR} cy={-Math.cos((i / 3) * TAU) * RR} r={15} fill="url(#au)" stroke="#5a0f2b" strokeWidth={4} />)}
        {[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <g key={`${s}${i}`} transform={`translate(${s * (650 + i * 70)} ${wave(t, 1, i * 0.12) * 12}) scale(${1 - i * 0.17})`}><path d="M0 -22L22 0L0 22L-22 0Z" fill="none" stroke="#d9a343" strokeWidth={4} opacity={0.8} /><circle r={5} fill="#ff7b86" /></g>))}
      </svg>
    </AbsoluteFill>
  );
};
