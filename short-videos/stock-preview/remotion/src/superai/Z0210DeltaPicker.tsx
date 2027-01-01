// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const COL = ['#ff3d8b', '#ffc400', '#00b8b0'], N = 12, SEQ = [0, 2, 1, 1, 0, 2, 2, 1, 0, 0, 2, 1];
const Candy = ({x, y, n, r = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-34 0L-70 -24Q-60 0 -70 24ZM34 0L70 -24Q60 0 70 24Z" fill={COL[n]} stroke="#1a1240" strokeWidth={6} strokeLinejoin="round" /><circle r={38} fill={COL[n]} stroke="#1a1240" strokeWidth={6} /><path d="M-22 -22Q0 0 -22 24M6 -36Q26 0 4 36" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
/** Robot delta tiga kaki mengasing gula-gula ikut warna, pop art titik. */
export const Z0210DeltaPicker: React.FC = () => {
  const t = useT();
  const T = t * N, i = Math.floor(T), u = T - i, c = SEQ[i], bin = [420, 960, 1500][c];
  // ambil pada u=.3, lepas pada u=.68
  const px = 960 + (0.5 - 0.3) * 0, pre = [420, 960, 1500][SEQ[(i + N - 1) % N]];
  const x = u < 0.3 ? pre + (960 + 30 - pre) * ez(u / 0.24) : u < 0.38 ? 990 : 990 + (bin - 990) * ez((u - 0.38) / 0.3), lowY = 640, hiY = 486;
  const y = u < 0.3 ? hiY + (lowY - hiY) * ez((u - 0.14) / 0.14) : u < 0.68 ? lowY - (lowY - hiY) * ez((u - 0.33) / 0.12) + 70 * ez((u - 0.56) / 0.12) : hiY + 70 - 70 * ez((u - 0.68) / 0.2), hold = u > 0.3 && u < 0.68;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="d" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={14} cy={14} r={6} fill="#ffb3d1" /></pattern><pattern id="d2" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={10} cy={10} r={5} fill="#1a1240" fillOpacity={0.22} /></pattern></defs>
<rect width={W} height={H} fill="#fff3d6" /><rect width={W} height={H} fill="url(#d)" opacity={0.55} /><circle cx={960} cy={420} r={430} fill="#ffe14d" />{Array.from({length: 24}, (_, k) => <path key={k} transform={`translate(960 420) rotate(${k * 15 + t * 15})`} d="M-16 -452L0 -540L16 -452Z" fill="#ff3d8b" stroke="#1a1240" strokeWidth={5} />)}
<path d="M640 0H1280V74L1200 150H720L640 74Z" fill="#00b8b0" stroke="#1a1240" strokeWidth={10} strokeLinejoin="round" /><path d="M960 0H1280V74L1200 150H960Z" fill="url(#d2)" />
{[[-230, -1], [0, 0], [230, 1]].map(([o, s], k) => { const sx = 960 + o * 0.9, sy = 120, tx = x + s * 58, ty = y - 90, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy), L1 = 210, L2 = 400, a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), q = Math.atan2(dy, dx) + (s <= 0 ? 1 : -1) * a * (s === 0 ? -1 : 1), ex = sx + Math.cos(q) * L1, ey = sy + Math.sin(q) * L1; return <g key={k} strokeLinecap="round"><path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="#1a1240" strokeWidth={56} /><path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="#ff3d8b" strokeWidth={40} />{[-15, 15].map((w) => <g key={w}><path d={`M${ex + w} ${ey}L${tx + w} ${ty}`} stroke="#1a1240" strokeWidth={17} /><path d={`M${ex + w} ${ey}L${tx + w} ${ty}`} stroke="#fff" strokeWidth={7} /></g>)}<circle cx={ex} cy={ey} r={30} fill="#ffc400" stroke="#1a1240" strokeWidth={8} /><circle cx={sx} cy={sy} r={36} fill="#fff" stroke="#1a1240" strokeWidth={8} /></g>; })}
<g stroke="#1a1240" strokeWidth={10} strokeLinejoin="round"><path d="M-20 740H1940V820H-20Z" fill="#5a4bd6" /><path d="M-20 820H1940V850H-20Z" fill="#1a1240" /></g>{Array.from({length: 18}, (_, k) => <path key={k} d={`M${((k * 120 + t * 330 * N) % 2160) - 120} 745l-30 70`} stroke="#8f84f0" strokeWidth={14} />)}
{[-1, 0, 1, 2, 3, 4].map((k) => { const n = SEQ[(i - 0 + k + N) % N]; const X = 990 + (u - 0.3) * 330 - k * 330; if (k === 0 && u > 0.3) return null; if (k === -1) return null; return X > -90 && <Candy key={k} x={X} y={700} n={n} r={8 * Math.sin((k + i) % N)} />; })}
<path d={`M${x - 84} ${y - 104}H${x + 84}L${x + 44} ${y - 62}H${x - 44}Z`} fill="#ffc400" stroke="#1a1240" strokeWidth={8} strokeLinejoin="round" /><path d={`M${x} ${y - 62}V${y - 18}`} stroke="#1a1240" strokeWidth={30} /><path d={`M${x - 42} ${y + 24}Q${x - 36} ${y - 22} ${x} ${y - 22}Q${x + 36} ${y - 22} ${x + 42} ${y + 24}Z`} fill="#ff6f4e" stroke="#1a1240" strokeWidth={7} />{hold && <Candy x={x} y={y + 56} n={c} r={8 * Math.sin(i)} />}
{u > 0.68 && <Candy x={bin} y={612 + ez((u - 0.68) / 0.3) ** 1.5 * 330} n={c} r={(u - 0.68) * 400} />}
{u < 0.1 && <Candy x={pre} y={942 + u * 300} n={SEQ[(i + N - 1) % N]} r={128} />}
{[420, 960, 1500].map((X, k) => <g key={k} transform={`translate(${X} ${Math.exp(-(((u - 0.92) / 0.028) ** 2)) * (k === c ? 9 : 0)})`} stroke="#1a1240" strokeWidth={10} strokeLinejoin="round"><path d="M-170 890H170L140 1100H-140Z" fill={COL[k]} /><path d="M0 890H170L140 1100H0Z" fill="url(#d2)" stroke="none" /><path d="M-186 866H186V910H-186Z" fill="#fff" /></g>)}
    </svg></AbsoluteFill>
  );
};
