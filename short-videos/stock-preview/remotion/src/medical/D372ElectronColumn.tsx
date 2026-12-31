import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: turus mikroskop elektron; komponen terpisah menegak, pancaran elektron hijau menyempit melalui lensa, imbasan pada spesimen. */
const CX = 680;
const PT: {y: number; h: number; R: number; k: 'gun' | 'lens' | 'ring' | 'def' | 'stage'}[] = [{y: 90, h: 96, R: 150, k: 'gun'}, {y: 262, h: 34, R: 120, k: 'ring'}, {y: 372, h: 92, R: 208, k: 'lens'}, {y: 540, h: 34, R: 120, k: 'ring'}, {y: 640, h: 74, R: 180, k: 'def'}, {y: 790, h: 84, R: 208, k: 'lens'}, {y: 958, h: 44, R: 250, k: 'stage'}];
const bw = (y: number) => { const p = [[150, 6], [262, 46], [418, 74], [545, 14], [680, 44], [832, 60], [950, 3]]; for (let i = 0; i < p.length - 1; i++) if (y <= p[i + 1][0]) { const u = Math.max(0, (y - p[i][0]) / (p[i + 1][0] - p[i][0])); return p[i][1] + (p[i + 1][1] - p[i][1]) * u; } return 3; };

export const D372ElectronColumn: React.FC = () => {
  const t = useT(), ex = 0.5 - 0.5 * Math.cos(TAU * t), off = (i: number) => (i - 3) * 9 * (ex * 2 - 1), dx = 26 * wave(t, 6), e = 0.24;
  const band = (R: number, y: number, h: number) => `M${-R} ${y}V${y + h}A${R} ${R * e} 0 0 0 ${R} ${y + h}V${y}A${R} ${R * e} 0 0 1 ${-R} ${y}Z`;
  const beam = (a: number, b: number) => { const L: string[] = [], Q: string[] = []; for (let y = a; y <= b; y += 8) { const sh = y > 660 ? dx * ((y - 660) / 290) : 0; L.push(`${(sh - bw(y)).toFixed(1)} ${y}`); Q.unshift(`${(sh + bw(y)).toFixed(1)} ${y}`); } return `M${L.join('L')}L${Q.join('L')}Z`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.36" cy="0.5" r="0.8"><stop offset="0" stopColor="#2b333b" /><stop offset="0.6" stopColor="#14191e" /><stop offset="1" stopColor="#07090c" /></radialGradient><linearGradient id="m"><stop offset="0" stopColor="#1b2127" /><stop offset="0.14" stopColor="#7d8b97" /><stop offset="0.3" stopColor="#e6edf2" /><stop offset="0.45" stopColor="#8d9aa6" /><stop offset="0.8" stopColor="#3b454e" /><stop offset="1" stopColor="#8593a0" /></linearGradient><linearGradient id="d"><stop offset="0" stopColor="#0c0f12" /><stop offset="0.3" stopColor="#5b6670" /><stop offset="0.7" stopColor="#1f262c" /><stop offset="1" stopColor="#3d4750" /></linearGradient>
        <linearGradient id="cu"><stop offset="0" stopColor="#5a2a0c" /><stop offset="0.3" stopColor="#ffb37a" /><stop offset="0.6" stopColor="#b8622a" /><stop offset="1" stopColor="#5a2a0c" /></linearGradient><radialGradient id="tp" cx="0.35" cy="0.3"><stop offset="0" stopColor="#d5dee6" /><stop offset="1" stopColor="#66727d" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#5dff9f" stopOpacity="0.7" /><stop offset="1" stopColor="#5dff9f" stopOpacity="0" /></radialGradient>
        <linearGradient id="bm"><stop offset="0" stopColor="#5dff9f" stopOpacity="0.15" /><stop offset="0.5" stopColor="#c9ffdf" stopOpacity="0.85" /><stop offset="1" stopColor="#5dff9f" stopOpacity="0.15" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V1080`} stroke="#5b6670" strokeWidth={1.5} opacity={0.12} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80}H1920`} stroke="#5b6670" strokeWidth={1.5} opacity={0.12} />)}
      <g transform={`translate(${CX} 0)`}>
        <ellipse cy={550} rx={420} ry={520} fill="url(#g)" opacity={0.2} /><path d="M-258 90V1000M258 90V1000" stroke="#5dff9f" strokeWidth={2.5} strokeDasharray="5 15" opacity={0.45} strokeDashoffset={-t * 40} />
        {/* belakang setiap bahagian, pancaran, depan */}
        {PT.map((p, i) => { const y = p.y + off(i); return <g key={i}><ellipse cx={0} cy={y} rx={p.R} ry={p.R * e} fill="url(#tp)" /><ellipse cy={y + 2} rx={p.R * 0.5} ry={p.R * 0.5 * e} fill="#0c0f12" /></g>; })}
        <path d={beam(150, 952)} fill="url(#bm)" opacity={0.85} />
        {Array.from({length: 46}, (_, i) => { const q = (t * 4 + i / 46) % 1, y = 150 + q * 800, sh = y > 660 ? dx * ((y - 660) / 290) : 0, x = sh + bw(y) * 0.86 * Math.sin(i * 2.4); return <circle key={i} cx={x} cy={y} r={4.5} fill="#eafff2" opacity={Math.min(1, q * 9)} />; })}
        {PT.map((p, i) => { const y = p.y + off(i), R = p.R; return <g key={i}><path d={band(R, y, p.h)} fill={p.k === 'ring' ? 'url(#d)' : 'url(#m)'} />
          {p.k === 'lens' && <>{Array.from({length: 6}, (_, k) => <path key={k} d={`M${-R + 14} ${y + 16 + k * 11}A${R - 14} ${(R - 14) * e} 0 0 0 ${R - 14} ${y + 16 + k * 11}`} stroke="url(#cu)" strokeWidth={8} fill="none" />)}<path d={band(R * 0.02, y, 0)} /></>}
          {p.k === 'def' && [-0.72, -0.26, 0.26, 0.72].map((q, k) => <rect key={k} x={q * R - 22} y={y + 14 + Math.sqrt(1 - q * q) * R * e} width={44} height={44} rx={6} fill="#0c0f12" stroke="#5dff9f" strokeWidth={3} opacity={0.6 + 0.4 * wave(t, 6, k % 2 ? 0.5 : 0)} />)}
          {p.k === 'gun' && <><path d={`M-150 ${y}A150 36 0 0 1 150 ${y}L96 ${y - 62}A96 23 0 0 0 -96 ${y - 62}Z`} fill="url(#m)" /><ellipse cy={y - 62} rx={96} ry={23} fill="url(#tp)" /><rect x={-22} y={y - 110} width={44} height={50} fill="url(#d)" />{[-0.6, 0, 0.6].map((q) => <circle key={q} cx={q * 150} cy={y + 52 + Math.sqrt(1 - q * q) * 36} r={11} fill="#0c0f12" stroke="#9fb0bd" strokeWidth={3} />)}</>}
          {p.k === 'ring' && <path d={`M${-R + 6} ${y + 17}A${R - 6} ${(R - 6) * e} 0 0 0 ${R - 6} ${y + 17}`} stroke="#5dff9f" strokeWidth={5} fill="none" strokeDasharray="22 16" strokeDashoffset={-t * 38 * 6} />}
          <path d={`M${-R} ${y}A${R} ${R * e} 0 0 0 ${R} ${y}`} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.6} /></g>; })}
        {/* spesimen */}
        {(() => { const y = 958 + off(6); return <g transform={`translate(0 ${y})`}><ellipse rx={92} ry={24} fill="#c9d4dd" /><path d="M-58 -6C-46 -34 -20 -26 -8 -40C8 -56 28 -30 40 -34C58 -36 66 -14 58 -2C20 10 -30 10 -58 -6Z" fill="#5dff9f" opacity={0.85} /><circle cx={dx} cy={-26} r={34} fill="url(#g)" /></g>; })()}
      </g>
      {/* imej hasil imbasan: butiran virus timbul */}
      <g transform="translate(1130 640)"><path d={`M${CX - 1130 + 250} 318L-14 200`} stroke="#5dff9f" strokeWidth={3} strokeDasharray="12 11" strokeDashoffset={-t * 23 * 6} opacity={0.8} /><rect width={330} height={300} rx={18} fill="#0a0d10" stroke="#5b6670" strokeWidth={5} /><clipPath id="sc"><rect x={12} y={12} width={306} height={276} rx={10} /></clipPath><g clipPath="url(#sc)"><rect width={330} height={300} fill="#2f3a42" />{[[90, 100, 62], [220, 78, 48], [210, 208, 70], [80, 232, 44], [306, 150, 40]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}>{Array.from({length: 14}, (_, k) => <circle key={k} cx={Math.cos(k * 0.449) * s} cy={Math.sin(k * 0.449) * s} r={s * 0.17} fill="#aebac4" />)}<circle r={s * 0.94} fill="#7d8b97" /><circle cx={-s * 0.2} cy={-s * 0.22} r={s * 0.62} fill="#c3ced7" opacity={0.75} /><circle cx={-s * 0.28} cy={-s * 0.3} r={s * 0.3} fill="#eef4f8" /></g>)}<rect y={((t * 2) % 1) * 380 - 60} width={330} height={52} fill="#5dff9f" opacity={0.3} /><path d={`M0 ${((t * 2) % 1) * 380 - 8}H330`} stroke="#c9ffdf" strokeWidth={4} /></g></g>
    </svg>
  );
};
