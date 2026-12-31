import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: kelapa muda berstraw terapung atas ombak berjalur. Ruang teks langit atas. */
const wy = (x: number, t: number, L: { y: number; a: number; k: number; w: number; p: number }) => L.y + Math.sin(TAU * (x / L.w - L.k * t + L.p)) * L.a + Math.sin(TAU * (x / (L.w * 0.5) - L.k * 2 * t + L.p * 2)) * L.a * 0.22;
const LAY = [
  {y: 640, a: 12, k: 1, w: 960, p: 0.1, c: '#4fb7ad', e: '#d6f0dc'}, {y: 690, a: 18, k: 1, w: 960, p: 0.4, c: '#2f9c9c', e: '#a9e2d2'}, {y: 750, a: 24, k: 1, w: 960, p: 0.75, c: '#1b7f88', e: '#7fd0c4'},
  {y: 830, a: 32, k: 1, w: 960, p: 0.05, c: '#12646f', e: '#5cb8b2'}, {y: 930, a: 34, k: 1, w: 960, p: 0.5, c: '#0d4c58', e: '#3f9c9c'}, {y: 1010, a: 30, k: 1, w: 960, p: 0.85, c: '#093944', e: '#2c7d84'},
];
const Wave: React.FC<{l: (typeof LAY)[0]; t: number}> = ({l, t}) => {
  const pts = Array.from({length: 97}, (_, i) => `${i * 20} ${wy(i * 20, t, l).toFixed(1)}`).join('L');
  return (
    <g>
      <path d={`M0 ${H}L${pts}L${W} ${H}Z`} fill={l.c} /><path d={`M${pts}`} stroke={l.e} strokeWidth={7} fill="none" />
      {[24, 42].map((o, k) => <path key={o} d={`M${pts}`} transform={`translate(0 ${o})`} stroke={l.e} strokeWidth={3.5 - k} fill="none" strokeDasharray={k ? '60 100 30 50' : '140 60 40 80'} strokeDashoffset={-l.k * l.w * t} opacity={0.45} strokeLinecap="round" />)}
    </g>
  );
};
const Palm: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#1d5f58">
    <path d="M-9 0C-2 -80 10 -150 44 -218L56 -212C28 -144 14 -76 12 0Z" />
    <g transform="translate(50 -214)">{[-176, -146, -110, -72, -38, -6, 28].map((a, i) => <g key={i} transform={`rotate(${a + wave(t, 2, ph + i * 0.08) * 4})`}><path d="M0 -4C40 -30 90 -26 128 16C110 10 104 14 98 6C90 14 82 4 76 4C66 12 60 2 52 2C42 10 36 2 28 4C18 10 10 6 0 6Z" /></g>)}</g>
  </g>
);

export const F107CoconutWave: React.FC = () => {
  const t = useT(), cx = 960, L = LAY[3];
  const y = wy(cx, t, L), sl = (Math.atan2(wy(cx + 130, t, L) - wy(cx - 130, t, L), 260) * 180) / Math.PI;
  const r = mulberry32(3);
  return (
    <AbsoluteFill style={{background: '#f8e3b6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="co" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#b9d45e" /><stop offset="0.45" stopColor="#7fb03f" /><stop offset="1" stopColor="#3c7a34" /></linearGradient>
          <clipPath id="cc"><path d="M-214 -34C-226 -150 -128 -214 0 -214C128 -214 226 -150 214 -34C204 92 110 196 0 200C-110 196 -204 92 -214 -34Z" /></clipPath>
          <pattern id="gp" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="3" cy="3" r="1" fill="#7b5a2a" opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f8e3b6" />
        {[['#f6d596', 470], ['#f3bf77', 530], ['#ee9f62', 580], ['#e67f57', 618]].map(([c, yy]) => <rect key={c} y={yy as number} width={W} height={300} fill={c as string} />)}
        {/* awan jalur retro */}
        {[[260, 300, 1], [1590, 240, 1.15], [1330, 420, 0.7], [560, 440, 0.6]].map(([x, yy, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 34} ${yy}) scale(${s})`}><rect x={-150} y={0} width={300} height={22} rx={11} fill="#fff6dd" /><rect x={-84} y={-28} width={210} height={22} rx={11} fill="#fff6dd" /><rect x={-60} y={28} width={260} height={14} rx={7} fill="#f7c98a" /></g>)}
        <path d="M1430 650C1480 590 1560 566 1660 566C1780 566 1870 596 1960 650Z" fill="#2c7a6b" /><path d="M1500 650C1560 612 1640 598 1720 600C1800 604 1880 624 1940 650Z" fill="#d9b36a" />
        <Palm x={1620} y={584} s={1} t={t} ph={0.1} /><Palm x={1740} y={590} s={0.8} t={t} ph={0.5} />
        <path d="M-40 650C20 604 110 590 200 600C280 610 330 630 350 650Z" fill="#2c7a6b" /><Palm x={150} y={606} s={0.72} t={t} ph={0.3} />
        {LAY.slice(0, 3).map((l, i) => <Wave key={i} l={l} t={t} />)}
        <g transform={`translate(${cx} ${y - 66}) rotate(${sl * 0.9})`}>
          {/* straw + payung + bunga di belakang bibir */}
          <g><path d="M34 -150L112 -372L196 -398" stroke="#9c2f2b" strokeWidth={26} fill="none" strokeLinejoin="round" /><path d="M34 -150L112 -372L196 -398" stroke="#fff1d2" strokeWidth={19} fill="none" strokeLinejoin="round" /><path d="M34 -150L112 -372L196 -398" stroke="#e2573f" strokeWidth={19} fill="none" strokeDasharray="20 20" strokeLinejoin="round" /></g>
          <g transform={`rotate(${-24 + wave(t, 2) * 3} -60 -170)`}><path d="M-60 -170V-420" stroke="#8a5a2b" strokeWidth={8} strokeLinecap="round" /><path d="M-60 -414C-130 -410 -190 -372 -206 -318C-172 -334 -140 -332 -120 -318C-100 -334 -78 -334 -60 -320C-42 -334 -20 -334 0 -318C20 -332 52 -334 86 -318C70 -372 10 -410 -60 -414Z" fill="#e2573f" /><path d="M-60 -414C-96 -400 -118 -360 -120 -318C-100 -334 -78 -334 -60 -320C-42 -334 -20 -334 0 -318C-2 -360 -24 -400 -60 -414Z" fill="#ffd36b" /></g>
          <g clipPath="url(#cc)">
            <rect x={-240} y={-230} width={480} height={450} fill="url(#co)" />
            {Array.from({length: 26}, (_, i) => { const x = -200 + i * 16; return <path key={i} d={`M${x * 0.7} -200Q${x * 1.3} 0 ${x * 0.6} 210`} stroke={i % 3 ? '#d6e88a' : '#2f6a2e'} strokeWidth={i % 3 ? 2 : 3.5} fill="none" opacity={0.4} strokeDasharray={`${40 + r() * 80} ${12 + r() * 30}`} />; })}
            <path d="M120 -220C260 -120 260 120 60 220H260V-220Z" fill="#23592c" opacity={0.42} />
          </g>
          <ellipse cy={-168} rx={132} ry={42} fill="#f4e7c2" /><ellipse cy={-166} rx={112} ry={32} fill="#fffaf0" /><ellipse cy={-160} rx={92} ry={23} fill="#bfe3dc" /><path d={`M-70 ${-160 + wave(t, 3) * 2}Q-30 ${-168 + wave(t, 3, 0.3) * 3} 10 ${-160 + wave(t, 3, 0.5) * 2}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* bahagian depan straw + tangkai masuk air */}
          <path d="M24 -160L60 -222" stroke="#fff1d2" strokeWidth={19} /><path d="M31 -172L45 -196" stroke="#e2573f" strokeWidth={19} />
          <g transform={`translate(-112 -152) rotate(${wave(t, 1, 0.2) * 8})`}>{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0C-34 -20 -34 -66 -4 -74C30 -70 32 -22 0 0Z" fill="#fff8e6" /><path d="M0 0C-12 -14 -12 -36 -2 -44C12 -36 12 -14 0 0Z" fill="#ffc94a" /></g>)}</g>
        </g>
        {/* percikan di pinggir kelapa */}
        {Array.from({length: 16}, (_, i) => { const u = (t * 2 + i / 16) % 1, sd = i % 2 ? 1 : -1, x = cx + sd * (190 + u * (60 + (i % 5) * 26)), yy = y - Math.sin(u * Math.PI) * (50 + (i % 4) * 26) + 20; return <circle key={i} cx={x} cy={yy} r={(4 + (i % 3) * 3) * Math.sin(u * Math.PI)} fill="#d6f0dc" />; })}
        {LAY.slice(3).map((l, i) => <Wave key={i} l={l} t={t} />)}
        <rect width={W} height={H} fill="url(#gp)" />
      </svg>
    </AbsoluteFill>
  );
};
