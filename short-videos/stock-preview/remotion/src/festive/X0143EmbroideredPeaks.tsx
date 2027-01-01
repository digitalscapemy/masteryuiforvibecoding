import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;

const MTS = [{x: 470, y: 400, w: 430, h: 480, c: ['#2f5f8f', '#4a7fae']}, {x: 1020, y: 300, w: 520, h: 580, c: ['#24507f', '#3f74a6']}, {x: 1540, y: 450, w: 400, h: 430, c: ['#3a6f9f', '#5f92bd']}];
const ST = MTS.flatMap((m, k) => { const n = Math.round(m.w / 4.6), r = mulberry32(k + 3); return seq(n * 2).map((i) => { const u = (i + 0.5) / n - 1, x = m.x + u * m.w, top = m.y + Math.abs(u) * m.h + 8 * Math.sin(i * 0.7), bot = m.y + m.h, cap = top + Math.max(0, (1 - Math.abs(u) * 2.6)) * 130 + (i % 9 < 4 ? 26 : 0) * (Math.abs(u) < 0.36 ? 1 : 0), snow = Math.abs(u) < 0.38; return {x, top, bot, cap, snow, L: u < 0, j: (r() - 0.5) * 5, k, u, o: (i % 3) * 14}; }); });
export const X0143EmbroideredPeaks: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.75), rev = (d: number) => hold(P, d, d + 0.1, 0.86 + d * 0.16, 0.9 + d * 0.16), sx = -140 + mod(t + 0.5) * 2200, sy = 420 - 210 * Math.sin(Math.PI * mod(t + 0.5));
  const V = [0.5, 1].map((f) => f);
  return (
    <Svg bg="#f3eadb">
      {seq(108).map((i) => <path key={i} d={`M0 ${i * 10 + 5}H1920`} stroke="#d9cbb3" strokeWidth={2.4} opacity={i % 2 ? 0.55 : 0.3} strokeDasharray={i % 2 ? '7 5' : '5 7'} />)}{seq(96).map((i) => <path key={i} d={`M${i * 20 + 6} 0V1080`} stroke="#fffaf0" strokeWidth={3} opacity={0.55} />)}
      <g transform={`translate(${sx} ${sy}) rotate(${t * 360})`}><circle r={96} fill="#b8342f" opacity={0.25} cx={5} cy={7} />{seq(72).map((i) => <path key={i} d={`M0 ${-10 - (i % 3) * 7}V${-92 - (i % 2) * 6}`} transform={`rotate(${i * 5})`} stroke={['#d9433a', '#c2362f', '#e65a4a'][i % 3]} strokeWidth={6.4} strokeLinecap="round" />)}{seq(18).map((i) => <path key={i} d="M0 -116V-142" transform={`rotate(${i * 20})`} stroke="#d9433a" strokeWidth={6} strokeLinecap="round" />)}</g>
      {[0, 2, 1].map((k) => <g key={k}><path d={poly([[MTS[k].x - MTS[k].w, MTS[k].y + MTS[k].h], [MTS[k].x, MTS[k].y], [MTS[k].x + MTS[k].w, MTS[k].y + MTS[k].h]])} fill="#e9dcc6" stroke="#8fa6bd" strokeWidth={3} strokeDasharray="12 9" />
        {ST.filter((s) => s.k === k).map((s, i) => { const a = rev(0.02 + ((s.u + 1) / 2) * 0.24 + k * 0.05), y1 = s.top + (s.bot - s.top) * a; if (a <= 0.01) return null; const q = s.snow ? Math.min(y1, s.cap) : s.top; return <g key={i}>{s.snow && <path d={`M${s.x} ${s.top}L${s.x + s.j * 0.5} ${q}`} stroke={s.L ? '#ffffff' : '#dfe8f0'} strokeWidth={5.2} strokeLinecap="round" />}{y1 > q + 2 && <path d={`M${s.x + s.j * 0.5} ${q}L${s.x + s.j} ${y1}`} stroke={MTS[k].c[s.L ? 1 : 0]} strokeWidth={5.2} strokeLinecap="round" strokeDasharray={`${70 + s.o} 2.5`} />}</g>; })}</g>)}
      {[0, 1, 2].map((j) => <path key={j} d={`M0 ${880 + j * 44}` + seq(13).map((i) => `Q${i * 160 + 80} ${850 + j * 44 + (i % 2) * 40} ${(i + 1) * 160} ${880 + j * 44}`).join('') + 'V1080H0Z'} fill={['#fbf6ec', '#f3ede2', '#fffdf8'][j]} />)}
      {V.length && seq(9).map((j) => <path key={j} d={`M-40 ${896 + j * 21}` + seq(14).map((i) => `q80 ${(i + j) % 2 ? 16 : -16} 160 0`).join('')} stroke={j % 3 === 1 ? '#8fb2d1' : j % 3 ? '#c2d6e6' : '#ffffff'} strokeWidth={6} strokeDasharray="34 14" strokeDashoffset={-t * 96 * (j % 2 ? 1 : 2)} strokeLinecap="round" fill="none" />)}
      {[[170, 880, 1.1], [300, 900, 0.8], [800, 894, 0.7], [1310, 900, 0.9], [1780, 884, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V-170" stroke="#7a4a34" strokeWidth={8} strokeLinecap="round" />{seq(11).map((k) => { const a = rev(0.3 + i * 0.03 + k * 0.006); return <path key={k} d={`M0 ${-26 - k * 13}l${(58 - k * 4.6) * a} ${20 * a}M0 ${-26 - k * 13}l${-(58 - k * 4.6) * a} ${20 * a}`} stroke={k % 2 ? '#2f6a55' : '#44866c'} strokeWidth={7} strokeLinecap="round" />; })}</g>)}
      {rg(9, 42, (r, i) => { const x = r() * W, y = mod(r() + t) * 940 - 20; return <g key={i} transform={`translate(${x} ${y})`} opacity={1 - ss(780, 900, y)}><path d="M-9 0H9M0 -9V9M-6 -6L6 6M-6 6L6 -6" stroke="#8fb2d1" strokeWidth={3.4} strokeLinecap="round" /></g>; })}
      {(() => { const k = ss(0.02, 0.36, P), x = 60 + k * 1800, y = 620 + 40 * Math.sin(k * 20), o = hold(P, 0, 0.03, 0.36, 0.42); return <g transform={`translate(${x} ${y})`} opacity={o}><path d="M4 0C60 -40 120 30 190 -30L230 -160" stroke="#d9433a" strokeWidth={4} fill="none" transform="translate(40 -120)" opacity={0} /><path d="M0 0L96 -150" stroke="#8f98a3" strokeWidth={9} strokeLinecap="round" /><path d="M2 -6L94 -148" stroke="#e6ebf0" strokeWidth={3} strokeLinecap="round" /><ellipse cx={90} cy={-140} rx={2.6} ry={11} transform="rotate(33 90 -140)" fill="#5a636e" /><path d="M90 -140C40 -210 -40 -170 -110 -60" stroke="#4a7fae" strokeWidth={4} fill="none" /></g>; })()}
    </Svg>
  );
};
