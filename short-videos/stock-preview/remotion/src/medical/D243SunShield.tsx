import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: sinar UV ungu melantun pada kubah tabir suria di atas kulit, matahari grafik dan pantai. */
const CX = 960, CY = 1010, R = 500;
const RAY = Array.from({length: 7}, (_, i) => {const a = -Math.PI / 2 + (i - 3) * 0.3; return {x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R, a, i};});
const SUN = {x: 960, y: -30};
export const D243SunShield: React.FC = () => {
  const t = useT();
  const wavy = (x0: number, y0: number, x1: number, y1: number, amp: number, n: number, ph: number) => {const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; return 'M' + Array.from({length: 49}, (_, i) => {const u = i / 48, s = Math.sin(TAU * (u * n - ph)) * amp * Math.min(1, u * 6, (1 - u) * 6); return `${(x0 + ux * L * u - uy * s).toFixed(1)} ${(y0 + uy * L * u + ux * s).toFixed(1)}`;}).join('L');};
  return (
    <AbsoluteFill style={{background: '#17a2a6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="9" cy="9" r="4" fill="#0d7c86" /></pattern><clipPath id="sk"><path d={`M0 1080V930C300 860 640 830 960 830S1620 860 1920 930V1080Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#1fb0b0" />
        <g transform={`translate(${SUN.x} ${SUN.y}) rotate(${t * 20})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L1500 -130L1500 130Z" transform={`rotate(${i * 20})`} fill="#2cc0ba" />)}</g>
        <rect y={560} width={W} height={300} fill="#128b95" /><rect y={560} width={W} height={300} fill="url(#ht)" opacity={0.6} />
        {Array.from({length: 5}, (_, i) => <path key={i} d={'M-80 ' + (600 + i * 52) + Array.from({length: 15}, () => 'q70 -26 140 0').join('')} stroke="#bff0e4" strokeWidth={7 + i} fill="none" opacity={0.5} transform={`translate(${((i % 2 ? 1 : -1) * t * 140)} 0)`} />)}
        {/* matahari */}
        <circle cx={SUN.x} cy={SUN.y} r={300 + 10 * wave(t, 3)} fill="#f7c948" /><circle cx={SUN.x} cy={SUN.y} r={240} fill="#ff9f1c" /><circle cx={SUN.x} cy={SUN.y} r={180} fill="#ffbf47" />
        <g transform={`translate(${SUN.x} ${SUN.y}) rotate(${-t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} d="M320 -15L390 0L320 15Z" transform={`rotate(${i * 15})`} fill="#fff3d1" />)}</g>
        {/* sinar UV */}
        {RAY.map((q) => {
          const sx = SUN.x + (q.x - SUN.x) * 0.42 + (q.i - 3) * 40, sy = SUN.y + (q.y - SUN.y) * 0.42 + 60 - Math.abs(q.i - 3) * 6, inx = q.x - sx, iny = q.y - sy, nx = Math.cos(q.a), ny = Math.sin(q.a), d = 2 * (inx * nx + iny * ny), L = Math.hypot(inx, iny), rx = (inx - d * nx) / L, ry = (iny - d * ny) / L;
          const side = q.i === 3 ? (rx < 0 ? -1 : 1) : Math.sign(q.i - 3), tx = q.x + (rx + side * 0.75) * 190, ty = q.y + ry * 150;
          return <g key={q.i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={wavy(sx, sy, q.x, q.y - 14, 12, 4, 6 * t)} stroke="#5b2a86" strokeWidth={15} /><path d={wavy(q.x, q.y - 14, tx, ty, 11, 3, 6 * t)} stroke="#8e5cc0" strokeWidth={11} /><path d="M-26 -17L4 0L-26 17" stroke="#8e5cc0" strokeWidth={11} transform={`translate(${tx} ${ty}) rotate(${(Math.atan2(ty - q.y + 14, tx - q.x) * 180) / Math.PI})`} /></g>;
        })}
        {/* kubah pelindung */}
        <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}Z`} fill="#fff3d1" opacity={0.32} />
        {[0, 1, 2].map((i) => {const q = R - 6 - i * 27; return <path key={i} d={`M${CX - q} ${CY}A${q} ${q} 0 0 1 ${CX + q} ${CY}`} stroke={['#ffffff', '#fff3d1', '#ffd98a'][i]} strokeWidth={i ? 11 : 24} fill="none" strokeDasharray={i ? '60 24' : undefined} strokeDashoffset={(i % 2 ? 1 : -1) * t * 84 * 6} />;})}
        {RAY.map((q) => {const u = (t * 6 + q.i * 0.37) % 1; return <circle key={q.i} cx={q.x} cy={q.y} r={14 + u * 46} fill="none" stroke="#fff" strokeWidth={9 * (1 - u)} />;})}
        {/* kulit */}
        <path d="M0 1080V930C300 860 640 830 960 830S1620 860 1920 930V1080Z" fill="#f2a66f" /><g clipPath="url(#sk)"><path d="M0 1080V976C300 906 640 878 960 878S1620 906 1920 976V1080Z" fill="#e2805a" /><path d="M0 1080V1030C300 966 640 938 960 938S1620 966 1920 1030V1080Z" fill="#c9594b" />{Array.from({length: 40}, (_, i) => {const x = i * 50 + 10, y = 905 + ((x - 960) / 960) ** 2 * 100; return <ellipse key={i} cx={x} cy={y} rx={18} ry={12} fill="#f6bd8c" />;})}</g>
        <path d="M0 926C300 856 640 826 960 826S1620 856 1920 926" stroke="#fff" strokeWidth={18} fill="none" opacity={0.95} /><path d="M0 926C300 856 640 826 960 826S1620 856 1920 926" stroke="#ffe3b8" strokeWidth={18} fill="none" strokeDasharray="70 130" strokeDashoffset={-t * 200 * 3} />
        {/* botol tabir suria */}
        <g transform={`translate(960 716) scale(0.86) rotate(${wave(t, 2) * 3})`}><path d="M-84 -190H84C100 -190 104 -170 100 -150L72 110H-72L-100 -150C-104 -170 -100 -190 -84 -190Z" fill="#ff7a3d" /><path d="M20 -190H84C100 -190 104 -170 100 -150L72 110H30Z" fill="#e05a22" /><rect x={-58} y={110} width={116} height={52} rx={10} fill="#fff3d1" /><path d="M-90 -110H92L82 -10H-80Z" fill="#fff3d1" /><circle cy={-60} r={27} fill="#ffbf47" />{Array.from({length: 8}, (_, i) => <path key={i} d="M0 -34V-45" stroke="#ff9f1c" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -60) rotate(${i * 45 + t * 90})`} />)}</g>
        <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#fff3d1" strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
