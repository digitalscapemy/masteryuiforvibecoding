import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pai ceri dari atas sebagai carta pai: hirisan ditarik keluar satu demi satu sehingga tinggal sedikit, kemudian kembali. */
const CX = 680, CY = 545, R = 385, r = mulberry32(66);
const FR = [0.24, 0.17, 0.14, 0.13, 0.12, 0.11, 0.09];
const SL = (() => { let a = -1.9; return FR.map((f, i) => { const s = a; a += f * TAU; return {s, e: a, m: (s + a) / 2, i}; }); })();
const pt = (a: number, q: number) => `${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`;
const CH = Array.from({length: 210}, () => { const q = Math.sqrt(r()) * 325, a = r() * TAU; return {x: q * Math.cos(a), y: q * Math.sin(a), s: 21 + r() * 9, k: r()}; });
const CR = Array.from({length: 60}, () => ({x: CX + (r() - 0.5) * 1500, y: CY + (r() - 0.5) * 1000, s: 3 + r() * 8, a: r() * 360}));
const FL = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 4}));
const LAT = [-240, -120, 0, 120, 240];
const cl = (u: number) => Math.max(0, Math.min(1, u)), ez = (u: number) => u * u * (3 - 2 * u);
export const W014PieSlices: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(115deg, #dfe6e4, #c3cfcd)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w14c" gradientUnits="userSpaceOnUse" cx="-90" cy="-120" r="520"><stop offset="0" stopColor="#f7cf87" /><stop offset=".6" stopColor="#e0a050" /><stop offset="1" stopColor="#b06a28" /></radialGradient>
          <radialGradient id="w14j" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ff8f86" /><stop offset=".35" stopColor="#d3202d" /><stop offset="1" stopColor="#6d0714" /></radialGradient>
          <radialGradient id="w14p"><stop offset="0" stopColor="#f6f1e8" /><stop offset=".84" stopColor="#efe8da" /><stop offset=".86" stopColor="#d6cbb8" /><stop offset=".9" stopColor="#faf6ee" /><stop offset="1" stopColor="#e2d8c6" /></radialGradient>
          <radialGradient id="w14s"><stop offset=".8" stopColor="#33403f" stopOpacity=".42" /><stop offset="1" stopColor="#33403f" stopOpacity="0" /></radialGradient>
          <g id="w14pie">
            <circle r={R} fill="url(#w14c)" /><circle r={334} fill="#7d0a17" />
            {CH.map((c, i) => <g key={i}><circle cx={c.x} cy={c.y} r={c.s} fill="url(#w14j)" /><ellipse cx={c.x - 7} cy={c.y - 8} rx={5} ry={3} fill="#ffe0da" opacity={0.75} transform={`rotate(-30 ${c.x} ${c.y})`} /></g>)}
            {[0, 90].map((a) => <g key={a} transform={`rotate(${a + 45})`}>{LAT.map((y, i) => { const w = Math.sqrt(335 * 335 - y * y); return <g key={i}><rect x={-w} y={y - 17} width={w * 2} height={46} rx={6} fill="#4d0710" opacity={0.35} /><rect x={-w - 8} y={y - 24} width={w * 2 + 16} height={46} rx={8} fill="url(#w14c)" /><path d={`M${-w} ${y - 14}H${w}`} stroke="#ffe9b8" strokeWidth={5} opacity={0.5} /><path d={`M${-w} ${y + 15}H${w}`} stroke="#8f5219" strokeWidth={5} opacity={0.4} /></g>; })}</g>)}
            <circle r={357} fill="none" stroke="url(#w14c)" strokeWidth={56} />
            {Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU; return <path key={i} d={`M${pt(a, 332)}Q${pt(a + 0.05, 360)} ${pt(a + 0.02, 386)}`} stroke="#8f5219" strokeWidth={7} opacity={0.5} fill="none" strokeLinecap="round" />; })}
            <path d={`M${pt(-2.9, 366)}A366 366 0 0 1 ${pt(-1.0, 366)}`} stroke="#fff0c9" strokeWidth={9} opacity={0.6} fill="none" strokeLinecap="round" />
          </g>
          {SL.map((s) => <clipPath id={'w14k' + s.i} key={s.i}><path d={`M0 0L${pt(s.s, 420)}A420 420 0 0 1 ${pt(s.e, 420)}Z`} /></clipPath>)}
        </defs>
        {[...Array(12)].map((_, i) => <g key={i}>{i % 2 === 0 && <rect x={i * 170 - 40} width={85} height={H} fill="#c8443f" opacity={0.16} />}{i < 7 && i % 2 === 0 && <rect y={i * 170 - 20} width={W} height={85} fill="#c8443f" opacity={0.16} />}</g>)}
        {FL.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill="#fff" opacity={0.6} />)}
        <circle cx={CX + 16} cy={CY + 26} r={540} fill="url(#w14s)" /><circle cx={CX} cy={CY} r={486} fill="url(#w14p)" />
        {CR.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.s / 8})`} d="M-8 2L-2 -7L8 -3L5 7Z" fill={i % 3 ? '#cf8d3f' : '#a8641f'} />)}
        {SL.map((s) => {
          const o = s.i === 0 ? 0 : ez(cl((t - 0.03 - (s.i - 1) * 0.07) / 0.1)) * (1 - ez(cl((t - 0.56 - (6 - s.i) * 0.055) / 0.1)));
          const far = 1500, nudge = 10 + 4 * wave(t, 2, s.i * 0.14), d = nudge + o * far, lift = Math.sin(Math.min(1, o * 1.0) * Math.PI) * 0.1 + (o > 0.01 ? 0.05 * Math.min(1, o * 8) : 0);
          return d < 1450 ? (
            <g key={s.i}>
              <g transform={`translate(${CX + Math.cos(s.m) * d + 12 + lift * 260} ${CY + Math.sin(s.m) * d + 18 + lift * 320}) scale(${1 + lift})`}><path d={`M0 0L${pt(s.s, R)}A${R} ${R} 0 0 1 ${pt(s.e, R)}Z`} fill="#3a2a22" opacity={0.28} /></g>
              <g transform={`translate(${CX + Math.cos(s.m) * d} ${CY + Math.sin(s.m) * d}) scale(${1 + lift})`}><g clipPath={`url(#w14k${s.i})`}><use href="#w14pie" /></g><path d={`M${pt(s.s, R - 4)}L0 0L${pt(s.e, R - 4)}`} stroke="#5d0a12" strokeWidth={6} fill="none" opacity={0.7} strokeLinejoin="round" /></g>
            </g>
          ) : null;
        })}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} d={`M${CX - 150 + i * 90} ${CY - u * 170}q${36 * wave(t, 2, i * 0.3)} -60 0 -120t0 -120`} stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={Math.sin(u * Math.PI) * 0.2} />; })}
      </svg>
    </AbsoluteFill>
  );
};
