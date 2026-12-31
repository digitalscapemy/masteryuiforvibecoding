import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gambus (oud) di bangku pembuat alat muzik, gaya cat minyak: tali bergetar bergilir, habuk kayu melayang dalam cahaya. */
const BR = (() => { const r = mulberry32(41); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, l: 50 + r() * 190, w: 9 + r() * 26, a: -24 + r() * 26, k: r(), o: 0.16 + r() * 0.3})); })();
const GR = (() => { const r = mulberry32(42); return Array.from({length: 30}, (_, i) => ({y: -232 + i * 16, o: 0.1 + r() * 0.24, w: 1.5 + r() * 4, b: (r() - 0.5) * 18})); })();
const MO = (() => { const r = mulberry32(43); return Array.from({length: 80}, () => ({x: r() * W, y: r() * H, s: 1.4 + r() * 4, p: r(), k: 1 + Math.floor(r() * 2)})); })();
const BODY = 'M330 0C330 -40 318 -58 296 -74C180 -176 60 -250 -90 -250C-250 -250 -350 -140 -350 0C-350 140 -250 250 -90 250C60 250 180 176 296 74C318 58 330 40 330 0Z';
const ROS = (r: number, n: number) => <g><circle r={r + 14} fill="#3a1a0a" /><circle r={r + 14} fill="none" stroke="#e8c98f" strokeWidth={4} strokeDasharray="7 5" /><circle r={r} fill="#120703" />{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n})`}><path d={`M0 0C${-r * 0.3} ${-r * 0.34} ${-r * 0.3} ${-r * 0.7} 0 ${-r}C${r * 0.3} ${-r * 0.7} ${r * 0.3} ${-r * 0.34} 0 0Z`} fill="none" stroke="#c98d4b" strokeWidth={r * 0.075} /><circle cy={-r * 0.62} r={r * 0.09} fill="#c98d4b" /></g>)}<circle r={r * 0.2} fill="#c98d4b" /><circle r={r} fill="none" stroke="#c98d4b" strokeWidth={5} /></g>;

export const M189OudWorkshop: React.FC = () => {
  const t = useT();
  const S = Array.from({length: 11}, (_, i) => { const c = Math.floor(i / 2), y0 = -46 + c * 18.4 + (i % 2) * 6, y1 = -28 + c * 11 + (i % 2) * 4, q = ((t * 2 - c * 0.09) % 1 + 1) % 1, amp = i === 10 ? 0 : 10 * Math.exp(-q * 4.2) * Math.min(1, q * 30) , v = Math.sin(TAU * t * 40 + c) * amp; return {i, y0, y1, v, amp, w: 5 - c * 0.55}; });
  return (
    <AbsoluteFill style={{background: '#3b2010'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b97b3c" /><stop offset="0.5" stopColor="#6d3d1b" /><stop offset="1" stopColor="#2a1408" /></linearGradient>
          <linearGradient id="sp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe2a4" /><stop offset="0.5" stopColor="#e9b566" /><stop offset="1" stopColor="#b2742f" /></linearGradient>
          <linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b3b22" /><stop offset="0.3" stopColor="#3a1b0d" /><stop offset="1" stopColor="#160803" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stopColor="#ffe9b4" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe9b4" stopOpacity="0" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f2ea" /><stop offset="1" stopColor="#7c7a70" /></linearGradient>
          <clipPath id="bd"><path d={BODY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BR.map((b, i) => { const l = Math.max(0, 1 - Math.hypot(b.x - 300, b.y - 160) / 1500); return <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M${-b.l / 2} 0q${b.l / 2} ${-b.w * 0.5} ${b.l} 0`} stroke={b.k < 0.35 ? '#2f170a' : b.k < 0.7 ? '#a3622c' : '#e2a55a'} strokeWidth={b.w} strokeLinecap="round" fill="none" opacity={b.o * (b.k < 0.35 ? 1.1 - l : 0.35 + l * 0.9)} />; })}
        <path d="M-40 -40H420L1500 1120H260Z" fill="url(#ray)" opacity={0.42 + 0.14 * wave(t, 1)} />
        {/* rusuk kayu + acuan di belakang */}
        {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${170 + i * 46} ${900 + i * 18}) rotate(${-14 + i * 5})`} d="M-190 0C-90 -92 90 -92 190 0C90 -52 -90 -52 -190 0Z" fill={['#7b3f1c', '#c98645', '#5b2a12', '#e0ab66'][i]} stroke="#2a1208" strokeWidth={3} />)}
        {/* gambus */}
        <g transform="translate(1090 640) scale(0.84) rotate(-24)">
          <path d={BODY} fill="#0f0502" opacity={0.55} transform="translate(-10 58) scale(1.03)" /><path d="M300 -40L860 -26V46L300 60Z" fill="#0f0502" opacity={0.5} transform="translate(-14 54)" />
          <path d={BODY} fill="#5b2a12" transform="translate(-6 16) scale(1.02)" /><path d={BODY} fill="url(#sp)" stroke="#3a1a0a" strokeWidth={9} />
          <g clipPath="url(#bd)">{GR.map((g, i) => <path key={i} d={`M-360 ${g.y}C-150 ${g.y + g.b} 100 ${g.y - g.b} 340 ${g.y}`} stroke="#8a4d1c" strokeWidth={g.w} opacity={g.o} fill="none" />)}<path d="M-320 -90C-280 -200 -160 -236 -60 -226" stroke="#fff3cf" strokeWidth={26} opacity={0.4} fill="none" strokeLinecap="round" /><path d="M330 -56C300 -50 250 -46 190 -58V58C250 46 300 50 330 56Z" fill="#3a1b0d" /></g>
          <path d={BODY} fill="none" stroke="#f0d49c" strokeWidth={4} strokeDasharray="12 7" transform="scale(0.955)" />
          <g transform="translate(20 0)">{ROS(82, 12)}</g><g transform="translate(-128 -122)">{ROS(36, 8)}</g><g transform="translate(-128 122)">{ROS(36, 8)}</g>
          {/* leher + kepala pasak */}
          <path d="M286 -56L800 -38V38L286 56Z" fill="url(#nk)" stroke="#1c0b04" strokeWidth={3} /><path d="M300 -46L796 -31" stroke="#b9744a" strokeWidth={5} opacity={0.7} />
          <g transform="translate(800 0) rotate(-62)"><path d="M-30 -30L290 -20C312 -18 312 22 290 24L-20 42Z" fill="url(#nk)" stroke="#1c0b04" strokeWidth={3} />{Array.from({length: 5}, (_, i) => <g key={i}>{[-1, 1].map((s) => <g key={s} transform={`translate(${36 + i * 50 + (s > 0 ? 18 : 0)} ${s * 28})`}><path d={`M-5 0L-4 ${s * 32}H4L5 0Z`} fill="#c98d4b" /><path d={`M-16 ${s * 34}C-20 ${s * 62} 20 ${s * 62} 16 ${s * 34}Z`} fill="#2a1208" stroke="#c98d4b" strokeWidth={2.5} /></g>)}</g>)}</g>
          <rect x={790} y={-40} width={15} height={80} rx={4} fill="#fbf1da" />
          {/* jambatan + tali */}
          <path d="M-252 -76H-216V76H-252C-262 40 -262 -40 -252 -76Z" fill="#3a1a0a" stroke="#120703" strokeWidth={3} />
          {S.map((s) => <g key={s.i}><path d={`M-232 ${s.y0 + 6}L796 ${s.y1 + 6}`} stroke="#120703" strokeWidth={3.5} opacity={0.3} />{s.amp > 0.5 && <path d={`M-232 ${s.y0}Q282 ${(s.y0 + s.y1) / 2 - s.amp * 2} 796 ${s.y1}Q282 ${(s.y0 + s.y1) / 2 + s.amp * 2} -232 ${s.y0}Z`} fill="#fff1c6" opacity={0.28} />}<path d={`M-232 ${s.y0}Q282 ${(s.y0 + s.y1) / 2 + s.v * 2} 796 ${s.y1}`} stroke={s.i < 5 ? '#e9c98a' : '#fdf6e4'} strokeWidth={s.w} fill="none" /></g>)}
          {S.map((s) => <circle key={s.i} cx={-232} cy={s.y0} r={5} fill="#e8c98f" />)}
        </g>
        {/* pahat, tatal */}
        <g transform="translate(560 985) rotate(8)"><path d="M-220 22H230V44H-220Z" fill="#0f0502" opacity={0.4} /><path d="M-230 -8L-210 -14H-60V14H-230Z" fill="url(#st)" /><path d="M-60 -20H-40V20H-60Z" fill="#d9a53a" /><path d="M-40 -22C40 -38 160 -36 226 -18C244 -8 244 8 226 18C160 36 40 38 -40 22Z" fill="#9b5226" /><path d="M-20 -14C60 -26 150 -24 210 -10" stroke="#eab071" strokeWidth={8} strokeLinecap="round" fill="none" /></g>
        {Array.from({length: 11}, (_, i) => <path key={i} transform={`translate(${860 + i * 92} ${1000 + ((i * 31) % 50)}) rotate(${i * 67 + wave(t, 1, i / 11) * 4}) scale(${0.7 + (i % 3) * 0.2})`} d="M0 0C24 -34 66 -20 60 12C54 34 22 32 22 12C22 0 40 -2 42 10" stroke={i % 2 ? '#f0c680' : '#c98645'} strokeWidth={11} fill="none" strokeLinecap="round" />)}
        {MO.map((m, i) => { const l = Math.max(0.15, 1 - Math.abs(m.y - m.x * 1.02 + 100) / 700); return <circle key={i} cx={m.x + wave(t, m.k, m.p) * 34} cy={m.y + wave(t, 1, m.p * 5) * 30} r={m.s} fill="#ffe9b8" opacity={l * (0.42 + 0.25 * wave(t, m.k, m.p * 3))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
