import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(190);
const MU = [[1420, 640, 0.42, 0.7], [220, 660, 0.5, 0.3], [1040, 700, 0.55, 0.5], [420, 860, 0.95, 0.15], [1010, 900, 0.72, 0.8], [700, 940, 1.5, 0]];
const SPO = Array.from({length: 130}, () => ({m: Math.floor(r() * MU.length), p: r(), k: 1 + Math.floor(r() * 2), dx: (r() - 0.5) * 2, w: r(), s: 1.8 + r() * 4.5, h: 0.5 + r() * 0.8, c: r()}));
const TR = Array.from({length: 16}, (_, i) => ({x: i * 135 - 40 + r() * 60, w: 40 + r() * 60, d: i % 3}));
/** Hutan litar gelap: cendawan bercahaya mengembang dan menghembus spora malware, miselium di tanah berdenyut seperti jejak data. */
export const Y090MushroomSpores: React.FC = () => {
  const t = useT();
  const M: React.FC<{x: number; y: number; s: number; p: number; big: boolean}> = ({x, y, s, p, big}) => { const pu = wave(t, 2, p), op = 1 + 0.05 * pu, g = 0.7 + 0.3 * pu; return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-250} r={430} fill="url(#og)" opacity={0.5 * g} />
      <ellipse cx={0} cy={6} rx={130} ry={22} fill="#03100f" opacity={0.7} />
      <path d="M-40 4C-22 -90 -30 -180 -24 -262H26C32 -170 26 -90 50 4C20 16 -16 16 -40 4Z" fill="url(#sm)" /><path d="M-18 -10C-6 -90 -12 -170 -10 -250" stroke="#ffe3b8" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d="M-46 -186C-20 -168 24 -168 50 -188L56 -168C30 -140 -26 -140 -52 -166Z" fill="#e8b98a" opacity={0.85} />
      <g transform={`translate(0 -262) scale(${op} ${1 + 0.075 * pu})`}>
        <path d="M-176 10C-120 52 120 52 176 10C120 -14 -120 -14 -176 10Z" fill="#7a2c10" />{Array.from({length: 27}, (_, i) => { const u = (i - 13) / 13; return <path key={i} d={`M${u * 24} -4Q${u * 110} ${20} ${u * 166} ${12 + 25 * (1 - u * u)}`} stroke={i % 2 ? '#ffc27a' : '#ff9a4a'} strokeWidth={big ? 3.6 : 5} fill="none" opacity={0.6 + 0.35 * g} />; })}
        <path d="M-190 10C-196 -90 -100 -176 0 -178C100 -176 196 -90 190 10C120 -22 -120 -22 -190 10Z" fill="url(#cp)" /><path d="M-160 -30C-150 -100 -80 -150 -20 -158" stroke="#fff3d8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.65} />
        <g fill="none" stroke="#fff0b0" strokeWidth={5} strokeLinejoin="round" opacity={0.35 + 0.6 * Math.max(0, wave(t, 2, p + 0.1))}><path d="M-120 -50h40l24 -30v-34M-20 -60h36l22 26h42M60 -120v30l30 20h40M-60 -30l20 10h50" /></g>{[[-120, -50], [-56, -116], [80, -34], [130, -70], [60, -122], [-20, -60]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={9} fill="#ffe9a8" stroke="#c4501a" strokeWidth={4} />)}
      </g>
    </g>); };
  return (
    <AbsoluteFill style={{background: '#062b2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04181d" /><stop offset="0.55" stopColor="#0f5a5c" /><stop offset="1" stopColor="#06282c" /></linearGradient>
          <radialGradient id="og"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.75" /><stop offset="0.5" stopColor="#ff7a2a" stopOpacity="0.2" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="cp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc86a" /><stop offset="0.5" stopColor="#f07a2c" /><stop offset="1" stopColor="#a83212" /></linearGradient>
          <linearGradient id="sm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c98a5c" /><stop offset="0.4" stopColor="#fbe0bc" /><stop offset="1" stopColor="#8a5634" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f4a48" /><stop offset="1" stopColor="#031315" /></linearGradient>
          <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fd0c0" stopOpacity="0" /><stop offset="0.5" stopColor="#4fd0c0" stopOpacity="0.22" /><stop offset="1" stopColor="#4fd0c0" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((d) => <g key={d}>{TR.filter((q) => q.d === d).map((q, i) => { const c = ['#0f4f52', '#0a3b3f', '#052326'][d], w = q.w * (0.7 + d * 0.45), y = 700 + d * 50; return <g key={i}><path d={`M${q.x} -10C${q.x + 10} 300 ${q.x - 8} 500 ${q.x - w * 0.5} ${y}H${q.x + w * 1.5}C${q.x + w * 1.02} 500 ${q.x + w * 0.9} 300 ${q.x + w} -10Z`} fill={c} /><path d={`M${q.x + w * 0.4} 60V220l${w * 0.24} 30V420M${q.x + w * 0.68} 120V300`} stroke="#35c8b4" strokeWidth={4} fill="none" opacity={0.22 + 0.24 * Math.max(0, wave(t, 1, q.x / 900))} /><circle cx={q.x + w * 0.68} cy={116} r={6} fill="#35c8b4" opacity={0.4} /></g>; })}<rect y={520 + d * 60} width={W} height={240} fill="url(#ms)" transform={`translate(0 ${wave(t, 1, d * 0.3) * 10})`} /></g>)}
        <path d="M0 720C300 660 640 740 960 690C1300 640 1640 720 1920 680V1080H0Z" fill="url(#gd)" />
        {MU.slice(0, 3).map(([x, y, s, p], i) => <M key={i} x={x} y={y + 40} s={s} p={p} big={false} />)}
        <path d="M0 850C340 800 700 880 1060 840C1400 800 1700 860 1920 820V1080H0Z" fill="#06302f" />
        {/* miselium */}
        {[['M700 940C560 960 500 1010 380 1010S180 960 60 1000', 0], ['M700 940C840 980 960 960 1080 1000S1360 1040 1500 990S1760 960 1900 1010', 0.3], ['M420 870C330 890 260 870 150 910S40 940 -20 930', 0.6], ['M1010 910C1120 900 1240 930 1380 900S1620 890 1760 900', 0.5], ['M700 940C700 1000 760 1040 800 1090', 0.15]].map(([d, p], i) => <g key={i} fill="none" strokeLinecap="round"><path d={d as string} stroke="#0f7a70" strokeWidth={11} opacity={0.7} /><path d={d as string} stroke="#ffb45c" strokeWidth={7} strokeDasharray="34 206" strokeDashoffset={-(t * 4 + (p as number)) * 240} /></g>)}
        {MU.slice(3).map(([x, y, s, p], i) => <M key={i} x={x} y={y + 30} s={s} p={p} big={i === 2} />)}
        {SPO.map((q, i) => { const m = MU[q.m], u = (q.p + t * q.k) % 1, x = m[0] + q.dx * 150 * m[2] + q.dx * 260 * u * m[2] + 46 * Math.sin(TAU * (u * 1.5 + q.w)) * u, y = m[1] + 30 - 240 * m[2] - (u ** 0.8) * 620 * q.h * (0.5 + m[2] * 0.5); return <g key={i} opacity={Math.sin(Math.PI * u) ** 0.8}><circle cx={x} cy={y} r={q.s * 3.2} fill="#ff9a3c" opacity={0.18} /><circle cx={x} cy={y} r={q.s} fill={q.c > 0.6 ? '#fff0c0' : '#ffb45c'} /></g>; })}
        {Array.from({length: 26}, (_, i) => { const x = i * 78, h = 60 + ((i * 53) % 90), s = wave(t, 2, i * 0.09) * 10; return <path key={i} d={`M${x - 20} 1085Q${x - 10 + s * 0.4} ${1040 - h * 0.4} ${x + s} ${1050 - h}Q${x + 14 + s * 0.4} ${1040 - h * 0.4} ${x + 22} 1085Z`} fill="#021012" />; })}
      </svg>
    </AbsoluteFill>
  );
};
