import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam setanggi dari atas: bara menyusur alur serbuk berbentuk bintang tertutup, abu di belakang pulih, asap naik. */
const CX = 690, CY = 540;
// laluan tertutup: dua bintang berjalin melalui jejari berubah
const N = 720;
const PTS = Array.from({length: N}, (_, i) => { const u = i / N, a = TAU * u * 3, q = 214 + 118 * Math.cos(TAU * u * 8) + 14 * Math.cos(TAU * u * 16); return [CX + q * Math.sin(a), CY - q * Math.cos(a)]; });
const CUM = (() => { const c = [0]; for (let i = 1; i <= N; i++) c.push(c[i - 1] + Math.hypot(PTS[i % N][0] - PTS[i - 1][0], PTS[i % N][1] - PTS[i - 1][1])); return c; })();
const LEN = CUM[N], PATH = 'M' + PTS.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z';
const on = (u: number) => { const s = (((u % 1) + 1) % 1) * LEN; let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; CUM[m] <= s ? (lo = m) : (hi = m); } const f = (s - CUM[lo]) / (CUM[lo + 1] - CUM[lo]), a = PTS[lo], b = PTS[(lo + 1) % N]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
const rn = mulberry32(90);
const ASH = Array.from({length: 900}, () => { const a = rn() * TAU, q = Math.sqrt(rn()) * 372; return {x: CX + q * Math.cos(a), y: CY + q * Math.sin(a), s: 1 + rn() * 2.6, c: rn()}; });
const GRN = Array.from({length: 700}, () => ({u: rn(), n: (rn() - 0.5) * 22, s: 1.2 + rn() * 2.4, c: rn(), m: (rn() - 0.5) * 22}));
const PUF = Array.from({length: 34}, (_, i) => ({p: i / 34, a: rn(), s: 0.7 + rn() * 0.6}));

export const M271IncenseClock: React.FC = () => {
  const t = useT();
  const HEADS = [t, t + 0.5];
  return (
    <AbsoluteFill style={{background: '#17110f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="tb" cx="0.36" cy="0.5" r="0.9"><stop offset="0" stopColor="#3b2a24" /><stop offset="0.6" stopColor="#1f1512" /><stop offset="1" stopColor="#0b0706" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6a6" /><stop offset="0.35" stopColor="#c58a38" /><stop offset="0.65" stopColor="#5b360d" /><stop offset="1" stopColor="#d19a48" /></linearGradient>
          <radialGradient id="as" cx="0.42" cy="0.38" r="0.75"><stop offset="0" stopColor="#8d8781" /><stop offset="0.7" stopColor="#65605b" /><stop offset="1" stopColor="#35302c" /></radialGradient>
          <radialGradient id="em"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.18" stopColor="#ffb035" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ff5a16" stopOpacity="0.4" /><stop offset="1" stopColor="#ff3a00" stopOpacity="0" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#e9e2dc" stopOpacity="0.2" /><stop offset="1" stopColor="#e9e2dc" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${40 + i * 92}C600 ${20 + i * 94} 1300 ${64 + i * 90} 1920 ${36 + i * 92}`} stroke="#000" strokeWidth={i % 4 ? 2 : 7} fill="none" opacity={0.35} />)}
        <circle cx={CX + 18} cy={CY + 26} r={468} fill="#000" opacity={0.5} />
        {/* dulang loyang berhias */}
        <circle cx={CX} cy={CY} r={462} fill="url(#br)" /><circle cx={CX} cy={CY} r={446} fill="#6e4413" />
        {Array.from({length: 32}, (_, i) => <g key={i} transform={`rotate(${i * 11.25} ${CX} ${CY})`}><path d={`M${CX} ${CY - 442}C${CX + 26} ${CY - 430} ${CX + 26} ${CY - 408} ${CX} ${CY - 396}C${CX - 26} ${CY - 408} ${CX - 26} ${CY - 430} ${CX} ${CY - 442}Z`} fill="none" stroke="#f3c673" strokeWidth={3.4} /><circle cx={CX} cy={CY - 419} r={6} fill="#f3c673" /></g>)}
        <circle cx={CX} cy={CY} r={390} fill="url(#br)" /><circle cx={CX} cy={CY} r={378} fill="#1c1310" /><circle cx={CX + 3} cy={CY + 4} r={374} fill="url(#as)" />
        {ASH.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill={q.c > 0.5 ? '#b9b2aa' : '#3a3531'} opacity={0.35} />)}
        {/* alur: parut gelap, serbuk, bahagian terbakar */}
        <path d={PATH} fill="none" stroke="#3a332e" strokeWidth={36} strokeLinejoin="round" transform="translate(3 5)" /><path d={PATH} fill="none" stroke="#8b4e24" strokeWidth={24} strokeLinejoin="round" /><path d={PATH} fill="none" stroke="#c57b3c" strokeWidth={12} strokeLinejoin="round" transform="translate(-3 -4)" opacity={0.8} />
        {GRN.map((g, i) => { const p = on(g.u); return <circle key={i} cx={p[0] + g.n * 0.5} cy={p[1] + g.m * 0.5} r={g.s} fill={g.c > 0.6 ? '#f0b070' : g.c > 0.3 ? '#6a3614' : '#a9652f'} />; })}
        {HEADS.map((h, j) => <g key={j}>
          {/* abu di belakang bara, memudar kembali menjadi serbuk */}
          {Array.from({length: 230}, (_, i) => { const a = on(h - 0.004 - (i * 0.32) / 230), f = 1 - i / 230; return <circle key={i} cx={a[0]} cy={a[1]} r={12 + (i * 7 % 5) * 0.5} fill={i < 14 ? '#4a1e10' : ['#d8d2ca', '#bdb5ac', '#e6e0d8'][i % 3]} opacity={(i < 14 ? 0.8 : 0.4) * f} />; })}
          {Array.from({length: 22}, (_, i) => { const a = on(h - i * 0.0022), f = 1 - i / 22; return <circle key={i} cx={a[0]} cy={a[1]} r={5 + 8 * f} fill={f > 0.7 ? '#ffd873' : f > 0.35 ? '#ff7a1f' : '#a82708'} opacity={f} />; })}
          {(() => { const a = on(h), k = 1 + 0.12 * wave(t, 9, j * 0.3); return <><circle cx={a[0]} cy={a[1]} r={130 * k} fill="url(#em)" opacity={0.75} /><circle cx={a[0]} cy={a[1]} r={9} fill="#fffbe0" /></>; })()}
        </g>)}
        {/* pusat: kelopak loyang */}
        <circle cx={CX + 4} cy={CY + 6} r={62} fill="#1c1310" opacity={0.6} /><g transform={`translate(${CX} ${CY})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0C22 -20 18 -46 0 -62C-18 -46 -22 -20 0 0Z" fill="url(#br)" stroke="#5b360d" strokeWidth={2} />)}<circle r={16} fill="#ffe6a6" /></g>
        {/* asap dilihat dari atas, hanyut ke kanan */}
        {HEADS.map((h, j) => PUF.map((q, i) => { const u = (t * 2 + q.p) % 1, b = on(h - u * 0.5), dx = u * 560 + 90 * u * wave(t, 1, u * 0.9 + j * 0.5 + q.a * 0.08), dy = -210 * u + 80 * u * wave(t, 2, u * 1.3 + j * 0.3 + q.a * 0.1); return <circle key={`${j}${i}`} cx={b[0] + dx} cy={b[1] + dy} r={(24 + 190 * u) * q.s} fill="url(#sm)" opacity={Math.sin(Math.PI * Math.min(1, u * 1.02)) * 0.8} />; }))}
        {/* sudu dan bekas serbuk di kanan bawah */}
        <g transform="translate(1610 870) rotate(-28)"><path d="M-240 -8H70C90 -40 180 -40 200 0C180 40 90 40 70 8H-240C-256 8 -256 -8 -240 -8Z" fill="#000" opacity={0.5} transform="translate(8 14)" /><path d="M-240 -8H70C90 -40 180 -40 200 0C180 40 90 40 70 8H-240C-256 8 -256 -8 -240 -8Z" fill="url(#br)" /><ellipse cx={134} rx={48} ry={22} fill="#7a431d" /><ellipse cx={128} cy={-5} rx={30} ry={11} fill="#b9713a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
