// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const N = 46, L = 21, W0 = (i) => 62 - i * 1.06;
const body = (a0, k1, k2) => { let x = 620, y = 872, a = a0; const o = [[x, y, a]]; for (let i = 1; i < N; i++) { const s = i / N; a += k1 * (1 - s) * 0.05 + k2 * Math.max(0, s - 0.45) * 0.7; x += Math.cos(a) * L; y += Math.sin(a) * L; o.push([x, y, a]); } return o; };
/** Sesungut pneumatik lembut menggulung guli kaca, mengangkat dan meletakkannya semula. */
export const Z0219SiliconeTentacle: React.FC = () => {
  const t = useT();
  const g = kf(t, [0, 0], [0.16, 0.25], [0.32, 1], [0.74, 1], [0.9, 0.2]), up = kf(t, [0, 0], [0.34, 0], [0.5, 1], [0.58, 1], [0.72, 0]), sw = up * 0.05 * wave(t, 4);
  const A = [-1.9, 1.35 - up * 0.62 + sw, 0.06 + g * 0.72 + (1 - g) * 0.05 * wave(t, 3)], B = body(...A), hold = t > 0.32 && t < 0.74;
  const cen = (b) => { const p = b[38], q = b[38]; return [p[0] - Math.sin(p[2]) * 66, p[1] + Math.cos(p[2]) * 66]; }, rest = cen(body(-1.9, 1.35, 0.78)), m = hold ? cen(B) : rest, roll = hold ? (B[38][2] - body(-1.9, 1.35, 0.78)[38][2]) * 57 : 0;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.55" cy="0.4" r="0.9"><stop offset="0" stopColor="#e3f7ef" /><stop offset="1" stopColor="#a5dbc9" /></radialGradient><radialGradient id="mb" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#c9c0ff" /><stop offset="0.7" stopColor="#7a6be0" /><stop offset="1" stopColor="#3c2f9a" /></radialGradient><radialGradient id="sd"><stop offset="0" stopColor="#1d5a4a" stopOpacity="0.5" /><stop offset="1" stopColor="#1d5a4a" stopOpacity="0" /></radialGradient><radialGradient id="co" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffc1b0" /><stop offset="0.45" stopColor="#ff8a75" /><stop offset="1" stopColor="#d4513f" /></radialGradient><linearGradient id="pd" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#efeaff" /><stop offset="1" stopColor="#a79bd8" /></linearGradient><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stopColor="#b9aef0" /><stop offset="1" stopColor="#6d5fc0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#bg)" /><path d="M0 900Q960 860 1920 900V1080H0Z" fill="#7cc4ae" /><path d="M0 900Q960 860 1920 900V916Q960 876 0 916Z" fill="#d6f3e8" />
<ellipse cx={630} cy={930} rx={250} ry={30} fill="url(#sd)" /><ellipse cx={rest[0]} cy={940} rx={210} ry={26} fill="url(#sd)" />
<path d={`M${rest[0] - 92} 934L${rest[0] - 70} ${rest[1] + 62}H${rest[0] + 70}L${rest[0] + 92} 934Q${rest[0]} 956 ${rest[0] - 92} 934Z`} fill="url(#pd)" /><ellipse cx={rest[0]} cy={rest[1] + 62} rx={70} ry={15} fill="#fff" /><ellipse cx={rest[0]} cy={rest[1] + 62} rx={34} ry={7} fill="#b9aef0" />
<path d="M470 930Q480 850 540 846H700Q760 850 770 930Q620 960 470 930Z" fill="url(#gr)" /><ellipse cx={620} cy={862} rx={88} ry={18} fill="#4a3d94" />{[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 60} cy={902} r={9} fill={pulse(t, i * 0.33, 0.12) > 0.3 ? '#fff6a8' : '#8f82d6'} />)}
<path d={`M500 900C380 900 300 940 180 ${900 + 6 * wave(t, 4)}S-40 940 -60 900`} stroke="#6d5fc0" strokeWidth={22} fill="none" /><path d={`M500 896C380 896 300 936 180 ${896 + 6 * wave(t, 4)}S-40 936 -60 896`} stroke="#b9aef0" strokeWidth={6} fill="none" />
<g transform={`translate(${m[0]} ${m[1]}) rotate(${roll})`}><circle r={56} fill="url(#mb)" /><path d="M-40 10Q-10 -34 42 -12Q10 -10 -10 20T-40 10Z" fill="#ff9ac0" opacity={0.75} /><path d="M-22 30Q10 6 40 20Q14 40 -22 30Z" fill="#8ff0e0" opacity={0.7} /></g>
{B.map((p, i) => i % 1 === 0 && <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${(p[2] * 180) / Math.PI})`}><ellipse rx={17} ry={W0(i) * (1 + 0.05 * wave(t, 6, -i * 0.05) * (1 - g))} fill={i % 3 === 0 ? '#e0604c' : 'url(#co)'} />{i % 3 !== 0 && <ellipse cx={2} cy={-W0(i) * 0.5} rx={8} ry={W0(i) * 0.24} fill="#ffe3da" opacity={0.7} />}</g>)}
{B.map((p, i) => i > 8 && i % 3 === 1 && <circle key={i} cx={p[0] - Math.sin(p[2]) * W0(i) * 0.82} cy={p[1] + Math.cos(p[2]) * W0(i) * 0.82} r={Math.max(4, W0(i) * 0.2)} fill="#ffe9e2" stroke="#d4513f" strokeWidth={3} />)}
<circle cx={m[0] - 20} cy={m[1] - 22} r={12} fill="#fff" opacity={0.85} />
    </svg></AbsoluteFill>
  );
};
