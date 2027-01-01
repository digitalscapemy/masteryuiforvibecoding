import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(796);
const PL = [[46, '#8a6f86'], [66, '#d98a72'], [72, '#5a6ea8'], [56, '#c25a4a'], [132, '#d9a684'], [110, '#c9a86a'], [84, '#7aa6b4'], [80, '#4a5a9c']] as [number, string][];
const BL = PL.map(() => Array.from({length: 3}, (_, k) => Array.from({length: 26}, () => 0.93 + r() * 0.12 + k * 0.02)));
const WS = Array.from({length: 12}, () => [r() * W, r() * 620, 160 + r() * 260, r()]);
/** Barisan planet meluncur sejajar di atas bukit gelap, gaya basuhan dakwat. */
export const N0796PlanetAlignment: React.FC = () => {
  const t = useT();
  const cv = (b: number[], R: number) => { const P = b.map((q, i) => { const a = (i / 26) * TAU; return [Math.cos(a) * R * q, Math.sin(a) * R * q]; }); return 'M' + P.map((p, i) => { const n = P[(i + 1) % 26]; return `${i ? 'Q' : ''}${i ? `${p[0].toFixed(1)} ${p[1].toFixed(1)} ` : ''}${((p[0] + n[0]) / 2).toFixed(1)} ${((p[1] + n[1]) / 2).toFixed(1)}`; }).join('') + `Q${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)} ${((P[0][0] + P[1][0]) / 2).toFixed(1)} ${((P[0][1] + P[1][1]) / 2).toFixed(1)}Z`; };
  return (
    <AbsoluteFill style={{background: '#efe4da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4f86" /><stop offset="0.42" stopColor="#a58aa6" /><stop offset="0.74" stopColor="#f2c3a8" /><stop offset="1" stopColor="#f8e2cc" /></linearGradient><radialGradient id="w"><stop offset="0" stopColor="#2c3068" stopOpacity="0.35" /><stop offset="0.8" stopColor="#2c3068" stopOpacity="0.16" /><stop offset="1" stopColor="#2c3068" stopOpacity="0" /></radialGradient><radialGradient id="s" cx="0.3" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c1c48" stopOpacity="0.6" /></radialGradient><filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.3 0 0 0 0.5 -0.17" /></filter></defs><rect width={W} height={H} fill="url(#g)" />
{WS.map(([x, y, R, p], i) => <ellipse key={i} cx={x + wave(t, 1, p) * 60} cy={y + wave(t, 1, p + 0.25) * 20} rx={R * 1.7} ry={R * 0.5} fill="url(#w)" />)}{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 431) % 1920} cy={(i * 167) % 560} r={1.6 + (i % 4)} fill="#fff6e6" opacity={0.45 + 0.4 * wave(t, 2, i * 0.27)} />)}
<path d="M-40 560Q960 -60 1960 560" stroke="#fff3e0" strokeWidth={4} fill="none" strokeDasharray="4 22" strokeLinecap="round" opacity={0.7} />
{[0, 1].map((w) => PL.map(([R, c], i) => { const acc = PL.slice(0, i).reduce((q, v) => q + v[0] * 2 + 80, 0) + R, tot = PL.reduce((q, v) => q + v[0] * 2 + 80, 0), x = md(acc + w * tot + t * tot, tot * 2) - 420, u = (x + 40) / 2000, y = 560 - 4 * u * (1 - u) * 310 + 20; if (x > W + 320 || u < -0.3) return null; return <g key={w + '-' + i} transform={`translate(${x} ${y})`}>{i === 5 && <path d="M-196 46A206 48 -14 0 1 190 -52" stroke="#a8824a" strokeWidth={20} fill="none" opacity={0.75} />}<path d={cv(BL[i][2], R * 1.07)} fill={c} opacity={0.35} /><path d={cv(BL[i][0], R)} fill={c} opacity={0.85} /><path d={cv(BL[i][1], R * 0.94)} fill={c} opacity={0.6} />{[-0.5, -0.1, 0.3, 0.62].map((q, j) => { const h = Math.sqrt(1 - q * q) * R * 0.9; return <path key={j} d={`M${-h} ${q * R}Q${-h * 0.2} ${q * R + 16 * (j % 2 ? 1 : -1)} ${h} ${q * R + 4}`} stroke={i % 2 ? '#fff1dc' : '#2c2a5c'} strokeWidth={R * 0.1} fill="none" opacity={0.28} strokeLinecap="round" />; })}<path d={cv(BL[i][0], R)} fill="url(#s)" />{i === 5 && <path d="M190 -52A206 48 -14 0 1 -196 46" stroke="#e8cf98" strokeWidth={20} fill="none" opacity={0.9} />}</g>; }))}
<path d="M0 800Q260 690 560 760T1120 740T1920 790V1080H0Z" fill="#5f5a8c" opacity={0.75} /><path d="M0 880Q340 770 760 850T1480 830T1920 890V1080H0Z" fill="#37386e" opacity={0.9} /><path d="M0 980Q420 870 900 950T1920 930V1080H0Z" fill="#17183c" />{[0, 1, 2].map((i) => <path key={i} d={`M${-200 + wave(t, 1, i * 0.3) * 60} ${800 + i * 70}Q500 ${760 + i * 70} 1000 ${805 + i * 70}T2150 ${790 + i * 70}V${840 + i * 70}Q1400 ${860 + i * 70} 900 ${838 + i * 70}T-200 ${850 + i * 70}Z`} fill="#fbe9d8" opacity={0.17} />)}
{[[1540, 912, 1.5], [1620, 916, 1], [1452, 920, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, i * 0.2) * 1.5})`}><path d="M0 40Q-4 -20 6 -70" stroke="#0e0f2c" strokeWidth={9} fill="none" /><path d="M6 -150Q60 -140 62 -96Q84 -60 30 -52Q-10 -40 -40 -62Q-66 -90 -36 -116Q-26 -150 6 -150Z" fill="#0e0f2c" opacity={0.95} /></g>)}<rect width={W} height={H} filter="url(#p)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
