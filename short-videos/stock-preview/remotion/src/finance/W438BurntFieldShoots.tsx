import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tinta dan basuhan: pucuk hijau tumbuh berbaris di ladang hangus, abu melayang. */
const VX = 1180, HY = 470;
const ROWS = 13, PER = 11;
const SH = (() => { const r = mulberry32(6), o: {x: number; y: number; s: number; p: number; k: number}[] = []; for (let c = 0; c < ROWS; c++) for (let i = 0; i < PER; i++) { const z = ((i + 0.5 + (r() - 0.5) * 0.4) / PER) ** 1.9, y = HY + 26 + z * 640, bx = (c - (ROWS - 1) / 2) * 260; o.push({x: VX + (bx + (r() - 0.5) * 30) * (0.06 + z * 1.05) - 200 * z, y, s: 0.1 + z * 1.15, p: r(), k: r()}); } return o.sort((a, b) => a.y - b.y); })();
const INK = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => ({x: r() * W, y: r() * 420, rx: 120 + r() * 320, ry: 20 + r() * 56, o: 0.05 + r() * 0.1, p: r()})); })();
const ASH = (() => { const r = mulberry32(10); return Array.from({length: 80}, () => ({x: r() * W, p: r(), s: 3 + r() * 9, k: r() > 0.6 ? 2 : 1, a: r() * 360})); })();
const DRY = (() => { const r = mulberry32(12); return Array.from({length: 240}, () => { const z = r() ** 1.5; return [r() * W, HY + 20 + z * 600, 10 + z * 80, r()]; }); })();
export const W438BurntFieldShoots: React.FC = () => {
  const t = useT();
  const tg = (t + 0.5) % 1, grow = (q: {y: number; p: number}) => { const d = (q.y - HY) / 640, a = 0.1 + d * 0.22 + q.p * 0.12, u = (tg - a) / 0.2, g = 1 / (1 + Math.exp(-(u - 0.5) * 9)), e = 1 / (1 + Math.exp((tg - 0.9) * 90)); return g * e; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe9dc" /><stop offset="1" stopColor="#f7f0df" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d665e" /><stop offset="0.25" stopColor="#3b3632" /><stop offset="1" stopColor="#191614" /></linearGradient><radialGradient id="bl"><stop offset="0" stopColor="#59605f" stopOpacity="1" /><stop offset="0.7" stopColor="#59605f" stopOpacity="0.6" /><stop offset="1" stopColor="#59605f" stopOpacity="0" /></radialGradient><radialGradient id="sn"><stop offset="0" stopColor="#f0c458" /><stop offset="0.5" stopColor="#f3d489" stopOpacity="0.8" /><stop offset="1" stopColor="#f3d489" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p)" /><circle cx={VX} cy={400} r={270} fill="url(#sn)" />
      {INK.map((q, i) => <ellipse key={i} cx={q.x + wave(t, 1, q.p) * 40} cy={q.y} rx={q.rx} ry={q.ry} fill="url(#bl)" opacity={q.o * 2} />)}
      <path d="M0 440C200 400 340 420 520 380S900 430 1100 420S1500 370 1920 430V500H0Z" fill="#8b8d88" opacity={0.6} />
      {[[140, 1.1], [300, 0.8], [1640, 1.2], [1780, 0.85], [1500, 0.6]].map(([x, s], i) => <g key={i} transform={`translate(${x} 486) scale(${s})`} stroke="#26211e" fill="none" strokeLinecap="round"><path d="M0 6C-4 -60 6 -120 -4 -210" strokeWidth={15} /><path d="M-1 -80C-30 -110 -50 -130 -58 -170M2 -110C30 -140 50 -150 70 -196M-3 -160C-20 -190 -26 -210 -24 -240M0 -150C16 -180 20 -200 34 -226M-42 -132l-26 -10M48 -160l28 4" strokeWidth={6} /></g>)}
      <path d={`M0 ${HY}C500 ${HY - 14} 1300 ${HY + 12} 1920 ${HY - 6}V1080H0Z`} fill="url(#gd)" />
      {Array.from({length: ROWS + 5}, (_, c) => { const bx = (c - (ROWS + 4) / 2) * 260 + 130; return <path key={c} d={`M${VX + bx * 0.06} ${HY + 8}L${VX + bx * 1.2 - 230} 1100L${VX + bx * 1.2 - 130} 1100Z`} fill={c % 2 ? '#0f0d0c' : '#5b534c'} opacity={0.5} />; })}
      {DRY.map(([x, y, l, p], i) => <path key={i} d={`M${x} ${y}l${l} ${(p - 0.5) * l * 0.4}`} stroke={p > 0.6 ? '#8f867b' : '#0f0d0c'} strokeWidth={1 + l / 20} strokeLinecap="round" opacity={0.5} />)}
      {SH.map((q, i) => { const g = grow(q); if (g < 0.01 || q.y > 1130) return null; const h = 118 * g, sw = wave(t, 2, q.p + q.x / 1400) * 9 * g, ln = 74 * g ** 1.4, dr = 22 + 30 * (1 - g), dk = q.k > 0.5; return <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><ellipse rx={44} ry={12} fill="#0c0a09" opacity={0.7} /><path d="M-34 2q14 -18 34 -16t34 16Z" fill="#6a5e53" /><path d={`M0 0Q${-4} ${-h * 0.5} ${sw} ${-h}`} stroke={dk ? '#6f9c2c' : '#86b23a'} strokeWidth={9} fill="none" strokeLinecap="round" />{[[1, 1, dr], [-1, 1, dr], [1, 0.62, dr + 14], [-1, 0.55, dr + 14]].map(([s, k, a], m) => { const L = ln * (m < 2 ? 1 : 0.74); return <path key={m} transform={`translate(${sw * k * k} ${-h * k}) rotate(${s * (a as number)}) scale(${s} 1)`} d={`M0 0C${L * 0.2} ${-L * 0.5} ${L * 0.7} ${-L * 0.6} ${L} ${-L * 0.42}C${L * 0.8} ${L * 0.02} ${L * 0.3} ${L * 0.12} 0 0Z`} fill={['#a6d44a', '#8fc23a', '#7bb030', '#9acb45'][m]} opacity={0.96} />; })}</g>; })}
      {ASH.map((a, i) => { const u = (t * a.k + a.p) % 1, x = a.x + u * 260 + wave(t, 2, a.p) * 30, y = 1000 - u * 1060; return <path key={i} transform={`translate(${x} ${y}) rotate(${a.a + u * 360}) scale(${a.s / 8})`} d="M-10 0L-3 -7L6 -5L10 3L1 7Z" fill={i % 5 ? '#4a4440' : '#e58a3a'} opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      <path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
