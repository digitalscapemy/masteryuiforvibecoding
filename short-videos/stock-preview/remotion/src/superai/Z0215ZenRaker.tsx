// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const r = mulberry32(215), CX = 720, CY = 560, G = Array.from({length: 7}, (_, i) => 262 + i * 20), N = 96;
const ROCK = (n, R, s) => { const q = mulberry32(s); return 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = R * (0.8 + q() * 0.3); return `${(Math.cos(a) * k * 1.15).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z'; };
const GR = Array.from({length: 700}, () => [r() * W, r() * H, r() * 1.8 + 0.6, r()]);
/** Robot kecil menyikat alur pasir mengelilingi batu dari atas. */
export const Z0215ZenRaker: React.FC = () => {
  const t = useT();
  const A = t * TAU - 0.6;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.35" cy="0.3" r="1"><stop offset="0" stopColor="#f6ead0" /><stop offset="1" stopColor="#d9c298" /></radialGradient><radialGradient id="rk" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#a9aeaa" /><stop offset="0.5" stopColor="#6c726f" /><stop offset="1" stopColor="#333a39" /></radialGradient><radialGradient id="ms" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#a3b85a" /><stop offset="1" stopColor="#4c6a2e" /></radialGradient><radialGradient id="sd"><stop offset="0.5" stopColor="#5a4320" stopOpacity="0.55" /><stop offset="1" stopColor="#5a4320" stopOpacity="0" /></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdfdf9" /><stop offset="1" stopColor="#b9bfb8" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 34}, (_, i) => { const y = 16 + i * 32; return <g key={i} fill="none"><path d={`M0 ${y}H1920`} stroke="#b99e6c" strokeWidth={6} opacity={0.5} /><path d={`M0 ${y + 7}H1920`} stroke="#fffaf0" strokeWidth={5} opacity={0.75} /></g>; })}
<circle cx={CX} cy={CY} r={410} fill="#ecdcb9" /><circle cx={CX} cy={CY} r={410} fill="none" stroke="#b99e6c" strokeWidth={7} opacity={0.6} />{GR.map(([x, y, q, o], i) => <circle key={i} cx={x} cy={y} r={q} fill={o > 0.5 ? '#8d7342' : '#fff'} opacity={0.35} />)}
{G.map((q, j) => Array.from({length: N}, (_, i) => { const a = (i / N) * TAU, b = ((i + 1.15) / N) * TAU, d = ((((A - a) / TAU) % 1) + 1) % 1, k = Math.max(0.16, 1 - d * 1.05) * Math.min(1, d * 40), pt = (R, g) => `${(CX + Math.cos(g) * R).toFixed(1)} ${(CY + Math.sin(g) * R).toFixed(1)}`; return <g key={i + '-' + j} fill="none" strokeWidth={6}><path d={`M${pt(q, a)}A${q} ${q} 0 0 1 ${pt(q, b)}`} stroke="#a3854e" opacity={k * 0.75} /><path d={`M${pt(q + 7, a)}A${q + 7} ${q + 7} 0 0 1 ${pt(q + 7, b)}`} stroke="#fffaf0" opacity={k * 0.95} /></g>; }))}
{[200, 214, 230].map((q, i) => <circle key={q} cx={CX} cy={CY} r={q} fill="none" stroke={i % 2 ? '#fffaf0' : '#a3854e'} strokeWidth={6} opacity={0.6} />)}
<ellipse cx={CX + 34} cy={CY + 44} rx={220} ry={190} fill="url(#sd)" /><circle cx={CX} cy={CY} r={168} fill="url(#ms)" /><circle cx={CX} cy={CY} r={160} fill="none" stroke="#c4d37a" strokeWidth={6} strokeDasharray="3 11" />
<g transform={`translate(${CX - 20} ${CY - 20})`}><path d={ROCK(11, 110, 3)} fill="url(#rk)" /><path d="M-90 -30L-20 -84L50 -60L10 -10L-50 10Z" fill="#c9cdc8" opacity={0.5} /><path d="M10 -10L90 -30L80 50L20 84L-50 10Z" fill="#2c3332" opacity={0.3} /></g><g transform={`translate(${CX + 92} ${CY + 74})`}><path d={ROCK(9, 50, 8)} fill="url(#rk)" /><path d="M-36 -16L0 -38L24 -18L-8 4Z" fill="#c9cdc8" opacity={0.5} /></g>
<g transform="translate(1690 180)"><ellipse cx={20} cy={26} rx={110} ry={92} fill="url(#sd)" /><path d={ROCK(10, 74, 21)} fill="url(#rk)" /><path d="M-54 -20L-10 -56L36 -36L0 0Z" fill="#c9cdc8" opacity={0.5} /></g>
<g transform={`translate(${CX} ${CY}) rotate(${(A * 180) / Math.PI})`}><g transform="translate(326 0)"><ellipse cx={10} cy={66} rx={96} ry={88} fill="url(#sd)" /><path d="M-70 4H78V16H-70Z" fill="#7a4a22" />{G.map((q) => <rect key={q} x={q - 326 - 2} y={-8} width={9} height={16} rx={4} fill="#a86c36" />)}<path d="M-30 12L-12 44M34 12L16 44" stroke="#444d4a" strokeWidth={9} strokeLinecap="round" />{[-1, 1].map((s) => <g key={s}><rect x={s * 50 - 13} y={36} width={26} height={92} rx={11} fill="#333b39" />{Array.from({length: 7}, (_, i) => <rect key={i} x={s * 50 - 13} y={36 + ((i * 13 - t * 13 * 60) % 91 + 91) % 91} width={26} height={4} fill="#5c6764" />)}</g>)}<rect x={-44} y={34} width={88} height={98} rx={26} fill="url(#bd)" /><circle cy={74} r={20} fill="#333b39" /><circle cy={74} r={10} fill="#e0603a" /><rect x={-22} y={108} width={44} height={9} rx={4} fill="#7fb3a0" opacity={0.5 + 0.5 * wave(t, 6)} /></g></g>
    </svg></AbsoluteFill>
  );
};
