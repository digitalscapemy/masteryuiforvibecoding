// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const NB = 13, SQ = [2, 6, 9, 4, 11, 7, 3, 8, 12, 5, 10, 1, 0, 4, 8, 6];
const bar = (i) => { const x = 250 + i * 118, h = 430 - i * 15; return [x, 610 - h / 2, h]; };
/** Pemukul mekanikal bermain marimba, noir kontras tinggi dengan satu warna merah. */
export const Z0221MarimbaMallets: React.FC = () => {
  const t = (useT() + 0.03) % 1;
  const M = [0, 1, 2, 3].map((m) => { const T = t * 16 - m, i = Math.floor(T), u = T - i, q = ((i % 4) + 4) % 4, j = ((((i - q) / 4) % 4) + 4) % 4, n = SQ[j * 4 + m], nx = SQ[((j + 1) % 4) * 4 + m], v = (q + u) / 4, x = bar(n)[0] + (bar(nx)[0] - bar(n)[0]) * ez((v - 0.14) / 0.6), lift = v < 0.1 ? v * 10 : v < 0.84 ? 1 : 1 - ((v - 0.84) / 0.16) ** 2; return {x, lift, n, v}; });
  const ring = (i) => { let a = 0; M.forEach((m) => { if (m.n === i) a = Math.max(a, Math.exp(-m.v * 2.6)); }); return a; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="sp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#8d8d8d" /><stop offset="0.6" stopColor="#3a3a3a" /><stop offset="1" stopColor="#0a0a0a" /></radialGradient><linearGradient id="b" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.75" stopColor="#dedede" /><stop offset="1" stopColor="#7d7d7d" /></linearGradient><linearGradient id="tb" x1="0" x2="1"><stop offset="0" stopColor="#555" /><stop offset="0.3" stopColor="#ccc" /><stop offset="1" stopColor="#111" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff2a1f" stopOpacity="0.85" /><stop offset="1" stopColor="#ff2a1f" stopOpacity="0" /></radialGradient><radialGradient id="bl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff8a7a" /><stop offset="0.5" stopColor="#e3180f" /><stop offset="1" stopColor="#6d0500" /></radialGradient></defs>
<rect width={W} height={H} fill="#0a0a0a" /><ellipse cx={960} cy={690} rx={1180} ry={520} fill="url(#sp)" /><path d="M700 0L-60 1080H300L860 0ZM1220 0L1980 1080H1620L1060 0Z" fill="#fff" opacity={0.05} />
<g transform="translate(26 34)" opacity={0.75}>{Array.from({length: NB}, (_, i) => { const [x, y, h] = bar(i); return <rect key={i} x={x - 48} y={y} width={100} height={h} rx={12} fill="#000" />; })}</g>
{Array.from({length: NB}, (_, i) => { const [x, y, h] = bar(i); return <rect key={i} x={x - 30} y={y + h - 30} width={60} height={250 - i * 11} rx={28} fill="url(#tb)" />; })}
<path d="M170 480L1740 560V578L170 500ZM170 740L1740 652V670L170 760Z" fill="#9a9a9a" />
{Array.from({length: NB}, (_, i) => { const [x, y, h] = bar(i), a = ring(i), o = a * 5 * Math.sin(TAU * 60 * t); return <g key={i} transform={`translate(${o} 0)`}>{a > 0.05 && <ellipse cx={x} cy={610} rx={120} ry={h * 0.72} fill="url(#rd)" opacity={a} />}<rect x={x - 48} y={y} width={96} height={h} rx={11} fill="url(#b)" /><rect x={x - 48} y={y} width={96} height={h} rx={11} fill="#ff2a1f" opacity={a * 0.75} /><path d={`M${x - 36} ${y + 12}V${y + h - 12}`} stroke="#fff" strokeWidth={6} opacity={0.9} /><circle cx={x} cy={y + 42} r={8} fill="#111" /><circle cx={x} cy={y + h - 42} r={8} fill="#111" /></g>; })}
<rect x={-10} y={96} width={1940} height={44} fill="#d8d8d8" /><rect x={-10} y={122} width={1940} height={20} fill="#666" />{Array.from({length: 49}, (_, i) => <rect key={i} x={i * 40} y={106} width={3} height={10} fill="#333" />)}
{M.map((m, i) => { const by = 590 - m.lift * 180, ax = m.x, k = m.lift * 26; return <g key={i}><ellipse cx={m.x + 30 * m.lift + 8} cy={618 + 22 * m.lift} rx={34 + k} ry={22 + k * 0.5} fill="#000" opacity={0.55 - m.lift * 0.35} /><rect x={ax - 42} y={72} width={84} height={92} rx={10} fill="#151515" stroke="#f2f2f2" strokeWidth={4} /><circle cx={ax} cy={118} r={11} fill={m.v < 0.1 ? '#ff2a1f' : '#f2f2f2'} /><path d={`M${ax} 164V${by - 150}`} stroke="#f2f2f2" strokeWidth={22} /><path d={`M${ax + 5} 164V${by - 150}`} stroke="#555" strokeWidth={9} /><rect x={ax - 22} y={by - 176} width={44} height={38} rx={7} fill="#151515" stroke="#f2f2f2" strokeWidth={4} /><path d={`M${ax} ${by - 138}V${by}`} stroke="#fff" strokeWidth={9} /><circle cx={m.x} cy={by} r={33} fill="url(#bl)" /></g>; })}
    </svg></AbsoluteFill>
  );
};
