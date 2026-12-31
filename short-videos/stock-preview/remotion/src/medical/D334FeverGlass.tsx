import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro kaca: termometer merah condong, turus naik ke zon demam dan turun; haba beralun, kain linen lembut. */
const r = mulberry32(334);
const FOLD = Array.from({length: 13}, (_, i) => ({x: -400 + i * 210 + r() * 60, w: 50 + r() * 90, o: 0.12 + r() * 0.24, s: r() * 9}));
const WV = Array.from({length: 110}, (_, i) => i * 20 - 120);

export const D334FeverGlass: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(Math.PI * 2 * t), e = u * u * (3 - 2 * u), L = 330 + 800 * e, hot = e;
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * hot)).join(',')})`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mix([250, 232, 214], [255, 220, 196])} /><stop offset="1" stopColor={mix([222, 178, 160], [226, 126, 100])} /></linearGradient>
        <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d5f58" stopOpacity="0.55" /><stop offset="0.1" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.26" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.7" stopColor="#ffe9e2" stopOpacity="0.3" /><stop offset="0.92" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#7d4a45" stopOpacity="0.6" /></linearGradient>
        <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f0f1f" /><stop offset="0.35" stopColor="#ff5f57" /><stop offset="1" stopColor="#8a0c1c" /></linearGradient>
        <radialGradient id="bb" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb3a6" /><stop offset="0.35" stopColor="#f0383d" /><stop offset="1" stopColor="#7a0a19" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#ff6a3c" stopOpacity="0.7" /><stop offset="1" stopColor="#ff6a3c" stopOpacity="0" /></radialGradient>
        <linearGradient id="fd"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#8a4335" stopOpacity="0.7" /></linearGradient>
        <linearGradient id="sc"><stop offset="0" stopColor="#5fb6c9" /><stop offset="0.45" stopColor="#f2c14e" /><stop offset="1" stopColor="#e0402f" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#l)" />
      {FOLD.map((f, i) => <path key={i} d={`M${f.x} -20C${f.x + 130 + 12 * wave(t, 1, f.s)} 300 ${f.x + 60} 720 ${f.x + 300} 1100H${f.x + 300 + f.w}C${f.x + 60 + f.w * 1.6} 720 ${f.x + 130 + f.w * 1.4 + 12 * wave(t, 1, f.s)} 300 ${f.x + f.w} -20Z`} fill="url(#fd)" opacity={f.o} />)}
      {WV.map((x, i) => <path key={i} d={`M${x} -10L${x + 60} 1090`} stroke={i % 2 ? '#fff' : '#9a5a48'} strokeWidth={1.3} opacity={0.16} />)}{Array.from({length: 54}, (_, i) => <path key={i} d={`M0 ${i * 20}H${W}`} stroke="#9a5a48" strokeWidth={1.2} opacity={0.11} />)}
      <g transform="translate(390 840) rotate(-22)">
        <ellipse cx={0} cy={0} rx={300} ry={250} fill="url(#gl)" opacity={0.25 + 0.6 * hot} />
        <path d="M-70 60C-20 130 60 100 90 84H1400Q1450 80 1452 34L1400 20H90Z" fill="#6b2f28" opacity={0.3} transform="translate(26 46)" />
        <path d="M0 -92A92 92 0 1 0 78 49H1380A49 49 0 0 0 1380 -49H78A92 92 0 0 0 0 -92Z" fill="#fff3ee" fillOpacity={0.55} />
        {/* papan skala belakang */}
        <rect x={150} y={-34} width={1210} height={68} rx={20} fill="#fffaf5" opacity={0.92} /><rect x={330} y={20} width={960} height={9} rx={4} fill="url(#sc)" />
        {Array.from({length: 49}, (_, i) => <path key={i} d={`M${330 + i * 20} -32v${i % 8 === 0 ? 22 : i % 4 === 0 ? 16 : 10}`} stroke={i > 32 ? '#c2352b' : '#4a2b2a'} strokeWidth={i % 8 === 0 ? 5 : 3} strokeLinecap="round" />)}
        <rect x={40} y={-10} width={1300} height={20} rx={10} fill="#e9cfc6" />
        <rect x={40} y={-10} width={L} height={20} rx={10} fill="url(#hg)" /><ellipse cx={40 + L} cy={0} rx={13} ry={10} fill="#ff8d7f" />
        <circle r={74} fill="url(#bb)" /><circle r={74 + 7 * wave(t, 4) * hot} fill="none" stroke="#ff9a7f" strokeWidth={5} opacity={0.5 * hot} /><ellipse cx={-26} cy={-30} rx={22} ry={13} fill="#fff" opacity={0.85} transform="rotate(-30 -26 -30)" />
        <path d="M0 -92A92 92 0 1 0 78 49H1380A49 49 0 0 0 1380 -49H78A92 92 0 0 0 0 -92Z" fill="url(#gs)" opacity={0.62} stroke="#b98178" strokeWidth={3} /><path d="M100 -36H1370" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} /><circle cx={1404} r={15} fill="none" stroke="#b98178" strokeWidth={5} opacity={0.6} />
        <circle cx={40 + L} r={120} fill="url(#gl)" opacity={0.75 * hot} />
      </g>
      {/* gelombang haba */}
      {Array.from({length: 6}, (_, i) => { const q = (t * 2 + i / 6) % 1, x = 900 + i * 150, y = 640 - i * 62; return <path key={i} d={`M${x} ${y - q * 260}q26 -34 0 -68t0 -68t0 -68`} stroke="#ff7a52" strokeWidth={13} strokeLinecap="round" fill="none" opacity={hot * Math.sin(Math.PI * q) * 0.7} />; })}
    </svg>
  );
};
