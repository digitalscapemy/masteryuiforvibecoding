import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const SH = [(c: string) => <circle r={42} fill={c} />, (c: string) => <path d="M0 -44L42 34H-42Z" fill={c} stroke={c} strokeWidth={14} strokeLinejoin="round" />, (c: string) => <rect x={-38} y={-38} width={76} height={76} rx={18} fill={c} />, (c: string) => <path d="M0 -46L13 -16L46 -14L20 8L29 41L0 22L-29 41L-20 8L-46 -14L-13 -16Z" fill={c} stroke={c} strokeWidth={10} strokeLinejoin="round" />, (c: string) => <path d="M0 40C-70 -8 -40 -48 0 -18C40 -48 70 -8 0 40Z" fill={c} stroke={c} strokeWidth={8} strokeLinejoin="round" />, (c: string) => <path d="M-14 -44H14V-14H44V14H14V44H-14V14H-44V-14H-14Z" fill={c} stroke={c} strokeWidth={8} strokeLinejoin="round" />];
const RC = ['#ffc94a', '#5fd3b4', '#ff8fa8', '#7fb2ff'], SC = ['#ff5f5a', '#7a4fd0', '#fff3d6', '#ff8b3d', '#2f6fd0', '#1f9e7a'];
const r = mulberry32(6);
const DENT = Array.from({length: 46}, () => [r() * 860 - 430, r() * 330 - 165, 8 + r() * 20, r() * 180]);

/** Mangga tanah liat dengan empat gelang bentuk: gelang berpusing, sebaris, gelung melompat terbuka. */
export const Y009ComboClay: React.FC = () => {
  const t = useT();
  const open = ss(0.5, 0.55, t) - ss(0.8, 0.86, t), b = pulse(t, 0.565, 0.03) * 16 - pulse(t, 0.6, 0.02) * 8, sq = 1 + 0.03 * pulse(t, 0.555, 0.02) - 0.02 * pulse(t, 0.87, 0.02);
  return (
    <AbsoluteFill style={{background: '#ffb8a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd3bf" /><stop offset="1" stopColor="#ffb095" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9477" /><stop offset="1" stopColor="#ec7156" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9d8e" /><stop offset="0.35" stopColor="#f4695c" /><stop offset="1" stopColor="#b93d3f" /></linearGradient>
          <linearGradient id="cyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b0f22" stopOpacity="0.62" /><stop offset="0.22" stopColor="#3b0f22" stopOpacity="0.06" /><stop offset="0.36" stopColor="#fff" stopOpacity="0.38" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="0.78" stopColor="#3b0f22" stopOpacity="0.12" /><stop offset="1" stopColor="#3b0f22" stopOpacity="0.66" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8d2f25" stopOpacity="0.65" /><stop offset="1" stopColor="#8d2f25" stopOpacity="0" /></radialGradient>
          {[0, 1, 2, 3].map((i) => <clipPath key={i} id={`c${i}`}><rect x={-392 + i * 200} y={-150} width={184} height={300} rx={44} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {[[1560, 240, 92, '#ffe08a'], [1700, 560, 60, '#8fe0c6'], [190, 210, 70, '#ffe6cf']].map(([x, y, q, c], i) => <g key={i} transform={`translate(${x} ${(y as number) + wave(t, 1, i * 0.3) * 18})`}><circle r={q as number} fill={c as string} /><path d={`M${-(q as number) * 0.6} ${-(q as number) * 0.35}A${(q as number) * 0.7} ${(q as number) * 0.7} 0 0 1 ${(q as number) * 0.1} ${-(q as number) * 0.7}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.6} /></g>)}
        <path d="M0 790C400 766 1400 770 1920 796V1080H0Z" fill="url(#tb)" />
        <ellipse cx={770} cy={852} rx={600} ry={50} fill="url(#sh)" />
        <g transform={`translate(760 ${650 + 150}) scale(${2 - sq} ${sq}) translate(0 -150)`}>
          <g transform={`translate(0 ${-96 * open - b})`}>
            <path d="M-250 -120V-300C-250 -520 250 -520 250 -300V-120" fill="none" stroke="#5a3a78" strokeWidth={104} strokeLinecap="round" /><path d="M-254 -124V-302C-250 -512 250 -512 246 -302V-124" fill="none" stroke="#9a78c4" strokeWidth={82} strokeLinecap="round" />
            <path d="M-276 -150V-310C-262 -470 -90 -512 40 -500" fill="none" stroke="#d9c3f2" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
          </g>
          <rect x={-460} y={-196} width={920} height={392} rx={120} fill="#8f2b31" /><rect x={-460} y={-200} width={920} height={384} rx={118} fill="url(#bd)" />
          <path d="M-400 -150C-360 -182 -200 -184 60 -182" stroke="#ffd0c6" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.8} />
          {DENT.map(([x, y, q, a], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d={`M${-q} 0Q0 ${q * 0.35} ${q} 0`} stroke="#8f2b31" strokeWidth={4} fill="none" opacity={0.22} strokeLinecap="round" />)}
          {[0, 1, 2, 3].map((i) => {
            const a0 = i % 2 ? -1 : 1, go = ss(0.04 + i * 0.05, 0.3 + i * 0.05, t), bk = ss(0.88, 0.985, t), turn = a0 * (go * (6 + (i % 3)) - bk * (6 + (i % 3))) + [2, 5, 1, 4][i];
            return (
              <g key={i}><rect x={-396 + i * 200} y={-158} width={192} height={316} rx={48} fill="#7a2229" />
                <g clipPath={`url(#c${i})`}><rect x={-392 + i * 200} y={-150} width={184} height={300} fill={RC[i]} />
                  {SH.map((S, j) => { const a = ((j + turn) / 6) * TAU, c = Math.cos(a); return c > 0.02 && <g key={j} transform={`translate(${-300 + i * 200} ${Math.sin(a) * 150}) scale(1 ${c})`}><g transform="translate(0 7)" opacity={0.25}>{S('#3b0f22')}</g>{S(SC[(j + i) % 6])}</g>; })}
                  <rect x={-392 + i * 200} y={-150} width={184} height={300} fill="url(#cyl)" /></g></g>
            );
          })}
          <path d="M-440 0l34 -22v44ZM440 0l-34 -22v44Z" fill="#fff3d6" stroke="#fff3d6" strokeWidth={10} strokeLinejoin="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
