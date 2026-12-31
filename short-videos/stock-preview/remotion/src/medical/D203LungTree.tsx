import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: dahan pokok membentuk bronkus, daun membentuk dua paru-paru. Denyut nafas merebak dari batang. */
const R = mulberry32(31);
const OUT: [number, number][] = [[-60, -330], [-150, -345], [-245, -250], [-310, -90], [-345, 70], [-340, 190], [-270, 215], [-170, 165], [-85, 120], [-60, 0], [-70, -160]];
const inside = (x: number, y: number) => {
  let c = false;
  for (let i = 0, j = OUT.length - 1; i < OUT.length; j = i++) {
    const [a, b] = OUT[i], [d, e] = OUT[j];
    if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c;
  }
  return c;
};
const COL = ['#2f7d5b', '#3f9a6b', '#5db57c', '#86cb8d', '#1f6650', '#b5dc98'];
const LEAF = (() => {
  const a: {x: number; y: number; s: number; r: number; c: string; d: number}[] = [];
  for (let n = 0; n < 9000 && a.length < 290; n++) {
    const x = -350 + R() * 300, y = -350 + R() * 570;
    if (!inside(x, y) || a.some((q) => Math.hypot(q.x - x, q.y - y) < 17)) continue;
    a.push({x, y, s: 0.85 + R() * 0.55, r: (Math.atan2(y + 120, x + 40) * 180) / Math.PI + (R() - 0.5) * 70, c: COL[Math.floor(R() * COL.length)], d: Math.hypot(x + 40, y + 120)});
  }
  return a;
})();
const TREE = 'M-34 640C-26 420 -20 250 -24 60C-30 -40 -70 -90 -120 -130L-108 -146C-64 -120 -34 -96 -14 -60L-10 -230L10 -230L14 -60C34 -96 64 -120 108 -146L120 -130C70 -90 30 -40 24 60C20 250 26 420 34 640C70 660 110 668 150 676H-150C-110 668 -70 660 -34 640Z';
const TW = ['M-112 -138C-170 -170 -200 -210 -220 -260', 'M-112 -138C-180 -130 -240 -80 -290 40', 'M-112 -138C-140 -60 -170 30 -230 130', 'M-112 -138C-110 -190 -110 -240 -112 -290', 'M-180 -128C-220 -150 -250 -160 -262 -190', 'M-160 -20C-120 20 -108 60 -104 100', 'M-228 -78C-240 -20 -290 60 -310 150'];
const HILL = ['M0 770C240 690 520 700 820 760C1120 815 1500 700 1920 760V1080H0Z', 'M0 850C300 790 600 880 960 850C1300 822 1600 800 1920 870V1080H0Z', 'M0 950C260 900 560 930 900 960C1300 990 1640 900 1920 950V1080H0Z'];
const HC = ['#bfe0c4', '#8cc7a0', '#4f9c78'];
const FALL = Array.from({length: 16}, () => ({x: 500 + R() * 920, p: R(), s: 0.8 + R() * 0.6, c: COL[Math.floor(R() * COL.length)], k: 1 + Math.floor(R() * 2)}));
const LF = 'M0 0C10 -13 30 -15 42 0C30 15 10 13 0 0Z';

export const D203LungTree: React.FC = () => {
  const t = useT();
  const half = (sx: number) => (
    <g transform={`scale(${sx} 1)`}>
      {TW.map((d, i) => <path key={i} d={d} stroke="#6b4630" strokeWidth={i < 4 ? 15 : 9} fill="none" strokeLinecap="round" />)}
      {[1, 0].map((sh) => LEAF.map((l, i) => {
        const e = 0.5 - 0.5 * Math.cos(TAU * (3 * t - l.d / 900)), k = 1 + e * 0.1;
        return (
          <g key={`${sh}${i}`} transform={`translate(${l.x * k + (sh ? 5 * sx : 0)} ${(l.y + 120) * k - 120 + (sh ? 8 : 0)}) rotate(${l.r + wave(t, 2, l.d / 500) * 7}) scale(${l.s * (0.8 + e * 0.42)})`}>
            <path d={LF} fill={sh ? '#173f35' : l.c} opacity={sh ? 0.28 : 1} />
            {!sh && <path d="M3 0H37" stroke="#fff" strokeWidth={1.6} opacity={0.35} />}
          </g>
        );
      }))}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#fbf1dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6e6" /><stop offset="1" stopColor="#f6e2bd" /></linearGradient>
          <pattern id="gr" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M1 2h1.5M6 6h1.4M4 8h1" stroke="#7a5b33" strokeWidth={1} opacity={0.16} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[430, 340, 250].map((r, i) => <g key={r}><circle cx={960 + 6} cy={430 + 10} r={r + wave(t, 2, -i * 0.12) * 12} fill="#8a6a3c" opacity={0.12} /><circle cx={960} cy={430} r={r + wave(t, 2, -i * 0.12) * 12} fill={['#fbe7b8', '#fddc97', '#fff0c9'][i]} /></g>)}
        {[[230, 210, 1, 0.1], [1650, 170, 1.2, 0.6], [1480, 330, 0.7, 0.3]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 34} ${y}) scale(${s})`}>{['#b79b6a', '#ffffff'].map((c, k) => <path key={c} transform={k ? '' : 'translate(5 9)'} opacity={k ? 1 : 0.25} d="M-130 30C-150 -4 -104 -26 -80 -14C-66 -54 -4 -56 10 -20C40 -44 92 -24 88 6C118 4 130 30 112 30Z" fill={c} />)}</g>)}
        {HILL.map((d, i) => <g key={i}><path d={d} fill="#1d4a3c" opacity={0.22} transform="translate(0 -9)" /><path d={d} fill={HC[i]} />{i === 1 && <g transform="translate(960 376) scale(0.835)"><path d={TREE} fill="#173f35" opacity={0.28} transform="translate(9 10)" /><path d={TREE} fill="#7a5237" /><path d="M-10 620C-6 420 -4 200 -8 40M10 600C8 420 8 260 8 120" stroke="#a87a54" strokeWidth={4} fill="none" />{Array.from({length: 8}, (_, k) => <path key={k} d={`M-14 ${-222 + k * 21}Q0 ${-214 + k * 21} 14 ${-222 + k * 21}`} stroke="#c79a70" strokeWidth={7} fill="none" strokeLinecap="round" />)}{half(1)}{half(-1)}</g>}</g>)}
        {FALL.map((f, i) => {
          const u = (t * f.k + f.p) % 1;
          return <g key={i} transform={`translate(${f.x + wave(t, 2, f.p) * 46} ${420 + u * 560}) rotate(${u * 360 + wave(t, 3, f.p) * 30}) scale(${f.s * Math.min(1, Math.sin(u * Math.PI) * 4)})`}><path d={LF} fill="#173f35" opacity={0.25} transform="translate(4 7)" /><path d={LF} fill={f.c} /></g>;
        })}
        {Array.from({length: 34}, (_, i) => {const x = 20 + i * 57, y = 1010 + ((i * 37) % 40); return <path key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.07) * 6})`} d="M0 40C-6 10 -20 -10 -30 -26C-10 -18 0 0 3 14C8 -10 14 -34 26 -50C24 -20 16 10 10 40Z" fill={i % 2 ? '#2f7d5b' : '#3c8f68'} />;})}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
