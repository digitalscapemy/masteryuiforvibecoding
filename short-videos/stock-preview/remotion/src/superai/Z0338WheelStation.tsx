// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };

/** Stesen angkasa roda berputar di atas planet; kapsul merapat, poster retro. */
export const Z0338WheelStation: React.FC = () => {
  const t = useT();
  const k = kf(t, [0.06, 0], [0.42, 1], [0.58, 1], [0.94, 0]), e = k, px = 1790 - 390 * e, th = (t > 0.06 && t < 0.4) || (t > 0.6 && t < 0.92) ? 1 : 0.15, fl = Math.min(1, pulse(t, 0.24, 0.17) * 1.4 + pulse(t, 0.76, 0.17) * 1.4);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.95" r="1"><stop offset="0" stopColor="#1f6a72" /><stop offset="0.6" stopColor="#0f3b4a" /><stop offset="1" stopColor="#0a2634" /></radialGradient><clipPath id="c"><circle cx={700} cy={1700} r={900} /></clipPath></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 60}, (_, i) => <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" transform={`translate(${(i * 683) % 1920} ${(i * i * 19 + i * 83) % 860}) scale(${0.4 + (i % 4) * 0.22 + 0.15 * wave(t, 2, i * 0.3)})`} fill="#f4e3bd" />)}<g stroke="#f4e3bd" opacity={0.09} strokeWidth={26}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${700} 1640L${-500 + i * 320} -100`} />)}</g>
<circle cx={700} cy={1700} r={930} fill="#e9b44a" opacity={0.3} /><circle cx={700} cy={1700} r={900} fill="#d8452f" /><g clipPath="url(#c)">{[0, 1].map((j) => <g key={j} transform={`translate(${-t * 1920 + j * 1920} 0)`}><path d="M0 800Q240 760 480 810T960 800T1440 815T1920 800V850Q1680 830 1440 862T960 846T480 860T0 850Z" fill="#f0a03c" /><path d="M0 900Q320 870 640 906T1280 900T1920 900V960Q1600 940 1280 965T640 955T0 960Z" fill="#a93325" /><ellipse cx={980} cy={1010} rx={190} ry={34} fill="#f0a03c" /><ellipse cx={980} cy={1010} rx={110} ry={17} fill="#f4e3bd" /></g>)}</g>
<g transform="translate(820 420) rotate(-16)"><g transform="scale(1 .5)"><g transform={`rotate(${t * 45})`}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 45})`}><rect x={-440} y={-17} width={880} height={34} fill="#c9922e" /><path d="M-440 0H440" stroke="#7a4a1c" strokeWidth={5} strokeDasharray="22 16" /></g>)}</g></g>
<g><path d="M-500 0A500 250 0 1 0 500 0A500 250 0 1 0 -500 0ZM-410 0A410 205 0 1 1 410 0A410 205 0 1 1 -410 0Z" fill="#a8722a" fillRule="evenodd" transform="translate(0 34)" /><path d="M-500 0A500 250 0 1 0 500 0A500 250 0 1 0 -500 0ZM-410 0A410 205 0 1 1 410 0A410 205 0 1 1 -410 0Z" fill="#e9b44a" fillRule="evenodd" /><ellipse rx={470} ry={235} fill="none" stroke="#f4e3bd" strokeWidth={9} /></g>{Array.from({length: 40}, (_, i) => { const a = (i + t * 5) * TAU / 40, x = Math.cos(a), y = Math.sin(a); return <g key={i}><ellipse cx={x * 440} cy={y * 220} rx={11} ry={6.5} fill={i % 5 ? '#7a3a1c' : '#d8452f'} />{y > 0.02 && <rect x={x * 500 - 8} y={y * 250 + 8} width={16 * Math.max(0.25, y)} height={15} rx={4} fill={i % 5 ? '#ffe9a8' : '#7fd0cf'} />}</g>; })}
<path d="M-92 -20V60A92 40 0 0 0 92 60V-20Z" fill="#b8392a" /><ellipse cy={-20} rx={92} ry={42} fill="#e2583f" /><path d="M-54 -96V-24A54 24 0 0 0 54 -24V-96Z" fill="#e9b44a" /><ellipse cy={-96} rx={54} ry={24} fill="#f4e3bd" /><path d="M0 -96V-220" stroke="#f4e3bd" strokeWidth={9} /><circle cy={-226} r={14} fill="#d8452f" opacity={0.6 + 0.4 * wave(t, 5)} /><path d="M-60 -160Q0 -110 60 -160" stroke="#f4e3bd" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
<g transform={`translate(${px} ${282 - 24 * (1 - e)})`}><path d={`M${t < 0.5 ? 92 : -66} -15L${t < 0.5 ? 92 + 130 * fl + 16 * wave(t, 20) * fl : -66 - 110 * fl} 0L${t < 0.5 ? 92 : -66} 15Z`} fill="#ffd36b" opacity={fl} /><path d="M-66 -34Q-20 -60 50 -48L92 -24V24L50 48Q-20 60 -66 34Z" fill="#f4e3bd" /><path d="M-66 -34V34L-84 20V-20Z" fill="#7a4a1c" /><path d="M-20 -54L10 -92L40 -50ZM-20 54L10 92L40 50Z" fill="#d8452f" /><path d="M20 -51V51" stroke="#d8452f" strokeWidth={12} /><circle cx={-22} cy={-4} r={17} fill="#0f3b4a" /><circle cx={-22} cy={-4} r={11} fill="#7fd0cf" /></g>
    </svg></AbsoluteFill>
  );
};
