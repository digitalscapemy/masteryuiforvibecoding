import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Risograph: pengisar kaca berpusing melukis pusaran pigmen ultramarin lapis lazuli di atas papak. */
const CX = 700, CY = 560, B = '#1f3fae', Y = '#f0b429', P = '#f8f1df';
const pos = (t: number) => { const a = TAU * 3 * t, r = 178 + 66 * Math.sin(TAU * t); return [CX + Math.cos(a) * r, CY + Math.sin(a) * r * 0.92]; };
const BLOT = (() => { const r = mulberry32(5), n = 40; return 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 352 + 22 * Math.sin(a * 3 + 1) + 14 * Math.sin(a * 7) + (r() - 0.5) * 18; return `${(CX + Math.cos(a) * q).toFixed(1)} ${(CY + Math.sin(a) * q * 0.92).toFixed(1)}`; }).join('L') + 'Z'; })();
const STONES = [[1130, 890, 1.25, 12], [1262, 952, 0.8, 70], [1010, 985, 0.7, 140], [1230, 800, 0.55, 210]];
const DUST = (() => { const r = mulberry32(8); return Array.from({length: 150}, () => { const a = r() * TAU, q = 330 + r() * r() * 330; return {x: CX + Math.cos(a) * q, y: CY + Math.sin(a) * q * 0.92, s: 1.5 + r() * 5}; }); })();
const FLECK = (() => { const r = mulberry32(18); return Array.from({length: 46}, () => ({a: r() * TAU, q: 60 + r() * 270, s: 3 + r() * 6})); })();

export const M169LapisMuller: React.FC = () => {
  const t = useT(), [mx, my] = pos(t), rot = (t * 3 * 360) % 360;
  const trail = Array.from({length: 120}, (_, i) => { const u = t - i * 0.0072; return pos(u); });
  const chunk = (a: number, b: number, dr: number) => 'M' + trail.slice(a, b).map(([x, y]) => { const vx = x - CX, vy = y - CY, l = Math.hypot(vx, vy); return `${(x + (vx / l) * dr).toFixed(1)} ${(y + (vy / l) * dr).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="8" cy="8" r="4.4" fill={B} /></pattern>
          <pattern id="h2" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="8" cy="8" r="2.4" fill={B} /></pattern>
          <pattern id="h3" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(50)"><circle cx="9" cy="9" r="4.6" fill={Y} /></pattern>
          <pattern id="h4" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 6H12" stroke={P} strokeWidth="3.6" /></pattern>
          <clipPath id="bl"><path d={BLOT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={P} />
        <rect width={W} height={H} fill="url(#h3)" opacity={0.55} /><path d="M1340 -20C1240 260 1420 560 1330 1100H1940V-20Z" fill={P} /><path d="M1352 -20C1252 260 1432 560 1342 1100" stroke={B} strokeWidth={6} fill="none" />
        {/* papak */}
        <path d="M120 96L1276 66L1300 1030L96 1056Z" fill={B} transform="translate(20 24)" /><path d="M120 96L1276 66L1300 1030L96 1056Z" fill={P} stroke={B} strokeWidth={7} /><path d="M120 96L1276 66L1300 1030L96 1056Z" fill="url(#h2)" opacity={0.32} />
        <path d="M150 300C400 220 500 420 760 300S1100 200 1270 260M130 800C300 860 420 720 560 940M900 90C860 200 1010 260 980 380" stroke={B} strokeWidth={4} opacity={0.5} fill="none" />
        {DUST.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={i % 7 ? B : Y} />)}
        {/* tompok pigmen */}
        <path d={BLOT} fill={Y} transform="translate(-12 -9)" /><path d={BLOT} fill={B} />
        <g clipPath="url(#bl)">
          <circle cx={CX} cy={CY} r={86} fill="url(#h4)" opacity={0.4} />
          {[0, 1, 2, 3, 4].map((k) => [-64, -34, 0, 34, 64].map((dr, j) => <path key={`${k}_${j}`} d={chunk(k * 23, k * 23 + 25, dr)} stroke={j === 2 ? '#8ea6f0' : P} strokeWidth={(j === 2 ? 20 : 9 - Math.abs(j - 2) * 1.5) * (1 - k * 0.17)} fill="none" strokeLinecap="butt" opacity={(1 - k * 0.2) * 0.85} />))}
          {FLECK.map((f, i) => { const a = f.a + TAU * t; return <path key={i} transform={`translate(${CX + Math.cos(a) * f.q} ${CY + Math.sin(a) * f.q * 0.92}) rotate(${i * 40})`} d={`M${-f.s} 0L0 ${-f.s * 0.8}L${f.s} 0L0 ${f.s}Z`} fill={Y} />; })}
        </g>
        {/* batu lapis */}
        {STONES.map(([x, y, s, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-60 10L-34 -44L22 -52L62 -10L44 44L-22 52Z" fill="url(#h1)" transform="translate(14 16)" /><path d="M-60 10L-34 -44L22 -52L62 -10L44 44L-22 52Z" fill={B} stroke={P} strokeWidth={4} /><path d="M-34 -44L-6 -8L22 -52ZM-6 -8L44 44L62 -10Z" fill="#8ea6f0" /><path d="M-60 10L-6 -8L-22 52Z" fill="url(#h4)" opacity={0.5} />{[[-34, 4, 5], [-8, 24, 7], [14, -30, 5], [30, -2, 7], [4, 6, 4], [-20, -26, 4]].map(([a, b, q]) => <circle key={a} cx={a} cy={b} r={q} fill={Y} />)}</g>)}
        {/* spatula */}
        <g transform="translate(300 930) rotate(-16)"><path d="M-150 -4C-60 -34 60 -30 130 -16V20C60 32 -60 30 -150 -4Z" fill="url(#h1)" transform="translate(12 18)" /><path d="M-150 -4C-60 -34 60 -30 130 -16V20C60 32 -60 30 -150 -4Z" fill={P} stroke={B} strokeWidth={6} /><path d="M-150 -4C-90 -24 -40 -26 0 -26L-20 26C-60 24 -110 14 -150 -4Z" fill={B} /><path d="M130 -14H170V18H130Z" fill={Y} stroke={B} strokeWidth={6} /><path d="M170 -26C230 -36 300 -30 330 2C300 36 230 38 170 30Z" fill={B} /><path d="M190 -12C230 -20 280 -16 300 -4" stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        {/* muller */}
        <g transform={`translate(${mx} ${my})`}>
          <circle cx={26} cy={34} r={122} fill="url(#h1)" /><circle r={120} fill={P} stroke={B} strokeWidth={8} /><circle r={120} fill="url(#h2)" opacity={0.6} />
          <circle cx={-7} cy={-6} r={76} fill={Y} /><circle r={76} fill="none" stroke={B} strokeWidth={7} /><circle cx={6} cy={8} r={50} fill="url(#h1)" opacity={0.55} /><circle r={48} fill={P} stroke={B} strokeWidth={6} />
          <g transform={`rotate(${rot})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M-10 -100L0 -88L10 -100L0 -112Z" fill={B} />)}</g>
          <path d="M-98 -44A108 108 0 0 1 -44 -98" stroke={P} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-28 -12A31 31 0 0 1 -6 -31" stroke={B} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
