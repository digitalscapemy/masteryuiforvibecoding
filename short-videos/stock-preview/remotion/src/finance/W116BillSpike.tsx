import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tanah liat: pencucuk bil di meja; bil baru jatuh tercucuk, timbunan memampat ke bawah tanpa henti. */
const X = 720, BASE = 880, TIP = 170, GAP = 46, N = 11, ST = 5, r = mulberry32(6);
const C = [['#fdf6e6', '#d9cbb0'], ['#ffd9e4', '#d99bb0'], ['#d8f0a8', '#a3c25f'], ['#cfe4ff', '#93b3dd'], ['#ffe3a6', '#d8ae55']];
const SH = Array.from({length: ST}, () => ({a: (r() - 0.5) * 22, dx: (r() - 0.5) * 46, w: 250 + r() * 70, k: Math.floor(r() * 3)}));
const eo = (u: number) => 1 - (1 - u) ** 3;
/** Helaian tanah liat dari sisi atas: bentuk lonjong beralun dengan tebal. */
const Bill: React.FC<{i: number; b: number}> = ({i, b}) => {
  const s = SH[i % ST], c = C[i % ST], w = s.w, d = 78;
  const top = `M${-w} ${30 + b}C${-w * 0.9} ${0 + b} ${-w * 0.75} ${-d * 0.7} ${-w * 0.66} ${-d}C${-w * 0.2} ${-d - 16 - b} ${w * 0.4} ${-d + 12} ${w} ${-d - 4 + b}C${w * 0.9} ${-30 + b} ${w * 0.76} ${4} ${w * 0.64} ${34 + b}C${w * 0.2} ${22 - b} ${-w * 0.4} ${48} ${-w} ${30 + b}Z`;
  return (
    <g transform={`translate(${s.dx} 0) rotate(${s.a * 0.35})`}>
      <path d={top} fill="#5a4390" opacity={0.25} transform="translate(8 34)" /><path d={top} fill={c[1]} transform="translate(0 16)" stroke={c[1]} strokeWidth={14} strokeLinejoin="round" /><path d={top} fill={c[0]} stroke={c[0]} strokeWidth={14} strokeLinejoin="round" />
      <g transform="skewX(-28)" opacity={0.9}>{s.k === 0 ? <rect x={-w * 0.62} y={-34} width={90} height={32} rx={12} fill="#e45b7c" /> : s.k === 1 ? <circle cx={-w * 0.45} cy={-20} r={22} fill="#7a5cc4" /> : <path d={`M${-w * 0.6} -4l34 -34l34 34z`} fill="#e98a3c" stroke="#e98a3c" strokeWidth={8} strokeLinejoin="round" />}
        <rect x={w * 0.24} y={-44} width={w * 0.42} height={13} rx={6} fill={c[1]} /><rect x={w * 0.24} y={-20} width={w * 0.34} height={13} rx={6} fill={c[1]} /></g>
      <path d={`M${-w * 0.86} ${12 + b}L${-w * 0.6} ${-d + 14}C${-w * 0.3} ${-d + 6} ${-w * 0.1} ${-d + 10} 0 ${-d + 12}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    </g>
  );
};

export const W116BillSpike: React.FC = () => {
  const t = useT(), s = t * ST, n = Math.floor(s), u = s - n, fall = Math.min(1, u / 0.42), hit = u > 0.42 ? Math.exp(-(u - 0.42) * 12) * Math.cos((u - 0.42) * 46) : 0, push = u > 0.42 ? eo(Math.min(1, (u - 0.42) / 0.3)) : 0;
  const sway = u > 0.42 ? Math.exp(-(u - 0.42) * 7) * Math.sin((u - 0.42) * 40) * 0.8 : 0;
  // kedudukan ke-j dari atas; bil paling bawah hilang ke dalam tapak
  const bills = Array.from({length: N}, (_, j) => N - 1 - j).map((j) => ({id: (((n - 1 - j) % ST) + ST * 4) % ST, y: BASE - 60 - (N - 1 - j) * GAP + push * GAP, j}));
  const topY = BASE - 60 - N * GAP + GAP;
  const fy = -260 + (topY - GAP + 260) * fall ** 1.8 + push * GAP;
  return (
    <AbsoluteFill style={{background: '#b9a5e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".35" r=".9"><stop offset="0" stopColor="#d3c4f7" /><stop offset=".6" stopColor="#b5a0e6" /><stop offset="1" stopColor="#8b72c7" /></radialGradient>
          <linearGradient id="sp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d98ab" /><stop offset=".35" stopColor="#f4f8ff" /><stop offset="1" stopColor="#5e687d" /></linearGradient>
          <radialGradient id="bs" cx=".35" cy=".25" r=".9"><stop offset="0" stopColor="#d2f06a" /><stop offset=".6" stopColor="#a5cf32" /><stop offset="1" stopColor="#6d9414" /></radialGradient>
          <clipPath id="cb"><rect x={0} y={-400} width={W} height={BASE + 372} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M0 860C500 836 1400 836 1920 860V1080H0Z`} fill="#9a83d6" /><path d="M0 860C500 836 1400 836 1920 860" stroke="#cbbaf5" strokeWidth={8} fill="none" />
        {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={80 + i * 140} cy={920 + (i * 53) % 130} rx={46} ry={12} fill={i % 2 ? '#8a72c8' : '#ae99e4'} opacity={0.5} />)}
        <ellipse cx={X + 40} cy={BASE + 58} rx={470} ry={58} fill="#4b3587" opacity={0.35} />
        <path d={`M${X - 360} ${BASE - 6}C${X - 370} ${BASE + 76} ${X - 220} ${BASE + 96} ${X} ${BASE + 96}S${X + 370} ${BASE + 76} ${X + 360} ${BASE - 6}Z`} fill="#6d9414" /><ellipse cx={X} cy={BASE - 6} rx={360} ry={70} fill="url(#bs)" />
        {[-250, -110, 60, 220].map((x, i) => <path key={i} d={`M${X + x} ${BASE + 54 + (i % 2) * 10}q34 14 66 2`} stroke="#c8ea63" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />)}
        <g transform={`rotate(${sway} ${X} ${BASE})`}>
          <path d={`M${X - 15} ${BASE - 20}L${X - 11} ${TIP + 60}L${X} ${TIP}L${X + 11} ${TIP + 60}L${X + 15} ${BASE - 20}Z`} fill="url(#sp)" />
          <g clipPath="url(#cb)">
            {bills.map((b) => { const sc = b.j === N - 1 ? 1 - push * 0.35 : 1; return <g key={b.j} transform={`translate(${X} ${b.y + hit * 14 * (1 - b.j / N)}) scale(${sc})`}><Bill i={b.id} b={hit * 13 * (1 - b.j / N)} /></g>; })}
            <g transform={`translate(${X + (1 - fall) * 70 * Math.sin(fall * 6)} ${fy + hit * 16}) rotate(${(1 - fall) * 16 * Math.sin(fall * 7 + 1)})`}><Bill i={n % ST} b={(1 - fall) * 26 * Math.sin(fall * 9) + hit * 18} /></g>
          </g>
          {/* paku di hadapan helaian */}
          <path d={`M${X - 11} ${Math.max(TIP + 60, Math.min(topY - 26, 9999))}L${X - 11} ${TIP + 60}L${X} ${TIP}L${X + 11} ${TIP + 60}V${(fall >= 1 ? fy : topY) - 14}Q${X} ${(fall >= 1 ? fy : topY) - 4} ${X - 11} ${(fall >= 1 ? fy : topY) - 14}Z`} fill="url(#sp)" />
          <ellipse cx={X} cy={(fall >= 1 ? fy : topY) - 12} rx={24} ry={9} fill="none" stroke="#7c6aa8" strokeWidth={6} opacity={0.6} />
        </g>
        {u > 0.4 && Array.from({length: 8}, (_, i) => { const q = Math.min(1, (u - 0.4) / 0.35), a = -Math.PI * (0.08 + i * 0.12); return <circle key={i} cx={X + Math.cos(a) * (240 + q * 190)} cy={topY + Math.sin(a) * (50 + q * 130)} r={15 * (1 - q)} fill={i % 2 ? '#fff' : '#d2f06a'} />; })}
        <g transform="translate(1590 900)"><ellipse cx={20} cy={36} rx={150} ry={22} fill="#4b3587" opacity={0.3} /><path d="M-90 30C-110 -60 -50 -100 0 -100S110 -60 90 30Z" fill="#e45b7c" /><path d="M-60 -40C-46 -74 -20 -82 4 -84" stroke="#ffb0c4" strokeWidth={14} strokeLinecap="round" fill="none" /><rect x={-24} y={-142} width={48} height={50} rx={18} fill="#c23e60" /><circle cy={-156} r={34} fill="#e45b7c" /><circle cx={-10} cy={-168} r={10} fill="#ffb0c4" /></g>
        <ellipse cx={1450 + wave(t, 1) * 16} cy={250} rx={300} ry={100} fill="#fff" opacity={0.07} />
      </svg>
    </AbsoluteFill>
  );
};
