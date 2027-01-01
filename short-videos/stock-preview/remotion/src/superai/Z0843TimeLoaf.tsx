// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const BR = 'M-128 150Q-150 150-148 120V-40Q-176-64-170-104Q-160-160-84-166Q0-184 84-166Q160-160 170-104Q176-64 148-40V120Q150 150 128 150Z', N = 7;
const SK = [['#33356e', '#f29a8a'], ['#f7a27c', '#ffe1a8'], ['#5fb3ec', '#d5f0ff'], ['#2f93e6', '#a8dcfb'], ['#6aa9dc', '#ffdca0'], ['#7d3a7e', '#ff8a5c'], ['#0c1140', '#38408e']];
/** roti yang setiap kepingnya waktu hari berlainan: keping terpisah dan rapat. */
export const Z0843TimeLoaf: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), e = ss(0.05, 0.95, o), gp = lp(50, 166, e);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f6e4d3'], [1, '#e7c3a6']]} /><LG id="cr" h s={[[0, '#c67a35'], [1, '#8d4a1a']]} /><LG id="bd" s={[[0, '#c68a55'], [1, '#9a6234']]} />{SK.map((s, i) => <LG key={i} id={`s${i}`} s={[[0, s[0]], [0.85, s[1]]]} />)}<clipPath id="b"><path d={BR} transform="scale(0.86)" /></clipPath><filter id="bl" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={11} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={800} width={W} height={280} fill="#d9a583" />{rg(5, (i) => <path key={i} d={`M0 ${828 + i * 60}H${W}`} stroke="#c48c69" strokeWidth={5} opacity={0.5} />)}
        <path d="M150 826H1700L1830 950H70Z" fill="url(#bd)" /><path d="M70 950H1830v34q0 14-14 14H84q-14 0-14-14Z" fill="#7d4b26" />{rg(5, (i) => <path key={i} d={`M${140 - i * 10} ${846 + i * 20}q500 ${i % 2 ? 9 : -9} 860 0t${700 + i * 14} 0`} stroke="#8d5a30" strokeWidth={3} fill="none" opacity={0.5} />)}<circle cx={1700} cy={905} r={24} fill="#7d4b26" />
        <ellipse cx={lp(700, 930, e)} cy={900} rx={lp(430, 800, e)} ry={34} fill="#4b2a12" opacity={0.4} filter="url(#bl)" />
        {rg(N, (i) => { const x = 330 + i * gp + (1 - e) * 200, y = 690 - 10 * Math.sin(Math.PI * cl(e * 1.4 - i * 0.05)) * Math.abs(wave(t, 2, i * 0.1)) * 0, S = `matrix(0.66 0.13 0 1.18 ${x} ${y})`, T = lp(44, 50, e); return <g key={i}>
          {rg(7, (q) => <path key={q} d={BR} fill={q < 6 ? 'url(#cr)' : '#e9b877'} transform={`matrix(0.66 0.13 0 1.18 ${x - T + q * T / 6} ${y + 4 - q * 0.7})`} />)}
          <g transform={S}><path d={BR} fill="#e8b56f" /><path d={BR} fill="#fbe6bf" transform="scale(0.93)" /><g clipPath="url(#b)"><rect x={-170} y={-190} width={340} height={350} fill={`url(#s${i})`} />
            {i === 6 ? <g>{rg(20, (k) => <circle key={k} cx={hs(k, 2) * 280 - 140} cy={hs(k, 6) * 230 - 150} r={2 + 3 * hs(k, 3)} fill="#fff" opacity={0.6 + 0.4 * wave(t, 2, hs(k, 8))} />)}<circle cx={30} cy={-50} r={44} fill="#fff3c9" /><circle cx={50} cy={-62} r={38} fill="#1d2460" /></g> : <circle cx={[-60, -50, -20, 10, 50, 40][i]} cy={[90, 30, -60, -80, -20, 60][i]} r={[36, 46, 38, 36, 42, 50][i]} fill={i === 5 ? '#ffd15e' : '#fff6c6'} opacity={i === 0 ? 0.9 : 1} />}
            {i > 0 && i < 5 && rg(2, (k) => <g key={k} transform={`translate(${-60 + k * 110 + 26 * wave(t, 1, i * 0.2 + k * 0.4)} ${-90 + k * 76})`} fill="#fff" opacity={0.95}><ellipse rx={48} ry={14} /><circle cx={-14} cy={-10} r={18} /><circle cx={12} cy={-13} r={22} /></g>)}
            <path d="M-170 90Q-90 40-10 84T170 70V170H-170Z" fill={['#5c4a86', '#a66b6f', '#57a86b', '#45a05f', '#7f9a58', '#5a2c60', '#1c2760'][i]} /><path d="M-170 122Q-40 90 60 124T170 116V170H-170Z" fill={['#3d3366', '#7e4a58', '#378a53', '#2c834b', '#5c7a42', '#3c1c48', '#121a47'][i]} /></g><path d={BR} fill="none" stroke="#b9742f" strokeWidth={9} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
