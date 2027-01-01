// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1290;
/** piring terbang mengangkat batu hablur gaya majalah pulp: alur cahaya, piring bergoyang. */
export const Z0982PulpSaucer: React.FC = () => {
  const t = useT();
  const ty = 12 * wave(t, 2), a = 4 * wave(t, 1), fl = 0.85 + 0.15 * wave(t, 5);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#0f2f2c'], [0.45, '#2f7a55'], [0.75, '#f0a040'], [1, '#f7d27a']]} /><LG id="bm" s={[[0, '#eaffb0', 0.9], [1, '#b8ff7a', 0.15]]} /><LG id="sc" s={[[0, '#ffe2b0'], [0.45, '#e8722a'], [1, '#6b1f14']]} /><LG id="dm" u={[-130, 0, 130, 0]} s={[[0, '#2f9f8a', 0.9], [0.35, '#d8fff0', 0.95], [1, '#1f6b60', 0.95]]} /><pattern id="dt" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3" cy="3" r="1.7" fill="#2a0f08" opacity="0.25" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(70, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * 420} r={1.5 + 2.5 * hs(i, 3)} fill="#fff6d0" opacity={0.6 + 0.4 * wave(t, 1 + (i % 3), hs(i, 4))} />)}<circle cx={420} cy={690} r={190} fill="#ffe9a0" /><circle cx={420} cy={690} r={190} fill="url(#dt)" /><g opacity={0.9}><ellipse cx={560} cy={170} rx={80} ry={80} fill="#d9713a" /><path d="M560 90a80 80 0 0 1 0 160a110 110 0 0 0 0 -160Z" fill="#8a2f1a" /><ellipse cx={560} cy={170} rx={140} ry={24} fill="none" stroke="#f7d27a" strokeWidth={9} transform="rotate(-16 560 170)" strokeDasharray="250 190" /></g>
        <path d="M0 790L140 700L210 730L300 640L330 560H420L450 660L560 720L700 690L820 770L1100 720L1300 780L1500 690L1540 580H1660L1700 690L1920 750V900H0Z" fill="#8a3a1c" /><path d="M330 560H420L450 660L400 760ZM1540 580H1660L1700 690L1640 800Z" fill="#5c2010" /><path d="M0 850Q500 780 960 830T1920 810V1080H0Z" fill="#c9622a" /><path d="M0 960Q600 880 1200 950T1920 920V1080H0Z" fill="#8a3214" />
        <ellipse cx={X} cy={910} rx={330} ry={56} fill="#f4ffb0" opacity={0.75 * fl} /><path d={`M${X - 90} ${400 + ty}L${X - 330} 915Q${X} 980 ${X + 330} 915L${X + 90} ${400 + ty}Z`} fill="url(#bm)" opacity={fl} />{rg(5, (i) => { const k = fr(t * 3 - i / 5), y = lp(905, 430 + ty, 1 - fr(t * 3 + i / 5)); const u = (y - 400) / 515; return <ellipse key={i} cx={X} cy={lp(905, 430, fr(t * 3 + i / 5))} rx={lp(325, 100, fr(t * 3 + i / 5))} ry={lp(50, 16, fr(t * 3 + i / 5))} fill="none" stroke="#fbffd8" strokeWidth={6} opacity={0.7 * Math.sin(Math.PI * fr(t * 3 + i / 5)) + 0 * (k + u)} />; })}
        {/* hablur */}{rg(7, (i) => { const k = fr(t + i / 7), y = lp(930, 440, k), q = lp(1, 0.28, k) * ss(0, 0.1, k) * (1 - ss(0.92, 1, k)), x = X + [-150, 90, -40, 160, -90, 30, 120][i] * lp(1, 0.35, k); return <g key={i} transform={`translate(${x} ${y}) rotate(${k * 360 * (i % 2 ? 1 : -1)}) scale(${q})`}><path d="M0 -76L46 -24L34 56L-20 74L-50 10Z" fill="#3fd0a0" /><path d="M0 -76L46 -24L2 -6Z" fill="#d8ffe8" /><path d="M0 -76L2 -6L-50 10Z" fill="#8ff0c8" /><path d="M2 -6L34 56L-20 74Z" fill="#1f8a70" /><path d="M0 -76L46 -24L34 56L-20 74L-50 10Z" fill="none" stroke="#0f3a34" strokeWidth={5} /></g>; })}
        {[[1000, 930, 1], [1590, 920, 1.3], [1080, 980, 0.7], [1700, 980, 0.9], [860, 990, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 20L-44 -50L-20 -20L0 -110L26 -30L50 -70L66 20Z" fill="#2fae88" stroke="#0f3a34" strokeWidth={5} /><path d="M0 -110L26 -30L10 20L-6 20Z" fill="#a8f7d4" opacity={0.7 + 0.3 * wave(t, 2, i * 0.2)} /><path d="M-90 24Q0 -6 96 24Z" fill="#5c2010" /></g>)}
        {/* piring */}<g transform={`translate(${X} ${330 + ty}) rotate(${a})`}><path d="M-130 -30C-126 -190 126 -190 130 -30Z" fill="url(#dm)" stroke="#2a0f08" strokeWidth={6} /><path d="M-92 -66Q-76 -130 -20 -140" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} /><circle cy={-60} r={30} fill="#f7d27a" /><g transform={`rotate(${t * 360} 0 -60)`}><path d="M-44 -60H44M0 -104V-16" stroke="#e8722a" strokeWidth={6} /></g><path d="M-400 20C-300 -40 -160 -54 0 -54S300 -40 400 20C300 76 160 92 0 92S-300 76 -400 20Z" fill="url(#sc)" stroke="#2a0f08" strokeWidth={7} /><path d="M-400 20C-240 54 240 54 400 20C300 76 160 92 0 92S-300 76 -400 20Z" fill="#5c1810" opacity={0.7} /><path d="M-300 -14Q-160 -42 0 -42" stroke="#fff3d0" strokeWidth={8} strokeLinecap="round" fill="none" />
          {rg(14, (i) => { const u = fr(i / 14 + t * 2 / 7), x = -Math.cos(Math.PI * u) * 340; const on = 0.5 + 0.5 * wave(t, 2, i / 7 * 1); return <circle key={i} cx={x} cy={24 + 24 * Math.sin(Math.PI * u)} r={4 + 12 * Math.sin(Math.PI * u)} fill={i % 2 ? '#ffe27a' : '#b8ff8a'} opacity={0.5 + 0.5 * on} />; })}<path d="M-110 84Q0 130 110 84L84 110Q0 136 -84 110Z" fill="#b8ff8a" stroke="#2a0f08" strokeWidth={6} /></g>
        <rect width={W} height={H} fill="url(#dt)" /><path d="M0 1080V1010Q160 960 330 1030T700 1080ZM1920 1080V980Q1800 950 1680 1030T1500 1080Z" fill="#3a120a" />
      </svg>
    </AbsoluteFill>
  );
};
