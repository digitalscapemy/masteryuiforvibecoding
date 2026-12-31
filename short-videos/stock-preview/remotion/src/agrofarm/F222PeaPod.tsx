import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 3D glosi: lenggai pis terbuka, tujuh biji melompat berurutan dengan picit-regang, kulit bernafas. */
const N = 7, CX = 960, CY = 730;
const hop = (t: number, i: number) => { const c = (t * 3 - i * 0.095 + 5) % 1, u = c / 0.46; if (u < 1) return {h: 4 * u * (1 - u), v: 1 - 2 * u, land: 0}; const d = (c - 0.46) / 0.2; return {h: 0, v: 0, land: d < 1 ? Math.sin(d * TAU * 1.5) * (1 - d) ** 2 : 0}; };

export const F222PeaPod: React.FC = () => {
  const t = useT(), op = wave(t, 3, 0.1) * 0.5 + 0.5, br = wave(t, 1) * 1.2;
  const lid = 118 + op * 16, low = 178 + op * 6;
  return (
    <AbsoluteFill style={{background: '#ff9db0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stopColor="#ffd3d6" /><stop offset="0.6" stopColor="#ff9fb1" /><stop offset="1" stopColor="#f0708f" /></radialGradient>
          <radialGradient id="pea" cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor="#e9ffa0" /><stop offset="0.35" stopColor="#a4e04a" /><stop offset="0.75" stopColor="#58a826" /><stop offset="1" stopColor="#2f7a1c" /></radialGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8bd13f" /><stop offset="0.4" stopColor="#4fa028" /><stop offset="1" stopColor="#2b6a1a" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6f28e" /><stop offset="1" stopColor="#7fbf3f" /></linearGradient>
          <linearGradient id="ft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b7ec62" /><stop offset="0.22" stopColor="#7fcb38" /><stop offset="0.65" stopColor="#4a9d27" /><stop offset="1" stopColor="#256318" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8a1f40" stopOpacity="0.55" /><stop offset="1" stopColor="#8a1f40" stopOpacity="0" /></radialGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lantai cekung + gelang latar */}
        {[620, 480, 340].map((r, i) => <circle key={r} cx={CX} cy={430} r={r + wave(t, 1, i * 0.2) * 14} fill="#fff" opacity={0.075} />)}
        <path d="M0 900C500 860 1420 860 1920 900V1080H0Z" fill="#ef6b8b" opacity={0.45} />
        <ellipse cx={CX} cy={972} rx={860} ry={72} fill="url(#sh)" />
        <g transform={`rotate(${br} ${CX} ${CY})`}>
          {/* kulit belakang */}
          <path d={`M170 ${CY + 6}C330 ${CY - lid - 40} 640 ${CY - lid - 66} ${CX} ${CY - lid - 60}C1290 ${CY - lid - 66} 1590 ${CY - lid - 40} 1752 ${CY - 6}C1560 ${CY + 120} 380 ${CY + 120} 170 ${CY + 6}Z`} fill="url(#bk)" />
          <path d={`M206 ${CY + 6}C360 ${CY - lid - 8} 660 ${CY - lid - 36} ${CX} ${CY - lid - 30}C1270 ${CY - lid - 36} 1560 ${CY - lid - 12} 1712 ${CY}C1540 ${CY + 120} 390 ${CY + 120} 206 ${CY + 6}Z`} fill="url(#in)" />
          <path d={`M300 ${CY - 62}C500 ${CY - lid - 12} 760 ${CY - lid - 10} ${CX} ${CY - lid - 8}C1200 ${CY - lid - 10} 1430 ${CY - lid - 6} 1620 ${CY - 54}`} stroke="#f4ffcf" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
          {/* biji */}
          {Array.from({length: N}, (_, i) => {
            const q = hop(t, i), d = (i - 3) / 3, R = 104 - Math.abs(d) ** 2.2 * 34, x = CX + d * 548, y = CY - 26 - q.h * 300, st = q.h > 0 ? 1 + Math.abs(q.v) * 0.09 : 1 - q.land * 0.13, sx = 1 / st;
            return (
              <g key={i}>
                <ellipse cx={x} cy={CY + 34} rx={R * (0.9 - q.h * 0.3)} ry={26} fill="#1e5212" opacity={0.42 - q.h * 0.26} />
                <g transform={`translate(${x} ${y + (st < 1 ? (1 - st) * R : 0)}) scale(${sx} ${st})`}>
                  <circle r={R} fill="url(#pea)" /><path d={`M${-R * 0.82} ${R * 0.42}A${R * 0.92} ${R * 0.92} 0 0 0 ${R * 0.82} ${R * 0.42}A${R * 1.05} ${R * 1.05} 0 0 1 ${-R * 0.82} ${R * 0.42}Z`} fill="#dcff8a" opacity={0.4} />
                  <ellipse cx={-R * 0.34} cy={-R * 0.46} rx={R * 0.27} ry={R * 0.17} transform={`rotate(-34 ${-R * 0.34} ${-R * 0.46})`} fill="#fff" opacity={0.95} /><circle cx={-R * 0.02} cy={-R * 0.66} r={R * 0.06} fill="#fff" opacity={0.85} />
                  <path d={`M${R * 0.5} ${-R * 0.62}A${R * 0.8} ${R * 0.8} 0 0 1 ${R * 0.78} ${-R * 0.14}`} stroke="#ffd3df" strokeWidth={R * 0.07} fill="none" strokeLinecap="round" opacity={0.7} />
                </g>
              </g>
            );
          })}
          {/* kulit depan */}
          <path d={`M170 ${CY + 6}C400 ${CY + 66 - op * 8} 680 ${CY + 44 + op * 14} ${CX} ${CY + 46 + op * 14}C1240 ${CY + 44 + op * 14} 1520 ${CY + 60 - op * 8} 1752 ${CY - 6}C1640 ${CY + 150} 1340 ${CY + low + 22} ${CX} ${CY + low + 24}C580 ${CY + low + 22} 290 ${CY + 156} 170 ${CY + 6}Z`} fill="url(#ft)" />
          <path d={`M176 ${CY + 8}C400 ${CY + 66 - op * 8} 680 ${CY + 44 + op * 14} ${CX} ${CY + 46 + op * 14}C1240 ${CY + 44 + op * 14} 1520 ${CY + 60 - op * 8} 1746 ${CY - 4}`} stroke="#e4ff9e" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d={`M420 ${CY + 116}C700 ${CY + 146 + op * 8} 1180 ${CY + 146 + op * 8} 1480 ${CY + 104}`} stroke="url(#hl)" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.75} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const x = CX + (i - 2.5) * 178, w = 1 - Math.abs(i - 2.5) * 0.12; return <path key={i} d={`M${x - 60 * w} ${CY + 100}Q${x} ${CY + 74} ${x + 60 * w} ${CY + 100}Q${x + 70 * w} ${CY + 170 * w} ${x} ${CY + 184 * w}Q${x - 70 * w} ${CY + 170 * w} ${x - 60 * w} ${CY + 100}Z`} fill="#d6ff7a" opacity={0.09} />; })}
          {/* tangkai + kelopak kiri */}
          <path d={`M182 ${CY + 6}C120 ${CY - 4} 84 ${CY - 40} 58 ${CY - 104}`} stroke="#3f8a22" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M176 ${CY - 4}C124 ${CY - 14} 92 ${CY - 44} 64 ${CY - 104}`} stroke="#b7ec62" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d={`M150 ${CY - 2}C190 ${CY - 70} 260 ${CY - 84} 330 ${CY - 70}C290 ${CY - 46} 262 ${CY - 24} 246 ${CY + 4}C280 ${CY + 10} 320 ${CY + 34} 350 ${CY + 70}C280 ${CY + 82} 200 ${CY + 60} 150 ${CY + 16}Z`} fill="url(#ft)" /><path d={`M170 ${CY - 2}C210 ${CY - 56} 260 ${CY - 70} 312 ${CY - 66}`} stroke="#e4ff9e" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M1746 ${CY - 6}C1790 ${CY - 12} 1820 ${CY - 30} 1846 ${CY - 62}`} stroke="#4a9d27" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M1750 ${CY - 11}C1790 ${CY - 18} 1816 ${CY - 34} 1840 ${CY - 60}`} stroke="#c9f576" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        {[[250, 250, 30], [1690, 210, 40], [1500, 380, 20], [420, 420, 17], [980, 130, 14]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.21) * 24} ${y + wave(t, 2, i * 0.3) * 18})`}><circle r={r} fill="url(#pea)" /><ellipse cx={-r * 0.34} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.16} fill="#fff" opacity={0.9} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
