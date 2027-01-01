import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(639);
const MS = [[300, 880, 1.05, '#d9483b', 0], [610, 930, 0.8, '#e8a33c', 0.34], [930, 890, 1.35, '#c93a4e', 0.15], [1270, 940, 0.78, '#8f5bb8', 0.5], [1580, 880, 1.12, '#e0663a', 0.66]] as [number, number, number, string, number][];
const SPO = Array.from({length: 90}, () => [Math.floor(r() * 5), r(), r() * 2 - 1, 3 + r() * 6]);
/** Koir cendawan membuka mulut bergilir-gilir sambil menghembus spora bercahaya. */
export const N0639MushroomChoir: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1d3226'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13271f" /><stop offset="0.6" stopColor="#3f6b4c" /><stop offset="1" stopColor="#7d8f4a" /></linearGradient><linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6df" /><stop offset="1" stopColor="#d3b88e" /></linearGradient><radialGradient id="b"><stop offset="0" stopColor="#ffeeb0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffeeb0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><ellipse cx={960} cy={300} rx={900} ry={430} fill="url(#b)" opacity={0.7 + 0.2 * wave(t, 2)} />
{[[80, 90], [420, 60], [760, 50], [1200, 54], [1500, 70], [1850, 110]].map(([x, w], i) => <g key={i}><path d={`M${x - w} 900Q${x - w * 0.6} 400 ${x - w * 0.7} -10H${x + w * 0.7}Q${x + w * 0.6} 400 ${x + w} 900Z`} fill={i % 2 ? '#1f3a2c' : '#182e24'} /><path d={`M${x - w * 0.3} 0q10 300 -6 760M${x + w * 0.2} 60q-14 300 8 700`} stroke="#35563f" strokeWidth={8} fill="none" /></g>)}
<path d="M0 860Q300 780 700 850T1400 840T1920 830V1080H0Z" fill="#4c7a3c" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={i * 33} cy={868 + Math.sin(i * 0.9) * 16} r={26 + (i * 7) % 16} fill={i % 2 ? '#5d9147' : '#548540'} />)}
{MS.map(([x, y, s, c, p], n) => { const o = Math.max(0, wave(t, 4, p)) ** 0.7, sq = 1 + 0.05 * wave(t, 4, p), br = wave(t, 2, p) * 3; return <g key={n} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={16} rx={130} ry={22} fill="#22401f" opacity={0.6} /><g transform={`rotate(${br}) scale(${2 - sq} ${sq})`}>
  <path d="M-62 14C-74 -60 -54 -130 -50 -190H50C54 -130 74 -60 62 14Q0 40 -62 14Z" fill="url(#st)" /><path d="M-56 -170Q0 -138 56 -170L64 -140Q0 -108 -64 -140Z" fill="#f0dfbd" /><ellipse cy={-186} rx={170} ry={36} fill="#f6e7c8" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${(i - 8) * 6} -172L${(i - 8) * 19} -196`} stroke="#cdb185" strokeWidth={4} />)}<path d="M-196 -186C-200 -330 -90 -400 0 -400C90 -400 200 -330 196 -186C140 -214 -140 -214 -196 -186Z" fill={c} /><path d="M-170 -220C-164 -310 -90 -370 -20 -380C-90 -340 -120 -280 -124 -216Z" fill="#fff" opacity={0.2} />{[[-110, -270, 24, 18], [-30, -340, 28, 20], [70, -310, 32, 24], [130, -240, 22, 16], [0, -250, 20, 14]].map(([a, b, q, w], i) => <ellipse key={i} cx={a} cy={b} rx={q} ry={w} fill="#fff4de" />)}
  <path d={`M-32 ${-98}q10 -10 20 0M12 -98q10 -10 20 0`} stroke="#43281a" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cy={-58} rx={13 + o * 5} ry={4 + o * 20} fill="#5a1f22" /><ellipse cy={-50 + o * 9} rx={8 + o * 3} ry={2 + o * 6} fill="#e8717a" /><circle cx={-44} cy={-72} r={10} fill="#f5a88a" opacity={0.8} /><circle cx={44} cy={-72} r={10} fill="#f5a88a" opacity={0.8} /></g></g>; })}
{SPO.map(([n, p, a, q], i) => { const [x, y, s] = MS[n], u = md(p + t * 2); return <g key={i} opacity={Math.sin(Math.PI * u)}><circle cx={x + a * 170 * s * (0.4 + u) + wave(u, 2, p) * 26} cy={y - 260 * s - u * 480} r={q * 2.6} fill="#ffeeb0" opacity={0.25} /><circle cx={x + a * 170 * s * (0.4 + u) + wave(u, 2, p) * 26} cy={y - 260 * s - u * 480} r={q} fill="#fff6cf" /></g>; })}
{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 78 - 10} 1090Q${i * 78 + 10 + wave(t, 2, i * 0.1) * 14} ${980 - (i % 4) * 16} ${i * 78 + 60 + wave(t, 2, i * 0.1) * 26} ${940 - (i % 4) * 26}Q${i * 78 + 40} 1010 ${i * 78 + 30} 1090Z`} fill={i % 2 ? '#26482a' : '#325a31'} />)}
      </svg>
    </AbsoluteFill>
  );
};
