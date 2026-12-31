import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Akuarium kaca berbentuk buah pinggang: air bersih berputar, ikan mengelilingi, turasan keluar melalui paip bersih. */
const K = 'M-70 -330C90 -380 280 -300 320 -110C350 60 320 230 200 310C90 380 -80 370 -150 290C-200 230 -160 160 -110 110C-60 60 -60 -30 -110 -80C-180 -150 -200 -290 -70 -330Z';
const r = mulberry32(83);
const BUB = Array.from({length: 38}, (_, i) => ({x: i < 24 ? 30 + r() * 60 : -60 + r() * 330, p: r(), s: 4 + r() * 13, k: 2 + Math.floor(r() * 2)}));
const WEED = Array.from({length: 13}, (_, i) => ({x: -100 + i * 27 + r() * 12, h: 90 + r() * 170, c: ['#1f9a6b', '#37b981', '#0f7a5c', '#7ad07a'][i % 4], p: r()}));
const FISH = [{c: ['#ff8a3d', '#fff1d6'], p: 0, a: 1, s: 1.1}, {c: ['#ffd23f', '#fff7d0'], p: 0.36, a: 0.72, s: 0.8}, {c: ['#ff5f7a', '#ffd9de'], p: 0.68, a: 0.9, s: 0.92}];

export const D227KidneyTank: React.FC = () => {
  const t = useT(), lev = -238;
  return (
    <AbsoluteFill style={{background: '#f2e4d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e6" /><stop offset="1" stopColor="#e3c8a4" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8f0ea" /><stop offset="0.5" stopColor="#4cc9d1" /><stop offset="1" stopColor="#167f9c" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98350" /><stop offset="1" stopColor="#7c4f2a" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3b2411" stopOpacity="0.5" /><stop offset="1" stopColor="#3b2411" stopOpacity="0" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#8ff2ea" stopOpacity="0.7" /><stop offset="1" stopColor="#8ff2ea" stopOpacity="0" /></radialGradient>
          <clipPath id="k"><path d={K} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1370, 90, 1.0], [1610, 90, 1.25]].map(([x, y, s], i) => <g key={i} opacity={0.35}><rect x={x} y={y} width={200} height={470} fill="#fff8ea" transform={`skewX(-14) translate(${120 * +s} 0)`} /></g>)}
        <rect y={890} width={W} height={190} fill="url(#wd)" /><path d="M0 890H1920" stroke="#e2b583" strokeWidth={9} />{[930, 978, 1030].map((y, i) => <path key={y} d={`M0 ${y}C400 ${y - 14} 800 ${y + 18} 1200 ${y}S1700 ${y - 10} 1920 ${y + 6}`} stroke="#5f3a1c" strokeWidth={3} fill="none" opacity={0.35 + i * 0.05} />)}
        <ellipse cx={680} cy={922} rx={420} ry={26} fill="url(#sh)" /><ellipse cx={800} cy={960} rx={330} ry={26} fill="url(#ca)" opacity={0.6 + 0.25 * wave(t, 3)} />
        <g transform="translate(620 520) scale(1.12)">
          {/* dudukan */}
          <path d="M-150 316C-60 366 120 366 220 310L250 350H-190Z" fill="#6f4724" /><rect x={-210} y={336} width={480} height={24} rx={10} fill="#8d5c30" />
          {/* paip masuk/keluar */}
          <path d="M-78 -20H-270C-310 -20 -320 -50 -320 -90V-420" stroke="#7fa9b5" strokeWidth={46} fill="none" /><path d="M-78 -20H-270C-310 -20 -320 -50 -320 -90V-420" stroke="#d9743c" strokeWidth={30} fill="none" opacity={0.75} /><path d="M-78 -20H-270C-310 -20 -320 -50 -320 -90V-420" stroke="#ffe0b8" strokeWidth={8} fill="none" strokeDasharray="6 34" strokeDashoffset={t * 40 * 14} strokeLinecap="round" />
          <path d="M-80 48H-280C-330 48 -340 90 -340 130V334" stroke="#7fa9b5" strokeWidth={40} fill="none" /><path d="M-80 48H-280C-330 48 -340 90 -340 130V334" stroke="#7de8e2" strokeWidth={26} fill="none" /><path d="M-80 48H-280C-330 48 -340 90 -340 130V334" stroke="#fff" strokeWidth={7} fill="none" strokeDasharray="6 34" strokeDashoffset={-t * 40 * 14} strokeLinecap="round" />
          <path d={K} fill="#eafcfb" opacity={0.85} />
          <g clipPath="url(#k)">
            <path d={'M-240 420V' + lev + Array.from({length: 31}, (_, i) => {const x = -240 + i * 20; return `L${x} ${(lev + wave(t, 3, x / 300) * 8 + wave(t, 5, -x / 210) * 4).toFixed(1)}`;}).join('') + 'V420Z'} fill="url(#wt)" />
            {[-60, 40, 150, 250].map((x, i) => <path key={i} d={`M${x} ${lev}L${x + 60} ${lev}L${x + 10 + wave(t, 1, i * 0.2) * 40} 340L${x - 100 + wave(t, 1, i * 0.2) * 40} 340Z`} fill="url(#ry)" opacity={0.35 + 0.2 * wave(t, 2, i * 0.27)} />)}
            {/* pusaran */}
            {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={90} cy={30} rx={60 + i * 34} ry={80 + i * 34} fill="none" stroke="#e6ffff" strokeWidth={4} pathLength={100} strokeDasharray="14 36" strokeDashoffset={-t * 50 * (i % 2 ? 2 : 3) - i * 9} opacity={0.35} strokeLinecap="round" />)}
            <path d="M-200 316C-100 268 -20 300 70 282C160 262 240 290 330 262V420H-200Z" fill="#e9d2a0" />{Array.from({length: 36}, (_, i) => <circle key={i} cx={-140 + i * 12.5} cy={312 + ((i * 29) % 34)} r={5 + (i % 4)} fill={['#c9a86a', '#fff0cc', '#b98d52', '#8fb7a0'][i % 4]} />)}
            {WEED.map((w, i) => {let d = `M${w.x} 312`; for (let k = 1; k <= 8; k++) d += `L${(w.x + wave(t, 2, w.p - k * 0.07) * k * 4.4).toFixed(1)} ${312 - (w.h * k) / 8}`; return <path key={i} d={d} stroke={w.c} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />;})}
            {FISH.map((f, i) => {
              const a = TAU * (t + f.p), x = 95 + Math.cos(a) * 158 * f.a, y = 30 + Math.sin(a) * 190 * f.a, vx = -Math.sin(a), tl = wave(t, 10, f.p) * 9;
              return <g key={i} transform={`translate(${x} ${y}) scale(${(Math.abs(vx) < 0.22 ? (vx < 0 ? -0.22 : 0.22) : vx) * f.s} ${f.s}) rotate(${Math.cos(a) * 24})`}><path d={`M-34 0L-66 ${-22 + tl}Q-54 0 -66 ${22 + tl}Z`} fill={f.c[0]} /><path d="M-40 0C-20 -30 22 -30 42 0C22 30 -20 30 -40 0Z" fill={f.c[0]} /><path d="M-6 -23Q4 0 -6 23L8 22Q18 0 8 -22Z" fill={f.c[1]} /><path d="M-8 -22Q6 -44 18 -20Z" fill={f.c[0]} /><circle cx={27} cy={-6} r={5} fill="#1b2430" /></g>;
            })}
            {BUB.map((b, i) => {const u = (t * b.k + b.p) % 1; return <g key={i} transform={`translate(${b.x + wave(t, 3, b.p) * 9} ${300 - u * (300 - lev)}) scale(${Math.min(1, u * 5, (1 - u) * 14)})`}><circle r={b.s} fill="#e8ffff" opacity={0.5} /><circle r={b.s} fill="none" stroke="#fff" strokeWidth={2} /><circle cx={-b.s * 0.3} cy={-b.s * 0.35} r={b.s * 0.25} fill="#fff" /></g>;})}
          </g>
          <path d={K} fill="none" stroke="#b9e4ea" strokeWidth={20} opacity={0.75} /><path d={K} fill="none" stroke="#5a9bb0" strokeWidth={4} />
          <path d="M-104 -280C-60 -316 60 -320 130 -290" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.95} /><path d="M286 -90C304 0 296 110 262 180" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-128 200C-138 230 -122 256 -100 274" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
