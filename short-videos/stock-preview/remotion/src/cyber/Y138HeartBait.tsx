import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 3D berkilat: lolipop hati yang manis, tetapi batangnya mata kail keluli. */
const HT = 'M0 250C-120 160 -300 40 -300 -110C-300 -230 -200 -290 -110 -270C-50 -256 -14 -210 0 -170C14 -210 50 -256 110 -270C200 -290 300 -230 300 -110C300 40 120 160 0 250Z';
const r0 = mulberry32(138);
const SUG = Array.from({length: 40}, () => ({x: r0() * W, y: r0() * H, s: 6 + r0() * 20, p: r0(), k: 1 + Math.floor(r0() * 2)}));

export const Y138HeartBait: React.FC = () => {
  const t = useT();
  const q = wave(t, 1), tilt = q * 5, beat = 1 + 0.035 * Math.max(0, wave(t, 4)) ** 3;
  return (
    <AbsoluteFill style={{background: '#ffb3c9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".34" cy=".42" r=".85"><stop offset="0" stopColor="#ffe3ec" /><stop offset=".5" stopColor="#ffb0c8" /><stop offset="1" stopColor="#e86a97" /></radialGradient>
          <radialGradient id="ht" cx=".34" cy=".26" r=".85"><stop offset="0" stopColor="#ff9db4" /><stop offset=".3" stopColor="#ff4470" /><stop offset=".7" stopColor="#d3124a" /><stop offset="1" stopColor="#7c0530" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#66738a" /><stop offset=".3" stopColor="#ffffff" /><stop offset=".6" stopColor="#a5b1c6" /><stop offset="1" stopColor="#4a566c" /></linearGradient>
          <radialGradient id="bb" cx=".34" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#ff9cbc" /><stop offset="1" stopColor="#dd4a7f" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><clipPath id="hc"><path d={HT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SUG.map((s, i) => <g key={i} transform={`translate(${s.x + wave(t, 1, s.p) * 22} ${s.y + wave(t, s.k, s.p + 0.2) * 26})`} opacity={0.85}><circle cx={s.s * 0.4} cy={s.s * 0.6} r={s.s} fill="#c4366b" opacity={0.18} /><circle r={s.s} fill="url(#bb)" /></g>)}
        <g transform={`translate(660 520) rotate(${tilt}) scale(1.12)`}>
          <g opacity={0.2}><path d={HT} fill="#8c1244" transform="translate(50 60)" /></g>
          {/* batang kail */}
          <g fill="none" strokeLinecap="round"><path d="M0 200V400C0 510 170 510 170 400V350" stroke="#8c1244" strokeWidth={34} opacity={0.25} transform="translate(34 30)" /><path d="M0 200V400C0 510 170 510 170 400V350" stroke="#3c475c" strokeWidth={36} /><path d="M0 200V400C0 510 170 510 170 400V350" stroke="#aeb9cd" strokeWidth={27} /><path d="M-6 200V400C-4 516 176 518 165 400V352" stroke="#fff" strokeWidth={8} opacity={0.9} /></g><path d="M150 366L172 262L188 366L212 400L176 392Z" fill="#aeb9cd" stroke="#3c475c" strokeWidth={5} strokeLinejoin="round" /><path d="M166 360L172 290" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
          <g transform={`scale(${beat})`}>
            <path d={HT} fill="#5d0424" transform="translate(12 16)" /><path d={HT} fill="url(#ht)" />
            <g clipPath="url(#hc)">
              {Array.from({length: 8}, (_, i) => { const a = i * 45 + t * 45; return <path key={i} transform={`translate(0 -40) rotate(${a})`} d="M0 0C60 -40 150 -30 220 60C290 150 360 170 460 150L440 270C330 270 230 220 170 130C120 60 60 20 0 0Z" fill="#fff" opacity={0.2} />; })}
              <path d={`M${-700 + ((t * 2) % 1) * 1400} -400L${-560 + ((t * 2) % 1) * 1400} -400L${-760 + ((t * 2) % 1) * 1400} 400L${-900 + ((t * 2) % 1) * 1400} 400Z`} fill="#fff" opacity={0.3} />
            </g>
            <path d="M-262 -130C-260 -210 -190 -254 -124 -244C-90 -238 -66 -222 -50 -200C-110 -214 -190 -190 -218 -110C-228 -80 -262 -90 -262 -130Z" fill="url(#gs)" /><ellipse cx={176} cy={-206} rx={56} ry={26} fill="#fff" opacity={0.45} transform="rotate(20 176 -206)" /><path d="M-190 40C-140 110 -60 170 0 214" stroke="#ff9db4" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.5} />
          </g>
          {/* titisan sirap */}
          {[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1, f = Math.max(0, u - 0.45) / 0.55; return <g key={i}><path d={`M0 ${236 + 40 * Math.min(1, u / 0.45)}C-10 ${250} -16 ${262} 0 ${266}Z`} fill="#d3124a" /><path transform={`translate(${-34} ${250 + f * f * 520}) scale(${Math.min(1, u / 0.45) * 0.9})`} d="M0 -30C16 -4 20 8 0 18C-20 8 -16 -4 0 -30Z" fill="#e01c52" opacity={u < 0.97 ? 1 : 0} /></g>; })}
          {/* reben */}
          <g transform="translate(0 292)"><path d={`M0 0C-60 -60 -150 -50 -140 0C-134 46 -50 40 0 0C50 40 134 46 140 0C150 -50 60 -60 0 0Z`} fill="#fff4f8" stroke="#f0a0be" strokeWidth={6} /><path d={`M-6 6C-30 60 ${-60 + wave(t, 2) * 14} 90 ${-90 + wave(t, 2) * 22} 140M6 6C30 50 ${40 + wave(t, 2, 0.2) * 12} 70 ${64 + wave(t, 2, 0.2) * 16} 100`} stroke="#fff4f8" strokeWidth={17} fill="none" strokeLinecap="round" /><circle r={21} fill="#ffd6e4" stroke="#f0a0be" strokeWidth={6} /></g>
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = TAU * (i / 6 + t), k = Math.max(0, wave(t, 3, i * 0.17)); return <path key={i} transform={`translate(${660 + Math.cos(a) * 480} ${470 + Math.sin(a) * 350}) scale(${k})`} d="M0 -46L10 -10L46 0L10 10L0 46L-10 10L-46 0L-10 -10Z" fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
