// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Dm = ({x, y, w, h, c, d}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h} width={w} height={h} fill={c} /><rect x={w * 0.2} y={-h} width={w * 0.3} height={h} fill={d} /><path d={`M${-w * 0.46} ${-h}C${-w * 0.7} ${-h - w * 0.5} ${-w * 0.1} ${-h - w * 0.62} 0 ${-h - w * 0.95}C${w * 0.1} ${-h - w * 0.62} ${w * 0.7} ${-h - w * 0.5} ${w * 0.46} ${-h}Z`} fill={d} /><path d={`M${-w * 0.36} ${-h - 4}C${-w * 0.5} ${-h - w * 0.44} ${-w * 0.1} ${-h - w * 0.52} ${-w * 0.03} ${-h - w * 0.74}`} stroke="#f2c968" strokeWidth={4} fill="none" /><rect x={-w * 0.52} y={-h - 5} width={w * 1.04} height={11} fill="#f2c968" />{rg(Math.max(1, Math.floor(w / 46)), (i) => { const n = Math.max(1, Math.floor(w / 46)), px = (i + 0.5) * w / n - w / 2; return <path key={i} d={`M${px - 10} ${-h * 0.35}v${-h * 0.24}q0 -12 10 -20q10 8 10 20v${h * 0.24}Z`} fill={i % 2 ? '#ffd98a' : '#1d2352'} />; })}</g>;
const CT = [[90, 130, 220], [230, 90, 320], [360, 160, 180], [520, 84, 260], [650, 190, 250], [820, 96, 360], [950, 150, 190], [1100, 110, 290], [1260, 200, 210], [1430, 90, 340], [1560, 150, 230], [1710, 104, 270], [1850, 140, 180]];
/** permaidani terbang membawa orb atas kota gurun: permaidani beralun, kota berlalu. */
export const Z0971CarpetCourier: React.FC = () => {
  const t = useT();
  const K = (u) => 470 + u * 860, Yw = (u, d = 0) => 610 + 24 * wave(t, 2, -u * 1.1) + 10 * wave(t, 1, 0.3) + d, ob = 12 * wave(t, 2, -0.4);
  const top = rg(41, (i) => [K(i / 40) + 90, Yw(i / 40) - 46]), bot = rg(41, (i) => [K(i / 40) - 60, Yw(i / 40, 50)]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#141a45'], [0.55, '#2b3379'], [1, '#7a5a9a']]} /><RG id="g" s={[[0, '#fff3c4', 0.95], [0.3, '#ffd980', 0.45], [1, '#ffd980', 0]]} /><RG id="o" c={[0.38, 0.32, 0.8]} s={[[0, '#fffdf0'], [0.5, '#ffe39a'], [1, '#eaa63a']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(90, (i) => <path key={i} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#f2d48a" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), hs(i, 3))} transform={`translate(${hs(i, 1) * W} ${hs(i, 2) * 620}) scale(${0.5 + 0.8 * hs(i, 4)})`} />)}
        <circle cx={1590} cy={230} r={96} fill="#f7e3ac" /><circle cx={1626} cy={208} r={84} fill="#1f2660" />{rg(5, (i) => { const x = fr(t + i / 5) * 2500 - 300; return <path key={i} d={`M${x} ${210 + (i % 3) * 90}q30 -34 64 -10q30 -44 76 -8q50 -22 66 18q40 0 44 20h-280q-20 -18 30 -20Z`} fill="none" stroke="#f2c968" strokeWidth={4} opacity={0.5} />; })}
        {[0, 1].map((k) => <g key={k} transform={`translate(${(k - t) * 1920} 0)`}>{CT.map(([x, w, h], i) => <Dm key={i} x={x} y={930} w={w} h={h * 0.9} c={['#4a4f9c', '#5c559f', '#3f458c'][i % 3]} d={['#353a80', '#433f88', '#2f3577'][i % 3]} />)}</g>)}
        <path d={`M0 930${rg(33, (i) => `L${i * 60} ${900 + 26 * Math.sin(i * 60 / 1920 * TAU * 2 + TAU * 2 * t)}`).join('')}V1080H0Z`} fill="#b9793f" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${(fr(t * 2) + k - 1) * 1280} 0)`}><path d="M0 1000Q320 930 640 990T1280 1000V1100H0Z" fill={'#96592f'} />{rg(6, (i) => <path key={i} d={`M${60 + i * 210} ${1030 + (i % 2) * 20}q40 -14 90 0`} stroke="#e0a860" strokeWidth={4} fill="none" />)}</g>)}
        <ellipse cx={920} cy={1010} rx={420} ry={22} fill="#3a1f2a" opacity={0.3} /><circle cx={930} cy={Yw(0.5) - 140 + ob} r={330} fill="url(#g)" opacity={0.85 + 0.15 * wave(t, 3)} />
        {[0, 1].map((e) => rg(13, (i) => { const v = i / 12, x = (e ? K(1) : K(0)) + lp(-60, 90, v), y = Yw(e, lp(50, -46, v)); return <path key={`${e}${i}`} d={`M${x} ${y}q${(e ? 1 : -1) * 22} ${8 + 8 * wave(t, 4, v)} ${(e ? 1 : -1) * 46} ${6 + 12 * wave(t, 4, v + 0.1)}`} stroke="#f2c968" strokeWidth={5} fill="none" strokeLinecap="round" />; }))}
        <path d={pl([...top, ...[...bot].reverse()])} fill="#a82f3f" stroke="#f2c968" strokeWidth={7} />
        {[0.13, 0.87].map((v) => <path key={v} d={sm(rg(37, (i) => { const u = 0.04 + i / 36 * 0.92; return [K(u) + lp(90, -60, v), Yw(u, lp(-46, 50, v))]; }))} stroke="#1f3f8a" strokeWidth={11} fill="none" />)}{rg(15, (i) => { const u = 0.07 + i * 0.0615, P0 = (du, v) => [K(u + du) + lp(90, -60, v), Yw(u + du, lp(-46, 50, v))]; return <g key={i}><path d={pl([P0(0, 0.26), P0(0.026, 0.5), P0(0, 0.74), P0(-0.026, 0.5)])} fill={i % 2 ? '#f2c968' : '#2f8f8a'} /><path d={pl([P0(0, 0.38), P0(0.013, 0.5), P0(0, 0.62), P0(-0.013, 0.5)])} fill="#a82f3f" /></g>; })}
        <ellipse cx={920} cy={Yw(0.5) + 2} rx={86} ry={15} fill="#4f0f24" opacity={0.5} /><circle cx={930} cy={Yw(0.5) - 120 + ob} r={92} fill="url(#o)" /><g fill="none" stroke="#c9862a" strokeWidth={4} opacity={0.7}>{[0, 1, 2].map((i) => <ellipse key={i} cx={930} cy={Yw(0.5) - 120 + ob} rx={Math.abs(92 * Math.cos(Math.PI * (t + i / 3)))} ry={92} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
