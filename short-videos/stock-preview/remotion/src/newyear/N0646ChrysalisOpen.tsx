import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(646);
const BK = Array.from({length: 26}, () => [r() * W, r() * H, 40 + r() * 120, Math.floor(r() * 3), r()]);
const Wing = ({s, k, f}: any) => <g transform={`scale(${s * k} ${0.55 + 0.45 * k}) rotate(${f})`}><path d="M4 0C60 -150 220 -260 330 -230C390 -200 340 -60 250 -10C180 20 60 30 4 0Z" fill="url(#w)" stroke="#2a1410" strokeWidth={11} strokeLinejoin="round" /><path d="M4 8C90 20 220 30 240 110C250 190 190 250 130 240C80 220 30 120 4 8Z" fill="url(#w2)" stroke="#2a1410" strokeWidth={11} strokeLinejoin="round" /><path d="M10 0Q150 -90 320 -214M10 0Q160 -60 320 -130M10 2Q140 -20 268 -40M10 8Q120 60 226 130M10 8Q90 100 150 226M10 8Q60 90 100 190" stroke="#2a1410" strokeWidth={6} fill="none" />{[[300, -200], [326, -160], [314, -110], [284, -60], [222, 90], [222, 150], [190, 200]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#fff6e0" />)}</g>;
/** Rama-rama keluar dari kepompong pada ranting ketika matahari terbit dan mengembangkan sayap. */
export const N0646ChrysalisOpen: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55), out = ss(0.12, 0.34, T), open = ss(0.3, 0.55, T), fly = ss(0.84, 1, T), back = 1 - ss(0, 0.05, T), fl = open * (0.82 + 0.18 * wave(t, 6)), vis = 1 - ss(0.93, 0.99, T), sw = wave(t, 1) * 2, crack = out * (1 - ss(0.94, 1, T)), new0 = T > 0.94 ? ss(0.94, 1, T) : 1;
  const bx = 900 + fly * 900, by = 470 + out * 60 - fly * 640 + Math.sin(fly * 9) * 40;
  return (
    <AbsoluteFill style={{background: '#f9c98a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9b8" /><stop offset="0.5" stopColor="#f6b876" /><stop offset="1" stopColor="#7d9a5a" /></linearGradient><linearGradient id="w" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ffb23e" /><stop offset="1" stopColor="#e8501e" /></linearGradient><linearGradient id="w2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc14e" /><stop offset="1" stopColor="#ee6a24" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8f0a8" /><stop offset="0.5" stopColor="#8fbf5a" /><stop offset="1" stopColor="#4d7a34" /></linearGradient><radialGradient id="b"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="s"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={330} cy={300} r={520} fill="url(#s)" opacity={0.85 + 0.1 * wave(t, 2)} />
{BK.map(([x, y, q, c, p], i) => <circle key={i} cx={x + wave(t, 1, p) * 20} cy={y} r={q} fill="url(#b)" />)}
<g transform={`rotate(${sw * 0.4} 0 200)`}><path d="M-20 190C400 160 700 250 1040 226S1600 150 1940 170" stroke="#4a2f1c" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-20 182C400 152 700 242 1040 218S1600 142 1940 162" stroke="#8a5f3c" strokeWidth={9} fill="none" />{[[260, 170, 40], [520, 205, 130], [1260, 200, 40], [1500, 170, -40], [1730, 160, 60], [1160, 212, 150]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.17) * 6})`}><path d="M0 0C60 -70 180 -80 260 -10C180 50 70 50 0 0Z" fill="#6f9a44" /><path d="M6 0Q120 -24 244 -10M60 -8l30 -34M110 -18l34 -32M70 -8l34 26M120 -16l36 26" stroke="#4d7a34" strokeWidth={5} fill="none" /></g>)}
  <g transform={`translate(900 236) rotate(${sw * 2})`}><path d="M0 -14V20" stroke="#2a1410" strokeWidth={10} /><g transform={`scale(${new0})`}><path d="M-70 90C-80 40 -30 14 0 14C30 14 80 40 70 90C64 190 34 290 0 320C-34 290 -64 190 -70 90Z" fill="url(#c)" opacity={1 - 0.45 * crack} /><path d={`M0 120C${-30 * crack} 170 ${-26 * crack} 250 0 316C${26 * crack} 250 ${30 * crack} 170 0 120Z`} fill="#3a2a18" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-60 + i * 15} cy={80 + Math.sin(i * 0.4) * 9} r={5} fill="#ffd257" />)}<path d="M-48 70Q-50 160 -22 250" stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" /></g></g></g>
<g transform={`translate(${bx} ${by}) rotate(${sw * 2 + fly * 40}) scale(${(0.5 + 0.7 * out) * cl(out * 6) * vis})`}><Wing s={1} k={0.1 + 0.9 * fl} f={-4} /><Wing s={-1} k={0.1 + 0.9 * fl} f={-4} /><path d="M0 -60C20 -60 20 -10 16 30C14 90 8 130 0 150C-8 130 -14 90 -16 30C-20 -10 -20 -60 0 -60Z" fill="#2a1410" /><circle cy={-74} r={21} fill="#2a1410" /><path d="M-8 -90Q-20 -150 -60 -170M8 -90Q20 -150 60 -170" stroke="#2a1410" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-60} cy={-170} r={7} fill="#2a1410" /><circle cx={60} cy={-170} r={7} fill="#2a1410" />{[-30, 0, 30].map((y) => <path key={y} d={`M-10 ${y}q10 7 20 0`} stroke="#ffb23e" strokeWidth={4} fill="none" />)}</g>
{Array.from({length: 20}, (_, i) => { const u = md(i * 0.23 + t); return <circle key={i} cx={(i * 311) % 1920 + u * 120} cy={1080 - u * 1100} r={4 + (i % 3) * 2} fill="#fffbe0" opacity={Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
