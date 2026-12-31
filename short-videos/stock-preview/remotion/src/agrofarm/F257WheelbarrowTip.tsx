import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya plastisin: kereta sorong mengungkit pada rodanya, menuang tanah ke longgokan yang bertunas, kemudian duduk semula. */
const rnd = mulberry32(257);
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const P = {x: 1010, y: 800}; // paksi roda
const TAN = Array.from({length: 70}, () => ({p: rnd(), dx: rnd(), r: 15 + rnd() * 17, c: Math.floor(rnd() * 4), v: rnd()}));
const LOAD = Array.from({length: 38}, (_, i) => ({x: -390 + (i % 13) * 27 + rnd() * 12, y: -262 - rnd() * 60 * Math.sin(((i % 13) / 12) * Math.PI), r: 22 + rnd() * 14, c: Math.floor(rnd() * 4)}));
const PILE = Array.from({length: 60}, () => { const a = rnd() * Math.PI, q = Math.sqrt(rnd()); return {x: Math.cos(a) * q * 225, y: -Math.sin(a) * q * 118, r: 20 + rnd() * 18, c: Math.floor(rnd() * 4)}; }).sort((a, b) => a.y - b.y);
const EARTH = ['#7a4a35', '#8f5a3f', '#68402f', '#a06a49'];
const DAB = Array.from({length: 120}, () => ({x: rnd() * W, y: rnd() * H, r: 20 + rnd() * 60, a: rnd() * 180}));

export const F257WheelbarrowTip: React.FC = () => {
  const t = useT();
  const tip = ss((t - 0.12) / 0.2) * (1 - ss((t - 0.62) / 0.22)), ang = tip * 62;
  const flow = ss((t - 0.22) / 0.06) * (1 - ss((t - 0.52) / 0.1)), left = 1 - ss((t - 0.2) / 0.36) + ss((t - 0.88) / 0.12);
  const pile = 0.72 + 0.28 * ss((t - 0.28) / 0.32) - 0.28 * ss((t - 0.86) / 0.14), sprout = ss((t - 0.6) / 0.14) * (1 - ss((t - 0.88) / 0.1));
  const sq = Math.sin(TAU * t * 5) * 0.008;
  const Clay: React.FC<{d: string; f: string; o?: number}> = ({d, f, o = 14}) => <><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={o} strokeLinejoin="round" clipPath="none" transform="translate(-3 -4) scale(.985)" /></>;
  return (
    <AbsoluteFill style={{background: '#a9dcc8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b257" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#d6f3e4" /><stop offset="1" stopColor="#8fcbb6" /></radialGradient>
          <linearGradient id="t257" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8a73" /><stop offset=".35" stopColor="#ee5a48" /><stop offset="1" stopColor="#b8332f" /></linearGradient>
          <linearGradient id="i257" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8e2523" /><stop offset="1" stopColor="#c23f38" /></linearGradient>
          <radialGradient id="w257" cx=".35" cy=".3"><stop offset="0" stopColor="#5b6270" /><stop offset="1" stopColor="#2b303b" /></radialGradient>
          <radialGradient id="y257" cx=".35" cy=".3"><stop offset="0" stopColor="#ffe49a" /><stop offset="1" stopColor="#efac2f" /></radialGradient>
          <linearGradient id="g257" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8bc77f" /><stop offset="1" stopColor="#4f9a66" /></linearGradient>
          {EARTH.map((c, i) => <radialGradient key={i} id={`e257${i}`} cx=".35" cy=".28"><stop offset="0" stopColor="#c08a63" /><stop offset=".5" stopColor={c} /><stop offset="1" stopColor="#4b2b20" /></radialGradient>)}
          <radialGradient id="s257"><stop offset="0" stopColor="#1f4a38" stopOpacity=".55" /><stop offset="1" stopColor="#1f4a38" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b257)" />
        {DAB.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.r} ry={d.r * 0.35} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill={i % 2 ? '#fff' : '#4b9a80'} opacity={0.06} />)}
        {/* bukit plastisin */}
        <path d="M-40 800C260 640 520 700 820 760C1200 830 1500 640 1960 720V1100H-40Z" fill="#73bd8e" /><path d="M-40 800C260 640 520 700 820 760C1200 830 1500 640 1960 720" stroke="#b7e6bf" strokeWidth={12} fill="none" opacity={0.7} />
        <path d="M-40 900C500 850 1300 880 1960 860V1100H-40Z" fill="url(#g257)" /><path d="M-40 900C500 850 1300 880 1960 860" stroke="#c3eab0" strokeWidth={14} fill="none" opacity={0.6} />
        {Array.from({length: 24}, (_, i) => { const x = 40 + i * 82, y = 960 + ((i * 41) % 90); return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.1) * 6})`}><path d="M-12 0C-16 -20 -22 -34 -30 -44C-14 -40 -6 -26 -2 -6C0 -26 2 -44 10 -56C14 -36 12 -20 10 0Z" fill="#3f8a58" /></g>; })}
        {/* longgokan */}
        <ellipse cx={1420} cy={934} rx={330} ry={40} fill="url(#s257)" />
        <g transform={`translate(1420 930) scale(${0.85 + pile * 0.15} ${pile})`}>
          <path d="M-262 6C-210 -40 -110 -136 0 -140C110 -136 210 -40 262 6Z" fill="#5a3526" />
          {PILE.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={`url(#e257${p.c})`} />)}
        </g>
        {[-110, 6, 118].map((x, i) => { const s = Math.max(0, Math.min(1, sprout * 1.5 - i * 0.2)); return <g key={i} transform={`translate(${1420 + x} ${930 - 140 * pile + Math.abs(x) * 0.42}) scale(${s}) rotate(${wave(t, 3, i * 0.2) * 5})`}><path d="M0 8C-2 -20 2 -46 0 -70" stroke="#3f9a4c" strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M0 -66C-20 -108 -66 -104 -78 -96C-66 -66 -30 -54 0 -66Z" fill="#6cc65a" /><path d="M0 -66C16 -112 62 -116 78 -106C66 -74 32 -56 0 -66Z" fill="#8bdc6c" /></g>; })}
        <ellipse cx={P.x - 210} cy={924} rx={390 - tip * 160} ry={38} fill="url(#s257)" />
        {/* tanah jatuh: dari bibir dulang ke longgokan */}
        {TAN.map((o, i) => {
          const q = (t * 9 + o.p) % 1, a = (ang * Math.PI) / 180, lx = 120, ly = -270; // bibir hadapan
          const x0 = P.x + lx * Math.cos(a) - ly * Math.sin(a), y0 = P.y + lx * Math.sin(a) + ly * Math.cos(a);
          const x = x0 + (o.dx - 0.35) * 70 + q * (1420 - x0) * 0.9, y = y0 - 24 + q * 60 + q * q * (930 - 100 * pile - y0 - 30);
          const s = flow * Math.min(1, q * 8) * Math.min(1, (1 - q) * 7);
          return s > 0.02 && <circle key={i} cx={x} cy={y} r={o.r * s} fill={`url(#e257${o.c})`} />;
        })}
        {/* kereta sorong, berputar pada paksi roda */}
        <g transform={`translate(${P.x} ${P.y}) rotate(${ang}) scale(${1 + sq} ${1 - sq})`}>
          <path d="M-330 -70L-372 118" stroke="#3b4150" strokeWidth={30} strokeLinecap="round" /><path d="M-338 -60L-378 112" stroke="#7d8596" strokeWidth={8} strokeLinecap="round" />
          <path d="M10 0L-330 -96L-640 -176" stroke="#3b4150" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M0 -10L-330 -106L-560 -164" stroke="#8a93a5" strokeWidth={8} strokeLinecap="round" fill="none" />
          <path d="M-560 -156L-668 -184" stroke="url(#y257)" strokeWidth={46} strokeLinecap="round" /><path d="M-566 -168L-660 -192" stroke="#fff3c9" strokeWidth={9} strokeLinecap="round" />
          <path d="M-428 -286L120 -270L60 -250L-390 -262Z" fill="url(#i257)" />
          <g opacity={Math.min(1, left * 5)} transform={`translate(${(1 - left) * 130} ${(1 - left) * 78}) scale(${Math.min(1, left * 3) * (0.35 + 0.65 * left)})`} style={{transformOrigin: '60px -250px'}}>{LOAD.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={`url(#e257${l.c})`} />)}</g>
          <Clay d="M-446 -276C-448 -292 -420 -290 -410 -282H100C120 -290 142 -284 136 -262L20 -92C8 -74 -10 -66 -30 -66H-300C-330 -66 -346 -76 -356 -96Z" f="url(#t257)" />
          <path d="M-402 -240L-332 -106C-326 -94 -316 -90 -300 -90H-200" stroke="#ffc1b0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.55} />
          <circle r={122} fill="url(#w257)" />{Array.from({length: 16}, (_, i) => <rect key={i} x={-12} y={-130} width={24} height={22} rx={8} fill="#3b414e" transform={`rotate(${i * 22.5})`} />)}<circle r={70} fill="url(#y257)" /><circle r={46} fill="#d98f22" />{[0, 60, 120].map((a) => <rect key={a} x={-60} y={-8} width={120} height={16} rx={8} fill="#ffd873" transform={`rotate(${a})`} />)}<circle r={20} fill="#ee5a48" /><path d="M-92 -52A106 106 0 0 1 -10 -104" stroke="#a9b2c4" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M-20 -66L0 0" stroke="#3b4150" strokeWidth={24} strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
