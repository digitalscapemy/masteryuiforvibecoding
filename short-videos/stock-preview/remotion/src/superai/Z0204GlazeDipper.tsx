// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const VA = 'M-62 -150Q-44 -128 -50 -104Q-118 -60 -112 20Q-104 104 -58 130H58Q104 104 112 20Q118 -60 50 -104Q44 -128 62 -150Z';
const SH = [[1420, 300, '#7ea08c'], [1560, 300, '#e9b44c'], [1700, 300, '#3f7fa8'], [1490, 620, '#c9634a'], [1660, 620, '#f0e2cb']];
/** Penyepit mencelup pasu tanah liat ke dalam tong sepuh, gaya plastisin. */
export const Z0204GlazeDipper: React.FC = () => {
  const t = useT();
  const d = ez(kf(t, [0, 0], [0.12, 0], [0.3, 1], [0.42, 1], [0.6, 0], [0.99, 0])), gl = kf(t, [0, 0], [0.16, 0], [0.3, 1], [0.84, 1], [0.97, 0]), y = 352 + d * 318 + wave(t, 2) * 3, spin = kf(t, [0, 0], [0.6, 0], [0.9, 1], [0.999, 1]);
  const surf = 760, line = Math.min(135, surf - y), done = t > 0.3 && t < 0.97;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.55" cy="0.4" r="0.9"><stop offset="0" stopColor="#f5dfc9" /><stop offset="1" stopColor="#d9ad8d" /></radialGradient><radialGradient id="te" cx="0.32" cy="0.25" r="0.95"><stop offset="0" stopColor="#f0a27c" /><stop offset="0.5" stopColor="#cf7450" /><stop offset="1" stopColor="#8d4128" /></radialGradient><radialGradient id="gz" cx="0.32" cy="0.25" r="0.95"><stop offset="0" stopColor="#d3f0ee" /><stop offset="0.3" stopColor="#5fb0bd" /><stop offset="0.75" stopColor="#2a7690" /><stop offset="1" stopColor="#16485e" /></radialGradient><linearGradient id="tb" x1="0" x2="1"><stop offset="0" stopColor="#8fb09b" /><stop offset="0.3" stopColor="#b5cfba" /><stop offset="1" stopColor="#587a68" /></linearGradient><linearGradient id="ar" x1="0" x2="1"><stop offset="0" stopColor="#f6d27a" /><stop offset="0.5" stopColor="#e7ac3d" /><stop offset="1" stopColor="#a8701a" /></linearGradient><radialGradient id="sd"><stop offset="0" stopColor="#5a2a16" stopOpacity="0.6" /><stop offset="1" stopColor="#5a2a16" stopOpacity="0" /></radialGradient><clipPath id="v"><path d={VA} /></clipPath><filter id="cl" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency="0.018" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="7" /></filter></defs>
<rect width={W} height={H} fill="url(#bg)" /><path d="M0 880Q960 850 1920 880V1080H0Z" fill="#a9583a" /><path d="M0 880Q960 850 1920 880V900Q960 872 0 900Z" fill="#cf7d58" />
<g filter="url(#cl)">{[410, 730].map((q) => <g key={q}><rect x={1330} y={q} width={470} height={30} rx={13} fill="#8d5a3a" /><rect x={1330} y={q} width={470} height={10} rx={5} fill="#c08a60" /><path d={`M1370 ${q + 30}v40h24v-40ZM1740 ${q + 30}v40h24v-40Z`} fill="#6d4229" /></g>)}
{SH.map(([x, yy, c], i) => { const s = 0.58 + (i % 3) * 0.06; return <g key={i} transform={`translate(${x} ${yy + 110 - 130 * s}) scale(${s * (i % 2 ? 0.8 : 1)} ${s})`}><path d={VA} fill={c} /><path d="M-60 -60Q-100 -20 -88 50Q-76 10 -40 -66Z" fill="#fff" opacity={0.35} /><path d="M60 -60Q108 -20 90 60Q80 110 40 128Q96 60 60 -60Z" fill="#000" opacity={0.18} /><ellipse cy={-150} rx={62} ry={11} fill={sh(c, -0.5)} /></g>; })}</g>
<ellipse cx={960} cy={955} rx={340} ry={50} fill="url(#sd)" />
<ellipse cx={960} cy={surf} rx={252} ry={46} fill="#1f5d75" /><ellipse cx={960} cy={surf + 4} rx={240} ry={40} fill="#4a9fb0" />{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <ellipse key={i} cx={960} cy={surf + 4} rx={100 + u * 136} ry={(100 + u * 136) * 0.165} fill="none" stroke="#bfe8e6" strokeWidth={5} opacity={(1 - u) * (0.25 + d * 0.6)} />; })}
<g transform={`translate(960 ${y})`}><path d={VA} fill="url(#te)" />{[-70, -20, 30, 80].map((q) => <path key={q} d={`M-120 ${q}Q0 ${q + 16} 120 ${q}`} stroke="#7d361f" strokeOpacity={0.25} strokeWidth={5} fill="none" clipPath="url(#v)" />)}
<g clipPath="url(#v)"><path d={`M-130 ${150 - gl * 232}q32 ${14 + 4 * wave(t, 3)} 64 0t64 0t64 0t64 0V170H-130Z`} fill="url(#gz)" />{[-70, -24, 26, 74].map((x, i) => <rect key={i} x={x - 9} y={-90} width={18} height={done ? 40 + 60 * kf(t, [0, 0], [0.5, 0], [0.84, 1]) * (1 + (i % 2)) * 0.6 : 0} rx={9} fill="#9fd9dc" opacity={0.6 * gl} />)}<path d={`M${-70 + spin * 20} -70Q-104 -10 -84 60Q-64 0 -40 -76Z`} fill="#fff" opacity={0.25 + gl * 0.3} /></g><ellipse cy={-150} rx={62} ry={12} fill="#6b2f1b" />
<g filter="url(#cl)"><path d="M-22 -640V-262H22V-640Z" fill="url(#ar)" /><path d="M-104 -262H104Q118 -262 118 -240V-214H-118V-240Q-118 -262 -104 -262Z" fill="url(#ar)" />{[-1, 1].map((s) => <path key={s} d={`M${s * 112} -236Q${s * 120} -170 ${s * 66} -128Q${s * 50} -116 ${s * 46} -104`} stroke="#d99a2c" strokeWidth={28} strokeLinecap="round" fill="none" />)}{[-1, 1].map((s) => <circle key={s} cx={s * 50} cy={-108} r={19} fill="#c9634a" />)}<circle cy={-238} r={14} fill="#c9634a" /></g></g>
<path d={`M708 ${surf}A252 46 0 0 0 1212 ${surf}L1180 930Q960 990 740 930Z`} fill="url(#tb)" /><path d={`M708 ${surf}A252 46 0 0 0 1212 ${surf}l-4 22A250 46 0 0 1 712 ${surf + 22}Z`} fill="#dcebd9" opacity={0.75} /><path d="M722 842Q960 905 1198 842l-3 20Q960 925 725 862Z" fill="#47685a" opacity={0.6} />
{Array.from({length: 7}, (_, i) => { const u = ((t - 0.5 - i * 0.035 + 1) % 1) / 0.1; if (u > 1 || u < 0) return null; const y0 = y + 128; return <path key={i} d={`M${915 + ((i * 37) % 90)} ${y0 + (surf - y0) * u * u}q-11 20 0 27q11 -7 0 -27`} fill="#3f8ca2" stroke="#3f8ca2" strokeWidth={4} />; })}
    </svg></AbsoluteFill>
  );
};
