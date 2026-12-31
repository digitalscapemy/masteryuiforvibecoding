import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiram gergasi membuka cangkerang, mutiara bercahaya seperti bulan, dasar laut ungu. */
const CX = 960, HY = 700;
const RIBS = 11;
/** Kipas cangkerang: sudut dari kiri ke kanan, tepi beralun. sy = bukaan. */
const fan = (R: number, sy: number, a0: number, a1: number, scal: number, n = 132) => Array.from({length: n + 1}, (_, i) => {
  const u = i / n, a = a0 + (a1 - a0) * u, r = R * (0.86 + 0.14 * Math.sin(Math.PI * u)) * (1 + scal * Math.abs(Math.sin(Math.PI * RIBS * u)));
  return `${(CX + r * Math.cos(a) * 1.12).toFixed(1)} ${(HY - r * Math.sin(a) * sy).toFixed(1)}`;
});
export const M311PearlOyster: React.FC = () => {
  const t = (useT() + 0.5) % 1, o = 0.5 - 0.5 * Math.cos(TAU * t), sy = 0.42 + 0.56 * o, r = mulberry32(5), glow = 0.55 + 0.45 * o;
  const A0 = Math.PI * 1.06, A1 = -Math.PI * 0.06;
  return (
    <AbsoluteFill style={{background: '#1b1248'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.6" r="0.8"><stop offset="0" stopColor="#7a5fc0" /><stop offset="0.45" stopColor="#3f2f8c" /><stop offset="1" stopColor="#140e3c" /></radialGradient>
          <radialGradient id="in" gradientUnits="userSpaceOnUse" cx={CX} cy={HY} r="560"><stop offset="0" stopColor="#fff4f6" /><stop offset="0.3" stopColor="#ffd2e2" /><stop offset="0.55" stopColor="#c9b6f5" /><stop offset="0.8" stopColor="#8fd8e6" /><stop offset="1" stopColor="#f4d9ff" /></radialGradient>
          <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b39ae0" /><stop offset="0.5" stopColor="#6d51a8" /><stop offset="1" stopColor="#2a1c5e" /></linearGradient>
          <radialGradient id="lip" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stopColor="#ffe9ef" /><stop offset="0.6" stopColor="#e2b9e6" /><stop offset="1" stopColor="#8f78cf" /></radialGradient>
          <radialGradient id="p" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#fff6ea" /><stop offset="0.55" stopColor="#f6d8e6" /><stop offset="0.8" stopColor="#b7b3ec" /><stop offset="1" stopColor="#7f86cf" /></radialGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#fff3dc" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffdff0" stopOpacity="0.4" /><stop offset="1" stopColor="#d9c4ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdbfff" stopOpacity="0.42" /><stop offset="1" stopColor="#cdbfff" stopOpacity="0" /></linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d76c4" /><stop offset="1" stopColor="#2b1f60" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0c0728" stopOpacity="0.75" /><stop offset="1" stopColor="#0c0728" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 8}, (_, i) => { const x = i * 270 - 60 + wave(t, 1, i * 0.2) * 34; return <path key={i} d={`M${x} -10h${90 + (i % 3) * 40}L${CX + (x - CX) * 1.5 + 160} 1000H${CX + (x - CX) * 1.5 - 60}Z`} fill="url(#ray)" opacity={0.4 + 0.22 * wave(t, 1, i * 0.37)} />; })}
        <path d="M0 900Q220 820 480 880T1000 860T1500 880T1920 850V1080H0Z" fill="#33256f" />
        {/* rumput laut */}
        {[[120, 960, 1.2], [230, 990, 0.9], [330, 1000, 0.7], [1590, 990, 0.8], [1700, 980, 1.1], [1820, 960, 1.35]].map(([x, y, s], i) => { const a = wave(t, 1, i * 0.17) * 34 * s, b = wave(t, 1, i * 0.17 + 0.2) * 60 * s; return <g key={i}><path d={`M${x - 14} ${y}C${x - 30 + a} ${y - 170 * s} ${x + 40 + a} ${y - 280 * s} ${x + b} ${y - 460 * s}C${x + 66 + a} ${y - 280 * s} ${x + 14 + a} ${y - 150 * s} ${x + 16} ${y}Z`} fill={i % 2 ? '#4a3c9b' : '#2f2674'} />{Array.from({length: 8}, (_, k) => { const u = (k + 1) / 9, px = x + a * u * 1.1 + (b - a) * u * u, py = y - 430 * s * u; return <path key={k} d={`M${px} ${py}q${(k % 2 ? 1 : -1) * 50 * s} ${-14} ${(k % 2 ? 1 : -1) * 70 * s * (1 - u * 0.5)} ${-56 * s}q${(k % 2 ? -1 : 1) * 50 * s} 10 ${(k % 2 ? -1 : 1) * 70 * s * (1 - u * 0.5)} ${76 * s}Z`} fill={i % 2 ? '#5747ad' : '#3b3088'} />; })}</g>; })}
        <path d="M0 960Q300 890 640 930T1240 925T1920 940V1080H0Z" fill="url(#sand)" />
        {Array.from({length: 90}, (_, i) => <ellipse key={i} cx={r() * W} cy={955 + r() * 120} rx={3 + r() * 9} ry={2 + r() * 4} fill={r() > 0.5 ? '#c3b0ee' : '#1c1348'} opacity={0.4} />)}
        <ellipse cx={CX} cy={925} rx={640} ry={64} fill="url(#sh)" />
        {/* cangkerang atas (dalam) */}
        <path d={`M${CX - 90} ${HY + 10}L${fan(565, sy, A0, A1, 0.045).join('L')}L${CX + 90} ${HY + 10}Z`} fill="#5d469c" />
        <path d={`M${CX - 80} ${HY + 10}L${fan(540, sy, A0, A1, 0.04).join('L')}L${CX + 80} ${HY + 10}Z`} fill="url(#in)" />
        {Array.from({length: RIBS + 1}, (_, i) => { const a = A0 + ((A1 - A0) * i) / RIBS, R = 540 * (0.86 + 0.14 * Math.sin((Math.PI * i) / RIBS)); return <path key={i} d={`M${CX + 60 * Math.cos(a)} ${HY - 40 * Math.sin(a) * sy}Q${CX + R * 0.55 * Math.cos(a) * 1.12} ${HY - R * 0.62 * Math.sin(a) * sy} ${CX + R * Math.cos(a) * 1.12} ${HY - R * Math.sin(a) * sy}`} stroke="#8e79d4" strokeOpacity={0.5} strokeWidth={7} fill="none" />; })}
        {[0.4, 0.62, 0.82].map((k, i) => <path key={k} d={`M${fan(540 * k, sy, A0, A1, 0.03).join('L')}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.3 + 0.25 * wave(t, 2, -i * 0.2)} />)}
        <path d={`M${fan(540, sy, A0, A1, 0.04).join('L')}`} stroke="#fff4ff" strokeWidth={8} fill="none" />
        {/* cangkerang bawah */}
        <path d={`M${CX - 610} 716C${CX - 560} 860 ${CX - 300} 946 ${CX} 946C${CX + 300} 946 ${CX + 560} 860 ${CX + 610} 716Z`} fill="url(#low)" />
        {Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6; return <path key={i} d={`M${CX + u * 596} 730Q${CX + u * 470} 880 ${CX + u * 90} 942`} stroke={i % 2 ? '#c4aef0' : '#33236f'} strokeWidth={9} fill="none" opacity={0.42} />; })}
        <ellipse cx={CX} cy={722} rx={612} ry={112} fill="#d9c5ff" /><ellipse cx={CX} cy={728} rx={588} ry={98} fill="url(#lip)" />
        <path d={`M${Array.from({length: 121}, (_, i) => { const a = (i / 120) * TAU, k = 1 + 0.045 * Math.sin(14 * a + TAU * t * 2) + 0.02 * Math.sin(9 * a); return `${(CX + 500 * k * Math.cos(a)).toFixed(1)} ${(736 + 74 * k * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`} fill="#c58fcf" /><path d={`M${Array.from({length: 121}, (_, i) => { const a = (i / 120) * TAU, k = 1 + 0.05 * Math.sin(12 * a - TAU * t * 2); return `${(CX + 430 * k * Math.cos(a)).toFixed(1)} ${(734 + 58 * k * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`} fill="#f3bfd6" />
        <ellipse cx={CX} cy={752} rx={150} ry={26} fill="#7a4f93" opacity={0.5} />
        {/* mutiara */}
        <circle cx={CX} cy={640} r={430} fill="url(#g)" opacity={glow} />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU + (TAU * t) / 16; return <path key={i} transform={`translate(${CX} 640) rotate(${(a * 360) / TAU})`} d={`M150 -3L${230 + (i % 2) * 60 + o * 60} 0L150 3Z`} fill="#fff6dd" opacity={0.7 * o} />; })}
        <circle cx={CX} cy={640} r={124} fill="url(#p)" /><path d={`M${CX - 96} 690A110 110 0 0 0 ${CX + 104} 672`} stroke="#ffc9e0" strokeWidth={13} fill="none" opacity={0.6} strokeLinecap="round" /><ellipse cx={CX - 42} cy={590} rx={32} ry={20} transform={`rotate(-34 ${CX - 42} 590)`} fill="#fff" />
        <path d={`M${CX - 602} 738A612 112 0 0 0 ${CX + 602} 738`} stroke="#fff4ff" strokeWidth={7} fill="none" opacity={0.8} />
        {/* batu, bintang laut, gelembung */}
        {[[250, 1010, 84], [1640, 1030, 100], [1480, 1040, 50]].map(([x, y, s], i) => <g key={i}><ellipse cx={x} cy={y} rx={s * 1.3} ry={s * 0.7} fill="#241a58" /><ellipse cx={x - s * 0.2} cy={y - s * 0.16} rx={s} ry={s * 0.46} fill="#5a48a4" /></g>)}
        <g transform="translate(470 1000) rotate(12) scale(1 0.6)"><path d={Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, q = i % 2 ? 30 : 82; return `${i ? 'L' : 'M'}${q * Math.sin(a)} ${-q * Math.cos(a)}`; }).join('') + 'Z'} fill="#ff9d8f" stroke="#ff9d8f" strokeWidth={22} strokeLinejoin="round" />{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 -8V-66" stroke="#ffe0cf" strokeWidth={7} strokeDasharray="1 14" strokeLinecap="round" />)}</g>
        {Array.from({length: 40}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, side = i % 2 ? 1 : -1, x = CX + side * (330 + r() * 480) + wave(u, 2, r()) * 18; return <g key={i} opacity={Math.min(1, Math.sin(u * Math.PI) * 2.5) * 0.8}><circle cx={x} cy={980 - u * 980} r={4 + r() * 13} fill="#e9e0ff" fillOpacity={0.18} stroke="#efe6ff" strokeWidth={2.4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
