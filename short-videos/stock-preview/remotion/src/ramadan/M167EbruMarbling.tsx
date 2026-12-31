import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ebru: titisan cat terapung ditarik sikat bergigi turun lalu ditarik balik; titik kontur dianjak secara analitik. */
const GAP = 150, INKS = ['#0f7f8c', '#e8674a', '#12486b', '#f2b24c', '#f7ecd6', '#8fd0c4', '#b5384a'];
const DROPS = (() => {
  const r = mulberry32(27), o: {x: number; y: number; r: number; c: string[]; w: number; k: number}[] = [];
  for (let i = 0; i < 150; i++) {
    const x = 560 + Math.pow(r(), 0.7) * 1420, y = -120 + r() * 1320, big = i < 60, R = big ? 90 + r() * 90 : 26 + r() * 54, a = Math.floor(r() * 7);
    o.push({x, y, r: R, c: [INKS[a], INKS[(a + 1 + Math.floor(r() * 3)) % 7], INKS[(a + 4) % 7], INKS[(a + 2) % 7]], w: r(), k: i});
  }
  for (let i = 0; i < 26; i++) o.push({x: 40 + r() * 560, y: r() * H, r: 5 + r() * 16, c: [INKS[i % 7], INKS[(i + 3) % 7], INKS[(i + 5) % 7], INKS[i % 7]], w: r(), k: 200 + i});
  return o;
})();
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };

export const M167EbruMarbling: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.36) % 1;
  const cy = -260 + 1640 * sm(0.5 - 0.5 * Math.cos(TAU * t)), sx = 42 * Math.sin(TAU * t * 2);
  const warp = (x: number, y: number) => {
    const X = x + Math.sin(y / 170 + TAU * t0) * 9, Y = y + Math.sin(x / 210 + TAU * t0 + 1) * 7;
    const off = 560, u = (((X - off) % GAP) + GAP) % GAP, d = Math.min(u, GAP - u), reach = sm((X - 470) / 130), pull = sm((cy - Y + 60) / 420) * reach;
    const u2 = (((X - off - GAP / 2) % GAP) + GAP) % GAP, d2 = Math.min(u2, GAP - u2);
    return [X + pull * Math.sin(Y / 58) * 12, Y + pull * (230 * Math.exp(-d / 26) - 120 * Math.exp(-d2 / 34))];
  };
  const ring = (x: number, y: number, r: number, k: number) => { const n = r > 60 ? 96 : r > 20 ? 48 : 18; let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = r * (1 + 0.06 * Math.sin(a * 3 + k) + 0.035 * Math.sin(a * 5 + k * 2.3)), p = warp(x + Math.cos(a) * q, y + Math.sin(a) * q); d += `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } return d + 'Z'; };
  return (
    <AbsoluteFill style={{background: '#efe3cb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf5e6" /><stop offset="1" stopColor="#e3d2b0" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.2" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0a66a" /><stop offset="0.5" stopColor="#a96a38" /><stop offset="1" stopColor="#6a3a1b" /></linearGradient>
          <linearGradient id="pin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#5c6870" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wt)" />
        {DROPS.map((d) => { const rs = d.r > 60 ? [1, 0.76, 0.5, 0.24] : d.r > 24 ? [1, 0.62, 0.28] : [1]; return <g key={d.k}>{rs.map((q, i) => <path key={i} d={ring(d.x, d.y, d.r * q, d.k)} fill={d.c[i]} stroke={i ? 'none' : '#fff8e8'} strokeWidth={2} strokeOpacity={0.7} />)}</g>; })}
        <g opacity={0.9}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + i * 620 + wave(t0, 1, i / 4) * 60} -40C${-60 + i * 620} 300 ${-320 + i * 620} 700 ${-120 + i * 620} 1120H${40 + i * 620}C${-150 + i * 620} 700 ${120 + i * 620} 300 ${-40 + i * 620 + wave(t0, 1, i / 4) * 60} -40Z`} fill="url(#gl)" />)}</g>
        {/* sikat ebru */}
        <g transform={`translate(${sx * 0} ${cy})`}>
          <rect x={516} y={-66} width={1500} height={52} rx={12} fill="#1b1208" opacity={0.28} transform="translate(-16 44)" />
          {Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${560 + i * GAP} 0)`}><ellipse cx={0} cy={42} rx={20} ry={7} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} /><path d="M-5 -20L-1.5 44H1.5L5 -20Z" fill="url(#pin)" /></g>)}
          <rect x={500} y={-74} width={1500} height={56} rx={12} fill="url(#wd)" /><path d="M514 -64H1990" stroke="#ffe0b0" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={560 + i * GAP} cy={-44} r={8} fill="#d8b04e" stroke="#6a3a1b" strokeWidth={2} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
