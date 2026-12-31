import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Stained glass: hati ambar di atas, pundi hempedu zamrud menyempit dan hempedu mengalir melalui duktus ke duodenum. */
const r = mulberry32(88);
const NX = 15, NY = 9;
const G = Array.from({length: NY + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => [i * (W / NX) + (i && i < NX ? (r() - 0.5) * 74 : 0), j * (H / NY) + (j && j < NY ? (r() - 0.5) * 66 : 0)]));
const BC = ['#1f5f8b', '#2b7bb0', '#174a73', '#3c95c4', '#255a94', '#5bb0d0', '#1d6d84'];
const PANE = Array.from({length: NX * NY}, (_, k) => {const i = k % NX, j = Math.floor(k / NX); return {d: `M${G[j][i]}L${G[j][i + 1]}L${G[j + 1][i + 1]}L${G[j + 1][i]}Z`, x: i / NX, y: j / NY, c: BC[Math.floor(r() * BC.length)], p: r() * 0.2};});
const LEAD = '#171a22';
const LIVER = [
  ['M330 250C420 120 640 90 860 110L820 300L600 420L380 400Z', '#e07a2c'], ['M330 250L380 400L600 420L560 610C440 680 340 600 316 460C306 380 312 300 330 250Z', '#b8482a'],
  ['M860 110C1100 90 1330 120 1500 210L1290 330L1040 300L820 300Z', '#f0a03c'], ['M1500 210C1540 250 1480 330 1400 370C1360 390 1320 380 1290 330Z', '#d9622b'],
  ['M820 300L1040 300L1290 330C1310 380 1200 430 1060 470L900 520L760 480L600 420Z', '#cf5530'], ['M600 420L760 480L720 560L560 610Z', '#e88a35'],
];
const sm = (x: number) => x * x * (3 - 2 * x);
// laluan duktus: leher pundi -> bawah -> duodenum
const DUCT = (u: number): [number, number] => {
  const p = [[905, 520], [990, 500], [1030, 590], [1040, 700], [1000, 800], [930, 838]], x = Math.min(0.9999, u) * 5, i = Math.floor(x), f = x - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(5, i + 2)];
  const q = (k: number) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3); return [q(0), q(1)];
};
const DP = 'M' + Array.from({length: 41}, (_, i) => DUCT(i / 40).map((v) => v.toFixed(1)).join(' ')).join('L');

export const D216GallbladderGlass: React.FC = () => {
  const t = useT(), sq = sm(0.5 - 0.5 * Math.cos(TAU * 3 * t)), k = 1 - sq * 0.12;
  const lit = (x: number, y: number) => Math.max(0, Math.cos(TAU * (t - (x + y * 0.5) * 0.7))) ** 4;
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sun" cx="0.62" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#02060f" stopOpacity="0.55" /></radialGradient>
          <pattern id="tx" width="60" height="46" patternUnits="userSpaceOnUse"><path d="M4 10q10-8 20 0t20 0M22 34q9-7 18 0t18 0" stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.13} /></pattern>
          <linearGradient id="gb" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#8fe07a" /><stop offset="0.5" stopColor="#2fae5a" /><stop offset="1" stopColor="#0c6b45" /></linearGradient>
        </defs>
        {PANE.map((p, i) => <g key={i}><path d={p.d} fill={p.c} /><path d={p.d} fill="#e8fbff" opacity={0.1 + 0.5 * lit(p.x + p.p, p.y)} /></g>)}
        {PANE.map((p, i) => <path key={i} d={p.d} fill="none" stroke={LEAD} strokeWidth={9} strokeLinejoin="round" />)}
        {/* hati */}
        {LIVER.map(([d, c], i) => <g key={i}><path d={d} fill={c} /><path d={d} fill="#fff2c0" opacity={0.08 + 0.4 * lit(0.2 + i * 0.12, 0.2)} /><path d={d} fill="none" stroke={LEAD} strokeWidth={13} strokeLinejoin="round" /></g>)}
        {/* duodenum */}
        <path d="M1300 640C1240 560 1120 640 1100 700M1300 640" fill="none" />
        <path d="M560 720C560 640 640 640 700 690C740 730 720 800 700 850C690 930 800 960 900 940C1010 920 1130 900 1230 940" stroke={LEAD} strokeWidth={122} fill="none" strokeLinecap="round" />
        <path d="M560 720C560 640 640 640 700 690C740 730 720 800 700 850C690 930 800 960 900 940C1010 920 1130 900 1230 940" stroke="#f2b8a0" strokeWidth={98} fill="none" strokeLinecap="round" />
        <path d="M560 720C560 640 640 640 700 690C740 730 720 800 700 850C690 930 800 960 900 940C1010 920 1130 900 1230 940" stroke="#d96c62" strokeWidth={98} fill="none" strokeDasharray="54 54" strokeDashoffset={-t * 108 * 3} />
        <path d="M560 720C560 640 640 640 700 690C740 730 720 800 700 850C690 930 800 960 900 940C1010 920 1130 900 1230 940" stroke={LEAD} strokeWidth={98} fill="none" strokeDasharray="7 47" strokeDashoffset={-t * 108 * 3} />
        {/* duktus */}
        <path d={DP} stroke={LEAD} strokeWidth={60} fill="none" strokeLinecap="round" /><path d={DP} stroke="#f6d365" strokeWidth={40} fill="none" strokeLinecap="round" />
        <path d="M1120 440C1090 470 1050 500 1026 560" stroke={LEAD} strokeWidth={48} fill="none" strokeLinecap="round" /><path d="M1120 440C1090 470 1050 500 1026 560" stroke="#f6d365" strokeWidth={28} fill="none" strokeLinecap="round" />
        {/* hempedu mengalir */}
        {Array.from({length: 14}, (_, i) => {const u = (i / 14 + t * 3) % 1, [x, y] = DUCT(u), [x2, y2] = DUCT(Math.min(0.999, u + 0.02)); return <path key={i} d="M-19 0L0 -15L19 0L0 15Z" transform={`translate(${x} ${y}) rotate(${(Math.atan2(y2 - y, x2 - x) * 180) / Math.PI}) scale(${Math.min(1, u * 9, (1 - u) * 9)})`} fill={i % 2 ? '#2fae5a' : '#7fd46a'} stroke={LEAD} strokeWidth={4} />;})}
        {/* pundi */}
        <g transform={`translate(905 520) rotate(38) scale(${k} ${1 - sq * 0.05})`}>
          <path d="M0 -26C40 -26 50 20 74 70C120 150 128 250 70 300C30 330 -30 330 -70 300C-128 250 -120 150 -74 70C-50 20 -40 -26 0 -26Z" fill="url(#gb)" />
          <path d="M-74 70L10 110L74 70M10 110L-20 210L-116 190M-20 210L104 240M-20 210L10 322" stroke={LEAD} strokeWidth={10} fill="none" />
          <path d="M-74 70L10 110L-20 210L-116 190C-116 146 -100 110 -74 70Z" fill="#c9f58d" opacity={0.25 + 0.4 * lit(0.4, 0.5)} /><path d="M10 110L74 70C100 120 116 180 104 240L-20 210Z" fill="#e9ffc9" opacity={0.1 + 0.4 * lit(0.55, 0.6)} />
          <path d="M0 -26C40 -26 50 20 74 70C120 150 128 250 70 300C30 330 -30 330 -70 300C-128 250 -120 150 -74 70C-50 20 -40 -26 0 -26Z" fill="none" stroke={LEAD} strokeWidth={14} />
          {[[-30, 262], [30, 274], [2, 240]].map(([x, y], i) => <circle key={i} cx={x + wave(t, 3, i * 0.2) * 4} cy={y} r={17} fill="#ffcf5a" stroke={LEAD} strokeWidth={6} />)}
        </g>
        <rect width={W} height={H} fill="url(#tx)" /><rect width={W} height={H} fill="url(#sun)" />
        <rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={LEAD} strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
