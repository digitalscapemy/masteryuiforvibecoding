import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kapal terbang waktu iftar: lautan awan mengalir di bawah sayap, sabit di ufuk, bidai turun naik sedikit. */
const WX = 1240, WY = 500, RX = 300, RY = 410;
const sq = (rx: number, ry: number, n = 3.1) => 'M' + Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU, c = Math.cos(a), s = Math.sin(a); return `${(WX + rx * Math.sign(c) * Math.abs(c) ** (2 / n)).toFixed(1)} ${(WY + ry * Math.sign(s) * Math.abs(s) ** (2 / n)).toFixed(1)}`; }).join('L') + 'Z';
export const M332PlaneWindow: React.FC = () => {
  const t = useT(), rows = [0, 1, 2, 3, 4, 5], shade = 150 + wave(t, 1) * 26, tilt = wave(t, 1, 0.2) * 1.4;
  const puffs = rows.map((k) => { const r = mulberry32(k * 9 + 2); return Array.from({length: 13}, (_, i) => ({x: i / 13 + r() * 0.05, y: r(), s: 0.7 + r() * 0.7})); });
  return (
    <AbsoluteFill style={{background: '#cfc8d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#8f8aa6" /><stop offset="0.5" stopColor="#d9cfd6" /><stop offset="1" stopColor="#a79cb0" /></linearGradient>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2f6b" /><stop offset="0.35" stopColor="#6a5fa8" /><stop offset="0.6" stopColor="#f0907c" /><stop offset="0.72" stopColor="#ffd08a" /></linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7d7690" /><stop offset="0.45" stopColor="#c9bfca" /><stop offset="1" stopColor="#fff6ee" /></linearGradient>
          <linearGradient id="rim2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf6f0" /><stop offset="0.5" stopColor="#cfc4cf" /><stop offset="1" stopColor="#8c839c" /></linearGradient>
          {rows.map((k) => <linearGradient key={k} id={`c${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={['#ffd9ae', '#ffcfae', '#ffc3b0', '#f7b3b4', '#dd9fbc', '#a98abf'][k]} /><stop offset="1" stopColor={['#e79a92', '#d98b98', '#c47fa0', '#a573a4', '#7d64a0', '#54508f'][k]} /></linearGradient>)}
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6d2" /><stop offset="0.35" stopColor="#c9b4c4" /><stop offset="1" stopColor="#5f5a86" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9afbf" /><stop offset="1" stopColor="#efe6e4" /></linearGradient>
          <radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={WX} cy={WY} r="1000"><stop offset="0.3" stopColor="#ffcfa0" stopOpacity="0.55" /><stop offset="0.65" stopColor="#ffb890" stopOpacity="0.12" /><stop offset="1" stopColor="#3a3560" stopOpacity="0.4" /></radialGradient>
          <linearGradient id="seat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f2a55" /><stop offset="0.7" stopColor="#34447c" /><stop offset="1" stopColor="#7a78b0" /></linearGradient>
          <clipPath id="g"><path d={sq(RX - 62, RY - 66)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" /><rect width={W} height={H} fill="url(#lt)" />
        {[640, 1840].map((x) => <g key={x}><path d={`M${x} 0C${x - 26} 360 ${x - 26} 720 ${x} 1080`} stroke="#6f6886" strokeWidth={7} fill="none" /><path d={`M${x + 7} 0C${x - 19} 360 ${x - 19} 720 ${x + 7} 1080`} stroke="#fff6ee" strokeWidth={4} fill="none" opacity={0.7} /></g>)}
        {/* corak dinding halus: bintang lapan */}
        {Array.from({length: 40}, (_, i) => { const x = 60 + (i % 5) * 118 + (Math.floor(i / 5) % 2) * 59, y = 70 + Math.floor(i / 5) * 132; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.12} fill="none" stroke="#4a4570" strokeWidth={3}><rect x={-20} y={-20} width={40} height={40} /><rect x={-20} y={-20} width={40} height={40} transform="rotate(45)" /></g>; })}
        <path d={sq(RX + 74, RY + 76)} fill="#4f4870" opacity={0.28} transform="translate(-14 16)" /><path d={sq(RX + 62, RY + 62)} fill="url(#rim2)" /><path d={sq(RX, RY)} fill="url(#rim)" /><path d={sq(RX - 30, RY - 32)} fill="#5f5876" /><path d={sq(RX - 54, RY - 58)} fill="#2b2848" />
        <g clipPath="url(#g)"><g transform={`rotate(${tilt} ${WX} ${WY})`}>
          <rect x={WX - 340} y={WY - 430} width={680} height={880} fill="url(#s)" />
          {Array.from({length: 26}, (_, i) => <circle key={i} cx={WX - 230 + ((i * 89) % 470)} cy={WY - 330 + ((i * 53) % 230)} r={1.4 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), i * 0.27)} />)}
          <path transform={`translate(${WX + 96} ${WY - 150}) scale(0.66)`} d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#fff4d2" />
          <ellipse cx={WX - 60} cy={WY + 74} rx={330} ry={42} fill="#fff0c0" opacity={0.75} />
          {rows.map((k) => { const y = WY + 78 + k * k * 9 + k * 24, L = 900, v = 1 + (k > 1 ? 1 : 0) + (k > 3 ? 1 : 0), S = 26 + k * 24; return <g key={k}>{puffs[k].map((p, i) => { const u = (p.x + v * t) % 1, x = WX - 450 + u * L; return <g key={i}><ellipse cx={x} cy={y + p.y * S * 0.5} rx={S * p.s * 1.9} ry={S * p.s * 0.86} fill={`url(#c${k})`} /><ellipse cx={x + S * 0.8} cy={y - S * 0.34} rx={S * p.s} ry={S * p.s * 0.72} fill={`url(#c${k})`} /></g>; })}<rect x={WX - 340} y={y + S * 0.5} width={680} height={300} fill={['#e79a92', '#d98b98', '#c47fa0', '#a573a4', '#7d64a0', '#54508f'][k]} /></g>; })}
          {/* sayap */}
          <g transform={`translate(0 ${wave(t, 2) * 5}) rotate(${wave(t, 2, 0.1) * 0.7} ${WX + 260} ${WY + 210})`}><path d={`M${WX + 330} ${WY + 150}L${WX - 150} ${WY + 84}L${WX - 190} ${WY + 88}L${WX - 150} ${WY + 112}L${WX + 330} ${WY + 330}Z`} fill="url(#wg)" /><path d={`M${WX + 330} ${WY + 236}L${WX - 130} ${WY + 100}M${WX + 60} ${WY + 150}L${WX + 10} ${WY + 176}M${WX + 180} ${WY + 184}L${WX + 120} ${WY + 230}`} stroke="#5f5a86" strokeWidth={4} fill="none" /><path d={`M${WX - 150} ${WY + 86}L${WX - 200} ${WY + 10}L${WX - 184} ${WY + 8}L${WX - 112} ${WY + 92}Z`} fill="#c8505a" /><circle cx={WX - 188} cy={WY + 12} r={7 + 9 * Math.max(0, wave(t, 5)) ** 8} fill="#fff" /><circle cx={WX - 188} cy={WY + 12} r={34 * Math.max(0, wave(t, 5)) ** 8} fill="#ff8a7a" opacity={0.5} /></g>
        </g>
          {/* bidai */}
          <rect x={WX - 320} y={WY - 470} width={640} height={shade} fill="url(#sd)" /><rect x={WX - 320} y={WY - 470 + shade - 18} width={640} height={18} fill="#fff8f2" /><rect x={WX - 56} y={WY - 470 + shade - 34} width={112} height={13} rx={6} fill="#a79cb0" />
          <path d={`M${WX - 300} ${WY + 420}L${WX + 60} ${WY - 460}H${WX + 150}L${WX - 200} ${WY + 420}Z`} fill="#fff" opacity={0.09} /><path d={`M${WX - 110} ${WY + 420}L${WX + 210} ${WY - 380}H${WX + 240}L${WX - 70} ${WY + 420}Z`} fill="#fff" opacity={0.08} />
        </g>
        <circle cx={WX} cy={WY + RY - 96} r={6} fill="#2b2848" opacity={0.6} />
        {/* cahaya senja jatuh pada dinding */}
        <g transform={`translate(${-880 + wave(t, 1) * 30} 150) skewX(-8)`} opacity={0.5 + 0.06 * wave(t, 2)}><path d={sq(RX - 90, RY - 130)} fill="#ffc796" opacity={0.5} /><path d={sq(RX - 130, RY - 180)} fill="#ffe0ae" opacity={0.5} /></g>
        {/* tempat duduk + kurma atas meja */}
        <path d="M1700 1090V560C1700 470 1760 440 1850 440H1930V1090Z" fill="url(#seat)" /><path d="M1712 1090V570C1712 490 1768 456 1850 454" stroke="#a9a6d6" strokeWidth={6} fill="none" /><path d="M1760 640H1930M1760 760H1930" stroke="#1f2a55" strokeWidth={6} />
        <path d="M620 990H1560L1620 1090H560Z" fill="#efe6e4" /><path d="M560 1090L620 990H1560" stroke="#fff" strokeWidth={7} fill="none" /><path d="M620 1000H1560L1564 1008H616Z" fill="#a79cb0" opacity={0.5} />
        <ellipse cx={880} cy={1036} rx={140} ry={28} fill="#7d7690" opacity={0.4} /><ellipse cx={870} cy={1024} rx={128} ry={28} fill="#fff" /><ellipse cx={870} cy={1020} rx={96} ry={18} fill="#d9d2e0" />{[[830, 1010], [876, 1002], [916, 1012]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-14 + i * 16})`}><ellipse rx={36} ry={17} fill="#6b2f22" /><ellipse cx={-6} cy={-6} rx={20} ry={5} fill="#d98a5a" opacity={0.75} /><path d="M34 -2L46 -5" stroke="#e8c07a" strokeWidth={6} strokeLinecap="round" /></g>)}
        <g transform="translate(1100 1024)"><path d="M-40 -96H40L30 6Q0 16 -30 6Z" fill="#dff1f5" opacity={0.7} /><path d={`M-37 ${-70 + wave(t, 4) * 2}Q0 ${-64 - wave(t, 4) * 2} 37 ${-70 - wave(t, 4) * 2}L30 4Q0 14 -30 4Z`} fill="#ffb98a" opacity={0.75} /><ellipse cy={-96} rx={40} ry={8} fill="none" stroke="#fff" strokeWidth={4} /><path d="M-28 -84L-22 -6" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
