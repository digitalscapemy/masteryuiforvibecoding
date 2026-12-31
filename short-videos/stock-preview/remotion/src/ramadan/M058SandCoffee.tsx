import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kopi pasir Turki: cezve tembaga meluncur dalam pasir panas, buih naik. */
const GRAIN = (() => { const r = mulberry32(61); return Array.from({length: 1500}, () => { const f = r(); return {x: r() * W, y: 700 + f * 380, r: 1 + r() * 2.2 * (0.5 + f), c: ['#e7b878', '#8a5a2c', '#f6d5a0', '#5f3b1c'][Math.floor(r() * 4)], o: 0.35 + r() * 0.5}; }); })();
const HAM = (() => { const r = mulberry32(19); return Array.from({length: 74}, () => ({x: -140 + r() * 280, y: -250 + r() * 240, r: 10 + r() * 10})); })();
const FOAM = (() => { const r = mulberry32(27); return Array.from({length: 70}, () => ({x: (r() - 0.5) * 200, y: r(), r: 4 + r() * 11, k: 1 + Math.floor(r() * 3), ph: r()})); })();
const BODY = 'M-88 -300C-92 -240 -168 -190 -168 -90C-168 -10 -130 20 0 20C130 20 168 -10 168 -90C168 -190 92 -240 88 -300Z';

export const M058SandCoffee: React.FC = () => {
  const t = useT(), sl = wave(t, 1), px = 1230 + sl * 150, py = 850 + wave(t, 2, 0.25) * 10, rot = wave(t, 1, 0.25) * 3.5;
  const rise = Math.pow(0.5 - 0.5 * Math.cos(TAU * t), 1.6);
  const ridge = (y: number, a: number, ph: number) => { let d = `M-20 ${y}`; for (let x = -20; x <= W + 20; x += 20) { const q = (x - px) / 190, w = Math.exp(-q * q); d += `L${x} ${(y + Math.sin(x / 90 + ph) * a + w * a * 1.6 * Math.cos((x - px) / 34)).toFixed(1)}`; } return d; };
  return (
    <AbsoluteFill style={{background: '#120b08'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.45" r="0.7"><stop offset="0" stopColor="#6e3718" /><stop offset="0.5" stopColor="#2e160c" /><stop offset="1" stopColor="#0d0706" /></radialGradient>
          <linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#5a2410" /><stop offset="0.2" stopColor="#c8652e" /><stop offset="0.34" stopColor="#ffc08a" /><stop offset="0.5" stopColor="#cf6c33" /><stop offset="0.8" stopColor="#7a3216" /><stop offset="1" stopColor="#d9824a" /></linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98149" /><stop offset="0.5" stopColor="#8f5d30" /><stop offset="1" stopColor="#3b2212" /></linearGradient>
          <radialGradient id="foam" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#e2b27a" /><stop offset="0.7" stopColor="#a8703d" /><stop offset="1" stopColor="#5d3317" /></radialGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c58d" /><stop offset="0.4" stopColor="#a8622d" /><stop offset="1" stopColor="#4a2310" /></linearGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#ffe6cc" stopOpacity="0.3" /><stop offset="1" stopColor="#ffe6cc" stopOpacity="0" /></radialGradient>
          <radialGradient id="ho" cx="0.35" cy="0.3" r="0.7"><stop offset="0" stopColor="#fff" stopOpacity="0.26" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a0c02" stopOpacity="0.35" /></radialGradient>
          <linearGradient id="dark" x1="0" x2="1"><stop offset="0" stopColor="#0d0706" stopOpacity="0.9" /><stop offset="0.5" stopColor="#0d0706" stopOpacity="0" /></linearGradient>
          <clipPath id="bd"><path d={BODY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dulang tembaga belakang */}
        <path d="M0 640H1920V720H0Z" fill="url(#hd)" />{Array.from({length: 33}, (_, i) => <g key={i} transform={`translate(${i * 60 + 10} 676)`}><path d="M0 -20L18 0L0 20L-18 0Z" fill="#5c2a12" /><path d="M0 -10L9 0L0 10L-9 0Z" fill="#f0b980" /></g>)}
        <path d="M0 706H1920V760H0Z" fill="#2a140a" /><path d={`${ridge(722, 5, 1)}V1100H-20Z`} fill="url(#sand)" />
        {/* wap */}
        {Array.from({length: 9}, (_, i) => { const p = (t * 2 + i / 9) % 1; return <ellipse key={i} cx={px + 10 + Math.sin(p * 5 + i * 1.7) * 46 * p} cy={520 - p * 430} rx={46 + p * 95} ry={70 + p * 90} fill="url(#st)" opacity={Math.sin(p * Math.PI) * (0.45 + rise * 0.55)} />; })}
        <ellipse cx={px + 30} cy={862} rx={270} ry={40} fill="#22100a" opacity={0.7} />
        <g transform={`translate(${px} ${py}) rotate(${rot})`}>
          {/* pemegang */}
          <path d="M84 -262C190 -300 330 -372 520 -452Q548 -462 556 -444Q562 -426 536 -412C360 -322 220 -244 96 -214Z" fill="url(#hd)" /><path d="M360 -388L520 -458Q548 -466 556 -446Q560 -428 536 -416L378 -340Z" fill="#2c140b" /><circle cx={530} cy={-438} r={8} fill="#e6ad74" />
          <ellipse cx={0} cy={-300} rx={92} ry={20} fill="#2a1108" />
          <path d={BODY} fill="url(#cu)" />
          <g clipPath="url(#bd)">{HAM.map((h, i) => <circle key={i} cx={h.x} cy={h.y} r={h.r} fill="url(#ho)" />)}
            <path d="M-180 -140H180M-180 -58H180" stroke="#5a2410" strokeWidth={5} opacity={0.7} />{Array.from({length: 15}, (_, i) => <path key={i} transform={`translate(${-168 + i * 24} -99)`} d="M0 -30Q14 0 0 30Q-14 0 0 -30Z" fill="#4d1d0b" opacity={0.75} />)}
            <path d="M-116 -200C-150 -150 -152 -60 -126 -10" stroke="#ffe3c4" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.65} /></g>
          {/* buih */}
          <path d={`M-84 -302C-92 ${-326 - rise * 58} -46 ${-332 - rise * 92} 0 ${-332 - rise * 96}C46 ${-332 - rise * 92} 92 ${-326 - rise * 58} 84 -302C50 -284 -50 -284 -84 -302Z`} fill="url(#foam)" />
          {FOAM.map((f, i) => { const y = -300 - f.y * (24 + rise * 84), lim = 82 * Math.sqrt(Math.max(0, 1 - f.y * f.y * 0.95)), x = Math.max(-lim, Math.min(lim, f.x)), p = (t * f.k + f.ph) % 1; return <circle key={i} cx={x} cy={y} r={f.r * (0.4 + 0.6 * Math.sin(p * Math.PI)) * (0.55 + rise * 0.45)} fill="#d9a066" fillOpacity={0.35} stroke="#f6d3a4" strokeWidth={1.5} opacity={Math.sin(p * Math.PI)} />; })}
          <path d="M-92 -300A92 20 0 0 0 92 -300" stroke="#ffc994" strokeWidth={7} fill="none" />
        </g>
        {/* pasir depan */}
        <path d={`${ridge(858, 8, 0)}V1100H-20Z`} fill="url(#sand)" /><path d={ridge(858, 8, 0)} stroke="#f0c189" strokeWidth={4} fill="none" opacity={0.65} />
        {[900, 944, 996, 1050].map((y, i) => <path key={y} d={ridge(y, 9 + i * 3, i * 1.3)} stroke={i % 2 ? '#5c381b' : '#e8b87c'} strokeWidth={5 + i * 2} fill="none" opacity={0.32} />)}
        {GRAIN.map((g, i) => (g.y > 872 || g.y < 760) && <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.c} opacity={g.o} />)}
        <rect width={W} height={H} fill="url(#dark)" />
      </svg>
    </AbsoluteFill>
  );
};
