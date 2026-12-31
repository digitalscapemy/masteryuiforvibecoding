import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mainan pop-it silikon berbentuk sabit dan bintang: buih ditekan masuk dan keluar dalam gelombang. */
type D = {x: number; y: number; k: number; o: number};
const CX = 800, CY = 545, R = 430, R2 = 345, OX = 188, OY = -78, G = 98, r = 38;
const COL = ['#ff9aa8', '#ffb98a', '#ffe08a', '#a8e0a0', '#8fd3e6', '#a9b2f0', '#d3a6ea', '#f5a8d2'];
const rgb = (h: string, k: number) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(Math.min(255, v * k))).join(' ')})`; };
const inM = (x: number, y: number, p: number) => Math.hypot(x, y) < R - p && Math.hypot(x - OX, y - OY) > R2 + p;
const DOTS: D[] = (() => { const o: D[] = []; for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * G, y = j * G * 0.87; if (inM(x, y, r + 4)) o.push({x, y, k: j + 5, o: 0}); } const n = o.length; return o.map((d) => ({...d, o: (Math.atan2(d.y - 20, d.x - 120) / TAU + 1) % 1})).sort((a, b) => a.o - b.o).map((d, i) => ({...d, o: i / n})); })();
/** Garis luar sabit dengan hujung bulat. */
const MOON = (() => { const d = Math.hypot(OX, OY), a = (R * R - R2 * R2 + d * d) / (2 * d), h = Math.sqrt(R * R - a * a), ux = OX / d, uy = OY / d, p = [a * ux - h * uy, a * uy + h * ux], q = [a * ux + h * uy, a * uy - h * ux]; return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${R} ${R} 0 1 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}A${R2} ${R2} 0 1 0 ${p[0].toFixed(1)} ${p[1].toFixed(1)}Z`; })();
const STAR = (() => { const v = Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, k = i % 2 ? 112 : 206; return [Math.cos(a) * k, Math.sin(a) * k]; }); return 'M' + v.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'; })();
const SDOT: D[] = [{x: 0, y: 0, k: 2, o: 0}, ...Array.from({length: 5}, (_, i) => { const a = (i / 5) * TAU - Math.PI / 2; return {x: Math.cos(a) * 112, y: Math.sin(a) * 112, k: i + 1, o: (i + 1) / 6}; })];
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
/** Tekanan: 1 = timbul, -1 = tenggelam, dengan lantunan kecil. */
const press = (u: number) => { const f = (x: number) => sm(x / 0.028) + (x > 0.028 ? 0.16 * Math.exp(-(x - 0.028) * 70) * Math.sin((x - 0.028) * 190) : 0), v = ((u % 1) + 1) % 1; return v < 0.5 ? 1 - 2 * f(v) : -1 + 2 * f(v - 0.5); };

export const M495PopItMoon: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const bub = (d: D, c: string, z: number, i: number) => { const e = Math.max(-1.15, Math.min(1.15, z)), up = e > 0, m = Math.abs(e); return (
    <g key={i} transform={`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`}>
      <circle r={r + 5} fill={rgb(c, 0.8)} /><circle r={r + 5} cy={-1.5} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} />
      {up ? <><ellipse cx={5 * m} cy={9 * m} rx={r} ry={r} fill={rgb(c, 0.6)} opacity={0.55 * m} /><circle r={r} cy={-7 * m} fill={rgb(c, 1.02)} /><circle r={r} cy={-7 * m} fill="url(#up)" opacity={m} /><ellipse cx={-13} cy={-14 - 9 * m} rx={11} ry={6} transform={`rotate(-36 -13 ${-14 - 9 * m})`} fill="#fff" opacity={0.9 * m} /></> : <><circle r={r} fill={rgb(c, 0.9)} /><circle r={r} fill="url(#dn)" opacity={m} /><path d={`M${-r * 0.62} ${r * 0.46}A${r * 0.78} ${r * 0.78} 0 0 0 ${r * 0.62} ${r * 0.46}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 * m} /></>}
    </g>); };
  const pops = (d: D) => [0, 0.5].map((h) => (((t - d.o * 0.42 - h) % 1) + 1) % 1).filter((v) => v > 0.012 && v < 0.07);
  const body = (p: string, dots: D[], cf: (d: D) => string, id: string) => <g>
    <path d={p} fill="#5b3f78" stroke="#5b3f78" strokeWidth={58} strokeLinejoin="round" opacity={0.25} transform="translate(20 34)" /><path d={p} fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth={58} strokeLinejoin="round" style={{filter: 'brightness(.78)'}} transform="translate(3 12)" /><path d={p} fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth={56} strokeLinejoin="round" /><path d={p} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" opacity={0.5} />
    {dots.map((d, i) => bub(d, cf(d), press(t - d.o * 0.42), i))}
    {dots.map((d, i) => pops(d).map((v, j) => { const q = (v - 0.012) / 0.058; return <circle key={`${i}${j}`} cx={d.x} cy={d.y} r={r + 8 + 26 * q} fill="none" stroke="#fff" strokeWidth={7 * (1 - q)} opacity={0.8 * (1 - q)} />; }))}</g>;
  return (
    <AbsoluteFill style={{background: '#f4e6f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#f6e8f6" /><stop offset="1" stopColor="#d3bde6" /></radialGradient>
          <linearGradient id="mb" gradientUnits="userSpaceOnUse" x1="0" y1={-R} x2="0" y2={R}>{COL.map((c, i) => <stop key={i} offset={(i + 0.5) / 8} stopColor={c} />)}</linearGradient><linearGradient id="sb" gradientUnits="userSpaceOnUse" x1="0" y1="-206" x2="0" y2="190"><stop offset="0" stopColor="#ffd36e" /><stop offset="1" stopColor="#ffa07a" /></linearGradient>
          <radialGradient id="up" cx=".36" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset=".4" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#4a1f5c" stopOpacity=".34" /></radialGradient><radialGradient id="dn" cx=".56" cy=".66" r=".72"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".55" stopColor="#4a1f5c" stopOpacity=".12" /><stop offset="1" stopColor="#4a1f5c" stopOpacity=".52" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g fill="#fff" opacity={0.6}>{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i % 12) * 176 + (Math.floor(i / 12) % 2) * 88} cy={90 + Math.floor(i / 12) * 226} r={17 + 4 * wave(t, 2, i * 0.13)} />)}</g>
        <g transform={`translate(${CX} ${CY}) rotate(${-9 + 1.6 * wave(t, 1)})`}>{body(MOON, DOTS, (d) => COL[Math.min(7, Math.max(0, Math.round(((d.y + R) / (2 * R)) * 8 - 0.5)))], 'mb')}</g>
        <g transform={`translate(1075 400) rotate(${7 + 4 * wave(t, 1, 0.3)}) scale(.92)`}>{body(STAR, SDOT, () => '#ffc27a', 'sb')}</g>
      </svg>
    </AbsoluteFill>
  );
};
