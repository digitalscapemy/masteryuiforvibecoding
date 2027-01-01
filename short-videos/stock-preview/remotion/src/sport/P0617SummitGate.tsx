import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(27), WASH = seq(26, () => ({x: r() * W, y: r() * 560, a: 120 + r() * 320, b: 50 + r() * 120, c: ['#9ccbe3', '#c9e2ee', '#f6e3d4', '#b5d7e6'][Math.floor(r() * 4)]})), SPL = seq(90, () => [r() * W, r() * H, 1 + r() ** 3 * 7, r()]);
const range = (seed: number, y: number, a: number, n: number) => { const q = mulberry32(seed); return 'M-40 1100' + seq(n + 1, (i) => `L${(i / n) * 2000 - 40} ${y - (i % 2 ? a * (0.6 + q() * 0.6) : a * q() * 0.3)}`).join('') + 'L1960 1100Z'; };
const PUFF = [0, 1, 2].map((k) => seq(13, () => [r(), r() * 30, 50 + r() * 70 + k * 30]));
/** Gerbang kayu di puncak gunung, lautan awan cat air di bawah. */
export const P0617SummitGate: React.FC = () => {
  const t = useT(), gx = [1130, 1560], cordY = (u: number) => 330 + 70 * 4 * u * (1 - u);
  return (
    <Sv bg="#fbfaf4">
      <defs><G id="m" s={[[0, '#6f9dbb'], [1, '#dcebf0']]} /><G id="m2" s={[[0, '#3f7195'], [0.8, '#c9e0ea']]} /><G id="rk" a={[0, 0, 1, 1]} s={[[0, '#7c8a93'], [0.5, '#546672'], [1, '#33444f']]} />{['#9ccbe3', '#c9e2ee', '#f6e3d4', '#b5d7e6'].map((c, i) => <radialGradient key={i} id={`q${i}`}><stop offset={0.55} stopColor={c} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient>)}
        <radialGradient id="wd"><stop offset={0} stopColor="#fff" stopOpacity={0.95} /><stop offset={0.75} stopColor="#fff" stopOpacity={0.8} /><stop offset={0.92} stopColor="#cfe3ee" stopOpacity={0.55} /><stop offset={1} stopColor="#cfe3ee" stopOpacity={0} /></radialGradient></defs>
      <g>{WASH.map((w, i) => <ellipse key={i} cx={w.x} cy={w.y} rx={w.a} ry={w.b * 1.2} fill={`url(#q${['#9ccbe3', '#c9e2ee', '#f6e3d4', '#b5d7e6'].indexOf(w.c)})`} opacity={0.36} />)}</g>
      <circle cx={700} cy={270} r={86} fill="#f7b38c" opacity={0.55} /><circle cx={704} cy={266} r={80} fill="#f9cba6" opacity={0.6} />
      <path d={range(3, 620, 210, 11)} fill="url(#m)" opacity={0.55} /><path d={range(8, 720, 260, 8)} fill="url(#m2)" opacity={0.6} />
      {PUFF.map((row, k) => <g key={k}>{row.map(([a, b, q], i) => { const x = fr(a + (k % 2 ? -1 : 1) * t) * 2500 - 290, e = Math.min(1, Math.min(x + 290, 2210 - x) / 200); return <ellipse key={i} cx={x} cy={735 + k * 66 + b} rx={q * 2.1} ry={q * 0.72} fill="url(#wd)" opacity={0.85 * e} />; })}</g>)}
      <rect y={900} width={W} height={180} fill="#eef5f7" opacity={0.7} />
      {/* puncak batu */}
      <path d="M700 1100L820 960L900 930L1000 850L1090 812L1180 800L1330 790L1480 796L1600 806L1720 860L1800 930L1960 980V1100Z" fill="url(#rk)" /><path d="M1000 850L1090 812L1180 800L1330 790L1480 796L1600 806L1560 826L1400 818L1260 832L1120 838L1040 880Z" fill="#a9b8bd" opacity={0.8} /><path d="M900 930L1000 850L1040 880L980 960L940 1060L860 1080Z" fill="#8e9ca3" opacity={0.5} /><path d="M1280 850L1340 920L1300 1010L1400 1090M1540 840L1600 930L1570 1020" stroke="#2c3b45" strokeWidth={5} fill="none" opacity={0.5} />
      {[[1020, 850, 34], [1660, 826, 42], [1704, 846, 28]].map(([x, y, s], i) => <g key={i}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x + (k % 2) * 4} cy={y - k * s * 0.55} rx={s * (1 - k * 0.2)} ry={s * 0.36} fill={k % 2 ? '#c3ced1' : '#8d9ba2'} stroke="#4c5d68" strokeWidth={1.5} />)}</g>)}
      {/* gerbang */}
      {gx.map((x, i) => <g key={i}><path d={`M${x - 15} 812L${x - 11} 250Q${x} 240 ${x + 11} 250L${x + 15} 812Z`} fill="#9a6a45" /><path d={`M${x + 2} 812L${x + 3} 246Q${x + 9} 246 ${x + 11} 250L${x + 15} 812Z`} fill="#6c452c" opacity={0.7} /><path d={`M${x - 11} 420q10 6 22 0M${x - 12} 560q12 6 25 0`} stroke="#e4d4bb" strokeWidth={7} fill="none" /></g>)}
      <path d="M1080 262Q1345 226 1612 262L1606 292Q1345 258 1086 292Z" fill="#8a5b3a" /><path d="M1080 262Q1345 226 1612 262L1610 270Q1345 236 1082 270Z" fill="#c79467" />
      <path d={sm(seq(12, (i) => [lerp(gx[0], gx[1], i / 11), cordY(i / 11)]))} stroke="#6b5140" strokeWidth={3} fill="none" />
      {seq(10, (i) => { const u = (i + 0.5) / 10, x = lerp(gx[0], gx[1], u), y = cordY(u), w = 16 * wave(t, 3, -i * 0.11), c = ['#d9503f', '#3f83ad', '#e9b04b', '#fdf8ee', '#5f9c79'][i % 5]; return <g key={i}><path d={`M${x - 16} ${y - 1}Q${x - 12 + w * 0.4} ${y + 30} ${x - 15 + w} ${y + 58}L${x + 14 + w} ${y + 56}Q${x + 15 + w * 0.4} ${y + 28} ${x + 16} ${y}Z`} fill={c} opacity={0.88} /><path d={`M${x + 2} ${y}Q${x + 5 + w * 0.4} ${y + 30} ${x + 2 + w} ${y + 57}L${x + 14 + w} ${y + 56}Q${x + 15 + w * 0.4} ${y + 28} ${x + 16} ${y}Z`} fill="#2b3c55" opacity={0.15} /></g>; })}
      {[-1, 1].map((d) => seq(6, (i) => { const x0 = d < 0 ? gx[0] : gx[1], u = (i + 0.6) / 6, x = x0 + d * u * (d < 0 ? 300 : 260), y = 262 + u * u * 560, w = 14 * wave(t, 3, -i * 0.14 + d * 0.2), c = ['#e9b04b', '#d9503f', '#5f9c79', '#3f83ad'][i % 4]; return <g key={`${d}${i}`}>{i === 0 && <path d={`M${x0} 262Q${x0 + d * 150} ${402} ${x0 + d * (d < 0 ? 300 : 260)} 822`} stroke="#6b5140" strokeWidth={3} fill="none" />}<path d={`M${x - 11} ${y - 4}L${x + 12} ${y + 4}L${x + w} ${y + 52}Z`} fill={c} opacity={0.88} /></g>; }))}
      {SPL.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.5 ? '#7fb0cb' : '#e6a98b'} opacity={0.14} />)}
    </Sv>
  );
};
