import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(187), CX = 700;
const LV = Array.from({length: 24}, () => ({x: r() * W, y: r() * H, a: r() * 360, s: 0.8 + r() * 1.6, p: r(), c: Math.floor(r() * 3)}));
const CK = ['M-6 -190L16 -150L-10 -120L22 -84L-4 -46L26 -8L2 30L20 66', 'M16 -150L56 -128L66 -96', 'M-10 -120L-58 -96L-66 -64', 'M22 -84L74 -58', 'M-4 -46L-60 -22L-84 6', 'M26 -8L84 20L92 58', 'M2 30L-44 56L-52 96'];
/** Kepompong litar tergantung: malware dorman berdenyut, retakan bercahaya merebak, bayang rama-rama mengembang di dalam, kemudian reda. */
export const Y087CocoonPayload: React.FC = () => {
  const t = useT(), u = (t + 0.5) % 1, ac = ss(0.12, 0.46, u) - ss(0.6, 0.94, u), be = (Math.exp(-((((t * 5) % 1) / 0.13) ** 2)) + 0.7 * Math.exp(-(((((t * 5) % 1) - 0.27) / 0.09) ** 2)) + Math.exp(-(((((t * 5) % 1) - 1) / 0.13) ** 2))), sw = wave(t, 2) * 4 + wave(t, 10) * 1.6 * ac, g = 0.3 + 0.7 * ac, sc = 1 + 0.035 * be * (0.5 + ac);
  return (
    <AbsoluteFill style={{background: '#07201d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={600} r={1250}><stop offset="0" stopColor="#1f6a58" /><stop offset="0.35" stopColor="#0f3f38" /><stop offset="1" stopColor="#041311" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffb43c" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ff8a1e" stopOpacity="0.32" /><stop offset="1" stopColor="#ff7a1e" stopOpacity="0" /></radialGradient>
          <linearGradient id="cc" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#d9b26a" /><stop offset="0.35" stopColor="#8f6a35" /><stop offset="0.75" stopColor="#4d371c" /><stop offset="1" stopColor="#2a1d0f" /></linearGradient>
          <radialGradient id="in" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#ff9d2e" stopOpacity="0.8" /><stop offset="1" stopColor="#ff7a1e" stopOpacity="0" /></radialGradient>
          <clipPath id="cl"><path d="M0 -240C64 -236 112 -160 116 -60C120 60 74 190 0 262C-74 190 -120 60 -116 -60C-112 -160 -64 -236 0 -240Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {LV.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + wave(t, 1, l.p) * 5}) scale(${l.s})`} opacity={0.3}><path d="M0 0C40 -60 140 -70 210 0C140 70 40 60 0 0Z" fill={['#17594c', '#0f463d', '#1f6a58'][l.c]} /><path d="M0 0H200" stroke="#2f8f78" strokeWidth={4} /></g>)}
        <circle cx={CX} cy={600} r={620} fill="url(#gl)" opacity={g * (0.75 + 0.2 * be)} />
        {/* dahan */}
        <path d="M-40 150C240 230 520 200 760 214C1080 232 1400 150 1960 210V280C1400 230 1100 300 760 280C500 268 240 300 -40 230Z" fill="#2b2118" /><path d="M-40 160C240 240 520 210 760 224C1080 242 1400 160 1960 220" stroke="#8a6a45" strokeWidth={9} fill="none" /><path d="M0 200C300 270 600 236 900 252M1000 262C1300 236 1600 216 1920 250" stroke="#120c08" strokeWidth={5} fill="none" opacity={0.7} /><path d="M1180 240C1260 130 1330 90 1440 40M320 226C280 130 220 80 130 30" stroke="#2b2118" strokeWidth={24} fill="none" strokeLinecap="round" />
        {[[1440, 40, -20], [1370, 78, 60], [1290, 122, -70], [130, 30, 190], [210, 84, 110], [1560, 220, 40], [1720, 216, -40], [420, 236, 70], [1060, 250, 60]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.13) * 6})`}><path d="M0 0C34 -54 120 -58 170 0C120 58 34 54 0 0Z" fill={i % 2 ? '#2f8a63' : '#3fa574'} /><path d="M0 0C50 8 120 6 170 0C120 58 34 54 0 0Z" fill="#17594c" opacity={0.6} /><path d="M4 0H164M40 0l24 -28M80 0l26 -28M40 0l24 28M80 0l26 28" stroke="#a9e0b8" strokeWidth={3} opacity={0.55} /></g>)}
        {/* kepompong */}
        <g transform={`rotate(${sw} ${CX} 256)`}>
          {[-26, -9, 8, 24].map((x, i) => <path key={x} d={`M${CX + x} ${250 + i * 2}Q${CX + x * 0.7} 310 ${CX + x * 0.16} 372`} stroke="#e8d3a0" strokeWidth={5} fill="none" opacity={0.85} />)}<ellipse cx={CX} cy={262} rx={46} ry={13} fill="#c9ab70" />
          <g transform={`translate(${CX} 608) scale(${sc} ${1 + 0.012 * be})`}>
            <path d="M0 -240C64 -236 112 -160 116 -60C120 60 74 190 0 262C-74 190 -120 60 -116 -60C-112 -160 -64 -236 0 -240Z" fill="url(#cc)" />
            <g clipPath="url(#cl)"><ellipse cy={6} rx={150} ry={250} fill="url(#in)" opacity={0.15 + 0.85 * ac} />
              <g opacity={0.15 + 0.75 * ac} fill="#2a0f04">{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (0.7 + 0.24 * ac + 0.06 * wave(t, 10) * ac)} 1)`}><path d="M6 -40C50 -130 110 -140 112 -70C112 -20 60 10 6 4Z" /><path d="M6 6C60 10 96 50 80 110C50 140 14 80 6 40Z" /></g>)}<ellipse cy={10} rx={12} ry={84} /><circle cy={-86} r={17} /><path d="M-6 -100Q-24 -136 -44 -140M6 -100Q24 -136 44 -140" stroke="#2a0f04" strokeWidth={6} fill="none" /></g>
              {[-176, -112, -44, 26, 96, 162].map((y, i) => <path key={y} d={`M-130 ${y}Q0 ${y + 46} 130 ${y - 6}`} stroke="#2a1d0f" strokeWidth={9} fill="none" opacity={0.6 - 0.2 * ac} strokeDasharray={i % 2 ? '60 8' : undefined} />)}
              {[-170, -106, -38, 32, 102].map((y) => <path key={y} d={`M-116 ${y + 8}Q-40 ${y + 40} 30 ${y + 34}`} stroke="#ffe3a8" strokeWidth={5} fill="none" opacity={0.4} />)}
              {/* jejak litar */}
              <g fill="none" stroke="#5dffc4" strokeWidth={5} strokeLinejoin="round" opacity={0.75 - 0.45 * ac + 0.2 * be}><path d="M-84 -120V-70L-54 -40V10M80 -150V-100L48 -70M-90 40L-60 70V130L-30 160M88 0V50L60 80V120M0 180V220" /></g>{[[-54, 12], [48, -68], [-30, 162], [60, 122], [-84, -122], [80, -152]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={8} fill="#08211d" stroke="#5dffc4" strokeWidth={5} opacity={0.9 - 0.4 * ac} />)}
            </g>
            {/* retakan */}
            {CK.map((d, i) => { const k = ss(0.05 + i * 0.09, 0.4 + i * 0.09, ac); return k > 0.01 && <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${k * 330} 400`}><path d={d} stroke="#ff9d2e" strokeWidth={24} opacity={0.35} /><path d={d} stroke="#ffd98a" strokeWidth={11} /><path d={d} stroke="#fff" strokeWidth={5} /></g>; })}
            <path d="M-86 -150C-60 -204 -34 -222 -10 -226" stroke="#ffe9bf" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />
          </g>
        </g>
        {Array.from({length: 40}, (_, i) => { const v = (i * 0.0617 + t * (1 + (i % 2))) % 1, a = i * 2.4; return <circle key={i} cx={CX + Math.cos(a) * (70 + v * 460) + wave(v, 2, i * 0.2) * 20} cy={610 + Math.sin(a) * (80 + v * 260) - v * 160} r={(2.5 + (i % 4)) * (1 - v * 0.5)} fill={i % 3 ? '#ffd98a' : '#7dffd0'} opacity={Math.sin(Math.PI * v) * (0.3 + 0.7 * ac)} />; })}
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={1050 + ((i * 173) % 840) + 40 * Math.sin(TAU * (t + i * 0.21))} cy={380 + ((i * 97) % 600) + 26 * Math.sin(TAU * (t * 2 + i * 0.37))} r={6} fill="#d8ff8a" opacity={0.35 + 0.5 * Math.max(0, wave(t, 2, i * 0.29))} />)}
      </svg>
    </AbsoluteFill>
  );
};
