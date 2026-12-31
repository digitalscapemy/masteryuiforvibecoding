import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca 3D: termometer besar menembusi skala, bebuli berisi syiling dalam cecair mendidih, paras naik hingga melimpah. */
const r = mulberry32(48), X = 1260, BY = 830, R = 150, TOP = 130;
const COIN = Array.from({length: 9}, (_, i) => ({a: r() * TAU, q: 0.2 + r() * 0.55, p: r(), s: 30 + r() * 12, k: i % 3 - 1 || 1}));
const HAZE = Array.from({length: 9}, (_, i) => ({y: 90 + i * 118, a: 16 + r() * 20, p: r()}));

export const W158ThermometerCoin: React.FC = () => {
  const t = (useT() + 0.38) % 1, up = t < 0.62 ? (1 - Math.cos((Math.PI * t) / 0.62)) / 2 : (1 + Math.cos((Math.PI * (t - 0.62)) / 0.38)) / 2, lv = 0.2 + up * 0.77 + wave(t, 9) * 0.006, y = BY - 110 - lv * (BY - 110 - TOP - 30), hot = Math.max(0, (lv - 0.6) / 0.37), w = 54;
  const sh = hot > 0.7 ? wave(t, 34) * 2.6 * (hot - 0.7) * 3 : 0;
  const glass = `M${X - w} ${BY - 140}V${TOP + 40}A${w} ${w} 0 0 1 ${X + w} ${TOP + 40}V${BY - 140}A${R} ${R} 0 1 1 ${X - w} ${BY - 140}Z`;
  return (
    <AbsoluteFill style={{background: '#ffd9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1df" /><stop offset=".55" stopColor="#ffc79e" /><stop offset="1" stopColor="#f58a62" /></linearGradient><radialGradient id="ht" gradientUnits="userSpaceOnUse" cx={X} cy={600} r={760}><stop offset="0" stopColor="#ff5a36" stopOpacity=".75" /><stop offset="1" stopColor="#ff7a4a" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".25" stopColor="#fff" stopOpacity=".3" /><stop offset=".7" stopColor="#ffe9dc" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity=".7" /></linearGradient>
          <linearGradient id="lq" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b3121f" /><stop offset=".3" stopColor="#ff4a3d" /><stop offset=".6" stopColor="#e8232c" /><stop offset="1" stopColor="#8f0d1b" /></linearGradient><radialGradient id="bl" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ff8a6e" /><stop offset=".45" stopColor="#ec2b30" /><stop offset="1" stopColor="#7d0a18" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b2" /><stop offset=".5" stopColor="#f4b536" /><stop offset="1" stopColor="#a8690c" /></linearGradient><radialGradient id="sd"><stop offset="0" stopColor="#8f2f12" stopOpacity=".5" /><stop offset="1" stopColor="#8f2f12" stopOpacity="0" /></radialGradient>
          <clipPath id="in"><path d={`M${X - 27} ${BY - 60}V${TOP + 44}A27 27 0 0 1 ${X + 27} ${TOP + 44}V${BY - 60}Z`} /></clipPath><clipPath id="bb"><circle cx={X} cy={BY} r={R - 26} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#ht)" opacity={0.25 + hot * 0.75} />
        {HAZE.map((h, i) => <path key={i} d={`M-100 ${h.y}` + Array.from({length: 12}, (_, k) => `q50 ${(k % 2 ? 1 : -1) * h.a} 100 0`).join('') + Array.from({length: 12}, (_, k) => `q50 ${(k % 2 ? 1 : -1) * h.a} 100 0`).join('')} stroke="#fff" strokeWidth={10} fill="none" opacity={0.13 + 0.12 * hot} transform={`translate(${-((t * 200 * (1 + (i % 2)) + h.p * 200) % 200)} 0)`} />)}
        <ellipse cx={X + 40} cy={BY + R + 40} rx={330} ry={34} fill="url(#sd)" />
        <g transform={`translate(${sh} 0) rotate(7 ${X} ${BY})`}>
          {/* skala */}
          {Array.from({length: 21}, (_, i) => { const yy = BY - 140 - i * 27.5, on = yy > y, big = i % 5 === 0; return <rect key={i} x={X + 82} y={yy - (big ? 6 : 4)} width={(big ? 92 : 50) + (on ? 14 : 0)} height={big ? 12 : 8} rx={6} fill={on ? (i > 14 ? '#c3172a' : i > 8 ? '#f0672f' : '#f2a03a') : '#fff'} opacity={on ? 1 : 0.75} />; })}
          <path d={glass} fill="#7a2410" opacity={0.2} transform="translate(26 24)" /><path d={glass} fill="#fff" opacity={0.42} />
          <circle cx={X} cy={BY} r={R - 26} fill="url(#bl)" />
          <g clipPath="url(#bb)">{COIN.map((c, i) => { const a = c.a + TAU * t * c.k, x = X + Math.cos(a) * c.q * 112, yy = BY + Math.sin(a * 1) * c.q * 96, f = Math.abs(Math.cos(TAU * t * 2 + c.p * 6)); return <g key={i} transform={`translate(${x} ${yy}) rotate(${c.p * 180}) scale(${0.25 + 0.75 * f} 1)`}><circle r={c.s} fill="url(#gd)" stroke="#8a560b" strokeWidth={3} /><circle r={c.s * 0.66} fill="none" stroke="#a8690c" strokeWidth={3} /></g>; })}{Array.from({length: 12}, (_, i) => { const u = (t * (2 + (i % 2)) + i / 12) % 1; return <circle key={i} cx={X + Math.sin(i * 7) * 84} cy={BY + 110 - u * 220} r={(5 + (i % 3) * 4) * Math.sin(Math.PI * u)} fill="#ffd3c4" opacity={0.75} />; })}<circle cx={X} cy={BY} r={R - 26} fill="#e8232c" opacity={0.22} /></g>
          <g clipPath="url(#in)"><rect x={X - 30} y={y} width={60} height={BY} fill="url(#lq)" /><ellipse cx={X} cy={y} rx={27} ry={8} fill="#ff8a6e" />{Array.from({length: 9}, (_, i) => { const u = (t * 4 + i / 9) % 1, yy = BY - 90 - u * (BY - 90 - y); return <circle key={i} cx={X + Math.sin(i * 5 + u * 9) * 14} cy={yy} r={3 + (i % 3) * 2} fill="#ffd3c4" opacity={0.8 * Math.sin(Math.PI * u)} />; })}</g>
          <path d={glass} fill="url(#gl)" stroke="#fff" strokeWidth={6} /><path d={`M${X - 36} ${BY - 130}V${TOP + 50}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.95} /><path d={`M${X - 112} ${BY - 10}A113 113 0 0 1 ${X - 50} ${BY - 140}`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.9} /><circle cx={X - 104} cy={BY + 34} r={9} fill="#fff" opacity={0.9} /><path d={`M${X + 118} ${BY + 30}A122 122 0 0 1 ${X + 40} ${BY + 116}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />
          {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i - 2) * 0.42; return <path key={i} d={`M${X + Math.cos(a) * 86} ${TOP + 42 + Math.sin(a) * 86}l${Math.cos(a) * 44} ${Math.sin(a) * 44}`} stroke="#c3172a" strokeWidth={13} strokeLinecap="round" opacity={Math.max(0, hot * 1.6 - 0.6)} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
