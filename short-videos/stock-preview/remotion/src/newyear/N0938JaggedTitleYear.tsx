import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** tajuk filem 60an dengan jalur bergerigi dan 2028: jalur kertas tersentak masuk. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CT: Record<string, string> = {2: 'M6 88L-8 22L70 -14L176 4L214 60L196 150L108 262L220 250L226 348L-10 356L-4 262L118 118L112 84L84 76L78 104Z', 0: 'M52 -8L164 -14L218 66L212 276L150 356L46 348L-8 262L4 62ZM88 84L80 250L106 272L134 246L138 92L114 72Z', 8: 'M42 -12L172 -8L214 50L206 132L172 164L226 212L220 306L160 356L44 350L-10 300L0 214L44 168L8 128L6 44ZM92 66L84 118L118 130L138 108L134 62ZM86 216L78 272L112 290L142 268L136 212Z'};
const BARS = [[120, 0, 130, 620, 0, 1], [420, 460, 110, 640, 1, -1], [760, 0, 96, 420, 2, 1], [1080, 560, 140, 540, 0, -1], [1420, 0, 110, 560, 1, 1], [1720, 420, 120, 680, 2, -1]];

export const N0938JaggedTitleYear: React.FC = () => {
  const t = useT();
const st = (p: number) => Math.floor(md(t + p) * 40) / 40, j = (i: number) => [Math.sin(Math.floor(t * 40) * 12.9 + i * 7) * 3, Math.cos(Math.floor(t * 40) * 7.7 + i * 5) * 3];
const ps = (p: number) => { const u = st(p + 0.5); return ss(0.02, 0.18, u) * (1 - ss(0.88, 0.99, u)); };
  return (
    <AbsoluteFill style={{background: '#f0601f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#f0601f" />
{BARS.map(([x, y, w, h, c, d], i) => { const k = 1 - ps(-i * 0.03), e = j(i); return <path key={i} d={`M${x + e[0]} ${y}L${x + w} ${y + 8}L${x + w - 14 + e[1]} ${y + h}L${x + 12} ${y + h - 26}Z`} fill={['#141414', '#fff6e6', '#c33a10'][c]} transform={`translate(0 ${-d * k * 760}) rotate(${d * 2})`} />; })}
<path d="M0 262L1920 214V838L0 800Z" fill="#f0601f" opacity={0.9} />
{['2', '0', '2', '8'].map((d, i) => { const k = ps(-i * 0.05), e = j(i + 9); return <g key={i} transform={`translate(${246 + i * 380 + e[0]} ${356 + (i % 2 ? 18 : -10) + e[1] + (1 - k) * (i % 2 ? 900 : -900)}) rotate(${[-4, 3, -2, 5][i] + e[0] * 0.4}) scale(1.16)`}><path d={CT[d]} fill="#141414" fillRule="evenodd" transform="translate(12 12)" /><path d={CT[d]} fill={i % 2 ? '#ffd24a' : '#fff6e6'} fillRule="evenodd" /></g>; })}
{rep(7, (i) => <path key={i} d={`M${300 + i * 210} ${880 + (i % 2) * 12}l${120 + (i % 3) * 30} -6l-4 16l-${112 + (i % 3) * 30} 4z`} fill={i % 2 ? '#141414' : '#fff6e6'} transform={`translate(${j(i)[0]} ${(1 - ps(-i * 0.02)) * 260})`} />)}
      </svg>
    </AbsoluteFill>
  );
};
