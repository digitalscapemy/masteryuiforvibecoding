import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teater kertas: topi ahli silap mata memuntahkan sampul tanpa henti. */
const r0 = mulberry32(123);
const N = 20;
const ENV = Array.from({length: N}, (_, i) => ({p: i / N, dx: (r0() - 0.5) * 1100, h: 430 + r0() * 200, r: (r0() - 0.5) * 900, s: 0.75 + r0() * 0.5, c: ['#fff3da', '#f3b562', '#e4576b', '#79c3c0'][i % 4]}));
const STAR = Array.from({length: 26}, () => ({x: 420 + r0() * 1080, y: 130 + r0() * 520, p: r0(), k: 1 + Math.floor(r0() * 3), s: 5 + r0() * 13}));
const HX = 960, HY = 770;

const Curtain: React.FC<{flip?: boolean; t: number}> = ({flip, t}) => (
  <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
    {[['#5a1220', 470, 0], ['#7e1a2b', 390, 0.1], ['#a02438', 300, 0.22], ['#c23348', 200, 0.34], ['#dc4c5c', 105, 0.46]].map(([c, x, p], i) => { const k = wave(t, 1, +p) * 12, X = +x; const d = `M-20 -20H${X + 70}C${X + 20 + k} 260 ${X - 40 + k} 500 ${X - 130} 660C${X - 90 + k} 820 ${X - 70 + k * 1.4} 960 ${X - 60} 1100H-20Z`; return <g key={i}><path d={d} fill="#1c0509" opacity={0.35} transform="translate(14 10)" /><path d={d} fill={String(c)} /></g>; })}
    <path d="M-20 640C60 668 160 672 262 640L268 684C160 712 60 706 -20 684Z" fill="#f3b562" /><path d="M196 690L186 800M216 690L222 806M176 690L156 790" stroke="#f3b562" strokeWidth={9} strokeLinecap="round" />
  </g>
);

export const Y123MagicHat: React.FC = () => {
  const t = useT();
  const env = ENV.map((e, i) => { const u = (t + e.p) % 1; return {...e, i, u, x: HX + e.dx * u, y: HY - 130 - e.h * (4.2 * u - 5.3 * u * u)}; });
  const bump = 1 + 0.025 * wave(t, N);
  const draw = (e: (typeof env)[number]) => <g key={e.i} transform={`translate(${e.x} ${e.y}) rotate(${e.r * e.u}) scale(${e.s * Math.min(1, 0.45 + e.u * 4, (1 - e.u) * 9)})`}><rect x={-70} y={-44} width={140} height={90} fill="#1c0509" opacity={0.3} transform="translate(8 12)" /><rect x={-70} y={-44} width={140} height={90} fill={e.c} /><path d="M-70 -44L0 14L70 -44Z" fill="#fff" opacity={0.42} /><path d="M-70 46L-12 -2M70 46L12 -2" stroke="#1c0509" strokeWidth={2.5} opacity={0.28} />{e.i % 5 === 2 && <circle cy={10} r={12} fill="#a02438" />}</g>;
  return (
    <AbsoluteFill style={{background: '#2a0b1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".55" r=".7"><stop offset="0" stopColor="#f7c98a" /><stop offset=".3" stopColor="#c4637a" /><stop offset=".75" stopColor="#4a1840" /><stop offset="1" stopColor="#22091c" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`translate(${HX} 640)`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20 + t * 40})`} d="M0 0L-60 -1100H60Z" fill="#ffe3ae" opacity={0.11} />)}</g>
        {[[330, '#6a2350'], [250, '#8f3560'], [170, '#b94f6c']].map(([r, c], i) => <g key={i}><circle cx={HX + 6} cy={592} r={+r + i * 2} fill="#1c0509" opacity={0.18} /><circle cx={HX} cy={580} r={+r + wave(t, 2, i * 0.2) * 7} fill={String(c)} opacity={0.85} /></g>)}
        {STAR.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${i * 20}) scale(${(s.s / 10) * Math.max(0, wave(t, s.k, s.p))})`} d="M0 -14L3.4 -3.4L14 0L3.4 3.4L0 14L-3.4 3.4L-14 0L-3.4 -3.4Z" fill="#fff0c4" />)}
        {/* dalam topi */}
        <ellipse cx={HX} cy={HY - 118} rx={250} ry={52} fill="#17060f" /><ellipse cx={HX} cy={HY - 118} rx={176} ry={33} fill="#3b0f26" />
        {env.filter((e) => e.u < 0.62).sort((a, b) => a.u - b.u).map(draw)}
        {/* topi */}
        <g transform={`translate(${HX} ${HY + 130}) scale(${2 - bump} ${bump}) translate(${-HX} ${-HY - 130})`}>
          <path d={`M${HX - 176} ${HY - 116}C${HX - 160} ${HY} ${HX - 164} ${HY + 90} ${HX - 146} ${HY + 130}C${HX - 80} ${HY + 154} ${HX + 80} ${HY + 154} ${HX + 146} ${HY + 130}C${HX + 164} ${HY + 90} ${HX + 160} ${HY} ${HX + 176} ${HY - 116}C${HX + 130} ${HY - 76} ${HX - 130} ${HY - 76} ${HX - 176} ${HY - 116}Z`} fill="#2b1030" />
          <path d={`M${HX - 172} ${HY - 90}C${HX - 120} ${HY - 48} ${HX + 120} ${HY - 48} ${HX + 172} ${HY - 90}L${HX + 166} ${HY - 26}C${HX + 110} ${HY + 12} ${HX - 110} ${HY + 12} ${HX - 166} ${HY - 26}Z`} fill="#e4576b" /><path d={`M${HX - 150} ${HY - 10}C${HX - 146} ${HY + 60} ${HX - 144} ${HY + 90} ${HX - 128} ${HY + 124}L${HX - 88} ${HY + 134}C${HX - 106} ${HY + 90} ${HX - 110} ${HY + 50} ${HX - 112} ${HY + 4}Z`} fill="#5c3a66" />
          <path fillRule="evenodd" d={`M${HX - 256} ${HY - 118}C${HX - 256} ${HY - 180} ${HX + 256} ${HY - 180} ${HX + 256} ${HY - 118}C${HX + 256} ${HY - 48} ${HX - 256} ${HY - 48} ${HX - 256} ${HY - 118}ZM${HX - 178} ${HY - 120}C${HX - 178} ${HY - 86} ${HX + 178} ${HY - 86} ${HX + 178} ${HY - 120}C${HX + 178} ${HY - 154} ${HX - 178} ${HY - 154} ${HX - 178} ${HY - 120}Z`} fill="#3d1a44" /><path d={`M${HX - 244} ${HY - 104}C${HX - 200} ${HY - 60} ${HX + 200} ${HY - 60} ${HX + 244} ${HY - 104}`} stroke="#76507e" strokeWidth={6} fill="none" />
        </g>
        {/* meja */}
        <path d="M560 900H1360L1400 1100H520Z" fill="#79c3c0" /><path d="M540 880H1380V930H540Z" fill="#fff3da" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${540 + i * 60} 930a30 34 0 0 0 60 0Z`} fill="#fff3da" />)}<path d="M540 880H1380" stroke="#fff" strokeWidth={5} />{[660, 810, 960, 1110, 1260].map((x) => <path key={x} transform={`translate(${x} 1024) scale(2.4)`} d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#f3b562" />)}
        {env.filter((e) => e.u >= 0.62).map(draw)}
        <Curtain t={t} /><Curtain t={t} flip />
        <path d={'M-20 -20H1940V96' + Array.from({length: 12}, (_, i) => `a81 ${62 + wave(t, 1, i * 0.12) * 5} 0 0 1 -163.4 0`).join('') + 'Z'} fill="#1c0509" opacity={0.4} transform="translate(0 14)" /><path d={'M-20 -20H1940V96' + Array.from({length: 12}, (_, i) => `a81 ${62 + wave(t, 1, i * 0.12) * 5} 0 0 1 -163.4 0`).join('') + 'Z'} fill="#dc4c5c" /><path d="M-20 60H1940" stroke="#f3b562" strokeWidth={12} />
      </svg>
    </AbsoluteFill>
  );
};
