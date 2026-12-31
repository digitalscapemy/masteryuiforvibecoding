import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Gunting tukang jahit membelah kain satin mengikut garis kapur; kain mengalir turun, belahan melebar di belakang mata gunting. */
const LX = 660, TIP = 330, P = 1080, G = '#e6b450';
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };

export const M200TailorScissors: React.FC = () => {
  const t = useT(), sh = t * P, K = 8, op = 0.5 + 0.5 * Math.cos(TAU * t * K), ang = 3.5 + 15 * op, cut = TIP + 70 - 40 * op;
  const w = (y: number) => 118 * Math.pow(sm((y - cut) / 900), 0.8), edge = (s: number) => { let d = ''; for (let y = cut; y <= H + 40; y += 26) d += `L${(LX + s * (w(y) + Math.sin((y - sh) * TAU * 2 / P) * 7 * sm((y - cut) / 300))).toFixed(1)} ${y}`; return d; };
  const fold = (x0: number, a: number, k: number, ph: number) => { let d = ''; for (let y = -40; y <= H + 40; y += 30) d += `${d ? 'L' : 'M'}${(x0 + a * Math.sin(((y - sh) * TAU * k) / P + ph)).toFixed(1)} ${y}`; return d; };
  const Blade: React.FC<{s: number}> = ({s}) => (
    <g transform={`rotate(${s * ang}) scale(${s} 1)`}>
      <path d="M-26 40C-26 -60 -14 -260 6 -392C16 -300 24 -120 26 30Z" fill="url(#st)" stroke="#59636e" strokeWidth={2.5} /><path d="M6 -392C16 -300 24 -120 26 30L14 32C12 -100 8 -280 6 -392Z" fill="#fff" opacity={0.75} /><path d="M-12 10C-12 -90 -4 -240 5 -340" stroke="#8b96a1" strokeWidth={3} fill="none" />
      <path d="M-26 30C-30 90 -44 130 -60 172L-14 190C4 140 24 90 26 24Z" fill="url(#st)" stroke="#59636e" strokeWidth={2.5} />
      <path d="M-52 160C-130 210 -186 300 -164 396C-146 470 -60 486 -14 430C24 380 22 260 -8 180ZM-42 214C-14 270 -18 356 -44 392C-70 424 -112 412 -122 372C-134 316 -94 254 -42 214Z" fillRule="evenodd" fill="url(#gd)" stroke="#7a5210" strokeWidth={3} /><path d="M-70 196C-126 242 -160 312 -146 384" stroke="#fff6d0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>);
  return (
    <AbsoluteFill style={{background: '#e58aa0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sa" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#c9587a" /><stop offset="0.25" stopColor="#f3a3b6" /><stop offset="0.5" stopColor="#d96c8b" /><stop offset="0.78" stopColor="#f7b4c3" /><stop offset="1" stopColor="#c4527a" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b96a1" /><stop offset="0.45" stopColor="#f3f6f8" /><stop offset="1" stopColor="#a9b4be" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffeaa8" /><stop offset="0.5" stopColor={G} /><stop offset="1" stopColor="#94641a" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b3420" /><stop offset="0.5" stopColor="#8a5638" /><stop offset="1" stopColor="#4a2818" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sa)" />
        {/* lipatan satin bergerak bersama kain */}
        {[[-40, 60, 1, 0, 90, 0.4], [180, 50, 1, 1.4, 60, 0.32], [400, 40, 2, 0.6, 44, 0.3], [900, 46, 1, 2.2, 80, 0.36], [1160, 70, 1, 0.3, 120, 0.34], [1420, 60, 1, 3.4, 90, 0.3], [1660, 60, 1, 1.1, 110, 0.36], [1880, 50, 1, 4, 80, 0.34]].map(([x, a, k, p, s, o], i) => <g key={i} fill="none" strokeLinecap="round"><path d={fold(x + s * 0.55, a, k, p)} stroke="#8e2f55" strokeWidth={s * 0.8} opacity={o * 0.42} /><path d={fold(x, a, k, p)} stroke="#ffdce5" strokeWidth={s * 0.45} opacity={o} /><path d={fold(x - 4, a, k, p)} stroke="#fff" strokeWidth={s * 0.12} opacity={o * 1.4} /></g>)}
        {/* bunga songket halus bergerak */}
        {[-1, 0, 1].flatMap((r) => [0, 1, 2, 3, 4, 5].flatMap((i) => [120, 330, 880, 1090, 1300, 1510, 1720, 1890].map((x, j) => { const y = r * P + i * 180 + (j % 2) * 90 + sh; return y < -40 || y > H + 40 ? null : <g key={`${r}_${i}_${j}`} transform={`translate(${x} ${y})`} fill="#fbe0a8" opacity={0.62}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a + 45})`} d="M0 -3C-8 -10 -7 -20 0 -26C7 -20 8 -10 0 -3Z" />)}<circle r={3.6} /></g>; })))}
        {/* garis kapur di hadapan gunting */}
        <path d={`M${LX} -60V${cut}`} stroke="#fff" strokeWidth={6} strokeDasharray="30 15" strokeDashoffset={-sh} opacity={0.92} />
        {/* belahan */}
        <path d={`M${LX} ${cut}${edge(-1)}L${LX + 160} ${H + 40}${edge(1).split('L').filter(Boolean).reverse().map((q) => 'L' + q).join('')}Z`} fill="url(#wd)" /><path d={`M${LX} ${cut}${edge(-1)}`} stroke="#3a1408" strokeWidth={12} opacity={0.4} fill="none" transform="translate(7 26)" />
        {[-1, 1].map((s) => <g key={s} fill="none"><path d={`M${LX} ${cut}${edge(s)}`} stroke="#8e2f55" strokeWidth={14} /><path d={`M${LX} ${cut}${edge(s)}`} stroke="#ffe0e8" strokeWidth={6} transform={`translate(${s * 5} 0)`} /></g>)}
        {/* gunting */}
        <g transform={`translate(${LX} ${TIP + 262}) rotate(${wave(t, 2) * 0.8})`}>
          <g opacity={0.3} transform="translate(26 34)">{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * ang}) scale(${s} 1)`}><path d="M-26 40C-26 -60 -14 -260 6 -392C16 -300 24 -120 26 30L-14 190C22 260 24 380 -14 430C-60 486 -146 470 -164 396C-186 300 -130 210 -52 160Z" fill="#4a1030" /></g>)}</g>
          <Blade s={-1} /><Blade s={1} /><circle cy={20} r={19} fill="url(#gd)" stroke="#7a5210" strokeWidth={3} /><path d="M-10 12L10 28" stroke="#7a5210" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* pita ukur + jarum pentul tetap di tepi kanan bawah */}
        <g transform="translate(1690 900)"><ellipse cx={14} cy={20} rx={112} ry={106} fill="#4a1030" opacity={0.28} /><circle r={104} fill="#fff3d0" stroke="#b98a35" strokeWidth={4} />{[86, 68, 50].map((r) => <circle key={r} r={r} fill="none" stroke="#e6c987" strokeWidth={3} />)}<circle r={32} fill="#d8587a" stroke="#8e2f55" strokeWidth={4} /><circle r={11} fill={G} />{Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${i * 7.5 + t * 7.5 * 0})`} d={`M0 -102V${i % 4 ? -92 : -84}`} stroke="#8a5a20" strokeWidth={3} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
