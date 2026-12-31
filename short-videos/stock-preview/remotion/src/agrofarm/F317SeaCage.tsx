import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mendongak dari bawah sangkar laut: gelang terapung, jaring kon dan kawanan ikan berpusar sebagai siluet. */
const C = {x: 1160, y: 500};
type F = {R: number; a: number; s: number; lap: number; z: number; ph: number};
const mk = (seed: number, n: number, R0: number, R1: number, s: number, z: number, sym: number): F[] => { const r = mulberry32(seed), o: F[] = []; for (let i = 0; i < n / sym; i++) { const R = R0 + (R1 - R0) * r(), a = r() / sym, q = s * (0.8 + r() * 0.5), ph = r(); for (let k = 0; k < sym; k++) o.push({R, a: a + k / sym, s: q, lap: 1 / sym, z, ph}); } return o; };
const FAR = mk(3, 96, 120, 300, 0.42, 0, 2), MID = mk(9, 72, 190, 390, 0.7, 1, 2), NEAR = mk(21, 24, 300, 470, 1.25, 2, 2);
const Fish: React.FC<{f: F; t: number}> = ({f, t}) => {
  const a = TAU * (f.a + t * f.lap), R = f.R + 12 * wave(t, 1, f.ph), x = C.x + Math.cos(a) * R, y = C.y + Math.sin(a) * R, d = (a * 180) / Math.PI + 90, w = wave(t, 11, f.ph) * 9, c = ['#2f86a8', '#14567c', '#06283f'][f.z];
  const lit = 0.5 + 0.5 * Math.sin(a * 2 + f.ph * 2);
  return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d.toFixed(1)}) scale(${f.s})`}><path d={`M46 0C34 -13 10 -17 -14 ${-9 + w * 0.2}C-24 ${-6 + w * 0.5} -32 ${-4 + w * 0.8} -36 ${-3 + w}L-54 ${-15 + w * 1.7}L-48 ${w * 1.4}L-54 ${15 + w * 1.7}L-36 ${3 + w}C-32 ${4 + w * 0.8} -24 ${6 + w * 0.5} -14 ${9 + w * 0.2}C10 17 34 13 46 0Z`} fill={c} /><path d="M8 -14L-6 -27L-8 -13ZM8 14L-6 27L-8 13Z" fill={c} />{f.z > 0 && <path d="M38 -4C24 -11 6 -12 -10 -7" stroke="#d9fbff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.15 + lit * 0.5} />}</g>;
};
export const F317SeaCage: React.FC = () => {
  const t = useT();
  const ring = (R: number, k: number, ph: number) => `M${Array.from({length: 73}, (_, i) => { const a = (i / 72) * TAU, q = R + 7 * Math.sin(a * 3 + TAU * (k * t + ph)); return `${(C.x + Math.cos(a) * q).toFixed(1)} ${(C.y + Math.sin(a) * q).toFixed(1)}`; }).join('L')}Z`;
  const n = 40, net = [505, 440, 370, 295, 215, 130];
  const twist = (R: number) => (505 - R) * 0.0009 + 0.012 * wave(t, 1, R / 900);
  const NP = (a: number, R: number) => { const q = a + twist(R), rr = R + 5 * Math.sin(a * 3 + TAU * (t + R / 600)); return `${(C.x + Math.cos(q) * rr).toFixed(1)} ${(C.y + Math.sin(q) * rr).toFixed(1)}`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#04304d'}}>
      <defs>
        <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={C.x} cy={C.y} r="1250"><stop offset="0" stopColor="#f2fff5" /><stop offset="0.1" stopColor="#c4f5ee" /><stop offset="0.26" stopColor="#5dc6d8" /><stop offset="0.5" stopColor="#1c7fae" /><stop offset="0.78" stopColor="#0a4672" /><stop offset="1" stopColor="#032441" /></radialGradient>
        <linearGradient id="ry" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1300"><stop offset="0" stopColor="#f2fff5" stopOpacity="0.6" /><stop offset="1" stopColor="#c4f5ee" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* permukaan air bergelora dari bawah */}
      {Array.from({length: 11}, (_, i) => <path key={i} d={ring(60 + i * 92, i % 2 ? 1 : 2, i * 0.27)} fill="none" stroke="#e9fffb" strokeWidth={10 - i * 0.6} strokeDasharray={`${50 + (i * 37) % 90} ${40 + (i * 23) % 70}`} opacity={0.26 - i * 0.017} />)}
      {Array.from({length: 18}, (_, i) => <path key={i} transform={`translate(${C.x} ${C.y}) rotate(${i * 20 + 5 * wave(t, 1, i * 0.21)})`} d={`M-10 60L${-46 - (i % 4) * 16} 1300H${42 + (i % 3) * 22}L10 60Z`} fill="url(#ry)" opacity={0.15 + 0.13 * wave(t, 1 + (i % 2), i * 0.31)} />)}
      {FAR.map((f, i) => <Fish key={i} f={f} t={t} />)}
      {MID.map((f, i) => <Fish key={i} f={f} t={t} />)}
      {/* jaring */}
      <g stroke="#063453" fill="none" opacity={0.75}>
        {Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; return <path key={i} d={`M${NP(a, 505)}L${net.slice(1).map((R) => NP(a, R)).join('L')}`} strokeWidth={2.6} />; })}
        {net.concat([472, 405, 332, 255, 172]).map((R) => <path key={R} d={`M${Array.from({length: n + 1}, (_, i) => NP((i / n) * TAU, R)).join('L')}`} strokeWidth={2.2} />)}
      </g>
      {NEAR.map((f, i) => <Fish key={i} f={f} t={t} />)}
      {/* gelang terapung */}
      {[545, 505].map((R, i) => <g key={R}><path d={ring(R, 1, 0)} fill="none" stroke="#04263f" strokeWidth={i ? 22 : 26} /><path d={ring(R - 6, 1, 0)} fill="none" stroke="#7fd4e2" strokeWidth={4} opacity={0.75} /></g>)}
      {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, q = 7 * Math.sin(a * 3 + TAU * t); return <path key={i} d={`M${C.x + Math.cos(a) * (492 + q)} ${C.y + Math.sin(a) * (492 + q)}L${C.x + Math.cos(a) * (560 + q)} ${C.y + Math.sin(a) * (560 + q)}`} stroke="#04263f" strokeWidth={17} strokeLinecap="round" />; })}
      {/* tali sauh */}
      {[2.75, 3.6, 0.45, 5.7].map((a, i) => { const x = C.x + Math.cos(a) * 556, y = C.y + Math.sin(a) * 556, X = C.x + Math.cos(a) * 1500, Y = C.y + Math.sin(a) * 1500, s = wave(t, 1, i * 0.25) * 36; return <path key={i} d={`M${x} ${y}Q${(x + X) / 2 + s} ${(y + Y) / 2 + 70 + s} ${X} ${Y}`} stroke="#04263f" strokeWidth={9} fill="none" />; })}
      {/* bebola pemberat tengah jaring */}
      <circle cx={C.x + 4 * wave(t, 1)} cy={C.y + 4 * wave(t, 1, 0.25)} r={15} fill="#04263f" /><circle cx={C.x} cy={C.y} r={128} fill="none" stroke="#063453" strokeWidth={5} opacity={0.8} />
      {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, a = i * 2.4, R = 900 * (1 - u) + 60; return <circle key={i} cx={C.x + Math.cos(a) * R} cy={C.y + Math.sin(a) * R} r={(4 + (i % 5) * 2.4) * (1.15 - u) * Math.min(1, u * 8, (1 - u) * 6)} fill="none" stroke="#e9fffb" strokeWidth={2.5} opacity={0.7} />; })}
    </svg>
  );
};
void H;
