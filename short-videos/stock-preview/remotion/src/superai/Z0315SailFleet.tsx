// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const SP = ({s, k, c, d, t, p}) => { const sw = 6 * wave(t, 2, p), b = 24 + 12 * wave(t, 2, p + 0.2); return <g transform={`scale(${s}) rotate(${-8 + sw * 0.6})`}><g><path d={`M0 -330Q${150 + b} -210 ${236 + b} 0Q${150 + b} 210 0 330Q${70 + b * 0.6} 120 ${60 + b * 0.5} 0T0 -330Z`} fill="#03081c" opacity={0.3} transform="translate(-14 18)" /><path d={`M0 -330Q${150 + b} -210 ${236 + b} 0Q${150 + b} 210 0 330Q${70 + b * 0.6} 120 ${60 + b * 0.5} 0T0 -330Z`} fill={d} /><path d={`M0 -330Q${150 + b} -210 ${236 + b} 0Q${120 + b * 0.8} -20 ${60 + b * 0.5} 0Q${70 + b * 0.6} -120 0 -330Z`} fill={c} />{[-0.66, -0.33, 0.33, 0.66].map((q) => <path key={q} d={`M${(1 - Math.abs(q)) * (60 + b * 0.5) + 14} ${q * 300}Q${(1 - Math.abs(q)) * 150 + b * 0.5} ${q * 250} ${(1 - Math.abs(q) * 0.86) * (232 + b)} ${q * 176}`} stroke="#7a5a10" strokeOpacity={0.35} strokeWidth={5} fill="none" />)}</g><path d={`M0 -330L-170 -10M0 330L-170 10M${236 + b} 0L-170 0`} stroke="#fff" strokeWidth={4} opacity={0.8} /><path d="M-250 -16L-170 -34Q-130 0 -170 34L-250 16Q-270 0 -250 -16Z" fill="#03081c" opacity={0.3} transform="translate(-9 13)" /><path d="M-250 -16L-170 -34Q-130 0 -170 34L-250 16Q-270 0 -250 -16Z" fill="#f7f2e4" /><circle cx={-186} r={12} fill="#e8684a" />{[0, 1, 2].map((i) => <circle key={i} cx={-216 - i * 13} r={4} fill="#14306b" opacity={pulse(t * 3 % 1, i / 3, 0.2) + 0.25} />)}</g>; };
const F = [[1560, 210, 0.34, 0.1], [1180, 170, 0.28, 0.55], [1750, 480, 0.42, 0.8], [1330, 420, 0.62, 0.3], [900, 330, 0.46, 0.65], [760, 640, 0.96, 0]];
/** Armada layar suria hanyut meninggalkan bintang, papercut berlapis. */
export const Z0315SailFleet: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f4a94" /><stop offset="0.5" stopColor="#14306b" /><stop offset="1" stopColor="#0a1640" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{[700, 560, 430, 310].map((q, i) => <g key={q}><circle cx={10} cy={220} r={q + 9 * wave(t, 2, -i * 0.15)} fill="#03081c" opacity={0.16} transform="translate(9 12)" /><circle cx={10} cy={220} r={q + 9 * wave(t, 2, -i * 0.15)} fill={['#24549f', '#3a6bb0', '#f0b64a', '#ffd76a'][i]} opacity={[0.6, 0.7, 1, 1][i]} /></g>)}<circle cx={10} cy={220} r={210} fill="#fff1b8" />
{Array.from({length: 34}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.382) % 1, a = 0.02 + ((i * 0.137) % 1) * 1.15, d = 330 + u * 1900; return <path key={i} d={`M${10 + Math.cos(a) * d} ${220 + Math.sin(a) * d}L${10 + Math.cos(a) * (d + 50)} ${220 + Math.sin(a) * (d + 50)}`} stroke="#ffe9a8" strokeWidth={5} strokeLinecap="round" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
{Array.from({length: 40}, (_, i) => <path key={i} d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" transform={`translate(${(i * 353) % 1920} ${(i * 191) % 1000}) scale(${0.35 + (i % 4) * 0.22 + 0.12 * wave(t, 2, i * 0.3)})`} fill="#fff" opacity={0.8} />)}
{F.map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 46 * s * wave(t, 1, p)} ${y + 34 * s * wave(t, 2, p)})`}><SP s={s} t={t} p={p} c={i % 2 ? '#ffe08a' : '#ffd257'} d={i % 2 ? '#e8a938' : '#d98e24'} /></g>)}
{[['M0 900Q260 820 560 900T1180 880T1920 920V1100H0Z', '#10265a', 0.2], ['M0 980Q360 900 760 980T1480 960T1920 1000V1100H0Z', '#0c1d4a', 0.6]].map(([d, c, p], i) => <g key={i} transform={`translate(${12 * wave(t, 1, p)} 0)`}><path d={d} fill="#03081c" opacity={0.3} transform="translate(0 -12) scale(1.02 1)" /><path d={d} fill={c} transform="translate(-20 0) scale(1.03 1)" /></g>)}<g transform="translate(1660 900)"><circle r={150} fill="#03081c" opacity={0.3} transform="translate(-9 13)" /><circle r={150} fill="#e8684a" /><path d="M-148 -26Q-60 0 60 -30T148 -24M-144 40Q0 74 144 40" stroke="#f4a06a" strokeWidth={22} fill="none" /><ellipse rx={250} ry={38} fill="none" stroke="#ffe08a" strokeWidth={15} transform="rotate(-14)" strokeDasharray="610 290" strokeDashoffset={-28} /></g>
    </svg></AbsoluteFill>
  );
};
