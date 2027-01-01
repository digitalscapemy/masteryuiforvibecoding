// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const GOLD = 'url(#go)';
/** Flamingo robot berdiri sebelah kaki di lagun, bertukar kaki, art deco emas. */
export const Z0297FlamingoCrane: React.FC = () => {
  const t = useT();
  const sw = kf(t, [0, 0], [0.4, 0], [0.5, 1], [0.9, 1]), nk = kf(t, [0, 0], [0.16, 0], [0.26, 1], [0.34, 0], [0.62, 0], [0.72, 1], [0.82, 0]), br = wave(t, 3), X = 1230, Y = 500 + 4 * br, wf = 0.5 + 0.5 * wave(t, 2);
  const leg = (on, x) => { const u = 1 - on, kx = x + 90 * u, ky = Y + 220 - 46 * u, fx = x - 30 * u, fy = 880 - 250 * u; return <g strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${x} ${Y + 80}L${kx} ${ky}L${fx} ${fy}`} stroke="#7a1f3c" strokeWidth={22} /><path d={`M${x} ${Y + 80}L${kx} ${ky}L${fx} ${fy}`} stroke="#ff86a4" strokeWidth={12} /><circle cx={kx} cy={ky} r={19} fill={GOLD} /><path d={on > 0.5 ? `M${fx - 34} ${fy + 8}H${fx + 54}M${fx} ${fy}L${fx + 48} ${fy - 8}` : `M${fx} ${fy}L${fx + 20} ${fy + 44}M${fx} ${fy}L${fx + 40} ${fy + 26}`} stroke="#ff86a4" strokeWidth={10} /></g>; };
  const hd = [X - 300 + nk * 20, Y - 300 + nk * 250], C1 = [X - 260, Y + 60 - nk * 60], C2 = [X - 60 - nk * 60, Y - 330 + nk * 110];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bd" /><stop offset="0.45" stopColor="#d2a044" /><stop offset="0.7" stopColor="#f3d484" /><stop offset="1" stopColor="#8f6420" /></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06302e" /><stop offset="0.7" stopColor="#0f5650" /><stop offset="1" stopColor="#06302e" /></linearGradient><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc1cf" /><stop offset="0.5" stopColor="#ff7f9f" /><stop offset="1" stopColor="#c23f68" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 19}, (_, i) => { const a = Math.PI + (i / 18) * Math.PI, g = pulse(t, i / 19, 0.1); return <path key={i} d={`M${X} 890L${X + Math.cos(a - 0.05) * 1700} ${890 + Math.sin(a - 0.05) * 1700}L${X + Math.cos(a + 0.05) * 1700} ${890 + Math.sin(a + 0.05) * 1700}Z`} fill="#d2a044" opacity={0.1 + g * 0.16} />; })}
{[470, 430, 400].map((q, i) => <circle key={q} cx={X} cy={520} r={q} fill={i === 2 ? '#0b403c' : 'none'} stroke={GOLD} strokeWidth={[4, 12, 4][i]} />)}{Array.from({length: 48}, (_, i) => <path key={i} d="M0 -440V-462" stroke={GOLD} strokeWidth={4} transform={`translate(${X} 520) rotate(${i * 7.5 + t * 7.5 * 2})`} />)}
{[-1, 1].map((s) => [0, 1, 2].map((i) => <g key={s + '-' + i} transform={`translate(${X + s * (300 + i * 52)} 890) rotate(${s * (4 + i * 5) + 1.6 * wave(t, 2, i * 0.2)})`}><path d={`M-9 0V${-420 + i * 90}H9V0Z`} fill={GOLD} /><path d={`M0 ${-420 + i * 90}Q-44 ${-520 + i * 90} 0 ${-600 + i * 90}Q44 ${-520 + i * 90} 0 ${-420 + i * 90}Z`} fill="#12695f" stroke={GOLD} strokeWidth={5} /><path d={`M0 ${-430 + i * 90}V${-580 + i * 90}`} stroke={GOLD} strokeWidth={3} /></g>))}
<path d="M0 890H1920V1080H0Z" fill="#083a37" /><path d="M0 888H1920V894H0Z" fill={GOLD} />{[0, 1, 2, 3, 4].map((i) => { const u = (t * 3 + i / 5) % 1, q = 40 + u * 420; return <ellipse key={i} cx={X - 20} cy={900} rx={q} ry={q * 0.1} fill="none" stroke="#f3d484" strokeWidth={4} opacity={(1 - u) * 0.8} />; })}{[0, 1, 2].map((j) => <g key={j}>{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 84 - 40 + (j % 2) * 42 + 84 * ((t * (j % 2 ? 1 : -1) * 2 + 2) % 1) - 42} ${980 + j * 40}a42 34 0 0 1 84 0M${i * 84 - 22 + (j % 2) * 42 + 84 * ((t * (j % 2 ? 1 : -1) * 2 + 2) % 1) - 42} ${980 + j * 40}a24 20 0 0 1 48 0`} fill="none" stroke="#d2a044" strokeWidth={3} opacity={0.7} />)}</g>)}
{leg(1 - sw, X + 20)}{leg(sw, X - 30)}
<path d={`M${X + 130} ${Y - 20}Q${X + 270} ${Y + 10} ${X + 300} ${Y + 90 + 8 * br}Q${X + 200} ${Y + 90} ${X + 120} ${Y + 60}Z`} fill="#c23f68" /><path d={`M${X - 150} ${Y}Q${X - 130} ${Y - 110} ${X + 20} ${Y - 110}Q${X + 190} ${Y - 90} ${X + 210} ${Y + 10}Q${X + 150} ${Y + 110} ${X} ${Y + 110}Q${X - 140} ${Y + 100} ${X - 150} ${Y}Z`} fill="url(#pk)" />
<path d={`M${X - 130} ${Y - 10}C${C1[0]} ${C1[1]} ${C2[0]} ${C2[1]} ${hd[0] + 30} ${hd[1]}`} stroke="#7a1f3c" strokeWidth={50} fill="none" strokeLinecap="round" /><path d={`M${X - 130} ${Y - 10}C${C1[0]} ${C1[1]} ${C2[0]} ${C2[1]} ${hd[0] + 30} ${hd[1]}`} stroke="#ff8aa8" strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M${X - 130} ${Y - 10}C${C1[0]} ${C1[1]} ${C2[0]} ${C2[1]} ${hd[0] + 30} ${hd[1]}`} stroke="#f3d484" strokeWidth={40} fill="none" strokeDasharray="5 27" />
<g transform={`translate(${hd[0]} ${hd[1]}) rotate(${nk * -34})`}><path d="M60 -30Q20 -66 -36 -40Q-66 -20 -56 14Q-20 44 30 32Q70 14 60 -30Z" fill="url(#pk)" /><path d="M-44 -30Q-110 -30 -120 30Q-122 80 -94 92Q-96 50 -40 26Z" fill={GOLD} /><path d="M-116 44Q-120 84 -94 92Q-98 64 -84 50Z" fill="#14100c" /><circle cx={-8} cy={-14} r={15} fill={GOLD} /><circle cx={-8} cy={-14} r={8} fill="#0b403c" /></g>
<g transform={`translate(${X + 10} ${Y - 30}) rotate(${-6 * wf})`}>{[4, 3, 2, 1, 0].map((i) => <path key={i} d={`M-90 ${-30 + i * 8}Q20 ${-70 - wf * 20 + i * 20} ${150 + i * 14} ${-10 + i * 30 + wf * -16}Q40 ${40 + i * 24} -90 ${-10 + i * 8}Z`} fill={i % 2 ? '#ff9db4' : '#e85f86'} stroke={GOLD} strokeWidth={4} />)}<circle cx={-84} cy={-16} r={20} fill={GOLD} /></g>
<path d="M60 70H560M60 84H520" stroke={GOLD} strokeWidth={4} />
    </svg></AbsoluteFill>
  );
};
