import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** 3D pastel: aiskrim susu dua warna berpilin naik tanpa henti di atas kon wafel, manik gula jatuh perlahan. */
const CX = 660, B = 640, N = 7, CYC = 3; // 2 lapisan (vanila + strawberi) setiap kitaran
const prof = (g: number) => { const v = Math.max(0, 1 - g / N); return {y: B - 470 * (1 - v ** 1.18), r: 218 * v ** 0.86, h: 24 + 74 * v}; }; // g besar = atas
const SPR = (() => { const r = mulberry32(2); return Array.from({length: 44}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), a: r() * 360, c: Math.floor(r() * 5), s: 0.8 + r() * 0.7, d: r()})); })();
const SC = ['#ff7f9f', '#7cc7f2', '#ffd166', '#9ddb9b', '#c79bf0'];
const Tier: React.FC<{g: number; c: number}> = ({g, c}) => {
  const a = prof(g), b = prof(g + 1), r = a.r, q = b.r, y = a.y, y2 = b.y, h = a.h;
  if (r < 3) return null;
  return (
    <g><path d={`M${CX - r} ${y + 10}C${CX - r - 26} ${y - h * 0.5} ${CX - r * 0.92} ${y - h * 0.86} ${CX - q * 0.8} ${y2 - 4}H${CX + q * 0.8}C${CX + r * 0.98} ${y - h * 0.94} ${CX + r + 26} ${y - h * 0.62} ${CX + r} ${y - 12}C${CX + r * 0.7} ${y + h * 0.42} ${CX - r * 0.6} ${y + h * 0.56} ${CX - r} ${y + 10}Z`} fill={`url(#${c ? 'pk' : 'vn'})`} />
      <path d={`M${CX - r * 0.98} ${y + 12}C${CX - r * 0.6} ${y + h * 0.55} ${CX + r * 0.7} ${y + h * 0.4} ${CX + r} ${y - 10}`} stroke={c ? '#d8638a' : '#d9ab74'} strokeWidth={5} fill="none" opacity={0.65} strokeLinecap="round" />
      <path d={`M${CX - r * 0.86} ${y - h * 0.26}C${CX - r * 0.6} ${y + h * 0.1} ${CX - r * 0.2} ${y + h * 0.18} ${CX + r * 0.1} ${y + h * 0.14}`} stroke="#fff" strokeWidth={4 + h * 0.12} fill="none" strokeLinecap="round" opacity={0.72} /></g>
  );
};

export const F476SoftServe: React.FC = () => {
  const t = useT(), s = t * CYC * 2, n = Math.floor(s), u = s - n;
  const tiers = Array.from({length: N + 1}, (_, i) => ({g: i - 1 + u + 0.0, c: (((i - n) % 2) + 2) % 2}));
  return (
    <AbsoluteFill style={{background: '#bfe6f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f3f5" /><stop offset="0.55" stopColor="#b8e2f0" /><stop offset="1" stopColor="#a9c8f0" /></linearGradient>
          <linearGradient id="vn"><stop offset="0" stopColor="#f0cf9c" /><stop offset="0.25" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#fdeccb" /><stop offset="1" stopColor="#dcae78" /></linearGradient>
          <linearGradient id="pk"><stop offset="0" stopColor="#ee7da0" /><stop offset="0.25" stopColor="#ffd9e3" /><stop offset="0.6" stopColor="#ffabc2" /><stop offset="1" stopColor="#d65f8a" /></linearGradient>
          <linearGradient id="cn"><stop offset="0" stopColor="#c9803c" /><stop offset="0.3" stopColor="#ffd49a" /><stop offset="0.6" stopColor="#eeaa62" /><stop offset="1" stopColor="#a9602a" /></linearGradient>
          <clipPath id="cone"><path d={`M${CX - 190} 700L${CX - 36} 1160H${CX + 36}L${CX + 190} 700Z`} /></clipPath><clipPath id="up"><path d={`M0 0H${W}V642C${CX + 300} 642 ${CX + 218} 640 ${CX + 218} 640A218 60 0 0 1 ${CX - 218} 640C${CX - 218} 640 ${CX - 300} 642 0 642Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={CX} cy={500} r={455 + 8 * wave(t, 1)} fill="#fff" opacity={0.35} /><circle cx={CX} cy={500} r={350 - 8 * wave(t, 1)} fill="#fff" opacity={0.35} />
        <path d="M1240 1080C1300 940 1480 900 1600 960C1700 880 1860 880 1960 960V1080Z" fill="#fff" opacity={0.35} />
        {SPR.map((q, i) => { const v = (q.p + t * q.k) % 1; return <g key={i} transform={`translate(${q.x + 30 * wave(t, 1, q.d)} ${-30 + v * 1140}) rotate(${q.a + 360 * v}) scale(${q.s})`}><rect x={-17} y={-6} width={34} height={12} rx={6} fill={SC[q.c]} /><rect x={-12} y={-4} width={17} height={3.4} rx={1.7} fill="#fff" opacity={0.65} /></g>; })}
        {/* kon */}
        <g clipPath="url(#cone)"><rect x={CX - 200} y={690} width={400} height={480} fill="url(#cn)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${CX - 420 + i * 62} 690L${CX - 200 + i * 62} 1170M${CX + 420 - i * 62} 690L${CX + 200 - i * 62} 1170`} stroke="#a9602a" strokeWidth={7} opacity={0.5} />)}{Array.from({length: 15}, (_, i) => <path key={i} d={`M${CX - 414 + i * 62} 690L${CX - 194 + i * 62} 1170`} stroke="#ffe7bf" strokeWidth={3} opacity={0.6} />)}</g>
        <g clipPath="url(#up)">{tiers.map((o) => <Tier key={o.g} g={o.g} c={o.c} />)}</g>
        <path d={`M${CX - 226} 636C${CX - 236} 690 ${CX - 216} 716 ${CX - 192} 722C${CX - 90} 756 ${CX + 90} 756 ${CX + 192} 722C${CX + 216} 716 ${CX + 236} 690 ${CX + 226} 636C${CX + 130} 706 ${CX - 130} 706 ${CX - 226} 636Z`} fill="url(#cn)" /><path d={`M${CX - 224} 640C${CX - 130} 708 ${CX + 130} 708 ${CX + 224} 640`} stroke="#ffe7bf" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${CX - 186} 726C${CX - 90} 760 ${CX + 90} 760 ${CX + 186} 726`} stroke="#8a4a1c" strokeWidth={9} fill="none" opacity={0.4} />
        {Array.from({length: 13}, (_, i) => { const x = CX - 192 + i * 32, y = 672 + 44 * Math.sin((Math.PI * (i + 0.5)) / 13); return <path key={i} d={`M${x} ${y}v24`} stroke="#a9602a" strokeWidth={6} strokeLinecap="round" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
