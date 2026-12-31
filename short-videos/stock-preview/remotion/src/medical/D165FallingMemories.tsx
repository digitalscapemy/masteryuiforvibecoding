import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: pokok di padang dengan mahkota bentuk profil otak, daun kenangan luruh dibawa angin dan tumbuh semula. */
const R = mulberry32(165), CX = 1290, CY = 380;
const inB = (x: number, y: number) => { const e = (x / 440) ** 2 + ((y + 18) / 262) ** 2 < 1, c = ((x - 270) / 160) ** 2 + ((y - 190) / 92) ** 2 < 1, cut = x < -210 && y > 120; return (e && !cut) || c; };
const LV: {x: number; y: number; s: number; r: number; c: number; p: number; g: number}[] = []; while (LV.length < 330) { const x = R() * 920 - 470, y = R() * 600 - 290; if (inB(x, y)) LV.push({x, y, s: 0.8 + R() * 0.8, r: R() * 360, c: R(), p: R(), g: Math.abs(Math.sin(x / 62 + 1.7 * Math.sin(y / 48)))}); } LV.sort((a, b) => b.g - a.g);
const WSH = Array.from({length: 15}, (_, i) => ({x: R() * W, y: 160 + R() * 640, r: 200 + R() * 300, c: i % 3}));
const FL = Array.from({length: 46}, (_, i) => { let x = 0, y = 0; do { x = R() * 900 - 460; y = R() * 560 - 280; } while (!inB(x, y)); return {x, y, o: i / 46, s: 0.9 + R() * 0.7, r: R() * 360, c: R(), w: R()}; });
const pal = (k: number) => ['#d8662f', '#e88a3a', '#f1ac4a', '#c44a35', '#b9563c', '#e2773e'][Math.floor(k * 5.99)], LEAF = 'M0 -17C11 -10 13 4 0 17C-13 4 -11 -10 0 -17Z';
export const D165FallingMemories: React.FC = () => {
  const t = useT(), gust = wave(t, 1) * 0.5 + 0.5;
  return (
    <AbsoluteFill style={{background: '#f8f3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {['#f3cfa6', '#cfd8dc', '#f0dcc0'].map((c, i) => <radialGradient key={i} id={`w${i}`}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.82" stopColor={c} stopOpacity="0.3" /><stop offset="0.96" stopColor={c} stopOpacity="0.42" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b98a" /><stop offset="0.4" stopColor="#d8c79c" stopOpacity="0.8" /><stop offset="1" stopColor="#efe4c8" stopOpacity="0.3" /></linearGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb0b8" stopOpacity="0.65" /><stop offset="1" stopColor="#dfe3e0" stopOpacity="0.1" /></linearGradient>
          <linearGradient id="tk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a5a4c" /><stop offset="0.45" stopColor="#a07c66" /><stop offset="1" stopColor="#4e372f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#f8f3ea" />
        {WSH.map((w, i) => <ellipse key={i} cx={w.x + 14 * wave(t, 1, i / 15)} cy={w.y} rx={w.r} ry={w.r * 0.62} fill={`url(#w${w.c})`} />)}
        <path d="M-20 800C200 720 380 760 560 730C800 690 960 760 1180 740C1440 716 1700 690 1940 750V900H-20Z" fill="url(#h1)" /><path d="M-20 850C360 800 700 850 1060 838C1400 826 1700 812 1940 850V1100H-20Z" fill="url(#gd)" />
        <ellipse cx={1290} cy={905} rx={410} ry={44} fill="#8a6a44" opacity={0.25} />
        {/* batang */}
        <g transform={`rotate(${wave(t, 1) * 0.5} 1290 900)`}><path d="M1226 910C1258 850 1262 760 1250 690C1200 640 1120 600 1060 520L1084 506C1140 566 1200 596 1246 622C1240 540 1210 470 1170 400L1196 392C1240 460 1266 530 1276 600C1296 520 1320 450 1380 380L1404 392C1360 470 1330 550 1318 640C1370 610 1440 590 1520 540L1536 560C1470 620 1390 650 1326 694C1318 770 1330 850 1366 910C1320 900 1270 900 1226 910Z" fill="url(#tk)" /><path d="M1284 890C1292 820 1288 740 1290 680M1268 700C1230 660 1160 620 1110 560" stroke="#3f2b25" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />
          {LV.map((l, i) => { const d = l.g < 0.4 ? 0.55 : 1; return <path key={i} d={LEAF} transform={`translate(${CX + l.x + 7 * wave(t, 2, l.p) * (0.5 + gust)} ${CY + l.y + 4 * wave(t, 2, l.p + 0.25)}) rotate(${l.r + 14 * wave(t, 2, l.p)}) scale(${l.s * 1.35})`} fill={l.g < 0.34 ? '#8c3d2c' : pal(l.c)} opacity={0.62 + 0.3 * d - 0.2 * l.c} />; })}</g>
        {/* daun luruh ke kiri, warnanya pudar jadi kelabu */}
        {FL.map((f, i) => { const u = (f.o + t) % 1, gr = Math.min(1, u / 0.16), v = Math.max(0, (u - 0.2) / 0.8), x = CX + f.x - v * (620 + 520 * f.w) - 60 * Math.sin(v * 9 + f.w * 6) * v, y = CY + f.y + (890 + f.w * 90 - CY - f.y) * v ** 1.25 + 26 * Math.sin(v * 14 + f.w * 9) * v, o = v > 0.86 ? (1 - v) / 0.14 : 1; return <g key={i} transform={`translate(${x} ${y}) rotate(${f.r + v * 620 * (i % 2 ? 1 : -1)}) scale(${f.s * 1.35 * gr} ${f.s * 1.35 * gr * (0.45 + 0.55 * Math.abs(Math.cos(v * 12 + f.w * 5)))})`} opacity={o}><path d={LEAF} fill={pal(f.c)} opacity={0.9 * (1 - v * 0.85)} /><path d={LEAF} fill="#8d979c" opacity={0.75 * v} /><path d="M0 -14V22" stroke="#6b4a3a" strokeWidth={1.8} opacity={0.6} /></g>; })}
        {/* rumput dan percik cat */}
        {Array.from({length: 60}, (_, i) => { const x = (i * 331) % W, y = 880 + ((i * 97) % 170); return <path key={i} d={`M${x} ${y}q${4 + 7 * gust} -22 ${10 + 12 * gust} -34M${x + 7} ${y}q${2 + 6 * gust} -16 ${14 + 10 * gust} -22`} stroke={i % 3 ? '#a8935c' : '#7f8a68'} strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />; })}
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 457) % W} cy={(i * 283) % H} r={2 + ((i * 7) % 9)} fill={i % 2 ? '#d8662f' : '#8fa3ad'} opacity={0.13} />)}
      </svg>
    </AbsoluteFill>
  );
};
