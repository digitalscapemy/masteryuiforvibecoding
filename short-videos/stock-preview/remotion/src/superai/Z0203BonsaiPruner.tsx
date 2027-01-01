// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
/** Siku lengan dua penghubung dari (x0,y0) ke (x1,y1). */
const ik = (x0, y0, x1, y1, a, b, s = 1) => { const dx = x1 - x0, dy = y1 - y0, d = Math.min(a + b - 0.01, Math.hypot(dx, dy)), k = Math.acos(Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)))), q = Math.atan2(dy, dx) + s * k; return [x0 + Math.cos(q) * a, y0 + Math.sin(q) * a]; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const r = mulberry32(203);
const PAD = [[1010, 420, 190, 62], [800, 520, 150, 50], [1230, 500, 170, 54], [1080, 300, 130, 46], [900, 380, 110, 40]];
const LF = PAD.flatMap(([x, y, a, b], k) => Array.from({length: 62}, () => { const q = r() * TAU, d = Math.sqrt(r()); return {x: x + Math.cos(q) * a * d, y: y + Math.sin(q) * b * d - r() * 16, s: 14 + r() * 26, o: 0.1 + r() * 0.3, k}; }));
const SPL = Array.from({length: 40}, () => [r() * 1920, r() * 1080, r() * 3.4, r() * 0.25]);
/** Lengan nipis memangkas bonsai, gaya dakwat basah. */
export const Z0203BonsaiPruner: React.FC = () => {
  const t = useT();
  const g1 = ez(kf(t, [0, 0], [0.14, 1], [0.3, 1], [0.42, 0], [0.9, 0])), g2 = ez(kf(t, [0, 0], [0.5, 0], [0.62, 1], [0.8, 1], [0.94, 0]));
  const tx = 560 + g1 * 78 + g2 * 244, ty = 300 + g1 * 172 - g2 * 62, [ex, ey] = ik(330, 900, tx - 90, ty - 30, 420, 420, 1), cut = Math.max(pulse(t, 0.2, 0.018), pulse(t, 0.25, 0.018), pulse(t, 0.68, 0.018), pulse(t, 0.74, 0.018));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="p" cx="0.6" cy="0.4" r="0.9"><stop offset="0" stopColor="#fbf9f2" /><stop offset="1" stopColor="#e4dfd0" /></radialGradient><radialGradient id="k"><stop offset="0" stopColor="#1e2622" stopOpacity="0.85" /><stop offset="0.6" stopColor="#2c3833" stopOpacity="0.6" /><stop offset="0.85" stopColor="#1e2622" stopOpacity="0.5" /><stop offset="1" stopColor="#2c3833" stopOpacity="0" /></radialGradient><radialGradient id="m"><stop offset="0" stopColor="#8d9a96" stopOpacity="0.5" /><stop offset="1" stopColor="#8d9a96" stopOpacity="0" /></radialGradient><linearGradient id="tr" x1="0" x2="1"><stop offset="0" stopColor="#0f1210" /><stop offset="0.35" stopColor="#3f433e" /><stop offset="0.6" stopColor="#8a8d86" /><stop offset="1" stopColor="#161917" /></linearGradient><linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5552" /><stop offset="1" stopColor="#15191a" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#p)" /><ellipse cx={1420} cy={330} rx={620} ry={250} fill="url(#m)" opacity={0.7} /><path d={`M1050 780Q1220 ${560 + wave(t, 1) * 6} 1400 690Q1530 520 1700 660Q1800 600 1920 690V800H1050Z`} fill="url(#m)" opacity={0.8} />{SPL.map(([x, y, q, o], i) => <circle key={i} cx={x} cy={y} r={q} fill="#222" opacity={o} />)}
<circle cx={1000} cy={360} r={270} fill="none" stroke="#b93a2c" strokeWidth={34} strokeOpacity={0.16} strokeDasharray="1380 320" strokeLinecap="round" transform="rotate(-60 1000 360)" />
<path d="M150 972Q1000 946 1790 976Q1000 996 150 972Z" fill="#1b1f1d" opacity={0.75} /><ellipse cx={1010} cy={978} rx={330} ry={18} fill="#000" opacity={0.4} />
<path d="M745 850H1275Q1268 940 1210 960H810Q752 940 745 850Z" fill="url(#pt)" /><path d="M725 832H1295V862H725Z" fill="#2b3331" /><path d="M820 960l-14 20h60l10 -20ZM1200 960l14 20h-60l-10 -20Z" fill="#15191a" /><path d="M760 832Q880 790 1010 806Q1150 784 1260 832Z" fill="#33423a" />
<g transform={`rotate(${wave(t, 1) * 0.5} 1010 820)`}><path d="M930 824Q980 760 960 690Q930 600 1000 540Q1060 480 1040 400L1066 396Q1100 490 1046 560Q1000 620 1030 690Q1060 770 1120 824Z" fill="url(#tr)" /><path d="M1012 560Q900 560 800 530L798 520Q900 540 1020 528ZM1046 520Q1140 540 1240 510L1242 500Q1150 510 1060 490ZM1044 420Q1040 350 1084 310L1092 314Q1062 360 1062 420ZM1030 470Q960 440 900 396L904 388Q970 426 1038 446Z" fill="#1c201d" />
{LF.map((l, i) => <ellipse key={i} cx={l.x + wave(t, 2, l.k * 0.2) * 3} cy={l.y} rx={l.s * 1.5} ry={l.s * 0.72} fill="url(#k)" opacity={l.o + 0.22} />)}{PAD.map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y + 30} rx={a * 0.9} ry={18} fill="#0e1411" opacity={0.35} />)}</g>
{Array.from({length: 14}, (_, i) => { const c0 = i < 7 ? 0.22 : 0.7, u = (((t - c0 - (i % 7) * 0.008) % 1) + 1) % 1 / 0.34; if (u > 1) return null; const x0 = i < 7 ? 690 : 850; return <ellipse key={i} transform={`translate(${x0 + (i % 7) * 14 + Math.sin(u * 9 + i) * 26} ${(i < 7 ? 500 : 420) + u * u * 250 + u * (i < 7 ? 210 : 290)}) rotate(${u * 400 + i * 50})`} rx={15} ry={6} fill="#26332c" opacity={Math.min(1, (1 - u) * 5) * 0.8} />; })}
<path d="M190 972Q210 900 270 890H390Q450 900 470 972Z" fill="#1b1f1d" /><path d={`M330 900L${ex} ${ey}`} stroke="#262b29" strokeWidth={40} strokeLinecap="round" /><path d={`M${330 - 9} 896L${ex - 9} ${ey}`} stroke="#9aa19c" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d={`M${ex} ${ey}L${tx - 90} ${ty - 30}`} stroke="#3b423f" strokeWidth={26} strokeLinecap="round" /><path d={`M${ex} ${ey - 6}L${tx - 90} ${ty - 36}`} stroke="#c9cec9" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
{[[330, 900, 34], [ex, ey, 30], [tx - 90, ty - 30, 20]].map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q} fill="#141817" /><circle cx={x} cy={y} r={q * 0.4} fill={i === 1 ? '#b93a2c' : '#dfe2da'} /></g>)}
<g transform={`translate(${tx - 90} ${ty - 30}) rotate(16)`}>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (15 - cut * 15)} 52 0)`}><path d={`M0 ${s * 12}L52 0L150 ${s * -2}Q104 ${s * 20} 52 ${s * 9}Z`} fill="#1a1e1d" /><path d={`M60 ${s * 2}L146 ${s * -1}`} stroke="#eef1ee" strokeWidth={3} /></g>)}<circle cx={52} r={7} fill="#b93a2c" /></g>
<g transform="translate(1640 850)"><rect width={74} height={74} rx={8} fill="#b93a2c" /><path d="M18 56V34Q37 10 56 34V56M37 22V56" stroke="#f6efe2" strokeWidth={6} fill="none" /></g>
    </svg></AbsoluteFill>
  );
};
