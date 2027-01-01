// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
/** Siku lengan dua penghubung dari (x0,y0) ke (x1,y1). */
const ik = (x0, y0, x1, y1, a, b, s = 1) => { const dx = x1 - x0, dy = y1 - y0, d = Math.min(a + b - 0.01, Math.hypot(dx, dy)), k = Math.acos(Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)))), q = Math.atan2(dy, dx) + s * k; return [x0 + Math.cos(q) * a, y0 + Math.sin(q) * a]; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const BEAN = Array.from({length: 26}, (_, i) => [610 + ((i * 137) % 260), 905 + ((i * 53) % 34), (i * 47) % 180]);
/** Lengan mekanikal menuang air bergelung ke penapis kopi; kopi menitis ke balang. */
export const Z0201PourOverArm: React.FC = () => {
  const t = useT();
  const c = TAU * t * 4, tilt = kf(t, [0, 0], [0.1, 1], [0.42, 1], [0.5, 0.12], [0.58, 1], [0.88, 1], [0.96, 0]);
  const kx = 1262 + Math.cos(c) * 16, ky = 372 + Math.sin(c) * 7, rot = -4 - tilt * 15;
  const wx = kx + 150, wy = ky - 62, [ex, ey] = ik(1690, 640, wx, wy, 330, 330, 1);
  const a = (rot * Math.PI) / 180, sx = kx + Math.cos(a) * -178 - Math.sin(a) * -52, sy = ky + Math.sin(a) * -178 + Math.cos(a) * -52, on = ez((tilt - 0.35) * 2.4);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf0dc" /><stop offset="1" stopColor="#f1d9b8" /></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.4" /></linearGradient><linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a22" /><stop offset="1" stopColor="#4a2110" /></linearGradient><linearGradient id="kt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4f7f74" /><stop offset="1" stopColor="#2c5750" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#bg)" /><circle cx={1120} cy={470} r={430} fill="#f6c89a" opacity={0.55} /><path d="M0 860H1920V1080H0Z" fill="#c96f4a" /><path d="M0 860H1920V884H0Z" fill="#e08a62" />
<path d="M1560 884L960 1080H1500L1860 884Z" fill="#a8553a" opacity={0.5} /><ellipse cx={1085} cy={892} rx={170} ry={17} fill="#8d4229" opacity={0.6} />
{BEAN.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={17} ry={11} fill="#5a2b16" /><path d="M-14 0Q0 -5 14 0" stroke="#2e1208" strokeWidth={2.5} fill="none" /></g>)}
<path d="M560 884c-6 -70 10 -118 60 -130h150c50 12 66 60 60 130Z" fill="#e9d3ad" /><path d="M600 760q95 34 190 0l-8 -26q-87 22 -174 0Z" fill="#d1b483" /><circle cx={695} cy={822} r={30} fill="#5b8b7e" /><path d="M680 822q15 -18 30 0q-15 18 -30 0" fill="#e9d3ad" />
<g><path d="M968 690Q940 880 990 884H1180Q1230 880 1202 690Q1180 650 1150 640H1020Q990 650 968 690Z" fill="#fff" opacity={0.35} /><path d={`M953 ${786 + wave(t, 6) * 1.5}Q1085 ${790 + wave(t, 8) * 4} 1217 ${786 - wave(t, 6) * 1.5}Q1224 878 1180 880H990Q946 878 953 786Z`} fill="url(#cf)" /><ellipse cx={1085} cy={787} rx={131} ry={9} fill="#a8622f" />
{[0, 1].map((i) => { const u = (t * 12 + i / 2) % 1; return <ellipse key={i} cx={1085} cy={787} rx={6 + u * 80} ry={(6 + u * 80) * 0.07} fill="none" stroke="#e0a56a" strokeWidth={2} opacity={1 - u} />; })}
<path d="M968 690Q940 880 990 884H1180Q1230 880 1202 690Q1180 650 1150 640H1020Q990 650 968 690Z" fill="url(#gl)" stroke="#fff" strokeWidth={5} /></g>
{[0, 1, 2].map((i) => { const u = (t * 12 + i / 3) % 1; return <path key={i} d={`M1085 ${636 + u * u * 148}q-7 12 0 17q7 -5 0 -17`} fill="#6b3216" stroke="#6b3216" strokeWidth={3} />; })}
<path d="M940 470H1230L1118 628H1052Z" fill="#fffaf0" /><path d="M960 478H1210L1204 490Q1085 520 966 490Z" fill="#5c2d17" /><ellipse cx={1085} cy={480} rx={126} ry={15} fill="#7a4223" /><ellipse cx={1085 + Math.cos(c) * 14} cy={480} rx={50 + on * 20} ry={6 + on * 2} fill="#b9834f" />
{Array.from({length: 9}, (_, i) => <path key={i} d={`M${965 + i * 30} 498L${1060 + i * 6.4} 622`} stroke="#ecdcc0" strokeWidth={5} />)}<rect x={920} y={462} width={330} height={16} rx={8} fill="#d9653b" /><rect x={1020} y={622} width={130} height={18} rx={9} fill="#d9653b" /><path d="M1246 470q60 6 50 60q-8 40 -66 36" stroke="#d9653b" strokeWidth={15} fill="none" strokeLinecap="round" />
{on > 0.02 && <path d={`M${sx - 3} ${sy}Q${sx - 14} ${sy + 30} ${1085 + Math.cos(c) * 14 - 4} 480h8Q${sx - 4} ${sy + 30} ${sx + 5} ${sy + 2}Z`} fill="#7fc3d8" opacity={on} />}
<g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round">{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1, y = 455 - u * 230; return <path key={i} d={`M${1020 + i * 46} ${y}q${20 * wave(t, 3, i * 0.3)} -30 0 -58q${-20 * wave(t, 3, i * 0.3)} -28 0 -52`} opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g>
<rect x={1590} y={800} width={220} height={62} rx={14} fill="#33413f" /><path d="M1630 800L1655 640H1725L1750 800Z" fill="#eadfc9" /><path d="M1690 800L1700 640H1725L1750 800Z" fill="#d3c3a4" />
<path d={`M1690 640L${ex} ${ey}`} stroke="#eadfc9" strokeWidth={64} strokeLinecap="round" /><path d={`M1690 654L${ex} ${ey + 14}`} stroke="#cdbb98" strokeWidth={22} strokeLinecap="round" /><path d={`M${ex} ${ey}L${wx} ${wy}`} stroke="#f7efdf" strokeWidth={46} strokeLinecap="round" /><path d={`M${ex} ${ey + 11}L${wx} ${wy + 11}`} stroke="#d8c9aa" strokeWidth={14} strokeLinecap="round" />
{[[1690, 640, 46], [ex, ey, 38], [wx, wy, 26]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#d9653b" /><circle cx={x} cy={y} r={r * 0.45} fill="#fbf0dc" /></g>)}
<g transform={`translate(${kx} ${ky}) rotate(${rot})`}><path d="M72 30Q150 30 150 -30Q150 -82 86 -84" stroke="#33413f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-70 42Q-130 40 -128 -8Q-126 -50 -178 -52" stroke="#3b6a61" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-92 72L-66 -72H66L92 72Q0 90 -92 72Z" fill="url(#kt)" /><path d="M-76 60L-56 -60H-34L-46 64Z" fill="#8fbcb0" opacity={0.6} /><path d="M-66 -72Q0 -104 66 -72Z" fill="#3b6a61" /><circle cy={-100} r={12} fill="#33413f" /></g>
<path d={`M${wx - 6} ${wy}l-26 24m26 -24l28 30`} stroke="#33413f" strokeWidth={15} strokeLinecap="round" />
    </svg></AbsoluteFill>
  );
};
