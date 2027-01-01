// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const r = mulberry32(235);
/** Jari penguji menekan suis gergasi; gelombang titik halftone mengembang setiap tekanan. */
export const Z0235SwitchTester: React.FC = () => {
  const t = (useT() + 0.05) % 1;
  const N = 4, T = t * N, k = Math.floor(T), u = T - k, pr = kf(u, [0, 0], [0.16, 1], [0.24, 1], [0.44, 0], [0.9, 0]), side = k % 2, onL = u < 0.13 ? side === 1 : side === 0, CX = 960, CY = 590, lx = CX + (side ? 150 : -150), px = (() => { const prev = CX + (side ? -150 : 150), s = ez((u - 0.5) / 0.4), nx = CX + (side ? -150 : 150); return lx + (nx - lx) * s; })(), tilt = (onL ? -1 : 1) * 5 + (u < 0.13 ? 0 : 0), w = ((u - 0.13 + 1) % 1), BG = onL ? ['#ffd400', '#ff3b30'] : ['#1f5bff', '#ffd400'];
  const DOTS = []; for (let i = 0; i < 27; i++) for (let j = 0; j < 16; j++) { const x = i * 76 + (j % 2) * 38 - 20, y = j * 72, d = Math.hypot(x - lx, y - CY) / 1300, q = Math.exp(-(((d - w * 1.75) / 0.13) ** 2)) * (1 - w * 0.5); DOTS.push([x, y, 7 + 27 * q]); }
  const py = 250 + pr * 118;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill={BG[0]} />{w < 0.98 && <circle cx={lx} cy={CY} r={Math.max(0, 1 - w * 7) * 0} fill="#fff" />}<g fill={BG[1]}>{DOTS.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} />)}</g>
<g stroke="#121212" strokeWidth={11} strokeLinejoin="round"><path d="M560 330H1360Q1400 330 1400 370V810Q1400 850 1360 850H560Q520 850 520 810V370Q520 330 560 330Z" fill="#121212" transform="translate(26 30)" /><path d="M560 330H1360Q1400 330 1400 370V810Q1400 850 1360 850H560Q520 850 520 810V370Q520 330 560 330Z" fill="#fff" />{[[570, 380], [1350, 380], [570, 800], [1350, 800]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill="#c9ced6" strokeWidth={7} /><path d={`M${x - 9} ${y - 9}l18 18`} strokeWidth={6} /></g>)}<rect x={640} y={420} width={640} height={340} rx={30} fill="#3a3f4a" />
<g transform={`translate(${CX} ${CY})`}><path d={`M-300 ${onL ? -110 : -150}L0 -128L300 ${onL ? -150 : -110}V${onL ? 130 : 150}L0 138L-300 ${onL ? 150 : 130}Z`} fill={onL ? '#ff3b30' : '#00c46a'} transform={`translate(0 ${pulse(u, 0.14, 0.05) * 7})`} /><path d={onL ? 'M-290 -100L-6 -118V128L-290 140Z' : 'M290 -100L6 -118V128L290 140Z'} fill="#000" opacity={0.2} stroke="none" /><path d={onL ? 'M0 -128V138' : 'M0 -128V138'} strokeWidth={8} /><circle cx={-150} cy={10} r={34} fill="none" stroke="#fff" strokeWidth={15} /><path d="M150 -26V46" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></g>
<path d="M-20 60H1940V112H-20Z" fill="#c9ced6" /><rect x={px - 96} y={34} width={192} height={104} rx={18} fill={onL ? '#1f5bff' : '#ff3b30'} /><path d={`M${px - 30} 138H${px + 30}V${py + 20}H${px - 30}Z`} fill="#fff" /><path d={`M${px - 58} ${py}H${px + 58}V${py + 62}H${px - 58}Z`} fill="#ffd400" /><path d={`M${px - 44} ${py + 62}H${px + 44}V${py + 120}Q${px + 44} ${py + 172} ${px} ${py + 172}Q${px - 44} ${py + 172} ${px - 44} ${py + 120}Z`} fill="#ff8fb8" /></g><path d={`M${px + 12} 146V${py - 8}`} stroke="#c9ced6" strokeWidth={13} /><path d={`M${px - 24} ${py + 78}V${py + 124}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
{pr > 0.9 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU + 0.3; return <path key={i} d={`M${lx + Math.cos(a) * 116} ${CY - 20 + Math.sin(a) * 116}L${lx + Math.cos(a) * 176} ${CY - 20 + Math.sin(a) * 176}`} stroke="#121212" strokeWidth={13} strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
