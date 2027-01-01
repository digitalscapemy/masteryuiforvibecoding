import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);

export const X0537RollingGlobes: React.FC = () => {
  const t = useT(), R = 58, P: number[][] = [[-160, 372], [1500, 520], [1640, 560], [1660, 640], [1560, 690], [360, 790], [250, 830], [240, 900], [340, 944], [2100, 1040]], S = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), TL = S.reduce((a, b) => a + b, 0), at = (u: number) => { let d = mod(u) * TL, i = 0; while (i < S.length - 1 && d > S[i]) d -= S[i++]; const k = d / S[i]; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; }, cum = (u: number) => { let d = mod(u) * TL, i = 0, x = 0; while (i < S.length - 1 && d > S[i]) { x += P[i + 1][0] - P[i][0]; d -= S[i++]; } return x + (P[i + 1][0] - P[i][0]) * (d / S[i]); }, N = 11, C = ['#d8362c', '#f2a03c', '#b8243c', '#f5f0e4', '#2f7f78'];
  return (
    <Svg bg="#ffd2b0">
      <circle cx={1480} cy={230} r={130} fill="#ffb98c" /><path d="M0 560C300 440 560 520 800 600C1100 700 1500 560 1920 640V1080H0Z" fill="#ffc29a" /><path d="M0 820C400 720 900 800 1300 860C1600 900 1800 840 1920 820V1080H0Z" fill="#f9ac82" />
      {[[240, 180, 0], [820, 130, 0.5]].map(([x, y, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 34)} ${y})`} fill="#fff3e4"><rect x={-110} y={-18} width={220} height={36} rx={18} /><rect x={-60} y={-50} width={130} height={40} rx={20} /></g>)}
      {[[150, 440], [620, 480], [1100, 520], [460, 850], [900, 810], [1340, 780]].map(([x, y], i) => <rect key={i} x={x} y={y} width={26} height={1100 - y} fill={i < 3 ? '#e08a5c' : '#d9774c'} />)}
      <path d="M-20 430L1500 578L1496 622L-20 474Z" fill="#9c2a34" /><path d="M-20 430L1500 578L1498 592L-20 444Z" fill="#e0564c" /><path d="M1500 578C1600 570 1716 590 1722 644C1726 716 1640 744 1560 750L1564 790C1690 786 1776 730 1766 636C1756 540 1610 524 1500 534Z" fill="#9c2a34" opacity={0} />
      <path d="M1560 752L360 852L364 896L1566 796Z" fill="#9c2a34" /><path d="M1560 752L360 852L361 866L1561 766Z" fill="#e0564c" /><path d="M330 1006L1960 1098V1120H330Z" fill="#9c2a34" /><path d="M330 1006L1960 1098V1112L330 1020Z" fill="#e0564c" />
      <path d="M1726 470C1790 560 1780 700 1690 780" stroke="#2f7f78" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M172 740C110 820 120 930 214 1000" stroke="#2f7f78" strokeWidth={26} fill="none" strokeLinecap="round" /><circle cx={1726} cy={470} r={20} fill="#f2a03c" /><circle cx={172} cy={740} r={20} fill="#f2a03c" />
      {ar(N, (i) => { const u = i / N + (t * 5) / N * 1, [x, y] = at(u), a = (cum(u) / R) * 57.3, c = C[(i * 1) % 5 === 4 ? 4 : i % 5], tot = 0; return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><g transform={`rotate(${f1(a + tot)})`}><circle r={R} fill={lc(i, t)} /><path d={`M0 ${-R}C${-R * 0.72} ${-R * 0.5} ${-R * 0.72} ${R * 0.5} 0 ${R}C${R * 0.72} ${R * 0.5} ${R * 0.72} ${-R * 0.5} 0 ${-R}`} stroke="#fff3e4" strokeWidth={5} fill="none" opacity={0.75} /><path d={`M0 ${-R}V${R}`} stroke="#fff3e4" strokeWidth={5} opacity={0.75} /><rect x={-20} y={-R - 7} width={40} height={15} rx={4} fill="#f2c04c" /><rect x={-20} y={R - 8} width={40} height={15} rx={4} fill="#f2c04c" />{c ? null : null}</g><path d={`M${-R * 0.55} ${-R * 0.5}A${R * 0.75} ${R * 0.75} 0 0 1 ${R * 0.05} ${-R * 0.76}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} /></g>; })}
    </Svg>
  );
};
const lc = (i: number, t: number) => (t < 2 ? ['#d8362c', '#d8362c', '#d8362c'][i % 3] : '#d8362c');
