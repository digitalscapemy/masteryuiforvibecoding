import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rajah pecahan nangka: kulit, sabut, ulas, biji dan teras terpisah di sepanjang paksi lalu bercantum. Ruang teks kiri. */
const CX = 1290, KY = 0.4;
const ell = (rx: number) => `M${-rx} 0A${rx} ${rx * KY} 0 1 0 ${rx} 0A${rx} ${rx * KY} 0 1 0 ${-rx} 0Z`;
const Rind: React.FC<{top?: boolean}> = ({top}) => {
  const RR = 262, h = 210, d = top ? -1 : 1, r = mulberry32(top ? 2 : 9);
  const shell = `M${-RR} 0C${-RR + 4} ${d * h * 0.82} ${-RR * 0.56} ${d * h * 1.22} 0 ${d * h * 1.24}C${RR * 0.56} ${d * h * 1.22} ${RR - 4} ${d * h * 0.82} ${RR} 0A${RR} ${RR * KY} 0 0 1 ${-RR} 0Z`;
  const sp: React.ReactNode[] = [];
  for (let j = 0; j < 11; j++) for (let i = 0; i < 21; i++) {
    const v = (j + 0.4) / 11, a = ((i + (j % 2) * 0.5) / 20) * Math.PI, w = RR * Math.sqrt(Math.max(0, 1 - (v * 0.97) ** 2.6));
    const x = -Math.cos(a) * w, y = d * v * h * 1.2 + Math.sin(a) * w * KY * (1 - v * 0.35), z = Math.sin(a), s = (0.45 + z * 0.65) * (15 - v * 4);
    if (top && y > Math.sin(a) * RR * KY - 4) continue;
    sp.push(<g key={`${i}-${j}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}><path d={`M${-s} ${s * 0.6}L0 ${-s}L${s} ${s * 0.6}L0 ${s}Z`} fill={r() > 0.5 ? '#5f7f2c' : '#6f8f35'} /><path d={`M${-s} ${s * 0.6}L0 ${-s}L0 ${s}Z`} fill="#b4c45a" opacity={0.85} /></g>);
  }
  return (
    <g>
      <path d={shell} fill="url(#ri)" />{sp}
      {!top && <g><path d={ell(RR)} fill="#8aa544" /><path d={ell(RR - 14)} fill="#f6e9bf" /><path d={ell(RR - 54)} fill="#e8cf86" /><path d={ell(RR - 74)} fill="#b98a35" opacity={0.75} /></g>}
      {top && <g><path d={`M${-RR} 0A${RR} ${RR * KY} 0 0 0 ${RR} 0`} fill="none" stroke="#dbe196" strokeWidth={7} /><path d="M-18 -254C-22 -300 -8 -330 -34 -362L-6 -372C16 -334 14 -300 20 -254Z" fill="#7a5a30" /><path d="M-10 -258C-12 -300 0 -330 -20 -360" stroke="#c39a5e" strokeWidth={5} fill="none" /></g>}
    </g>
  );
};
const bulb = 'M0 0C-30 -10 -44 -46 -34 -84C-28 -108 -12 -124 0 -128C12 -124 28 -108 34 -84C44 -46 30 -10 0 0Z';
const Ring: React.FC<{n: number; R: number; s: number; off: number; open: number; t: number; seed?: boolean}> = ({n, R, s, off, open, t, seed}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = ((i + off) / n) * TAU; return {a, y: Math.sin(a), i}; }).sort((p, q) => p.y - q.y).map(({a, i}) => {
    const rr = R * (0.62 + open * 0.5), x = Math.cos(a) * rr, y = Math.sin(a) * rr * KY, b = wave(t, 2, i / n) * 4 * open;
    return (
      <g key={i} transform={`translate(${x} ${y + b}) rotate(${Math.cos(a) * 30 * open}) scale(${s * (0.86 + 0.14 * Math.sin(a))})`}>
        {seed ? <g><ellipse cy={-34} rx={21} ry={33} fill="url(#se)" /><path d="M-9 -50C-12 -38 -10 -24 -4 -14" stroke="#fff4dc" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} /></g>
          : <g><path d={bulb} fill="url(#bu)" /><path d="M-8 -122C-16 -84 -14 -40 0 -4M10 -122C20 -84 16 -40 4 -4" stroke="#d98a10" strokeWidth={2.4} fill="none" opacity={0.6} /><path d="M-23 -88C-28 -62 -24 -38 -14 -22" stroke="#fff7c4" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-9 -126C-4 -116 4 -116 9 -126C5 -132 -5 -132 -9 -126Z" fill="#b9730f" /></g>}
      </g>
    );
  })}</g>
);

export const F108JackfruitExploded: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), o = c * c * (3 - 2 * c);
  const y = {base: 640 + o * 210, fib: 610 + o * 100, bulb: 640 + o * 20, seed: 600 - o * 150, core: 560 - o * 40, top: 640 - o * 300};
  const fib = (() => { const r = mulberry32(14); return Array.from({length: 74}, (_, i) => ({a: (i / 74) * TAU + r() * 0.06, l: 40 + r() * 46, k: r()})); })();
  const line = (x: number) => <path d={`M${x} ${y.top - 60}V${y.base + 60}`} stroke="#3f6b4b" strokeWidth={2.5} strokeDasharray="10 9" opacity={0.75 * o} />;
  return (
    <AbsoluteFill style={{background: '#f3efd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.5" r="0.8"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.6" stopColor="#f3efd6" /><stop offset="1" stopColor="#dfe0bd" /></radialGradient>
          <linearGradient id="ri" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#8aa544" /><stop offset="0.55" stopColor="#57752a" /><stop offset="1" stopColor="#2e451b" /></linearGradient>
          <radialGradient id="bu" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffe768" /><stop offset="0.55" stopColor="#fbbd1f" /><stop offset="1" stopColor="#d8850d" /></radialGradient>
          <radialGradient id="se" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#e7c69a" /><stop offset="0.6" stopColor="#b98452" /><stop offset="1" stopColor="#75472a" /></radialGradient>
          <linearGradient id="cr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6da" /><stop offset="0.5" stopColor="#ead9a4" /><stop offset="1" stopColor="#b79b5b" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a4a1c" stopOpacity="0.45" /><stop offset="1" stopColor="#4a4a1c" stopOpacity="0" /></radialGradient>
          <pattern id="gd" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#6f8f5a" strokeWidth="1.2" opacity="0.2" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gd)" />
        <circle cx={CX} cy={560} r={470} fill="none" stroke="#6f8f5a" strokeWidth={2} pathLength={160} strokeDasharray="0.25 0.75" opacity={0.55} transform={`rotate(${t * 36} ${CX} 560)`} />
        <circle cx={CX} cy={560} r={440} fill="none" stroke="#6f8f5a" strokeWidth={1.4} opacity={0.35} />
        <g transform={`translate(${CX * 0.16} 82) scale(.84)`}>
        <ellipse cx={CX} cy={1010 + (1 - o) * -60} rx={330 - o * 40} ry={52} fill="url(#sh)" opacity={1 - o * 0.35} />
        <g transform={`translate(${CX} ${y.base})`}><Rind /></g>
        <g transform={`translate(${CX} ${y.fib})`} opacity={0.4 + 0.6 * o}>{fib.map((f, i) => <path key={i} d={`M${Math.cos(f.a) * 120} ${Math.sin(f.a) * 120 * KY}q${Math.cos(f.a) * 40} ${-18 + wave(t, 2, f.k) * 6} ${Math.cos(f.a) * (60 + f.l)} ${Math.sin(f.a) * (60 + f.l) * KY - 8}`} stroke={f.k > 0.5 ? '#f2dd9d' : '#d8b75e'} strokeWidth={8} strokeLinecap="round" fill="none" />)}<path d={ell(124)} fill="#edd597" /><path d={ell(96)} fill="#cfa94f" /></g>
        {line(CX - 236)}{line(CX + 236)}
        <g transform={`translate(${CX} ${y.bulb})`}>
          <Ring n={9} R={196} s={1.05} off={0.2} open={o} t={t} />
        </g>
        <g transform={`translate(${CX} ${y.core})`}><path d="M-40 60C-46 -20 -34 -92 0 -112C34 -92 46 -20 40 60C24 76 -24 76 -40 60Z" fill="url(#cr)" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${-36 + k * 3} ${40 - k * 24}q${36 - k * 3} 18 ${72 - k * 6} 0`} stroke="#b79b5b" strokeWidth={3} fill="none" opacity={0.7} />)}</g>
        <g transform={`translate(${CX} ${y.seed + 40})`} opacity={Math.min(1, o * 2.4)}><Ring n={7} R={150} s={0.95} off={0.5} open={o} t={t} seed /></g>
        <g transform={`translate(${CX} ${y.top})`}><Rind top /></g>
        {/* penunjuk tanpa huruf */}
        {[[y.top - 130, -250], [y.seed + 30, -190], [y.bulb - 20, -270], [y.fib + 20, -220], [y.base + 90, -240]].map(([yy, x], i) => { const g = Math.max(0, o * 1.5 - 0.5); return <g key={i} opacity={g}><path d={`M${CX + x} ${yy}H${CX + x - 150 * g}`} stroke="#3f6b4b" strokeWidth={2.5} /><circle cx={CX + x} cy={yy} r={6} fill="#3f6b4b" /><circle cx={CX + x - 150 * g - 16} cy={yy} r={15} fill={['#6f8f35', '#b98452', '#fbbd1f', '#edd597', '#57752a'][i]} stroke="#3f6b4b" strokeWidth={2.5} /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
