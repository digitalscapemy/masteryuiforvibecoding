import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dataran Madinah tegak dari atas: payung gergasi mekar dan menguncup dalam gelombang serong di atas lantai marmar. */
const S = 366, NX = 6, NY = 4;
const r = mulberry32(147);
const U = Array.from({length: NX * NY}, (_, n) => { const i = n % NX, j = Math.floor(n / NX); return {x: 960 + (i - (NX - 1) / 2) * S, y: 540 + (j - (NY - 1) / 2) * S, d: (i + j * 0.9) / (NX + NY * 0.9), i, j}; });
const TL = Array.from({length: 24 * 14}, (_, n) => ({x: (n % 24) * 84 - 40, y: Math.floor(n / 24) * 84 - 40, k: r()}));
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const pt = (R: number, a: number) => `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`;
/** Hujung 16 lengan: segi empat sama dengan sisi 2q bila mekar penuh, bintang sempit bila kuncup. */
const tip = (i: number, k: number) => { const a = (i * TAU) / 16, q = 172, sq = q / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), c = 26; return {a, R: c + (sq - c) * k}; };

export const M147GiantUmbrellas: React.FC = () => {
  const t = (useT() + 0.36) % 1;
  const open = (d: number) => ss((t - 0.03 - d * 0.2) / 0.3) - ss((t - 0.55 - d * 0.2) / 0.25);
  const canopy = (k: number, m: number) => { // m = skala dalam 0..1
    let d = ''; for (let i = 0; i < 16; i++) { const a = tip(i, k), b = tip((i + 1) % 16, k), mid = a.a + TAU / 32, sag = (a.R + b.R) / 2 * (0.985 - 0.42 * (1 - k)) ; d += (i ? 'L' : 'M') + pt(a.R * m, a.a) + `Q${pt(sag * m * (0.94 + 0.06 * k), mid)} ${pt(b.R * m, b.a)}`; } return d + 'Z'; };
  return (
    <AbsoluteFill style={{background: '#e8e4da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="cn" cx="0.42" cy="0.4" r="0.62"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f8f1e2" /><stop offset="1" stopColor="#e6d6b6" /></radialGradient>
          <radialGradient id="gd" cx="0.36" cy="0.34"><stop offset="0" stopColor="#fff2b4" /><stop offset="0.5" stopColor="#e0a836" /><stop offset="1" stopColor="#8a5a12" /></radialGradient>
          <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c8" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff3c8" stopOpacity="0" /><stop offset="1" stopColor="#2b3560" stopOpacity="0.26" /></linearGradient>
        </defs>
        {TL.map((q, i) => <rect key={i} x={q.x} y={q.y} width={81} height={81} fill={`hsl(${38 + q.k * 8} ${16 + q.k * 14}% ${86 + q.k * 7}%)`} />)}
        <path d={TL.filter((q) => q.k > 0.5).map((q) => `M${q.x + 10} ${q.y + 20 + q.k * 30}q${20 + q.k * 20} ${-10 + q.k * 14} ${56} ${q.k * 18 - 8}`).join('')} stroke="#b5aa98" strokeWidth={2} fill="none" opacity={0.4} />
        {/* jalur marmar hijau-merah antara payung */}
        {U.map((u, n) => <g key={n} transform={`translate(${u.x} ${u.y})`}><rect x={-S / 2 + 9} y={-S / 2 + 9} width={S - 18} height={S - 18} fill="none" stroke="#b98a5a" strokeWidth={6} /><rect x={-S / 2 + 20} y={-S / 2 + 20} width={S - 40} height={S - 40} fill="none" stroke="#3f7a68" strokeWidth={3} /><path d={'M' + Array.from({length: 16}, (_, i) => pt(i % 2 ? 78 : 104, (i * TAU) / 16)).join('L') + 'Z'} fill="#c9a46c" opacity={0.75} /><path d={'M' + Array.from({length: 16}, (_, i) => pt(i % 2 ? 66 : 88, (i * TAU) / 16)).join('L') + 'Z'} fill="#f6f0e2" /><path d={'M' + Array.from({length: 16}, (_, i) => pt(i % 2 ? 46 : 62, (i * TAU) / 16)).join('L') + 'Z'} fill="#3f7a68" opacity={0.85} /></g>)}
        {[0, 1, 2, 3, 4].map((i) => [0, 1, 2, 3, 4].map((j) => { const x = 960 + (i - 2) * S + 0, y = 540 + (j - 2) * S; return <path key={`${i}${j}`} d={'M' + Array.from({length: 16}, (_, k) => pt(k % 2 ? 17 : 25, (k * TAU) / 16)).join('L') + 'Z'} transform={`translate(${x} ${y})`} fill="#b98a5a" stroke="#f6f0e2" strokeWidth={4} />; }))}
        {/* bayang dahulu */}
        {U.map((u, n) => { const k = open(u.d); return <path key={n} d={canopy(k, 1)} transform={`translate(${u.x + 44} ${u.y + 58})`} fill="#3a3f63" opacity={0.36} />; })}
        {U.map((u, n) => <path key={n} d={`M-15 -9L${29} ${49}L${59} ${67}L15 9Z`} transform={`translate(${u.x} ${u.y})`} fill="#3a3f63" opacity={0.3} />)}
        {/* payung */}
        {U.map((u, n) => {
          const k = open(u.d), sc = 1 + 0.03 * k, b = wave(t, 3, u.d) * 0.004 * k;
          return (
            <g key={n} transform={`translate(${u.x} ${u.y}) scale(${sc + b})`}>
              <path d={canopy(k, 1)} fill="url(#cn)" stroke="#c9a45a" strokeWidth={5} strokeLinejoin="round" />
              {/* lipatan kain: baji gelap/terang */}
              {Array.from({length: 16}, (_, i) => { const a = tip(i, k), m = tip((i + 1) % 16, k), md = a.a + TAU / 32, R = (a.R + m.R) / 2 * (0.985 - 0.42 * (1 - k)); const l = 0.5 + 0.5 * Math.cos(md + 2.3); return <path key={i} d={`M0 0L${pt(a.R * 0.985, a.a)}L${pt(R * 0.97, md)}Z`} fill={i % 2 ? '#6b5a80' : '#8a6a4a'} opacity={(0.05 + 0.2 * (1 - l)) * (1.7 - 0.9 * k)} />; })}
              {k > 0.04 && <g>
                <path d={canopy(k, 0.9)} fill="none" stroke="#2f7f8c" strokeWidth={6 * k} /><path d={canopy(k, 0.83)} fill="none" stroke="#d9a63e" strokeWidth={3.4 * k} />
                {Array.from({length: 16}, (_, i) => { const a = tip(i, k), R = a.R * 0.66; return <g key={i} transform={`translate(${pt(R, a.a).replace(' ', ',')}) rotate(${(a.a * 180) / Math.PI + 90}) scale(${k * 0.96})`}><path d="M0 -24C16 -10 16 10 0 22C-16 10 -16 -10 0 -24Z" fill={i % 2 ? '#2f7f8c' : '#c25a3f'} /><path d="M0 -12C7 -4 7 5 0 11C-7 5 -7 -4 0 -12Z" fill="#f7e3b0" /></g>; })}
                <path d={'M' + Array.from({length: 32}, (_, i) => pt((i % 2 ? 50 : 72) * k + 10, (i * TAU) / 32)).join('L') + 'Z'} fill="#d9a63e" opacity={0.9} /><path d={'M' + Array.from({length: 32}, (_, i) => pt((i % 2 ? 44 : 60) * k + 8, (i * TAU) / 32)).join('L') + 'Z'} fill="#2f7f8c" /></g>}
              {/* lengan logam */}
              {Array.from({length: 8}, (_, i) => { const a = tip(i * 2, k); return <g key={i}><path d={`M0 0L${pt(a.R, a.a)}`} stroke="#8f7440" strokeWidth={6} strokeLinecap="round" /><path d={`M0 0L${pt(a.R, a.a)}`} stroke="#fff2c4" strokeWidth={2} strokeLinecap="round" transform="translate(-1 -1.4)" /><circle cx={Math.cos(a.a) * a.R} cy={Math.sin(a.a) * a.R} r={7} fill="url(#gd)" /></g>; })}
              <circle r={27} cx={3} cy={4} fill="#3a2c1a" opacity={0.35} /><circle r={26} fill="url(#gd)" stroke="#7a5214" strokeWidth={2} /><path d={'M' + Array.from({length: 16}, (_, i) => pt(i % 2 ? 10 : 18, (i * TAU) / 16)).join('L') + 'Z'} fill="#fff6d6" transform={`rotate(${k * 90})`} /><circle r={6} fill="#b98422" />
            </g>);
        })}
        {/* burung merpati melintas */}
        {Array.from({length: 9}, (_, i) => { const p = (t + i * 0.035 + (i % 3) * 0.01) % 1, x = -200 + p * 2320 + (i % 3) * 30, y = 980 - p * 860 + (i % 4) * 46 - 60, f = 0.55 + 0.45 * wave(t, 14, i * 0.27); return <g key={i}><path d={`M0 -5L30 -2L0 5ZM6 0L-6 ${-32 * f}L-14 0L-6 ${32 * f}ZM-10 -4L-30 -9L-26 0L-30 9L-10 4Z`} transform={`translate(${x + 60} ${y + 84}) rotate(-20) scale(0.85)`} fill="#3a3f63" opacity={0.24} /><path d={`M0 -5Q18 -9 30 -1Q18 7 0 5ZM8 0L-6 ${-34 * f}Q-18 ${-14 * f} -14 0Q-18 ${14 * f} -6 ${34 * f}ZM-8 -5L-32 -11L-27 0L-32 11L-8 5Z`} transform={`translate(${x} ${y}) rotate(-20)`} fill="#ffffff" stroke="#9aa3b8" strokeWidth={1.4} /></g>; })}
        <rect width={W} height={H} fill="url(#sun)" />
      </svg>
    </AbsoluteFill>
  );
};
