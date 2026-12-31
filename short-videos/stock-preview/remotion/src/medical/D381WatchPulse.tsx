import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro produk: jam pintar atas batu gelap; cincin aktiviti mengisi, trek nadi berjalan, hati berdegup. */
const r = mulberry32(381), CX = 1230, CY = 530;
const SPK = Array.from({length: 500}, () => [r() * W, r() * H, 0.6 + r() * 1.7, r()]);
const ecg = (u: number) => { const q = ((u % 1) + 1) % 1, g = (c: number, w: number, a: number) => a * Math.exp(-(((q - c) / w) ** 2)); return g(0.2, 0.035, 10) - g(0.33, 0.012, 14) + g(0.36, 0.013, 78) - g(0.39, 0.014, 24) + g(0.58, 0.05, 17); };

export const D381WatchPulse: React.FC = () => {
  const t = useT(), bt = (t * 10) % 1, pul = Math.exp(-bt * 5) * Math.min(1, bt * 20), v = (k: number, a: number, b: number) => a + b * (0.5 - 0.5 * Math.cos(TAU * (t + k)));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.62" cy="0.4" r="0.85"><stop offset="0" stopColor="#3a4044" /><stop offset="0.55" stopColor="#191c1e" /><stop offset="1" stopColor="#08090a" /></radialGradient><linearGradient id="st"><stop offset="0" stopColor="#16181a" /><stop offset="0.2" stopColor="#4a5054" /><stop offset="0.6" stopColor="#26292c" /><stop offset="1" stopColor="#0e1011" /></linearGradient><linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7f8" /><stop offset="0.25" stopColor="#8d979d" /><stop offset="0.5" stopColor="#3f474c" /><stop offset="0.75" stopColor="#aab4ba" /><stop offset="1" stopColor="#2a3034" /></linearGradient>
        <linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#596165" /><stop offset="1" stopColor="#1a1d1f" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#c6ff3d" stopOpacity="0.4" /><stop offset="1" stopColor="#c6ff3d" stopOpacity="0" /></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.03" /><stop offset="0.46" stopColor="#fff" stopOpacity="0" /></linearGradient><clipPath id="s"><circle r={222} /></clipPath>
        <linearGradient id="fd"><stop offset="0" stopColor="#050607" /><stop offset="0.25" stopColor="#050607" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <path d="M560 890C700 800 900 830 1100 800C1400 770 1700 800 1920 860V1080H440C450 1000 500 920 560 890Z" fill="url(#rk)" /><path d="M560 890C700 800 900 830 1100 800C1400 770 1700 800 1920 860" stroke="#9aa5aa" strokeWidth={5} fill="none" opacity={0.6} />{SPK.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill={p < 0.5 ? '#fff' : '#000'} opacity={y > 860 ? 0.3 : 0.06} />)}
      <ellipse cx={CX + 10} cy={910} rx={330} ry={42} fill="#000" opacity={0.6} /><circle cx={CX} cy={CY} r={620} fill="url(#g)" opacity={0.5 + 0.25 * pul} />
      <g transform={`translate(${CX} ${CY}) rotate(-7)`}>
        {/* tali */}
        <path d="M-150 -240C-146 -330 -128 -400 -118 -640H118C128 -400 146 -330 150 -240Z" fill="url(#st)" /><path d="M-150 240C-146 330 -128 370 -120 500H120C128 370 146 330 150 240Z" fill="url(#st)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-26} y={-380 - i * 58} width={52} height={17} rx={8} fill="#08090a" />)}
        <path d="M-124 -300C-112 -380 -104 -440 -98 -620" stroke="#6b7378" strokeWidth={5} fill="none" opacity={0.7} />
        {[-1, 1].map((d) => <g key={d}><path d={`M${-d * 0 - 190} ${d * 214}Q-150 ${d * 300} -110 ${d * 318}H110Q150 ${d * 300} 190 ${d * 214}Z`} fill="url(#cs)" /></g>)}
        {[-34, 34].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={262} y={-24} width={30} height={48} rx={9} fill="url(#cs)" />{Array.from({length: 5}, (_, i) => <path key={i} d={`M268 ${-16 + i * 8}h20`} stroke="#1a1d1f" strokeWidth={3} />)}</g>)}
        <circle r={272} fill="url(#cs)" /><circle r={256} fill="#101314" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M0 -250V${i % 5 ? -240 : -232}`} transform={`rotate(${i * 6})`} stroke="#8d979d" strokeWidth={i % 5 ? 3 : 6} />)}<circle r={222} fill="#050607" />
        <g clipPath="url(#s)">
          {Array.from({length: 40}, (_, i) => <path key={i} d="M0 -204V-172" transform={`rotate(${-150 + i * 7.7})`} stroke={i < 14 ? '#3fe0ff' : i < 28 ? '#c6ff3d' : '#ff8a3c'} strokeWidth={11} strokeLinecap="round" opacity={0.16 + 0.84 * Math.max(0, Math.min(1, v(0, 0.35, 0.6) * 40 - i))} />)}
          <g transform={`translate(0 -84) scale(${0.72 + 0.16 * pul})`}><path d="M0 54C-88 -10 -56 -80 0 -38C56 -80 88 -10 0 54Z" fill="#ff4f7b" /><path d="M-38 -22Q-36 -42 -20 -44" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /></g>
          <path d={Array.from({length: 191}, (_, i) => { const x = -190 + i * 2; return `${i ? 'L' : 'M'}${x} ${(64 - ecg(x / 190 + t * 10) * 0.86).toFixed(1)}`; }).join('')} stroke="#c6ff3d" strokeWidth={6.5} fill="none" strokeLinejoin="round" /><rect x={-222} y={-30} width={444} height={150} fill="url(#fd)" />
          {[0, 1, 2, 3, 4].map((i) => { const h = 16 + 30 * (0.5 + 0.5 * wave(t, 3, i * 0.17)); return <rect key={i} x={-58 + i * 25} y={150 - h} width={14} height={h} rx={6} fill="#3fe0ff" opacity={0.85} />; })}
        </g>
        <circle r={222} fill="url(#gl)" /><path d="M-192 -78A208 208 0 0 1 -78 -192" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />
      </g>
      {/* gelombang nadi ke kiri */}
      {[0, 1, 2].map((k) => { const q = (t * 5 + k / 3) % 1; return <path key={k} d={`M${CX - 290 - 260 * q} ${CY - 150 - 40 * q}Q${CX - 360 - 330 * q} ${CY} ${CX - 280 - 260 * q} ${CY + 160 + 40 * q}`} stroke="#c6ff3d" strokeWidth={7 * (1 - q) + 1} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * q)} />; })}
      <path d={`M${CX - 470} 1000C${CX - 300} 960 ${CX + 200} 950 ${CX + 520} 1010`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.1 + 0.03 * wave(t, 1)} />
    </svg>
  );
};
