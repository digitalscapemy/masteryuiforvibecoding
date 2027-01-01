// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const SKY = [['#ff9a76', '#ffe0b0', '#fff2d8'], ['#2f8be0', '#a8dcfa', '#fff'], ['#0d1240', '#3c3f9a', '#fff'], ['#4b5568', '#93a0b4', '#cfd8e4'], ['#6a2f7e', '#f0788c', '#ffd08a'], ['#0f5f6e', '#67d3c0', '#eafff6']];
const r = mulberry32(31), SH = rg(15, (i) => { const a = i * TAU / 15 + r() * 0.2, R = [1, 0.8, 1.12][i % 3], n = 4 + Math.floor(r() * 2), s = [150, 105, 128][i % 3] + r() * 60, rot = r() * TAU; return {x: 960 + 700 * R * Math.cos(a), y: 540 + 380 * R * Math.sin(a), P: rg(n, (j) => { const b = rot + (j + r() * 0.5 - 0.25) * TAU / n, q = s * (0.7 + r() * 0.7); return [q * Math.cos(b), q * Math.sin(b)]; }), k: i % 6, ph: r(), ax: r() * 180, d: i % 2 ? 1 : -1}; });
/** serpihan cermin terapung memantul langit berlainan: serpihan berputar perlahan. */
export const Z0835MirrorShards: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 500, 1250]} s={[[0, '#ffffff'], [0.6, '#eef1f6'], [1, '#cdd5e2']]} />{SKY.map((s, i) => <LG key={i} id={`s${i}`} s={[[0, s[0]], [1, s[1]]]} />)}{SH.map((s, i) => <clipPath key={i} id={`c${i}`}><path d={pl(s.P)} /></clipPath>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SH.map((s, i) => { const fl = 0.72 + 0.28 * wave(t, 1, s.ph), y = s.y + 20 * wave(t, 1, s.ph + 0.3), c = SKY[s.k]; return <g key={i} transform={`translate(${s.x} ${y}) rotate(${s.ax}) scale(${fl} 1) rotate(${-s.ax + 9 * wave(t, 1, s.ph)})`}>
          <path d={pl(s.P)} fill="#5d6c88" opacity={0.2} transform="translate(22 34)" /><path d={pl(s.P)} fill="#8fa0bb" transform="translate(6 9)" /><path d={pl(s.P)} fill="#e6edf7" transform="translate(3 4)" />
          <g clipPath={`url(#c${i})`}><rect x={-280} y={-280} width={560} height={560} fill={`url(#s${s.k})`} />
            {s.k === 2 ? rg(26, (j) => <circle key={j} cx={hs(j, i) * 440 - 220} cy={hs(i, j + 40) * 440 - 220} r={1.5 + 3 * hs(j, 9)} fill="#fff" opacity={0.6 + 0.4 * wave(t, 1 + (j % 3), hs(j, 4))} />) : s.k === 0 || s.k === 4 ? <g><circle cx={30} cy={60} r={64} fill={c[2]} /><circle cx={30} cy={60} r={100} fill={c[2]} opacity={0.35} /></g> : null}
            {s.k !== 2 && rg(3, (j) => { const x = ((fr(t * 1 + j / 3 + s.ph) * 640) - 320) * s.d; return <g key={j} transform={`translate(${x} ${-80 + j * 90})`} fill={c[2]} opacity={s.k === 3 ? 0.55 : 0.85}><ellipse rx={84} ry={20} /><circle cx={-24} cy={-14} r={28} /><circle cx={20} cy={-18} r={34} /></g>; })}
            {s.k === 3 && <path d="M10-140L-26-20H8L-20 90L50-50H14L46-140Z" fill="#fff4b0" opacity={Math.max(0, pulse(t, 0.3, 0.02), pulse(t, 0.36, 0.015), pulse(t, 0.8, 0.02))} />}
            <path d={`M${-300 + 600 * fr(t + s.ph)} -300h60l-240 600h-60ZM${-200 + 600 * fr(t + s.ph)} -300h18l-240 600h-18Z`} fill="#fff" opacity={0.3 * Math.sin(Math.PI * fr(t + s.ph))} /></g>
          <path d={pl(s.P)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
