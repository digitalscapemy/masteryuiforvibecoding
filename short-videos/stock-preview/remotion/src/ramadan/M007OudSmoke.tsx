import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Asap gaharu sebagai reben garis halus yang menggulung menjadi sulur arabesque. */
type V = [number, number];
const BX = 640, BY = 640;
// tulang: batang utama beralun + sulur pilin
const stem = (u: number, t: number): V => [BX + 40 * Math.sin(u * 5.2 - TAU * t) * u + 330 * Math.sin(u * 3.0) * u, BY - u * 700];
const curl = (x0: number, y0: number, dir: number, a0: number, R: number, turns: number) => (u: number, t: number): V => {
  // pilin: mula di tepi luar, menggulung ke pusat
  const r = R * Math.pow(1 - u * 0.93, 1.25), a = a0 + dir * u * turns * TAU + 0.12 * Math.sin(TAU * t + u * 4) * u;
  const cx = x0 - Math.cos(a0) * R, cy = y0 - Math.sin(a0) * R;
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
};
const ribbon = (f: (u: number, t: number) => V, t: number, n: number, w: (u: number) => number, tw: number, ph: number, lines: number) => {
  const out: string[] = Array(lines).fill(''), N = n;
  for (let i = 0; i <= N; i++) {
    const u = i / N, p = f(u, t), q = f(Math.min(1, u + 0.004), t), o = f(Math.max(0, u - 0.004), t), dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
    for (let j = 0; j < lines; j++) { const v = (j / (lines - 1)) * 2 - 1, k = w(u) * Math.sin(u * tw - TAU * t * 2 + ph + v * 1.25); out[j] += `${i ? 'L' : 'M'}${(p[0] - (dy / l) * k).toFixed(1)} ${(p[1] + (dx / l) * k).toFixed(1)}`; }
  }
  return out;
};
const bell = (a: number, m: number) => (u: number) => m * Math.pow(Math.sin(Math.PI * Math.min(1, u * (1 - a) + a * u * u + 0.02)), 0.8) + 2;
const CURLS: [number, number, number, number, number, number][] = [
  [0.30, 1, 1, 0.1, 150, 1.6], [0.42, -1, -1, Math.PI + 0.2, 175, 1.7], [0.60, 1, 1, -0.2, 190, 1.75], [0.72, -1, -1, Math.PI - 0.2, 150, 1.6], [0.86, 1, 1, -0.5, 130, 1.5],
];
const EMB = (() => { const r = mulberry32(4); return Array.from({length: 40}, () => ({p: r(), k: 1 + Math.floor(r() * 2), x: r() - 0.5, s: 1.5 + r() * 3})); })();

export const M007OudSmoke: React.FC = () => {
  const t = useT();
  const main = ribbon(stem, t, 120, bell(0.2, 46), 11, 0, 15);
  return (
    <AbsoluteFill style={{background: '#063229'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.45" r="0.85"><stop offset="0" stopColor="#17715b" /><stop offset="0.5" stopColor="#0a4538" /><stop offset="1" stopColor="#031c18" /></radialGradient>
          <linearGradient id="sm" gradientUnits="userSpaceOnUse" x1="0" y1={BY} x2="0" y2="0"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.15" /><stop offset="0.14" stopColor="#ffe9bb" /><stop offset="0.7" stopColor="#d8f2dc" /><stop offset="1" stopColor="#bfe9d8" stopOpacity="0" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d4312" /><stop offset="0.32" stopColor="#ffe6a3" /><stop offset="0.62" stopColor="#c8892f" /><stop offset="1" stopColor="#4d2c0a" /></linearGradient>
          <radialGradient id="hot"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.3" stopColor="#ff9a3c" stopOpacity="0.8" /><stop offset="1" stopColor="#ff5a1c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* corak dinding bintang samar */}
        <g stroke="#8fe0c2" strokeWidth={1.6} fill="none" opacity={0.07}>{Array.from({length: 66}, (_, i) => { const x = (i % 11) * 190, y = Math.floor(i / 11) * 190; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-52} y={-52} width={104} height={104} /><rect x={-52} y={-52} width={104} height={104} transform="rotate(45)" /><path d="M74 0H116M0 74V116" /></g>; })}</g>
        <path d="M0 960H1920V1080H0Z" fill="#021512" /><path d="M0 960H1920" stroke="#d9a24a" strokeWidth={2.5} opacity={0.5} />
        <ellipse cx={BX} cy={968} rx={330} ry={26} fill="#000" opacity={0.5} />
        <circle cx={BX} cy={620} r={250 + 20 * wave(t, 3)} fill="url(#hot)" opacity={0.42} />
        {/* asap */}
        <g fill="none" stroke="url(#sm)" strokeWidth={2.3}>
          {CURLS.map(([u, , d, a0, R, tn], i) => { const p = stem(u, t), f = curl(p[0], p[1], d, a0 + (d > 0 ? Math.PI : -Math.PI), R, tn); return <g key={i}>{ribbon(f, t, 110, (v) => 2 + 20 * Math.sin(Math.PI * Math.min(1, v * 1.02)) ** 0.7 * (1 - v * 0.45), 8, i * 1.3, 9).map((q, j) => <path key={j} d={q} opacity={0.34 + 0.5 * Math.abs(j / 4 - 1)} />)}</g>; })}
          {main.map((q, j) => <path key={j} d={q} opacity={0.3 + 0.6 * Math.abs(j / 7 - 1)} />)}
        </g>
        {/* mabkhara */}
        <g transform={`translate(${BX} 0)`}>
          <path d="M-150 962L-128 930H128L150 962Z" fill="url(#gd)" /><path d="M-128 930L-52 846H52L128 930Z" fill="url(#gd)" /><path d="M-96 930L-36 856M-50 930L-18 852M0 930V850M50 930L18 852M96 930L36 856" stroke="#4d2c0a" strokeWidth={4} opacity={0.6} />
          <path d="M-58 846H58V826H-58Z" fill="#ffe6a3" />
          <path d="M-60 826C-150 800 -186 740 -190 680H190C186 740 150 800 60 826Z" fill="url(#gd)" />
          {[-140, -84, -28, 28, 84, 140].map((x, i) => <path key={i} d={`M${x} 700C${x - 22} 716 ${x - 20} 742 ${x * 0.88} ${778 - Math.abs(x) * 0.12}C${x + 20} 742 ${x + 22} 716 ${x} 700Z`} fill="#0a4538" stroke="#ffe6a3" strokeWidth={3} />)}
          <path d="M-190 680C-190 640 -170 616 -196 574L-150 606C-120 590 -110 588 -96 566C-80 592 -50 596 0 598C50 596 80 592 96 566C110 588 120 590 150 606L196 574C170 616 190 640 190 680Z" fill="url(#gd)" />
          <path d="M-190 680H190V664H-190Z" fill="#fff0c0" opacity={0.7} />
          {[-120, -60, 0, 60, 120].map((x, i) => <circle key={x} cx={x} cy={638} r={13} fill={i % 2 ? '#c03a2a' : '#1fa07c'} stroke="#ffe6a3" strokeWidth={4} />)}
          <ellipse cy={600} rx={120} ry={16} fill="#2a0e04" />{[-70, -30, 14, 58].map((x, i) => <path key={x} d={`M${x - 26} 606l12 -22l30 -4l14 20l-14 12h-32Z`} fill={['#ff7a2c', '#c93a14', '#ff9d42', '#d9481a'][i]} opacity={0.75 + 0.25 * wave(t, 3 + i, i * 0.2)} />)}
        </g>
        {EMB.map((e, i) => { const u = (t * e.k + e.p) % 1; return <circle key={i} cx={BX + e.x * 180 + 40 * Math.sin(TAU * (u + e.p))} cy={596 - u * 330} r={e.s * Math.sin(Math.PI * u)} fill="#ffc36b" />; })}
      </svg>
    </AbsoluteFill>
  );
};
