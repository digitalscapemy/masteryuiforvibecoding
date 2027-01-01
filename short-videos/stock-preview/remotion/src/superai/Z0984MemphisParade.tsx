// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const SH = [
  (k) => <g><circle r={74} fill="#ff8fb8" /><circle r={74} fill="url(#dt)" /></g>, (k) => <g><path d="M0 -84L78 54H-78Z" fill="#5fd8b8" /><path d="M0 -84L78 54H-78Z" fill="url(#st)" /></g>, (k) => <path d="M-96 0l32 -46 32 46 32 -46 32 46 32 -46 32 46" fill="none" stroke="#1c1a22" strokeWidth={19} strokeLinejoin="round" strokeLinecap="round" />, (k) => <g><rect x={-62} y={-62} width={124} height={124} fill="#ffd34a" /><rect x={-62} y={-62} width={124} height={124} fill="url(#ck)" /></g>, (k) => <g><path d="M-80 30A80 80 0 0 1 80 30Z" fill="#6f7ff0" /><path d="M-46 30A46 46 0 0 1 46 30Z" fill="#f7f0e0" /></g>, (k) => <path d="M-26 -78H26V-26H78V26H26V78H-26V26H-78V-26H-26Z" fill="#ff6f5c" />, (k) => <g><circle r={70} fill="none" stroke="#1c1a22" strokeWidth={24} /><circle r={70} fill="none" stroke="#5fd8b8" strokeWidth={24} strokeDasharray="44 44" /></g>, (k) => <path d="M-90 20C-70 -50 -40 -50 -20 0S30 50 50 0S80 -40 96 -20" fill="none" stroke="#ff8fb8" strokeWidth={23} strokeLinecap="round" />];
/** bentuk corak 80an berarak: bentuk berputar dan melantun. */
export const Z0984MemphisParade: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dt" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="4.6" fill="#1c1a22" /><circle cx="18" cy="18" r="4.6" fill="#1c1a22" /></pattern><pattern id="st" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="20" fill="#1c1a22" /></pattern><pattern id="ck" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#1c1a22" /><rect x="20" y="20" width="20" height="20" fill="#1c1a22" /></pattern></defs>
        <rect width={W} height={H} fill="#f7f0e0" />{rg(110, (i) => <g key={i} transform={`translate(${hs(i, 1) * W} ${hs(i, 2) * H}) rotate(${hs(i, 3) * 360 + 30 * wave(t, 1, hs(i, 4))})`} opacity={0.5}>{i % 3 === 0 ? <path d="M-14 0l9 -11 9 11 9 -11" fill="none" stroke="#1c1a22" strokeWidth={4} /> : i % 3 === 1 ? <rect x={-3} y={-12} width={6} height={24} rx={3} fill={['#ff8fb8', '#5fd8b8', '#6f7ff0'][i % 9 / 3 | 0]} /> : <circle r={5} fill={['#ffd34a', '#ff6f5c', '#1c1a22'][i % 9 / 3 | 0]} />}</g>)}
        {[[250, -1, 1], [830, 1, 0]].map(([y, s, d], r0) => <g key={r0}><path d={`M0 ${y + (d ? -250 : 250)}H1920V${y + (d ? 124 : -0) }${''}`} fill="none" />{rg(8, (i) => { const k = fr(t + i / 8), x = s > 0 ? -160 + 2240 * k : 2080 - 2240 * k, bn = Math.abs(Math.sin(TAU * (2 * t + (i % 2) * 0.25))), yb = y - 90 * bn + 40, sq = 1 + 0.16 * (ss(0.3, 0, bn)), SS = SH[(i * 3 + r0 * 4) % 8]; return <g key={i}><ellipse cx={x} cy={y + 138} rx={70 * (1 - 0.4 * bn)} ry={11} fill="#1c1a22" opacity={0.18} /><g transform={`translate(${x} ${yb}) scale(${sq} ${1 / sq}) rotate(${s * k * 360})`}>{SS(0)}</g></g>; })}</g>)}
        {[402, 982].map((y, j) => <g key={y}><rect y={y} width={W} height={34} fill={j ? '#5fd8b8' : '#ff8fb8'} /><g transform={`translate(${(j ? 1 : -1) * t * 200} 0)`}>{rg(26, (i) => <path key={i} d={`M${-220 + i * 100} ${y}l50 17 -50 17Z`} fill="#1c1a22" />)}</g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
