import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Mozek: awan jubin putih di langit biru kobalt; jubin gugur bergilir menampakkan simen dan diganti jubin emas. */
const R = mulberry32(229), G = 44;
const cloud = (x: number, y: number) => { const c = [[600, 560, 150], [760, 440, 175], [930, 480, 150], [1060, 580, 120], [470, 620, 100]]; return y < 700 && (c.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 < r * r) || (x > 440 && x < 1100 && y > 560 && y < 690)); };
const T = Array.from({length: 25}, (_, j) => Array.from({length: 45}, (_, i) => {
  const x = i * G - 6 + ((j % 2) * G) / 2 * 0, y = j * G + 4, cx = x + G / 2, cy = y + G / 2, inC = cloud(cx, cy), nx = Math.hypot(cx - 760, cy - 560) / 1200, edge = inC && !cloud(cx, cy - G * 1.05);
  const rn = R(), pal = inC ? (edge ? ['#ffffff', '#fff6dc'] : cy > 620 ? ['#c9dbe8', '#b4cde0', '#d6e4ee'] : ['#f3f7fa', '#e6eef4', '#fdfdfb']) : [['#1f4fa8', '#2a63c4', '#184089'], ['#2f79cf', '#1f58b0', '#3a8bdb'], ['#163a7d', '#214f9f', '#122f69']][Math.min(2, Math.floor(nx * 3.2 + R() * 0.9))];
  const j4 = () => (R() - 0.5) * 7;
  return {x: cx, y: cy, inC, p: [[-19 + j4(), -19 + j4()], [19 + j4(), -19 + j4()], [19 + j4(), 19 + j4()], [-19 + j4(), 19 + j4()]], c: pal[Math.floor(rn * pal.length)], l: R(), ph: 0, drop: inC && R() > 0.55, r: (R() - 0.5) * 2};
})).flat().map((q) => ({...q, ph: ((q.x - 380) / 900) * 0.6 + q.l * 0.14}));

export const Y229MosaicCloud: React.FC = () => {
  const t = useT();
  const d = (p: number[][]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const sh = (x: number, y: number) => { const u = ((x + y * 0.6) / 2600 - t * 1 + 3) % 1; return Math.exp(-(((u - 0.5) / 0.05) ** 2)); };
  const falling: React.ReactNode[] = [];
  return (
    <AbsoluteFill style={{background: '#8b8478'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="v" cx="0.4" cy="0.45" r="0.85"><stop offset="0.4" stopColor="#0a1a3c" stopOpacity="0" /><stop offset="1" stopColor="#0a1a3c" stopOpacity="0.62" /></radialGradient></defs>
        <rect width={W} height={H} fill="#a79f90" />
        {T.map((q, i) => {
          const s = sh(q.x, q.y), D = d(q.p);
          if (q.drop) {
            const u = (((t - q.ph) % 1) + 1) % 1; // 0..0.16 goyang+jatuh, ..0.5 kosong, 0.5..0.6 jubin emas masuk, kemudian pudar jadi putih
            const hole = u < 0.42 || false, inn = Math.min(1, Math.max(0, (u - 0.42) / 0.07)), gold = Math.max(0, 1 - Math.max(0, (u - 0.7) / 0.25));
            if (u < 0.3) { const v = u / 0.3, y = 900 * v * v * 0.95, x = q.r * 170 * v; falling.push(<g key={i} transform={`translate(${q.x + x} ${q.y + y}) rotate(${q.r * 420 * v}) scale(${1 + 0.35 * Math.sin(Math.PI * Math.min(1, v * 1.4) * 0.5)})`} opacity={Math.min(1, (1 - v) * 5)}><path d={D} fill="#0a1a3c" opacity={0.4} transform="translate(8 12)" /><path d={D} fill={q.c} /></g>); }
            return <g key={i} transform={`translate(${q.x} ${q.y})`}><path d={D} fill="#6e6659" /><path d={D} fill="#877e6f" transform="translate(3 4) scale(0.86)" />{hole ? null : <g transform={`scale(${inn * (1 + 0.25 * Math.sin(Math.PI * inn))})`}><path d={D} fill={q.c} />{gold > 0.01 ? <path d={D} fill="#f0b73a" opacity={gold} /> : null}<path d={`M${q.p[0]}L${q.p[1]}`} stroke="#fff" strokeWidth={3} opacity={0.7} /></g>}</g>;
          }
          return <g key={i} transform={`translate(${q.x} ${q.y})`}><path d={D} fill={q.c} /><path d={`M${q.p[3]}L${q.p[0]}L${q.p[1]}`} stroke="#fff" strokeWidth={2.4} opacity={0.18 + 0.55 * s * (0.4 + q.l)} fill="none" /></g>;
        })}
        {falling}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
