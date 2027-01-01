// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const NS = 16, CX = 1180, CY = 540, RAD = Array.from({length: NS}, (_, i) => { const a = (i / NS) * TAU + 0.1 + 0.06 * Math.sin(i * 2.1); return [Math.cos(a), Math.sin(a), 560 + 70 * Math.sin(i * 1.7)]; }), NR = 9;
const pt = (i, q) => { const k = ((i % NS) + NS) % NS; return [CX + RAD[k][0] * q, CY + RAD[k][1] * q]; }, ring = (j) => 110 + j * 50;
/** Labah-labah robot menenun sarang cahaya neon, berjalan mengikut pilin. */
export const Z0277WebSpinner: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const TOT = NR * NS, hd = t * TOT, at = (s) => { const q = ((s % TOT) + TOT) % TOT, j = NR - 1 - Math.floor(q / NS), i = q % NS, k = Math.floor(i), f = i - k, rr = ring(j) - (i / NS) * 50 * 0; const a = pt(k, ring(j)), b = pt(k + 1, ring(j)), e = i > NS - 1 && j > 0 ? 50 * (i - NS + 1) : 0, L = Math.hypot(a[0] - CX, a[1] - CY); const x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, m = Math.hypot(x - CX, y - CY); return [x - ((x - CX) / m) * e, y - ((y - CY) / m) * e]; };
  const P0 = at(hd), P1 = at(hd + 0.4), ang = (Math.atan2(P1[1] - P0[1], P1[0] - P0[0]) * 180) / Math.PI, segs = Array.from({length: TOT}, (_, s) => { const age = (((hd - s) % TOT) + TOT) % TOT / TOT; return [s, age]; });
  const jump = Math.min(1, Math.min(t, 1 - t) * 60);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.61" cy="0.5" r="0.8"><stop offset="0" stopColor="#06241f" /><stop offset="0.5" stopColor="#04101c" /><stop offset="1" stopColor="#010307" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#7dffcf" stopOpacity="0.7" /><stop offset="1" stopColor="#7dffcf" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 479) % 1920} cy={(i * 271) % 1080} r={1.6} fill="#5fd0ff" opacity={0.25 + 0.35 * (0.5 + 0.5 * wave(t, 2, i * 0.13))} />)}
<g fill="none" strokeLinecap="round">{RAD.map(([x, y, q], i) => <g key={i}><path d={`M${CX + x * 20} ${CY + y * 20}L${CX + x * q * 1.5} ${CY + y * q * 1.5}`} stroke="#2f8fff" strokeWidth={10} opacity={0.14} /><path d={`M${CX + x * 20} ${CY + y * 20}L${CX + x * q * 1.5} ${CY + y * q * 1.5}`} stroke="#8fd0ff" strokeWidth={2.6} opacity={0.85} /></g>)}
{segs.map(([s, age]) => { const a = at(s), b = at(s + 0.999), v = age > 0.86 ? (1 - age) / 0.14 : 1, hot = Math.exp(-age * 22), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 0.955, c = [CX + (m[0] - CX) * k, CY + (m[1] - CY) * k]; return <g key={s} opacity={v}><path d={`M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`} stroke={hot > 0.25 ? '#d6ffef' : '#1fe0a0'} strokeWidth={9 + hot * 9} opacity={0.14 + hot * 0.3} /><path d={`M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`} stroke={hot > 0.25 ? '#fff' : '#6dffcb'} strokeWidth={2.6 + hot * 2} /></g>; })}</g>
{segs.filter(([s]) => s % 3 === 0).map(([s, age]) => { const a = at(s); return <circle key={s} cx={a[0]} cy={a[1]} r={4.6} fill="#eafff7" opacity={(age > 0.86 ? (1 - age) / 0.14 : 1) * (0.4 + 0.6 * pulse(t * 4 % 1, (s * 0.137) % 1, 0.15))} />; })}
<g opacity={jump}><circle cx={P0[0]} cy={P0[1]} r={190} fill="url(#gw)" opacity={0.5} /><g transform={`translate(${P0[0]} ${P0[1]}) rotate(${ang})`}>{[-1, 1].map((s) => [0, 1, 2, 3].map((i) => { const w = wave(t, 72, i * 0.25 + (s > 0 ? 0.5 : 0)) * 9, a = -0.9 + i * 0.62, kx = Math.cos(a) * -74 * (i < 2 ? -1 : -1) * 1, x1 = (1.5 - i) * 34 + w * 0.5, y1 = s * 66, x2 = (1.5 - i) * 62 + w, y2 = s * (112 - Math.abs(i - 1.5) * 12); return <g key={s + '-' + i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`M${(1.5 - i) * 12} ${s * 20}L${x1} ${y1}L${x2} ${y2}`} stroke="#ff4fc3" strokeWidth={15} opacity={0.2} /><path d={`M${(1.5 - i) * 12} ${s * 20}L${x1} ${y1}L${x2} ${y2}`} stroke="#ff9ade" strokeWidth={5} /><circle cx={x1} cy={y1} r={6} fill="#04101c" stroke="#fff" strokeWidth={3} /></g>; }))}<ellipse cx={-46} rx={50} ry={37} fill="#0a1626" stroke="#ff9ade" strokeWidth={6} /><path d="M-76 -14L-46 0L-76 14M-50 -24L-24 0L-50 24" stroke="#ffd1f0" strokeWidth={4} fill="none" /><circle cx={12} r={29} fill="#0a1626" stroke="#ff9ade" strokeWidth={6} /><circle cx={24} cy={-10} r={6} fill="#fff" /><circle cx={24} cy={10} r={6} fill="#fff" /><circle cx={-96} r={8} fill="#fff" /></g></g>
    </svg></AbsoluteFill>
  );
};
