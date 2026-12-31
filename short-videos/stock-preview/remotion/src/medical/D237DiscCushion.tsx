import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 3D lembut: cakera gel antara dua badan vertebra pastel ditekan dan melantun seperti kusyen. */
export const D237DiscCushion: React.FC = () => {
  const t = useT(), c = (t * 3 + 0.18) % 1, sq = Math.max(0, Math.sin(c * Math.PI)) ** 1.6 + (c > 0.5 ? 0 : 0), wob = Math.sin(c * TAU * 3) * Math.exp(-c * 4) * 0.12;
  const s = sq - wob, dh = 92 - s * 38, bw = 330 + s * 54, top = -dh - 26, CX = 720;
  const vert = (y: number, flip: number) => (
    <g transform={`translate(0 ${y}) scale(1 ${flip})`}>
      {/* taju belakang */}
      <path d="M210 -196C290 -214 350 -200 404 -150C470 -96 560 -60 600 10C606 44 566 50 536 30C470 -14 420 -50 350 -66C300 -76 250 -66 210 -50Z" fill="url(#vb2)" /><path d="M250 -186C300 -196 350 -176 390 -140C440 -100 500 -70 548 -26" stroke="#e9dfff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M300 -206C310 -270 350 -300 384 -284C406 -266 390 -210 372 -178Z" fill="url(#vb2)" />
      <path d="M-262 -262C-282 -222 -238 -180 -232 -130C-228 -90 -286 -60 -290 -12C-292 22 -200 44 0 44S292 22 290 -12C286 -60 228 -90 232 -130C238 -180 282 -222 262 -262C200 -226 -200 -226 -262 -262Z" fill="url(#vb)" />
      <ellipse cy={-262} rx={264} ry={38} fill={flip > 0 ? '#f7f1ff' : '#a895cf'} /><ellipse cy={-264} rx={238} ry={30} fill={flip > 0 ? '#ffffff' : '#a895cf'} opacity={0.7} />
      <path d="M-214 -214C-196 -170 -196 -110 -240 -40" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={flip > 0 ? 0.75 : 0.35} />
      {[[-90, -130], [40, -100], [120, -150]].map(([x, y2], i) => <ellipse key={i} cx={x} cy={y2} rx={11} ry={7} fill="#a895cf" opacity={0.55} />)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f9d9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9df" /><stop offset="1" stopColor="#f5b9b4" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c8c0" /><stop offset="1" stopColor="#ee9f9c" /></linearGradient>
          <linearGradient id="vb" gradientUnits="userSpaceOnUse" x1="-290" y1="0" x2="290" y2="0"><stop offset="0" stopColor="#d9ccf0" /><stop offset="0.3" stopColor="#fbf8ff" /><stop offset="0.65" stopColor="#d5c7ee" /><stop offset="1" stopColor="#9a86c6" /></linearGradient>
          <linearGradient id="vb2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3b3e2" /><stop offset="1" stopColor="#8c78ba" /></linearGradient>
          <linearGradient id="gel" gradientUnits="userSpaceOnUse" x1="-380" y1="0" x2="380" y2="0"><stop offset="0" stopColor="#ff9c7d" /><stop offset="0.3" stopColor="#ffd9bd" /><stop offset="0.62" stopColor="#ff9377" /><stop offset="1" stopColor="#d9524f" /></linearGradient>
          <radialGradient id="nu" cx="0.42" cy="0.35" r="0.7"><stop offset="0" stopColor="#fff6c9" /><stop offset="0.5" stopColor="#ffd45c" stopOpacity="0.95" /><stop offset="1" stopColor="#ff9a4d" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#9c4550" stopOpacity="0.5" /><stop offset="1" stopColor="#9c4550" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={470} r={470} fill="#fff" opacity={0.35} /><path d="M0 900C600 880 1300 880 1920 900V1080H0Z" fill="url(#fl)" />
        <ellipse cx={CX + 40} cy={946} rx={430 + s * 30} ry={34} fill="url(#sh)" />
        <g transform={`translate(${CX} 590)`}>
          {vert(66, -1)}
          {/* cakera */}
          <path d={`M${-bw * 0.82} ${-dh}C${-bw * 1.12} ${-dh * 0.9} ${-bw * 1.12} ${38} ${-bw * 0.82} ${44}C${-bw * 0.4} ${74} ${bw * 0.4} ${74} ${bw * 0.82} ${44}C${bw * 1.12} ${38} ${bw * 1.12} ${-dh * 0.9} ${bw * 0.82} ${-dh}Z`} fill="url(#gel)" />
          {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M${-bw * (1.02 - Math.abs(q - 0.5) * 0.14)} ${-dh + (dh + 44) * q}Q0 ${-dh + (dh + 44) * q + 34} ${bw * (1.02 - Math.abs(q - 0.5) * 0.14)} ${-dh + (dh + 44) * q}`} stroke="#e8705f" strokeWidth={5} fill="none" opacity={0.6} />)}
          <ellipse cx={-10} cy={-dh * 0.4 + 22} rx={bw * 0.62} ry={(dh + 44) * 0.46} fill="url(#nu)" opacity={0.85 + s * 0.15} />
          <path d={`M${-bw * 0.86} ${-dh * 0.62}C${-bw * 0.95} ${-dh * 0.3} ${-bw * 0.95} 0 ${-bw * 0.88} 16`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} />
          <ellipse cy={-dh + 4} rx={276} ry={30} fill="#a84652" opacity={0.35} />
          {vert(top, 1)}
          {/* garis lantunan */}
          {[-1, 1].map((k) => [0, 1, 2].map((i) => <path key={`${k}${i}`} d={`M${k * (bw + 46 + i * 34 + s * 10)} ${-40 - 34 + i * -10}q${k * 26} 54 0 ${108 + i * 20}`} stroke="#fff" strokeWidth={11 - i * 2} fill="none" strokeLinecap="round" opacity={s * (0.95 - i * 0.25)} />))}
        </g>
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={1150 + ((i * 173) % 700)} cy={120 + ((i * 97) % 700)} r={8 + (i % 4) * 9} fill="#fff" opacity={0.22 + 0.12 * wave(t, 1, i * 0.13)} transform={`translate(0 ${wave(t, 1, i * 0.21) * 24})`} />)}
      </svg>
    </AbsoluteFill>
  );
};
