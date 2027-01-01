// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const Sh = ({d, c, o = 10, children}) => <g><path d={d} fill="#06302f" opacity={0.28} transform={`translate(${o} ${o * 1.3})`} /><path d={d} fill={c} />{children}</g>;
/** Katak timah berkunci menjulur lidah menangkap titik cahaya, papercut berlapis. */
export const Z0252TinFrog: React.FC = () => {
  const t = useT();
  const N = 3, T = t * N, k = Math.floor(T), u = T - k, TG = [[1330, 300], [1480, 430], [1210, 220]][k], ex = kf(u, [0, 0], [0.5, 0], [0.57, 1], [0.62, 1], [0.72, 0]), M = [800, 590], tx = M[0] + (TG[0] - M[0]) * ex, ty = M[1] + (TG[1] - M[1]) * ex, op = kf(u, [0, 0], [0.44, 0], [0.5, 1], [0.7, 1], [0.78, 0]), sq = pulse(u, 0.8, 0.07) * 14 + 5 * wave(t, 6), caught = u > 0.57 && u < 0.72, gone = u >= 0.72;
  const fly = (x, y, p, g) => <g transform={`translate(${x} ${y})`}><circle r={46} fill="#fff3a0" opacity={0.25} /><circle r={27} fill="#fff3a0" opacity={0.5} /><path d={`M0 0Q-34 ${-34 - 12 * wave(t, 60)} -38 -6Q-30 6 0 0ZM0 0Q34 ${-34 - 12 * wave(t, 60)} 38 -6Q30 6 0 0Z`} fill="#fff" opacity={0.85} /><circle r={11} fill="#ffd23f" /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f5757" /><stop offset="1" stopColor="#1e8076" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={1500} cy={260} r={200} fill="#f9c9d4" opacity={0.25} /><circle cx={1500} cy={260} r={140} fill="#f9c9d4" />
<Sh d="M0 560Q200 470 420 540T860 520T1300 560T1920 500V1080H0Z" c="#16706a" /><Sh d="M0 680Q260 600 560 660T1160 650T1920 640V1080H0Z" c="#1f8a7d" />
{[[90, 560, 1], [170, 470, 1.1], [1770, 480, -1], [1850, 560, -1]].map(([x, h, s], i) => <g key={i} transform={`translate(${x} 900) rotate(${2.4 * wave(t, 2, i * 0.2)})`}><Sh d={`M-9 0V${-h}H9V0Z`} c="#0d4a46" /><Sh d={`M-22 ${-h + 130}V${-h}Q0 ${-h - 30} 22 ${-h}V${-h + 130}Q0 ${-h + 160} -22 ${-h + 130}Z`} c="#a4573e" /><Sh d={`M9 -60Q${s * 90} -240 ${s * 120} ${-h + 120}Q${s * 40} -230 -7 -60Z`} c="#2fa488" /></g>)}
<Sh d="M0 850Q400 800 960 840T1920 820V1080H0Z" c="#35b0a0" />{[0, 1, 2].map((i) => { const v = (t * 3 + i / 3) % 1; return <ellipse key={i} cx={650} cy={900} rx={330 + v * 260} ry={(330 + v * 260) * 0.14} fill="none" stroke="#bff0df" strokeWidth={8} opacity={(1 - v) * 0.5} />; })}
{[[1290, 930, 190], [1680, 990, 150], [150, 1000, 170]].map(([x, y, q], i) => <g key={i} transform={`translate(0 ${5 * wave(t, 2, i * 0.3)})`}><Sh d={`M${x} ${y}L${x + q} ${y - 24}A${q} ${q * 0.24} 0 1 1 ${x + q * 0.8} ${y - 36}Z`} c="#7acb72" />{i < 2 && <g transform={`translate(${x - 30} ${y - 20})`}>{[-50, -25, 0, 25, 50].map((a) => <Sh key={a} o={5} d="M0 0Q-26 -40 0 -84Q26 -40 0 0Z" c={a % 50 ? '#ff9dba' : '#ffc4d4'} />)}{[-60, -30, 30, 60].map((a) => <path key={a} d="M0 0Q-22 -40 0 -78Q22 -40 0 0Z" fill={a % 60 ? '#ffc4d4' : '#ff9dba'} transform={`rotate(${a})`} />)}<circle r={13} cy={-8} fill="#ffd23f" /></g>}</g>)}
<Sh d="M330 960Q320 900 660 890T990 950Q900 1010 640 1010T330 960Z" c="#5bb55f" o={14} /><path d="M640 950L980 940M640 950L360 930M640 950L720 1004M640 950L480 1002" stroke="#48994d" strokeWidth={7} />
<g transform={`translate(640 ${930 + sq}) scale(1.14 ${1.14 * (1 - sq * 0.0016)})`}>
<Sh d="M-190 0Q-250 -10 -244 -60Q-210 -150 -120 -140L-60 -40V0Z" c="#2f8f4a" /><Sh d="M190 0Q250 -10 244 -60Q210 -150 120 -140L60 -40V0Z" c="#2f8f4a" /><Sh d="M-170 -60Q-180 -250 0 -262Q180 -250 170 -60Q140 -8 0 -8T-170 -60Z" c="#5cc46a" /><Sh d="M-108 -50Q-112 -170 0 -176Q112 -170 108 -50Q80 -18 0 -18T-108 -50Z" c="#d8f0b0" o={5} />{[-60, -20, 20, 60].map((x) => <circle key={x} cx={x} cy={-120} r={7} fill="#8fb86a" />)}<path d="M-96 -80H96M-90 -52H90" stroke="#a9cf85" strokeWidth={6} />
<g transform="translate(-196 -170)"><path d="M0 0H40V16H0Z" fill="#8a6a2c" /><g transform={`scale(1 ${Math.cos(t * TAU * 6)})`}><path d="M0 8C-70 -44 -84 20 -84 8S-70 60 0 8Z" fill="#ffc63d" /><path d="M-50 -6a14 14 0 1 0 0.1 0Z" fill="#b8821c" /></g></g>
<Sh d={`M-150 ${-300}Q-170 -390 0 -396Q170 -390 150 -300Q140 ${-250} 0 ${-250}T-150 -300Z`} c="#6bd37a" /><path d={`M-128 -298Q0 ${-262 + op * 4} 128 -298Q110 ${-262 + op * 46} 0 ${-262 + op * 52}T-128 -298Z`} fill={op > 0.02 ? '#8c2f46' : '#3f9a50'} />{[-86, 86].map((x) => <g key={x}><Sh d={`M${x - 54} -380A54 54 0 1 1 ${x + 54} -380A54 54 0 1 1 ${x - 54} -380Z`} c="#4db25c" /><circle cx={x} cy={-386} r={37} fill="#fffbe8" /><circle cx={x + 12} cy={-392} r={19} fill="#163a34" /><circle cx={x + 18} cy={-400} r={7} fill="#fff" />{pulse(t, 0.13, 0.012) + pulse(t, 0.47, 0.012) > 0.5 && <circle cx={x} cy={-386} r={38} fill="#4db25c" />}</g>)}{[-140, 140].map((x) => <circle key={x} cx={x} cy={-330} r={6} fill="#2f8f4a" />)}
<Sh d="M-150 6Q-130 -30 -96 -18L-60 6ZM150 6Q130 -30 96 -18L60 6Z" c="#2f8f4a" o={4} /></g>
{ex > 0.01 && <g><path d={`M${M[0] - 130} ${M[1] + 24 + sq}Q${(M[0] + tx) / 2 - 40} ${(M[1] + ty) / 2 + 60 * (1 - ex)} ${tx} ${ty}`} stroke="#ff7f9f" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={tx} cy={ty} r={24} fill="#ff7f9f" /></g>}
{[0, 1, 2].map((i) => { const p = [[1330, 300], [1480, 430], [1210, 220]][i]; let s = 1, x = p[0], y = p[1]; if (i === k) { if (caught) { x = tx; y = ty; } else if (gone) s = ez((u - 0.86) / 0.14); } const w = i === k ? Math.min(1, Math.abs(u - 0.53) * 9) * (u > 0.45 && u < 0.86 ? 0 : 1) * (u < 0.45 ? Math.min(1, (0.45 - u) * 6) : 1) : 1; return s > 0.01 && <g key={i} transform={`translate(${x + 40 * wave(t, 6, i * 0.3) * (i === k ? w : 1) * 1} ${y + 26 * wave(t, 9, i * 0.4) * (i === k ? w : 1)}) scale(${s})`}>{fly(0, 0)}</g>; })}
    </svg></AbsoluteFill>
  );
};
