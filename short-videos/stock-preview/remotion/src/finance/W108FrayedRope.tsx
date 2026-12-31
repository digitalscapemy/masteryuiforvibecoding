import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat basuh: tali terurai lembar demi lembar menahan peti besi berat. */
const r = mulberry32(31), X = 1230;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** Sapuan berus: poligon dengan lebar berubah + tepi kasar. */
const brush = (pts: number[][], w: number, seed: number, dry = 0.2) => {
  const q = mulberry32(seed), L: string[] = [], R: string[] = [], n = pts.length;
  pts.forEach(([x, y], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, k = Math.sin(Math.PI * (0.08 + 0.88 * (i / (n - 1)))) ** 0.5 * w * (1 - dry * q()); L.push(`${x + nx * k} ${y + ny * k}`); R.unshift(`${x - nx * k * (1 - dry * q())} ${y - ny * k}`); });
  return `M${L.join('L')}L${R.join('L')}Z`;
};
const line = (x0: number, y0: number, x1: number, y1: number, n = 24) => Array.from({length: n}, (_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y0 + ((y1 - y0) * i) / (n - 1)]);
const WASH = Array.from({length: 34}, () => ({x: r() * W, y: 620 + r() * 420, a: 180 + r() * 380, b: 26 + r() * 70, o: 0.04 + r() * 0.07, p: r()}));
const SPL = Array.from({length: 60}, () => ({x: X - 330 + r() * 700, y: 260 + r() * 640, s: 1 + r() ** 3 * 9}));
const MT = [0, 1, 2].map((k) => { const q = mulberry32(50 + k); let y = 700 - k * 40; return Array.from({length: 40}, (_, i) => { y += (q() - 0.5) * 60; y = y * 0.93 + (720 - 90 * Math.sin(i * 0.22 + k * 2) - 60 + k * 70) * 0.07; return `${i * 50} ${y}`; }).join('L'); });

export const W108FrayedRope: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 2.6, drop = [0.16, 0.36, 0.56].reduce((s, c) => s + ss(c, c + 0.03, t), 0) * (1 - ss(0.78, 0.97, t)), dy = drop * 20 + Math.max(0, ...[0.16, 0.36, 0.56].map((c) => (t > c ? Math.exp(-(t - c) * 22) * Math.sin((t - c) * 90) * 22 : 0)));
  const FY = 330;
  const strand = (k: number) => { // sisa benang di bahagian putus
    const c = [0.16, 0.36, 0.56, 9][k], s = k < 3 ? ss(c, c + 0.05, t) * (1 - ss(0.78 + k * 0.03, 0.9 + k * 0.03, t)) : 0, side = [-1, 1, -1, 0][k], x0 = X + (k - 1.5) * 13;
    if (s < 0.01) return <path key={k} d={`M${x0} ${FY - 74}C${x0 + Math.sin(k * 2.2) * 15} ${FY - 24} ${x0 - Math.sin(k * 2.2) * 15} ${FY + 24 + dy} ${x0} ${FY + 74 + dy}`} stroke="#2b2a2e" strokeWidth={k === 3 ? 7 : 11} fill="none" strokeLinecap="round" />;
    const c1 = s * (60 + k * 18) * side, wv = wave(t, 3, k * 0.3) * 8;
    return <g key={k} stroke="#2b2a2e" fill="none" strokeLinecap="round">{[0, 1, 2].map((j) => <g key={j}><path d={`M${x0} ${FY - 74}C${x0 + c1 * 0.2} ${FY - 40} ${x0 + c1 * 0.8 + j * 7} ${FY - 40 + j * 12} ${x0 + c1 + wv + j * 10 * side} ${FY - 74 + s * 74 + j * 17}`} strokeWidth={6 - j * 1.6} /><path d={`M${x0} ${FY + 74 + dy}C${x0 - c1 * 0.2} ${FY + 36 + dy} ${x0 - c1 * 0.8 - j * 7} ${FY + 50 + dy - j * 12} ${x0 - c1 - wv - j * 9 * side} ${FY + 80 + dy + j * 15}`} strokeWidth={6 - j * 1.6} /></g>)}</g>;
  };
  const rope = (y0: number, y1: number) => { const n = Math.round((y1 - y0) / 27); return <g><path d={`M${X - 24} ${y0}H${X + 24}V${y1}H${X - 24}Z`} fill="#4b484c" /><path d={`M${X - 24} ${y0}H${X - 6}V${y1}H${X - 24}Z`} fill="#8b8786" />{Array.from({length: n}, (_, i) => <path key={i} d={`M${X - 27} ${y0 + i * 27 + 25}C${X - 12} ${y0 + i * 27 + 24} ${X + 10} ${y0 + i * 27 + 8} ${X + 27} ${y0 + i * 27}`} stroke="#17161a" strokeWidth={6 - (i % 3)} strokeLinecap="round" fill="none" />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#eee7da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx=".35" cy=".35" r=".9"><stop offset="0" stopColor="#fbf6ea" /><stop offset=".7" stopColor="#ece3d1" /><stop offset="1" stopColor="#cfc2a9" /></radialGradient>
          <radialGradient id="ws"><stop offset="0" stopColor="#3c3f46" stopOpacity="1" /><stop offset=".65" stopColor="#3c3f46" stopOpacity=".5" /><stop offset="1" stopColor="#3c3f46" stopOpacity="0" /></radialGradient>
          <linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5c6068" stopOpacity=".55" /><stop offset=".7" stopColor="#5c6068" stopOpacity="0" /></linearGradient>
          <radialGradient id="red"><stop offset="0" stopColor="#b63a22" /><stop offset=".85" stopColor="#b63a22" stopOpacity=".85" /><stop offset="1" stopColor="#b63a22" stopOpacity="0" /></radialGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a7a7e" /><stop offset=".5" stopColor="#3a3a40" /><stop offset="1" stopColor="#18181c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <circle cx={1530} cy={300} r={138} fill="url(#red)" opacity={0.9} />
        {MT.map((d, i) => <path key={i} d={`M0 1100L${d}L1960 1100Z`} fill="url(#m)" opacity={0.42 + i * 0.12} transform={`translate(0 ${i * 74 - 20})`} />)}
        {WASH.map((q, i) => <ellipse key={i} cx={q.x + wave(t, 1, q.p) * 50} cy={q.y} rx={q.a} ry={q.b} fill={i % 3 ? '#fbf6ea' : 'url(#ws)'} opacity={i % 3 ? q.o * 5 : q.o * 2} />)}
        {SPL.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#2b2a2e" opacity={0.3} />)}
        <g transform={`rotate(${sw} ${X} -200)`}>
          {rope(-120, FY - 70)}{[0, 1, 2, 3].map(strand)}
          <path d={`M${X - 34} ${FY - 84}H${X + 34}M${X - 34} ${FY - 70}H${X + 34}`} stroke="#b63a22" strokeWidth={9} strokeLinecap="round" />
          <g transform={`translate(0 ${dy})`}>
            {rope(FY + 70, 500)}
            <path d={brush([[X, 496], [X - 70, 540], [X - 150, 580], [X - 214, 622]], 9, 3)} fill="#1d1c20" /><path d={brush([[X, 496], [X + 70, 540], [X + 150, 580], [X + 214, 622]], 9, 4)} fill="#1d1c20" /><circle cx={X} cy={500} r={26} fill="none" stroke="#1d1c20" strokeWidth={12} />
            <rect x={X - 236} y={620} width={472} height={350} rx={14} fill="url(#sf)" />
            <path d={brush(line(X - 246, 622, X + 246, 620), 13, 5)} fill="#121115" /><path d={brush(line(X - 238, 612, X - 232, 984), 13, 6)} fill="#121115" /><path d={brush(line(X + 236, 612, X + 238, 984), 15, 7)} fill="#121115" /><path d={brush(line(X - 250, 972, X + 250, 976), 17, 8)} fill="#121115" />
            {Array.from({length: 13}, (_, i) => <path key={i} d={brush(line(X - 200, 660 + i * 22, X + 60 + ((i * 53) % 130), 656 + i * 22), 3.4, 20 + i, 0.7)} fill="#c9c4ba" opacity={0.24} />)}
            <rect x={X - 186} y={666} width={372} height={258} rx={8} fill="none" stroke="#0e0d11" strokeWidth={8} />
            <g transform={`translate(${X - 40} 796)`}><circle r={72} fill="#d8d1c3" stroke="#121115" strokeWidth={10} /><g transform={`rotate(${wave(t, 1, 0.3) * 40})`}>{[0, 60, 120].map((a) => <path key={a} d={brush(line(-60, 0, 60, 0, 10), 8, 40 + a)} fill="#1d1c20" transform={`rotate(${a})`} />)}<circle r={17} fill="#b63a22" /></g></g>
            <path d={brush(line(X + 118, 744, X + 118, 852, 12), 11, 60)} fill="#d8d1c3" />
            <rect x={X - 210} y={984} width={60} height={26} fill="#121115" /><rect x={X + 150} y={984} width={60} height={26} fill="#121115" />
          </g>
        </g>
        {Array.from({length: 18}, (_, i) => { const u = (t * 2 + i / 18) % 1; return <circle key={i} cx={X + Math.sin(i * 7) * 60 + u * Math.sin(i * 3) * 70} cy={FY + u * 330} r={(1 + (i % 3)) * 1.8 * (1 - u)} fill="#2b2a2e" opacity={drop > 0.2 ? 0.6 : 0.15} />; })}
      </svg>
    </AbsoluteFill>
  );
};
