import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bantal data koyak: "bulu" berbentuk dokumen kecil melayang keluar dari jahitan. Rupa plush lembut. */
const R = mulberry32(19);
const F = Array.from({length: 62}, () => ({p: R(), k: 1 + (R() > 0.75 ? 1 : 0), dx: 120 + R() * 900, up: 150 + R() * 470, s: 0.45 + R() * 0.85, ph: R(), ty: R(), v: R() > 0.5 ? 1 : -1}));
const FL = Array.from({length: 30}, () => ({x: 940 + R() * 860, y: 880 + R() * 130, r: R() * 360, s: 0.5 + R() * 0.6, ty: R()}));
const Doc: React.FC<{ty: number}> = ({ty}) => ty > 0.45 ? (
  <g><path d="M-26 -34Q0 -40 18 -34L30 -20Q33 6 29 34Q0 39 -27 34Q-32 0 -26 -34Z" fill="#fffaf2" /><path d="M18 -34L17 -19L30 -20Z" fill="#cfc0ea" /><path d="M-16 -14H12M-16 2H18M-16 18H8" stroke="#b9a5e2" strokeWidth={5.5} strokeLinecap="round" /></g>
) : (
  <g><path d="M0 44C-3 16 -2 -14 6 -44" stroke="#cbb6ee" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M6 -46C-24 -30 -30 10 -8 34C-2 20 2 26 4 32C28 8 26 -26 6 -46Z" fill="#fff6ee" /><path d="M6 -44C2 -14 -2 14 -3 32M2 -16L-14 -8M2 -4L18 -14M0 8L-15 16M1 14L16 6" stroke="#d9c9f2" strokeWidth={3} fill="none" /></g>
);

export const Y207TornPillow: React.FC = () => {
  const t = useT();
  const br = 1 + 0.035 * wave(t, 2), op = 1 + 0.22 * wave(t, 2);
  const pil = 'M190 470C250 400 330 470 560 440C800 410 900 380 960 440C1010 500 950 560 962 690C972 800 1020 860 960 910C890 960 800 890 570 912C360 930 260 980 200 920C150 860 220 800 208 690C198 580 140 530 190 470Z';
  return (
    <AbsoluteFill style={{background: '#8e7cc9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#b9a6e8" /><stop offset="0.55" stopColor="#8f7bd0" /><stop offset="1" stopColor="#6552a8" /></linearGradient>
          <radialGradient id="lt" cx="0.2" cy="0.05" r="0.9"><stop offset="0" stopColor="#fff0dc" stopOpacity="0.75" /><stop offset="1" stopColor="#fff0dc" stopOpacity="0" /></radialGradient>
          <radialGradient id="pg" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff1e2" /><stop offset="0.45" stopColor="#f7d3cc" /><stop offset="0.8" stopColor="#d99db4" /><stop offset="1" stopColor="#a56a9b" /></radialGradient>
          <linearGradient id="bd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#eadff9" /><stop offset="0.5" stopColor="#bba8e6" /><stop offset="1" stopColor="#8f79cb" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3b2a7a" stopOpacity="0.6" /><stop offset="1" stopColor="#3b2a7a" stopOpacity="0" /></radialGradient>
          <radialGradient id="hole"><stop offset="0" stopColor="#fff8e8" /><stop offset="0.6" stopColor="#f7dcb6" /><stop offset="1" stopColor="#a56a7b" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kepala katil berbutang */}
        {Array.from({length: 7}, (_, i) => <g key={i}><path d={`M${i * 300 - 100} 640V250C${i * 300 - 100} 120 ${i * 300 + 190} 120 ${i * 300 + 190} 250V640Z`} fill={i % 2 ? '#8571c8' : '#8b78cd'} /><path d={`M${i * 300 - 84} 560V255C${i * 300 - 84} 170 ${i * 300 + 20} 150 ${i * 300 + 50} 150`} stroke="#c9baf0" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" /><circle cx={i * 300 + 45} cy={330} r={14} fill="#6a56b4" /><circle cx={i * 300 + 42} cy={326} r={8} fill="#b9a8ea" /></g>)}
        <rect width={W} height={H} fill="url(#lt)" />
        <path d="M0 800C300 740 620 830 960 800C1300 770 1600 820 1920 780V1080H0Z" fill="url(#bd)" />
        {[850, 920, 1000].map((y, i) => <path key={y} d={`M${900 + i * 120} ${y}C${1200} ${y - 40 + wave(t, 1, i * 0.3) * 6} ${1500} ${y + 40} 1920 ${y - 20}`} stroke="#8f79cb" strokeWidth={9} fill="none" opacity={0.5} />)}
        {FL.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.r + wave(t, 1, i * 0.1) * 5}) scale(${f.s} ${f.s * 0.62})`}><g transform="translate(6 14)" opacity={0.25}><ellipse rx={32} ry={36} fill="#4b3a96" /></g><Doc ty={f.ty} /></g>)}
        <ellipse cx={590} cy={930} rx={520} ry={80} fill="url(#sh)" />
        <g transform={`translate(580 700) scale(${br} ${2 - br}) translate(-580 -700)`}>
          <path d={pil} fill="url(#pg)" />
          <path d={pil} fill="none" stroke="#fff3ea" strokeWidth={9} strokeDasharray="22 15" opacity={0.75} transform="translate(580 690) scale(0.93 0.9) translate(-580 -690)" />
          <path d="M240 500C330 560 380 560 470 548M250 890C330 830 400 820 480 838M930 890C860 840 800 830 730 842" stroke="#b9789f" strokeWidth={13} fill="none" opacity={0.42} strokeLinecap="round" />
          <path d="M300 520C420 560 520 500 640 520" stroke="#fff" strokeWidth={28} opacity={0.35} fill="none" strokeLinecap="round" />
          {[[420, 700], [560, 780], [640, 650], [400, 820], [330, 620]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.8)`} fill="none" stroke="#c886a8" strokeWidth={8} opacity={0.6}><path d="M-34 22C-58 20 -54 -12 -30 -10C-24 -38 18 -36 22 -10C48 -14 52 20 28 22Z" strokeLinejoin="round" /></g>)}
          {/* koyakan */}
          <g transform={`translate(800 600) rotate(28) scale(1 ${op})`}>
            <path d="M-170 6C-110 -52 -60 -40 -20 -62C40 -50 90 -56 170 0C100 46 60 40 10 60C-50 46 -110 50 -170 6Z" fill="url(#hole)" />
            {[-110, -60, -10, 45, 95].map((x, i) => <circle key={x} cx={x} cy={Math.sin(i * 2) * 12} r={34} fill="#fffaf0" />)}
            <path d="M-170 6L-128 -30L-100 -26L-74 -46L-40 -44L-20 -62L20 -48L58 -56L90 -42L120 -36L170 0M-170 6L-120 40L-88 36L-50 50L-20 46L10 60L50 44L92 42L130 20L170 0" stroke="#a5608d" strokeWidth={8} fill="none" strokeLinejoin="round" />
            {[-120, -70, -25, 30, 80, 125].map((x, i) => <path key={x} d={`M${x} -44q${8 * wave(t, 3, i * 0.2)} -24 ${12} -34M${x} 44q${8 * wave(t, 3, i * 0.3)} 20 ${-8} 34`} stroke="#fff3ea" strokeWidth={5} fill="none" strokeLinecap="round" />)}
          </g>
        </g>
        {F.map((f, i) => {
          const u = (f.p + t * f.k) % 1, e = 1 - (1 - u) ** 2;
          const x = 800 + f.dx * e + 46 * wave(t, f.k * 2, f.ph), y = 600 - f.up * Math.sin(Math.PI * Math.min(1, u * 0.95)) * (1 - 0.25 * u) + u * u * 330;
          const s = f.s * Math.min(1, u * 6) * Math.min(1, (1 - u) * 7);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${40 * Math.sin(TAU * (t * f.k * 2 + f.ph)) + f.ph * 360 + 360 * f.v * u}) scale(${s} ${s * (0.72 + 0.28 * Math.cos(TAU * (u * 2 + f.ph)))})`}><Doc ty={f.ty} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
