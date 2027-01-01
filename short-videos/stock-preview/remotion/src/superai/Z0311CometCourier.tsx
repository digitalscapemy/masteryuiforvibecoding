// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const sc = (y, w, n) => `M-200 ${y}` + Array.from({length: n}, () => `q${w / 2} ${-w * 0.5} ${w} 0`).join('');
/** Komet membawa ekor data melintas di atas laut, gaya ukiyo-e. */
export const Z0311CometCourier: React.FC = () => {
  const t = useT();
  const a = -24, hx = 1020 + 26 * wave(t, 1), hy = 380 + 14 * wave(t, 2), TL = Array.from({length: 11}, (_, i) => i - 5);
  const wv = (x0, y0, s, p) => { const k = 1 + 0.05 * wave(t, 2, p); return <g transform={`translate(${x0} ${y0 + 12 * wave(t, 2, p)}) scale(${s} ${s * k})`} stroke="#132a52" strokeWidth={6} strokeLinejoin="round"><path d="M-420 220Q-300 200 -210 60Q-120 -90 40 -130Q170 -150 230 -60Q260 0 210 34Q216 -20 160 -30Q190 20 140 60Q140 10 96 14Q110 60 60 90Q30 130 60 220Z" fill="#2b5a92" /><path d="M-330 220Q-220 160 -140 30Q-60 -70 50 -90M-250 220Q-150 150 -80 50Q-20 -30 70 -54M-160 220Q-80 150 -30 80Q10 20 70 0" stroke="#f4ead2" strokeWidth={9} fill="none" /><path d="M40 -130Q170 -150 230 -60Q260 0 210 34Q216 -20 160 -30Q190 20 140 60Q140 10 96 14Q100 -30 60 -40Q20 -80 40 -130Z" fill="#f4ead2" />{[[230, -96, 11], [270, -44, 8], [258, 30, 9], [200, 84, 7], [290, 6, 6]].map(([x, y, q], i) => <circle key={i} cx={x + 8 * wave(t, 4, i * 0.2)} cy={y + 8 * wave(t, 4, i * 0.2 + 0.2)} r={q} fill="#f4ead2" strokeWidth={4} />)}</g>; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2146" /><stop offset="0.5" stopColor="#274a7c" /><stop offset="0.72" stopColor="#8fa8a6" /><stop offset="1" stopColor="#ecdcb4" /></linearGradient></defs><rect width={W} height={H} fill="url(#sk)" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M0 ${i * 18 + 8}q480 ${(i % 3) * 4 - 4} 960 0t960 0`} stroke="#0f2146" strokeOpacity={0.12} strokeWidth={3} fill="none" />)}
{Array.from({length: 44}, (_, i) => <circle key={i} cx={(i * 431) % 1920} cy={(i * 97) % 560} r={2.5 + (i % 3) * 1.4} fill="#f4ead2" opacity={0.45 + 0.5 * (0.5 + 0.5 * wave(t, 2 + (i % 2), i * 0.17))} />)}
<g transform={`translate(${hx} ${hy}) rotate(${a})`}>{TL.map((k) => { const pts = (o) => Array.from({length: 25}, (_, i) => { const u = i / 24; return `${(u * 1500).toFixed(1)} ${(k * 15 * (1 - u * 0.2) + k * u * 30 + o + 24 * u * Math.sin(TAU * (t * 3 - u * 1.4 + k * 0.07))).toFixed(1)}`; }); const wd = 8 * (1 - Math.abs(k) / 7) + 2; return <g key={k}><path d={'M' + pts(-wd).join('L') + 'L' + pts(wd).reverse().join('L') + 'Z'} fill={['#f4ead2', '#d8432c', '#e9b75a'][((k % 3) + 3) % 3]} stroke="#132a52" strokeWidth={3} /></g>; })}
{Array.from({length: 26}, (_, i) => { const u = (t * 3 + i * 0.382) % 1, k = (i % 11) - 5; return <rect key={i} x={120 + u * 1300 - 9} y={k * 15 + k * u * 30 + 24 * u * Math.sin(TAU * (t * 3 - u * 1.4 + k * 0.07)) - 9} width={18} height={18} fill={i % 3 ? '#f4ead2' : '#d8432c'} stroke="#132a52" strokeWidth={4} transform={`rotate(45 ${120 + u * 1300} ${k * 15 + k * u * 30 + 24 * u * Math.sin(TAU * (t * 3 - u * 1.4 + k * 0.07))})`} opacity={Math.sin(Math.PI * u)} />; })}
<path d="M60 -96Q-130 -130 -150 0Q-130 130 60 96Q20 60 20 0T60 -96Z" fill="#f4ead2" stroke="#132a52" strokeWidth={6} /><circle r={84} fill="#d8432c" stroke="#132a52" strokeWidth={7} /><path d="M-54 -20Q-30 -60 14 -54M-60 10Q-40 -20 -10 -18M-30 50Q0 62 34 44" stroke="#f4ead2" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={26} cy={6} r={24} fill="#e9b75a" stroke="#132a52" strokeWidth={6} /></g>
<path d="M250 760L470 520L560 580L640 560L860 770Z" fill="#274a7c" stroke="#132a52" strokeWidth={5} /><path d="M388 610L470 520L560 580L600 574L570 622L530 604L492 640L452 606L420 640Z" fill="#f4ead2" />
{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${((k % 2 ? 1 : -1) * t * 100 * (k + 1)) % 100} 0)`}><path d={sc(768 + k * 66, 100, 24) + 'V1100H-200Z'} fill={['#5c86a8', '#3f6c98', '#2b5a92', '#1c4378'][k]} stroke="#f4ead2" strokeWidth={6} /><path d={sc(788 + k * 66, 100, 24)} fill="none" stroke="#f4ead2" strokeWidth={3} opacity={0.8} /></g>)}{wv(1560, 900, 1.05, 0.1)}{wv(260, 960, 0.9, 0.5)}
<g transform={`translate(${960 + 40 * wave(t, 1, 0.3)} ${884 + 10 * wave(t, 2, 0.2)}) rotate(${4 * wave(t, 2, 0.4)})`} stroke="#132a52" strokeWidth={5} strokeLinejoin="round"><path d="M-120 0Q0 40 130 -14L100 40Q0 66 -90 40Z" fill="#c98f4a" /><path d="M0 14V-150" strokeWidth={9} /><path d="M6 -146Q90 -110 84 -20L6 -6Z" fill="#f4ead2" /><path d="M8 -110H78M8 -74H88M8 -40H88" strokeWidth={3} /></g>
    </svg></AbsoluteFill>
  );
};
