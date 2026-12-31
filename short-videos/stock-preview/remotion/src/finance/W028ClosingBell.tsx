import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Loceng penutup bursa: tukul elektrik memukul gong loyang empat kali, permukaan bergetar dan gelombang bunyi merebak. */
const r = mulberry32(72), CX = 1290, CY = 500, HIT = [0.06, 0.2, 0.34, 0.48];
const ring = (t: number) => HIT.reduce((a, h) => { const d = ((t - h) % 1 + 1) % 1; return a + Math.exp(-d * 13); }, 0);
const GR = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, h: 80 + r() * 340, o: 0.06 + r() * 0.16, w: 2 + r() * 5}));
const DOT = Array.from({length: 26}, () => ({x: r() * 1100, p: r(), s: 2 + r() * 4, y: r() * 1000}));
export const W028ClosingBell: React.FC = () => {
  const t = useT(), A = ring(t), vib = A * wave(t, 100) * 5; let h = 0;
  for (const q of HIT) { const d = ((t - q + 0.5) % 1 + 1) % 1 - 0.5; h = Math.max(h, d < 0 ? Math.exp(-((d / 0.022) ** 2)) : Math.exp(-((d / 0.03) ** 2))); }
  const ha = -24 + 24 * h;
  return (
    <AbsoluteFill style={{background: '#4a1f14'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w28w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3a22" /><stop offset=".6" stopColor="#5a2616" /><stop offset="1" stopColor="#35140b" /></linearGradient>
          <radialGradient id="w28g" cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#fff3c0" /><stop offset=".25" stopColor="#f3c860" /><stop offset=".6" stopColor="#c08a2c" /><stop offset="1" stopColor="#6d4511" /></radialGradient>
          <linearGradient id="w28e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a6" /><stop offset=".5" stopColor="#a87222" /><stop offset="1" stopColor="#f0c25a" /></linearGradient>
          <radialGradient id="w28s"><stop offset=".7" stopColor="#140603" stopOpacity=".7" /><stop offset="1" stopColor="#140603" stopOpacity="0" /></radialGradient>
          <radialGradient id="w28l" cx=".6" cy=".35" r=".75"><stop offset="0" stopColor="#ffcf8a" stopOpacity=".4" /><stop offset="1" stopColor="#ffcf8a" stopOpacity="0" /></radialGradient>
          <linearGradient id="w28r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2483c" /><stop offset="1" stopColor="#8e1b1b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w28w)" />{GR.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${8 + (i % 5) * 4} ${g.h / 2} 0 ${g.h}`} stroke="#220a05" strokeWidth={g.w} opacity={g.o} fill="none" />)}
        {[[70, 90, 500, 780], [640, 90, 1210, 780]].map(([x, y, w, q], i) => <g key={i}><rect x={x} y={y} width={w} height={q} rx={6} fill="none" stroke="#2a0e07" strokeWidth={16} /><rect x={x + 11} y={y + 11} width={w - 22} height={q - 22} fill="none" stroke="#a8603a" strokeWidth={4} opacity={0.6} /></g>)}
        <rect y={930} width={W} height={150} fill="#3a160c" /><rect y={926} width={W} height={12} fill="#9a5432" />
        <rect width={W} height={H} fill="url(#w28l)" />
        {HIT.flatMap((q) => [0, 0.035].map((o) => { const d = ((t - q - o) % 1 + 1) % 1; return d < 0.3 ? <circle key={q + '-' + o} cx={CX} cy={CY} r={330 + d * 3400} fill="none" stroke="#ffdf9a" strokeWidth={12 * (1 - d / 0.3) + 1} opacity={0.6 * (1 - d / 0.3) ** 1.6} /> : null; }))}
        <circle cx={CX + 22} cy={CY + 34} r={378} fill="url(#w28s)" />
        <circle cx={CX} cy={CY} r={330} fill="#3b1a0e" stroke="#7a4022" strokeWidth={12} />
        {[0, 1, 2, 3].map((i) => { const a = (i / 4) * TAU + 0.78; return <g key={i} transform={`translate(${CX + 306 * Math.cos(a)} ${CY + 306 * Math.sin(a)})`}><circle r={15} fill="url(#w28e)" /><path d="M-9 -4L9 4" stroke="#5c3a10" strokeWidth={4} /></g>; })}
        <g transform={`translate(${vib} ${vib * 0.5})`}>
          <circle cx={CX} cy={CY} r={278} fill="url(#w28g)" /><circle cx={CX} cy={CY} r={272} fill="none" stroke="url(#w28e)" strokeWidth={14} />
          {[232, 188, 142, 98].map((q, i) => <circle key={q} cx={CX} cy={CY} r={q + A * 3 * wave(t, 50, i * 0.3)} fill="none" stroke={i % 2 ? '#fff0b8' : '#7d5216'} strokeWidth={i % 2 ? 4 : 6} opacity={0.5} />)}
          <path d={`M${CX - 206} ${CY - 90}A226 226 0 0 1 ${CX - 60} ${CY - 218}`} stroke="#fffbe2" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.7} /><path d={`M${CX + 214} ${CY + 80}A230 230 0 0 1 ${CX + 90} ${CY + 212}`} stroke="#ffe9a6" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.45} />
          <circle cx={CX} cy={CY} r={46} fill="url(#w28e)" stroke="#6d4511" strokeWidth={6} /><circle cx={CX - 10} cy={CY - 12} r={12} fill="#fff6cf" opacity={0.8} />
        </g>
        <g transform={`rotate(${ha} 1700 860)`}><path d="M1700 860L1536 690" stroke="#1c0a05" strokeWidth={26} opacity={0.35} transform="translate(14 20)" /><path d="M1700 860L1530 684" stroke="#d9a94a" strokeWidth={22} strokeLinecap="round" /><path d="M1696 852L1528 678" stroke="#fff0b8" strokeWidth={6} strokeLinecap="round" /><circle cx={1516} cy={670} r={46} fill="url(#w28g)" stroke="#6d4511" strokeWidth={5} /></g>
        <rect x={1620} y={790} width={170} height={150} rx={22} fill="url(#w28r)" stroke="#4f0c0c" strokeWidth={6} /><path d="M1642 812h120" stroke="#ffb3a2" strokeWidth={7} strokeLinecap="round" opacity={0.7} />{[0, 1, 2].map((i) => <rect key={i} x={1654} y={846 + i * 24} width={102} height={10} rx={5} fill="#4f0c0c" />)}
        {Array.from({length: 10}, (_, i) => { const a = Math.atan2(170, 226) + (i - 4.5) * 0.24; return <path key={i} d={`M${CX + 272 * 0.74 + Math.cos(a) * (46 + 60 * h)} ${CY + 176 + Math.sin(a) * (46 + 60 * h)}l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke="#fff3c0" strokeWidth={8} strokeLinecap="round" opacity={h * h} />; })}
        {DOT.map((d, i) => { const u = (t + d.p) % 1; return <circle key={i} cx={d.x + 30 * wave(t, 1, d.p)} cy={1000 - u * 1000} r={d.s * Math.sin(u * Math.PI)} fill="#ffdf9a" opacity={0.35} />; })}
      </svg>
    </AbsoluteFill>
  );
};
