import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca berwarna bentuk hati dengan cabang salur timah; cahaya menyapu dan memancar ke lantai batu. */
const R = mulberry32(123), M = 30;
const hp = (a: number, s: number) => [16 * Math.sin(a) ** 3 * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s];
const RING = [1, 0.76, 0.52, 0.27].map((s, r) => Array.from({length: M / (r > 1 ? 2 : 1)}, (_, i) => { const a = ((i + (r % 2) * 0.35) / (M / (r > 1 ? 2 : 1))) * TAU, [x, y] = hp(a, s); return [x + (r ? (R() - 0.5) * 1.1 : 0), y + (r ? (R() - 0.5) * 1.1 : 0) - (1 - s) * 1.5]; }));
type T = {p: number[][]; c: string; x: number; y: number; k: number};
const G: T[] = [];
const PAL = [['#c81d3c', '#e0344b', '#a30f38', '#f0525a'], ['#e8483f', '#d62450', '#f5803e', '#b5123f'], ['#ffb03b', '#f7793d', '#ffcf5a', '#ee4d4a'], ['#ffe59a', '#ffd25e', '#fff0c0']];
const add = (p: number[][], r: number) => { const x = p.reduce((s, q) => s + q[0], 0) / p.length, y = p.reduce((s, q) => s + q[1], 0) / p.length, P = PAL[r]; G.push({p, c: P[Math.floor(R() * P.length)], x, y, k: R()}); };
for (let i = 0; i < M; i++) add([RING[0][i], RING[0][(i + 1) % M], RING[1][(i + 1) % M], RING[1][i]], 0);
for (let i = 0; i < M / 2; i++) { const n = (i + 1) % (M / 2); add([RING[1][i * 2], RING[1][i * 2 + 1], RING[1][(i * 2 + 2) % M], RING[2][n], RING[2][i]], 1); add([RING[2][i], RING[2][n], RING[3][n], RING[3][i]], 2); }
add(RING[3], 3);
const BL: T[] = []; // kaca biru luar dalam bingkai gerbang
const arch = (x: number) => -22.4 + 10.2 * (Math.abs(x) / 21) ** 2.6;
for (let gx = -21; gx < 21; gx += 6) for (let j = 0; j < 7; j++) { const f = (x: number, y: number) => { const top = arch(x); return [x, top + ((21 - top) * y) / 7]; }; const c = ['#17439a', '#1f5cc0', '#0f2f78', '#2b83c9', '#27398c', '#1a8a9c'][Math.floor(R() * 6)]; const p = [f(gx, j), f(gx + 6, j), f(gx + 6, j + 1), f(gx, j + 1)]; BL.push({p, c, x: gx + 3, y: p[0][1] + 3, k: R()}); }
const BR = Array.from({length: 12}, (_, r) => Array.from({length: 11}, (_, i) => ({x: i * 200 - (r % 2) * 100, l: 0.5 + R() * 0.5, w: 188 + R() * 6})));
const pt = (p: number[][]) => p.map((q) => q.join(',')).join(' ');
export const D123GlassHeartWindow: React.FC = () => {
  const t = useT(), S = 21, lit = (g: T) => { const u = (((g.x * 0.017 + g.y * 0.012 + 0.5 - t) % 1) + 1) % 1; return 0.5 + 0.5 * Math.exp(-(((u - 0.5) / 0.17) ** 2)) + 0.07 * wave(t, 2, g.k); };
  const Win = (b: boolean) => <>
    {BL.map((g, i) => <polygon key={i} points={pt(g.p)} fill={g.c} fillOpacity={b ? 0.4 * lit(g) : 1} />)}{!b && BL.map((g, i) => <polygon key={i} points={pt(g.p)} fill="#bfe6ff" opacity={Math.max(0, lit(g) - 0.52) * 0.62} />)}{!b && <g fill="none" stroke="#0b0910">{BL.map((g, i) => <polygon key={i} points={pt(g.p)} strokeWidth={0.26} />)}</g>}
    <polygon points={pt(RING[0])} fill="#16060c" opacity={b ? 0.2 : 1} />
    {G.map((g, i) => <polygon key={i} points={pt(g.p)} fill={g.c} fillOpacity={b ? 0.55 * lit(g) : 1} />)}{!b && G.map((g, i) => <polygon key={i} points={pt(g.p)} fill={lit(g) > 0.55 ? '#fff3cf' : '#12030a'} opacity={lit(g) > 0.55 ? (lit(g) - 0.55) * 0.95 : (0.55 - lit(g)) * 3} />)}
  </>;
  const vein = 'M0 -11C-1 -5 2 0 0 6C-1 10 0 13 0 17M0 -4C-5 -5 -8 -9 -12 -8M0 0C4 -3 8 -4 13 -6M0 5C-4 4 -7 4 -10 1M1 7C4 7 6 5 9 3';
  return (
    <AbsoluteFill style={{background: '#120f17'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1720" /><stop offset="1" stopColor="#2a2430" /></linearGradient>
          <radialGradient id="ha"><stop offset="0" stopColor="#ff9d6b" stopOpacity="0.34" /><stop offset="0.5" stopColor="#6d6ad6" stopOpacity="0.15" /><stop offset="1" stopColor="#6d6ad6" stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120f17" stopOpacity="0.2" /><stop offset="1" stopColor="#120f17" stopOpacity="0.95" /></linearGradient>
          <radialGradient id="vg" cx="0.5" cy="0.45" r="0.75"><stop offset="0.35" stopColor="#07060a" stopOpacity="0" /><stop offset="1" stopColor="#07060a" stopOpacity="0.88" /></radialGradient>
        </defs>
        {BR.map((row, r) => row.map((b, i) => <g key={`${r}${i}`}><rect x={b.x} y={r * 76} width={b.w} height={70} rx={7} fill={`rgb(${[58, 52, 66].map((v) => Math.round(v * b.l)).join()})`} /><path d={`M${b.x + 6} ${r * 76 + 5}h${b.w - 12}`} stroke="#8d8299" strokeWidth={3} opacity={0.22} /></g>))}
        <ellipse cx={960} cy={470} rx={900} ry={600} fill="url(#ha)" opacity={0.85 + 0.15 * wave(t, 1)} />
        <rect y={905} width={W} height={175} fill="url(#fl)" />{[0, 1, 2].map((i) => <path key={i} d={`M0 ${926 + i * i * 22 + i * 26}H1920`} stroke="#000" strokeWidth={3} opacity={0.4} />)}
        <g transform={`translate(960 905) scale(${S * 1.12} -4.2) translate(0 -21)`}>{Win(true)}</g><rect y={905} width={W} height={175} fill="url(#fd)" />
        <g transform={`translate(960 466) scale(${S})`} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M-22.4 22.4V-12C-20 -21 -10 -23.2 0 -23.4C10 -23.2 20 -21 22.4 -12V22.4Z`} fill="#4b4353" stroke="#1a161f" strokeWidth={0.4} /><path d={`M-21.6 21.7V-11.6C-19 -20.4 -10 -22.4 0 -22.5C10 -22.4 19 -20.4 21.6 -11.6V21.7Z`} fill="#0b0910" />
          <clipPath id="ar"><path d="M-21 21V-11.4C-18.4 -19.8 -10 -21.5 0 -21.6C10 -21.5 18.4 -19.8 21 -11.4V21Z" /></clipPath>
          <g clipPath="url(#ar)">{Win(false)}
            <polygon points={pt(RING[0])} fill="none" stroke="#0b0910" strokeWidth={0.95} />
            <g fill="none" stroke="#120a10">{G.map((g, i) => <polygon key={i} points={pt(g.p)} strokeWidth={0.32} />)}</g>
<g fill="none"><path d={vein} stroke="#0b0910" strokeWidth={0.62} /><path d={vein} stroke="#ff8f74" strokeWidth={0.26} opacity={0.75 + 0.25 * wave(t, 5)} /></g>
          </g>
          <path d="M-23.6 22.4H23.6V24.2H-23.6Z" fill="#5d5466" stroke="#1a161f" strokeWidth={0.3} />
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
        {Array.from({length: 30}, (_, i) => { const u = (i * 0.618 + t) % 1; return <circle key={i} cx={420 + ((i * 211) % 1080) + wave(t, 1, i * 0.3) * 24} cy={960 - u * 760} r={1.6 + (i % 3)} fill="#ffe2b8" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
