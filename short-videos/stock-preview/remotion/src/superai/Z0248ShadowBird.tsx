// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

/** Dua penggenggam robot di hadapan lampu membentuk bayang burung yang mengepak di dinding. */
export const Z0248ShadowBird: React.FC = () => {
  const t = useT();
  const f = wave(t, 5), fl = 0.5 + 0.5 * f, g2 = wave(t, 5, 0.18), bx = 1120 + 70 * wave(t, 1), by = 400 + 40 * wave(t, 2, 0.2) - 16 * f, up = -210 * f, tp = -250 * g2;
  const arm = (s) => { const x = 820 + s * 62, y = 800; return [x, y]; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="w" cx="0.56" cy="0.38" r="0.66"><stop offset="0" stopColor="#ffe2a6" /><stop offset="0.45" stopColor="#f3ab55" /><stop offset="1" stopColor="#5a2812" /></radialGradient><radialGradient id="lp"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.3" stopColor="#ffe7a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc86a" stopOpacity="0" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1f10" /><stop offset="1" stopColor="#1a0a06" /></linearGradient><linearGradient id="bm" x1="0" y1="1" x2="0.3" y2="0"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.5" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#w)" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 0V860`} stroke="#8a4a1c" strokeOpacity={0.13} strokeWidth={i % 2 ? 2 : 34} />)}<path d="M470 1010L560 -40H1980V620Z" fill="url(#bm)" opacity={0.6 + 0.1 * wave(t, 3)} />
<g transform={`translate(${bx} ${by})`} fill="#3a170a">{[14, 7, 0].map((b, i) => <g key={i} opacity={[0.18, 0.28, 0.95][i]} transform={`translate(${b * 0.8} ${b})`} stroke="#3a170a" strokeWidth={b * 1.2} strokeLinejoin="round"><path d="M-250 20Q-170 -46 -60 -40Q60 -60 150 -28Q190 -64 236 -50Q262 -40 272 -18L330 -4L270 10Q240 40 190 36Q90 84 -40 62Q-130 56 -250 20Z" /><path d="M-236 20L-400 -34L-352 14L-420 50L-340 44L-372 96L-226 34Z" /><path d={`M-70 -30C-90 ${up * 0.6} -50 ${up} 40 ${up * 1.5 - 20}L70 ${up * 1.25}L110 ${up * 1.28}L120 ${up * 1.02}L160 ${up * 0.98}L150 ${up * 0.7}L176 ${up * 0.5}C150 ${up * 0.2} 130 -10 110 -24Z`} /><path d={`M-20 -24C-90 ${tp * 0.5} -140 ${tp * 0.95} -190 ${tp * 1.32 - 10}L-206 ${tp * 1.02}L-246 ${tp * 0.96}L-232 ${tp * 0.7}L-262 ${tp * 0.5}C-210 ${tp * 0.2} -140 0 -96 -10Z`} opacity={0.9} /></g>)}</g>
<path d="M0 860H1920V1080H0Z" fill="url(#fl)" /><path d="M0 860H1920V872H0Z" fill="#a85f2a" /><ellipse cx={470} cy={960} rx={520} ry={80} fill="url(#lp)" opacity={0.5} />
<g><path d="M370 1000Q380 950 470 946Q560 950 570 1000Z" fill="#160805" /><path d="M456 950L440 860H500L484 950Z" fill="#160805" /><path d="M360 800L470 726L560 830L470 896Q390 880 360 800Z" fill="#2b110a" /><path d="M470 726L560 830L545 842L456 738Z" fill="#ffe7a8" /><circle cx={520} cy={776} r={170 + 8 * wave(t, 6)} fill="url(#lp)" /></g>
{[-1, 1].map((s) => { const q = s < 0 ? f : g2, x = 890 + s * 84, y = 700 - 14 * q, a = s * (20 + 22 * q); return <g key={s}><path d={`M${890 + s * 300} 1100L${890 + s * 236} 900L${x + s * 8} ${y + 70}`} stroke="#120604" strokeWidth={56} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${890 + s * 300 - 20} 1100L${890 + s * 236 - 20} 900L${x + s * 8 - 16} ${y + 66}`} stroke="#c9782f" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9} /><circle cx={890 + s * 236} cy={900} r={42} fill="#120604" stroke="#c9782f" strokeWidth={5} /><g transform={`translate(${x} ${y + 50}) rotate(${a})`}><path d="M-44 0H44V54H-44Z" fill="#120604" stroke="#c9782f" strokeWidth={4} />{[-32, 0, 32].map((o, i) => { const b = (i - 1) * 14 + q * 12 * s; return <g key={o} transform={`translate(${o} 4) rotate(${b})`}><path d="M0 0V-74" stroke="#120604" strokeWidth={22} strokeLinecap="round" /><path d="M-9 -4V-70" stroke="#e59343" strokeWidth={4} strokeLinecap="round" /><g transform={`translate(0 -74) rotate(${-b * 0.6 + s * 12 * q})`}><path d="M0 0V-62" stroke="#120604" strokeWidth={17} strokeLinecap="round" /><path d="M-7 -4V-58" stroke="#e59343" strokeWidth={3.5} strokeLinecap="round" /><circle r={11} fill="#e59343" /></g></g>; })}</g></g>; })}
{Array.from({length: 26}, (_, i) => { const u = (t + i / 26) % 1; return <circle key={i} cx={620 + ((i * 173) % 1100) + 40 * wave(u, 1, i * 0.2)} cy={820 - u * 760} r={2 + (i % 3)} fill="#fff3cf" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
