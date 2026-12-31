import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Corak flat pak choy atas rakit hidroponik; roset membuka ketika barisan siraman melintas. */
const LF = 'M0 0C-16 -30 -20 -56 -22 -74C-58 -84 -66 -128 -44 -158C-28 -178 28 -178 44 -158C66 -128 58 -84 22 -74C20 -56 16 -30 0 0Z';
const RIB = 'M-9 -6C-15 -34 -17 -60 -13 -84C-8 -112 -3 -130 0 -146C3 -130 8 -112 13 -84C17 -60 15 -34 9 -6Z';
const RING = [{n: 6, s: 1, c: '#2c8f4e', d: '#1f7440', o: 0}, {n: 6, s: 0.78, c: '#46ab5a', d: '#2c8f4e', o: 30}, {n: 5, s: 0.56, c: '#74c665', d: '#4bab57', o: 12}, {n: 4, s: 0.34, c: '#b0e07f', d: '#82cc68', o: 40}];
const Bok: React.FC<{o: number; r: number}> = ({o, r}) => (
  <g transform={`rotate(${r + o * 18}) scale(${0.9 + 0.06 * o})`}>
    <circle r={104 + 40 * o} cx={8} cy={12} fill="#0f5a4c" opacity={0.18} />
    {RING.map((q, k) => <g key={k}>{Array.from({length: q.n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / q.n + q.o}) translate(0 ${-6 * o * (4 - k)}) scale(${q.s * (0.76 + 0.24 * o) * (1 - k * 0.02)} ${q.s * (0.66 + 0.36 * o)})`}><path d={LF} fill="#0c4a34" opacity={0.25} transform="translate(5 6)" /><path d={LF} fill={q.c} /><path d="M0 0C16 -30 20 -56 22 -74C58 -84 66 -128 44 -158C32 -174 14 -174 0 -172Z" fill={q.d} opacity={0.6} /><path d={RIB} fill="#f3fbe8" /><path d="M-10 -92Q-30 -104 -40 -128M10 -92Q30 -104 40 -128M-5 -114Q-18 -128 -24 -150M5 -114Q18 -128 24 -150" stroke="#d8f0c0" strokeWidth={3.4} fill="none" strokeLinecap="round" /></g>)}</g>)}
    <circle r={13} fill="#dff5b4" />
  </g>
);
const cols = 7, rows = 3, GX = 292, GY = 286;
const beads = (() => { const r = mulberry32(3); return Array.from({length: cols * rows * 7}, (_, i) => { const a = r() * TAU, d = 44 + r() * 90; return {c: Math.floor(i / 7), x: Math.cos(a) * d, y: Math.sin(a) * d, s: 4 + r() * 7}; }); })();

export const F174BokChoyGrid: React.FC = () => {
  const t = useT(), sweep = (x: number, y: number) => { const d = (((t - (x + y * 0.35) / 2500 + 1.1) % 1) + 1) % 1; return d < 0.16 ? Math.sin((d / 0.16) * Math.PI * 0.5) ** 2 : 0.5 + 0.5 * Math.cos(((d - 0.16) / 0.84) * Math.PI); };
  const lx = ((t + 0.1) % 1) * 2500;
  return (
    <AbsoluteFill style={{background: '#a9e3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wt" width="240" height="60" patternUnits="userSpaceOnUse"><path d="M0 30Q60 8 120 30T240 30" stroke="#fff" strokeWidth="6" fill="none" opacity="0.45" /></pattern><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#57bfae" /><stop offset="1" stopColor="#7fd6c1" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#fd)" /><g transform={`translate(${-240 + t * 240} ${wave(t, 1) * 6})`}><rect width={W + 480} height={H + 20} fill="url(#wt)" /></g>
        <rect x={-40} y={-60} width={W + 80} height={950} rx={26} fill="#0f5a4c" opacity={0.25} transform="translate(0 18)" /><rect x={-40} y={-60} width={W + 80} height={950} rx={26} fill="#eefaf2" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 584 + 84 - 40} -60V890`} stroke="#c4e6d6" strokeWidth={5} />)}
        {Array.from({length: rows}, (_, y) => Array.from({length: cols}, (_, x) => { const X = 40 + x * GX + (y % 2 ? GX / 2 - 60 : -10), Y = 142 + y * GY, o = sweep(X, Y), id = y * cols + x; return (
          <g key={id} transform={`translate(${X} ${Y})`}>
            <circle r={58} fill="#bfe3d3" /><circle r={46} fill="#2b6f62" />
            {[0, 0.5].map((q) => { const u = (o + q) % 1; return <circle key={q} r={90 + 90 * u} fill="none" stroke="#7fd0c0" strokeWidth={5} opacity={(1 - u) * o * 0.8} />; })}
            <Bok o={o} r={id * 47} />
            {beads.filter((b) => b.c === id).map((b, i) => <g key={i} transform={`translate(${b.x * (0.9 + 0.12 * o)} ${b.y * (0.9 + 0.12 * o)}) scale(${Math.pow(o, 1.5)})`}><circle r={b.s} fill="#c9f3f4" stroke="#5fc0c8" strokeWidth={1.6} /><circle r={b.s * 0.35} cx={-b.s * 0.3} cy={-b.s * 0.3} fill="#fff" /></g>)}
          </g>
        ); }))}
        <g transform={`translate(${lx - 290} 0)`}>
          {Array.from({length: 15}, (_, i) => { const y = i * 66 - 20, u = (t * 12 + i * 0.37) % 1; return <g key={i} transform={`translate(${-y * 0.35 + 300} ${y})`}>{[0, 1, 2].map((k) => { const v = (u + k / 3) % 1; return <path key={k} transform={`translate(${(k - 1) * 36 + v * 14} ${v * 56 - 28}) rotate(-14)`} d="M0 -15C7 -4 8 3 0 8C-8 3 -7 -4 0 -15Z" fill="#36aebf" opacity={Math.sin(Math.PI * v) * 0.95} />; })}</g>; })}
        </g>
        <rect y={878} width={W} height={12} fill="#cfe9dc" />
      </svg>
    </AbsoluteFill>
  );
};
