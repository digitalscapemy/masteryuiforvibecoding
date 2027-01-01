import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const WOOL = [[-90, -20, 52], [-60, -66, 52], [0, -84, 58], [62, -66, 52], [92, -18, 50], [60, 34, 52], [0, 46, 56], [-62, 34, 52]];
/** Biri-biri melompat pagar satu demi satu dengan angka 2028 pada bulunya di bawah bulan. */
export const N0615SheepJump: React.FC = () => {
  const t = useT();
  const shp = YR.map((d, n) => { const u = md(t + n * 0.17 + 0.245), x = -260 + 2440 * u, c = (x - 960) / 420, j = Math.abs(c) < 1 ? Math.cos((c * Math.PI) / 2) ** 1.3 : 0, hop = Math.abs(wave(u, 9)) * 26 * (1 - Math.min(1, j * 4)); return {d, n, x, y: 800 - j * 400 - hop, rot: Math.abs(c) < 1 ? c * 20 : 0, j, u}; });
  return (
    <AbsoluteFill style={{background: '#b7a9e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4fa8" /><stop offset="0.7" stopColor="#c0aee6" /><stop offset="1" stopColor="#f4d3e0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1560} cy={220} r={130} fill="#fff6d8" /><circle cx={1520} cy={190} r={22} fill="#f0e2b4" /><circle cx={1600} cy={260} r={30} fill="#f0e2b4" /><circle cx={1580} cy={160} r={14} fill="#f0e2b4" />
{Array.from({length: 46}, (_, i) => <path key={i} transform={`translate(${(i * 419) % 1920} ${(i * 173) % 560}) scale(${0.6 + 0.4 * wave(t, 2, i * 0.17)})`} d="M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z" fill="#fff6d8" />)}
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 800 + t * 2400, 2400) - 250} ${180 + i * 110})`} fill="#fff" opacity={0.45}><circle r={50} /><circle cx={60} cy={-16} r={62} /><circle cx={130} r={48} /><rect x={-30} y={0} width={180} height={50} rx={25} /></g>)}
<path d="M0 760Q480 600 1000 740T1920 700V1080H0Z" fill="#8f86cf" /><path d="M0 860Q500 760 960 850T1920 830V1080H0Z" fill="#6fa08f" /><path d="M0 940Q600 860 1200 930T1920 910V1080H0Z" fill="#588a7a" />
{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 50 + 10} ${980 + (i * 29) % 80}q${wave(t, 2, i * 0.1) * 5} -18 ${wave(t, 2, i * 0.1) * 8 - 6} -34M${i * 50 + 16} ${980 + (i * 29) % 80}q4 -14 10 -28`} stroke="#3f6e62" strokeWidth={5} fill="none" />)}
<g fill="#fff8ec" stroke="#c9b8a8" strokeWidth={5}><rect x={820} y={700} width={280} height={32} rx={6} /><rect x={820} y={780} width={280} height={32} rx={6} />{[840, 944, 1046].map((x) => <path key={x} d={`M${x} 900V670l17 -24l17 24V900Z`} />)}</g>
{shp.map((s) => <g key={s.n}><ellipse cx={s.x} cy={922} rx={130 - s.j * 60} ry={14} fill="#2f574c" opacity={0.45} /><g transform={`translate(${s.x} ${s.y}) rotate(${s.rot}) scale(1.28)`}>
  {[[-58, 1], [-28, -1], [36, 1], [66, -1]].map(([x, k], i) => <path key={i} d={`M${x} 60L${x + k * 24 * wave(s.u, 9) * (1 - s.j) + (x < 0 ? -44 : 44) * s.j} ${118 - s.j * 18}`} stroke="#3c3554" strokeWidth={17} strokeLinecap="round" />)}
  <circle cx={-142} cy={-26 + wave(t, 8, s.n * 0.3) * 5} r={24} fill="#fffaf2" />{WOOL.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#e9dff2" />)}{WOOL.map(([x, y, q], i) => <circle key={i} cx={x - 3} cy={y - 7} r={q - 5} fill="#fffaf2" />)}<ellipse rx={94} ry={78} cy={-20} fill="#fffaf2" />
  <g transform="translate(-42 -84) scale(0.84)"><path d={DP[s.d]} fill="none" stroke="#7b5bd0" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /></g>
  <g transform={`translate(138 -74) rotate(${wave(t, 8, s.n * 0.3) * 5})`}><path d="M-24 -40C10 -60 50 -30 62 10C70 40 40 58 14 48C-20 36 -40 -10 -24 -40Z" fill="#3c3554" /><path d="M-20 -34Q-64 -38 -70 -8Q-40 6 -18 -14Z" fill="#4e4668" /><circle cx={-4} cy={-42} r={25} fill="#fffaf2" /><circle cx={22} cy={-44} r={18} fill="#fffaf2" /><path d="M16 -8q10 10 20 0" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" /><circle cx={52} cy={24} r={4} fill="#1c1830" /></g></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
