// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const S = Array.from({length: 22}, (_, i) => { const u = i / 21, x = 1000 + u * 560; return {x, y0: 232 + 150 * Math.sin(u * 2.6) - u * 40 + 10, y1: 800 - u * 380 + 10, c: (i * 0.0455 * 2) % 1}; });
/** Jari mekanikal memetik harpa art deco, gelombang emas merebak. */
export const Z0205HarpPluckers: React.FC = () => {
  const t = useT();
  const amp = (s, i) => { let m = 0; for (let k = 0; k < 2; k++) { const q = (((t - i / 44 - k / 2) % 1) + 1) % 1; m += Math.exp(-q * 9) * Math.sin(TAU * 40 * q) * Math.min(1, q * 60); } return m; };
  const cur = (t * 44) % 22, i0 = Math.floor(cur), fx = 1000 + (cur / 21) * 560;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.4" stopColor="#d4a143" /><stop offset="0.7" stopColor="#f3d27a" /><stop offset="1" stopColor="#8c5f16" /></linearGradient><linearGradient id="go2" x1="0" x2="1"><stop offset="0" stopColor="#8c5f16" /><stop offset="0.4" stopColor="#f6dc8e" /><stop offset="1" stopColor="#a87422" /></linearGradient><radialGradient id="bg" cx="0.66" cy="0.55" r="0.8"><stop offset="0" stopColor="#6d1830" /><stop offset="0.55" stopColor="#35091a" /><stop offset="1" stopColor="#0d0408" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffe6a0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 23}, (_, i) => { const a = Math.PI + (i / 22) * Math.PI, e = 0.13 + 0.14 * pulse(t, i / 22, 0.12); return <path key={i} d={`M1270 960L${1270 + Math.cos(a - 0.034) * 1500} ${960 + Math.sin(a - 0.034) * 1500}L${1270 + Math.cos(a + 0.034) * 1500} ${960 + Math.sin(a + 0.034) * 1500}Z`} fill="#d4a143" opacity={e} />; })}
{[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i / 5) % 1; return <path key={i} d={`M${1270 - 300 - u * 900} 960A${300 + u * 900} ${300 + u * 900} 0 0 1 ${1270 + 300 + u * 900} 960`} fill="none" stroke="#ffd978" strokeWidth={3} opacity={Math.sin(Math.PI * u) * 0.55} />; })}
<path d="M0 960H1920V1080H0Z" fill="#14060c" /><path d="M0 960H1920V966H0ZM0 978H1920V981H0Z" fill="url(#go2)" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 82} 1080L${i * 82 + 41} 996L${i * 82 + 82} 1080Z`} fill="none" stroke="#a87422" strokeWidth={3} opacity={0.6} />)}
{[[60, 0], [84, 0], [108, 0]].map(([x], i) => <path key={i} d={`M${x} 0V${900 - i * 60}H${x + 8}V0Z`} fill="url(#go2)" opacity={0.8 - i * 0.2} />)}
<path d="M905 960H1660L1640 900Q1280 872 925 900Z" fill="url(#go)" /><path d="M965 880L1610 378Q1650 350 1672 400Q1690 560 1560 660L1050 902Q980 920 965 880Z" fill="url(#go)" stroke="#5d3d0e" strokeWidth={3} /><path d="M1000 874L1624 404Q1644 540 1530 634L1050 872Q1010 888 1000 874Z" fill="#4b0f22" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={1100 + i * 74} cy={836 - i * 50} r={9 + i} fill="url(#go)" />)}
<path d="M930 906Q900 500 930 200H976Q1000 520 980 906Z" fill="url(#go2)" /><path d="M941 890Q920 500 944 220M962 890Q960 500 962 220" stroke="#7a5212" strokeWidth={4} fill="none" /><path d="M900 205Q880 130 953 96Q1026 130 1006 205Z" fill="url(#go)" />{[-36, -18, 0, 18, 36].map((x) => <path key={x} d={`M953 200L${953 + x} 128`} stroke="#6b470f" strokeWidth={4} />)}
<path d="M940 214Q1040 190 1120 262Q1280 400 1430 320Q1560 250 1650 330Q1690 380 1650 430Q1600 380 1540 380Q1420 460 1270 430Q1130 400 1060 300Q1000 250 940 262Z" fill="url(#go)" stroke="#5d3d0e" strokeWidth={3} />
{S.map((s, i) => { const m = amp(s, i) * 13, g = Math.min(1, Math.abs(m) / 4), my = (s.y0 + s.y1) / 2; return <g key={i}><path d={`M${s.x} ${s.y0 + 54}Q${s.x + m} ${my} ${s.x} ${s.y1 + 20}`} fill="none" stroke={i % 7 === 0 ? '#ff8f7a' : '#fff1c4'} strokeWidth={2.6 + g * 2} opacity={0.75 + g * 0.25} /><circle cx={s.x} cy={s.y0 + 54} r={5} fill="#5d3d0e" /></g>; })}
<path d="M640 62H1750V92H640Z" fill="url(#go)" /><path d="M640 92H1750V98H640Z" fill="#5d3d0e" />
{[0, 1, 2].map((k) => { const ix = (i0 + [0, 3, 6][k]) % 22, off = (cur + [0, 3, 6][k]) % 22, x = S[Math.floor(off)].x + (off % 1) * 26 * (Math.floor(off) < 21 ? 1 : 0) - (Math.floor(off) === 21 ? (off % 1) * 560 : 0), lift = k === 0 ? Math.abs(Math.sin(Math.PI * cur)) * 22 : 26 + 12 * Math.sin(TAU * (cur / 4 + k * 0.3)), s = S[ix], y = (s.y0 + s.y1) / 2 - 60 - lift, e = 1; return <g key={k} opacity={e}><rect x={x - 46} y={52} width={92} height={58} rx={9} fill="#1a0a10" stroke="url(#go)" strokeWidth={5} /><circle cx={x} cy={81} r={9} fill={k ? '#d4a143' : '#ffe6a0'} /><path d={`M${x} 110V${y - 120}`} stroke="url(#go2)" strokeWidth={18} /><path d={`M${x} 110V${y - 120}`} stroke="#fff6d6" strokeWidth={4} /><path d={`M${x - 24} ${y - 150}H${x + 24}L${x + 15} ${y - 92}H${x - 15}Z`} fill="#1a0a10" stroke="url(#go)" strokeWidth={4} /><path d={`M${x} ${y - 92}Q${x + 34} ${y - 50} ${x + 2} ${y}`} stroke="url(#go)" strokeWidth={11} fill="none" strokeLinecap="round" />{k === 0 && <circle cx={x} cy={y} r={54} fill="url(#gw)" opacity={0.4 + 0.6 * (1 - Math.abs(Math.sin(Math.PI * cur)))} />}</g>; })}
    </svg></AbsoluteFill>
  );
};
