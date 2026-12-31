import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Umang-umang keluar dari cengkerang lama retak, berjalan dan masuk ke cengkerang baru yang lebih besar. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const A = 520, B = 1240, GY = 850;
const Shell: React.FC<{c: string[]; crack?: boolean}> = ({c, crack}) => <g><path d="M-120 10C-150 -90 -90 -210 20 -220C120 -226 180 -150 170 -60C166 -10 140 20 110 26C40 40 -80 40 -120 10Z" fill={c[0]} /><path d="M-120 10C-60 24 90 0 168 -76C172 -20 146 20 110 26C40 40 -80 40 -120 10Z" fill={c[1]} opacity={0.7} /><path d="M20 -220C70 -300 110 -300 130 -330C140 -290 136 -230 110 -196Z" fill={c[1]} /><path d="M-128 -30C-60 -20 80 -60 150 -140M-112 -96C-50 -90 60 -130 112 -196M-70 -160C-30 -156 20 -176 52 -216" stroke={c[2]} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-96 -120C-80 -160 -50 -186 -20 -196" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.65} /><path d="M-124 8C-150 -50 -110 -84 -70 -70C-36 -56 -40 8 -70 26C-90 30 -112 24 -124 8Z" fill="#5a2c33" />{crack && <path d="M60 -218L44 -170L78 -140L50 -104L82 -70L60 -34M78 -140L116 -128M50 -104L14 -96" stroke="#4a2530" strokeWidth={8} fill="none" strokeLinejoin="bevel" />}</g>;
const Leaf: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0C10 -120 -10 -260 30 -420" stroke="#8a5a34" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M0 0C10 -120 -10 -260 30 -420" stroke="#b98250" strokeWidth={8} fill="none" strokeDasharray="6 26" /><g transform="translate(30 -420)">{[-165, -130, -95, -60, -25, 10].map((a, i) => <g key={i} transform={`rotate(${a + wave(t, 1, p + i * 0.1) * 4})`}><path d="M0 0C60 -46 160 -46 240 26C160 10 70 16 0 14Z" fill={i % 2 ? '#2f9e77' : '#46b888'} /><path d="M0 4C70 -20 150 -16 220 20" stroke="#1c6f57" strokeWidth={4} fill="none" /></g>)}</g></g>;
export const W439HermitCrabMove: React.FC = () => {
  const t = (useT() + 0.36) % 1, out = ez((t - 0.12) / 0.12), walk = ez((t - 0.24) / 0.26), inn = ez((t - 0.52) / 0.12), show = Math.min(1, Math.max(0, (t - 0.7) / 0.02)) * 0; void show;
  const ret = ez((t - 0.84) / 0.14);
  // selepas masuk, ia berjalan keluar skrin kanan; kitar mula: umang-umang baharu masuk dari kiri di dalam cengkerang lama
  const goB = ez((t - 0.7) / 0.28) * 960, entry = ez(t / 0.11), x = t < 0.68 ? A - 760 * (1 - entry) - 110 * out + 0 : B, bx = B + goB, ax = A - 760 * (1 - entry);
  const crabX = t < 0.24 ? ax + 110 + 140 * out : t < 0.52 ? A + 250 + (B + 90 - A) * walk : B + 340 - 212 * inn + goB; void x;
  const mv = t < 0.11 || (t > 0.24 && t < 0.5) || t > 0.7 ? 1 : 0.15, nk = t > 0.2 && t < 0.62 ? 1 : 0, bare = Math.min(1, out) * (1 - inn), dirR = 1;
  const hop = Math.sin(Math.PI * ez((t - 0.52) / 0.12)) * 60, bobY = Math.abs(wave(t, 14)) * 9 * mv;
  const oldO = 1 - ez((t - 0.9) / 0.06), newS = t < 0.05 ? 1 : 1;
  const legs = (front: boolean) => [0, 1, 2].map((i) => { const s = wave(t, 14, i / 3 + (front ? 0 : 0.5)) * 24 * mv, lx = -40 + i * 34; return <path key={i} d={`M${lx} -30Q${lx + 34 + s * 0.4} ${-74} ${lx + 46 + s} ${4 - Math.max(0, wave(t, 14, i / 3 + 0.25 + (front ? 0 : 0.5))) * 16 * mv}`} stroke={front ? '#f2644b' : '#b93e34'} strokeWidth={17} fill="none" strokeLinecap="round" />; });
  const crab = (
    <g transform={`translate(${crabX} ${GY - bobY - hop}) scale(${dirR * 1.1} 1.1)`}>
      {legs(false)}{bare > 0.02 && <path d={`M-30 -50C-80 -100 ${-130 * bare - 20} -90 ${-150 * bare - 10} -40C-150 -4 -70 -6 -20 -24Z`} fill="#f7a58c" stroke="#d97c66" strokeWidth={5} opacity={nk} />}
      <path d="M-50 -20C-60 -80 -10 -104 40 -96C84 -88 100 -50 84 -22C60 0 -20 4 -50 -20Z" fill="#f2644b" /><path d="M-44 -24C0 -10 60 -14 88 -34C80 -2 -20 6 -44 -24Z" fill="#c9463a" />
      {[[34, -92, 0], [64, -88, 0.2]].map(([ex, ey, p], i) => <g key={i}><path d={`M${ex} ${ey}L${ex + 8 + wave(t, 2, p) * 3} ${ey - 50}`} stroke="#c9463a" strokeWidth={9} strokeLinecap="round" /><circle cx={ex + 8 + wave(t, 2, p) * 3} cy={ey - 58} r={17} fill="#fff" /><circle cx={ex + 14 + wave(t, 2, p) * 3} cy={ey - 58} r={8.5} fill="#2b1720" /></g>)}
      <path d={`M78 -70q50 -40 ${90 + wave(t, 3) * 10} -20M80 -62q46 -14 ${84 + wave(t, 3, 0.2) * 10} 6`} stroke="#f2876f" strokeWidth={5} fill="none" strokeLinecap="round" />
      {legs(true)}<g transform={`translate(96 -34) rotate(${wave(t, 4) * 9})`}><path d="M-24 0C0 -20 30 -20 44 -8" stroke="#f2644b" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M36 -6C30 -50 74 -66 108 -44L70 -26Z`} fill="#f2644b" /><path d="M38 -8C50 26 92 22 110 -8L72 -18Z" fill="#c9463a" /></g><path d="M52 -44q12 10 24 0" stroke="#7d2a26" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd8e6" /><stop offset="1" stopColor="#dff6ef" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3ad" /><stop offset="1" stopColor="#f0b86f" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={200} r={90} fill="#fff6d0" /><circle cx={960} cy={200} r={140} fill="#fff6d0" opacity={0.35} />
      {[[300, 170, 1], [1420, 130, 1.2]].map(([x0, y, s], i) => <path key={i} transform={`translate(${x0 + wave(t, 1, i * 0.4) * 30} ${y}) scale(${s})`} d="M-140 30C-176 26 -168 -16 -132 -12C-124 -56 -58 -64 -42 -28C-16 -58 46 -48 50 -8C90 -28 134 -4 124 30Z" fill="#fff" opacity={0.85} />)}
      <rect y={500} width={W} height={260} fill="#2fb6c4" />{[0, 1, 2, 3].map((j) => <path key={j} d={'M' + Array.from({length: 49}, (_, i) => `${i * 41} ${540 + j * 44 + 7 * Math.sin(i / 2 + j) * Math.cos(TAU * t + j)}`).join('L')} stroke={j % 2 ? '#7fe0e0' : '#1d9aac'} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="120 60" strokeDashoffset={-180 * 2 * t * (j % 2 ? 1 : -1)} />)}
      <path d={'M0 1080V' + (716 + 14 * wave(t, 1)) + Array.from({length: 49}, (_, i) => `L${i * 41} ${716 + 18 * Math.sin(i / 5) + 14 * wave(t, 1, i / 40)}`).join('') + 'V1080Z'} fill="#fff" opacity={0.9} /><path d={'M0 1080V740' + Array.from({length: 49}, (_, i) => `L${i * 41} ${740 + 18 * Math.sin(i / 5) + 5 * wave(t, 1, i / 40 + 0.1)}`).join('') + 'V1080Z'} fill="url(#sd)" />
      <Leaf x={1790} y={800} s={1.1} t={t} p={0.2} /><Leaf x={110} y={790} s={0.85} t={t} p={0.6} />
      {Array.from({length: 50}, (_, i) => <ellipse key={i} cx={(i * 263) % 1920} cy={800 + ((i * 71) % 270)} rx={5 + (i % 4) * 2} ry={3} fill={i % 3 ? '#d99a55' : '#fff2cf'} opacity={0.7} />)}
      {[[720, 990, -20], [1560, 1000, 30], [250, 980, 10]].map(([sx, sy, a], i) => <g key={i} transform={`translate(${sx} ${sy}) rotate(${a})`}>{i === 1 ? <path d="M0 -44L12 -12L44 -12L18 8L28 40L0 20L-28 40L-18 8L-44 -12L-12 -12Z" fill="#ff9a6b" stroke="#e2764a" strokeWidth={5} strokeLinejoin="round" /> : <path d="M-40 14C-44 -26 44 -26 40 14C20 26 -20 26 -40 14ZM-20 10V-14M0 16V-18M20 10V-14" fill="#ffc7c0" stroke="#e58f8a" strokeWidth={5} strokeLinecap="round" />}</g>)}
      {/* cengkerang lama (bersama umang-umang semasa masuk) */}
      <ellipse cx={ax + 20} cy={GY + 14} rx={190} ry={18} fill="#b9793c" opacity={0.35 * oldO} /><ellipse cx={crabX + 20} cy={GY + 12} rx={110} ry={14} fill="#b9793c" opacity={0.35} />
      <g transform={`translate(${ax - 30} ${GY - (t < 0.12 ? bobY : 0)}) scale(${-0.92} 0.92) rotate(${ez((t - 0.24) / 0.05) * -6})`} opacity={oldO}><Shell c={['#c9a78c', '#9c7a66', '#e6cdb4']} crack /></g>
      {/* cengkerang baru */}
      <ellipse cx={bx + 20} cy={GY + 16} rx={230} ry={20} fill="#b9793c" opacity={0.35} /><g transform={`translate(${bx - 40} ${GY - (t > 0.7 ? bobY : 0)}) scale(${-1.34 * newS} 1.34)`}><Shell c={['#46b4c9', '#2a7f9e', '#ffd166']} /></g>
      <g transform={`translate(${B - 40} ${GY}) scale(${-1.34 * ez((t - 0.88) / 0.1)} ${1.34 * ez((t - 0.88) / 0.1)})`}><Shell c={['#46b4c9', '#2a7f9e', '#ffd166']} /></g>
      {crab}{ret > 2 && null}
      {[0, 1, 2, 3].map((i) => { const u = (t - 0.62 - i * 0.012) / 0.12; return u > 0 && u < 1 ? <path key={i} transform={`translate(${bx + 20 + Math.cos(-2.6 + i * 0.7) * (300 + 50 * u)} ${GY - 180 + Math.sin(-2.6 + i * 0.7) * (280 + 40 * u)}) scale(${Math.sin(Math.PI * u) * 1.3})`} d="M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8Z" fill="#fff4b8" /> : null; })}
    </svg></AbsoluteFill>
  );
};
