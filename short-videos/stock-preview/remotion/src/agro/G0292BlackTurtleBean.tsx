import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0292BlackTurtleBean: React.FC = () => {
  const t = useT();
  const sea = (o: number) => sm(R(13).map((i) => [1500 + o + Math.sin(i * 1.9 + o) * 26 + wave(t, 2, i * 0.13) * 20, i * 100 - 60]));
  const Tu = ({i}: {i: number}) => { const q = fr(t + i * 0.1031), lane = (i * 7) % 11, x = -110 + q * 1660, y = 70 + lane * 94 + Math.sin(q * 9 + i) * 22, a = Math.cos(q * 9 + i) * 11, w = wave(t, 14, i * 0.3) * 22, s = 0.95 + (i % 3) * 0.16, o = 1 - ss(0.93, 0.985, q); return <g><path d={R(9).map((j) => { const qq = q - 0.012 - j * 0.011, X = -110 + qq * 1660, Y = 70 + lane * 94 + Math.sin(qq * 9 + i) * 22; return `M${X} ${Y - 26}l-9 -7M${X} ${Y + 26}l-9 7`; }).join('')} stroke="#c49a5c" strokeWidth={6} strokeLinecap="round" opacity={0.75} /><g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (0.6 + 0.4 * o)})`} opacity={o}><ellipse cx={6} cy={11} rx={62} ry={42} fill="#8f6a34" opacity={0.35} />
      {[[30, -30, -50 + w], [30, 30, 50 + w], [-32, -28, -130 - w * 0.6], [-32, 28, 130 - w * 0.6]].map(([X, Y, A], j) => <path key={j} d="M0 -9C20 -13 42 -6 46 2C38 12 16 12 0 9Z" transform={`translate(${X} ${Y}) rotate(${A})`} fill="#5d6b3a" />)}<path d="M44 -12C70 -18 86 -8 86 0C86 8 70 18 44 12Z" fill="#6f7f46" /><circle cx={73} cy={-7} r={3.4} fill="#111" /><circle cx={73} cy={7} r={3.4} fill="#111" /><path d="M-46 0L-66 -4V4Z" fill="#5d6b3a" />
      <path d="M-50 4C-54 -24 -34 -40 -8 -36C4 -34 14 -36 26 -37C48 -38 58 -18 54 6C48 32 22 40 -8 38C-34 36 -48 26 -50 4Z" fill="#1c1a22" /><path d="M-38 -6C-34 -22 -18 -29 -4 -28" stroke="#8d8aa0" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M-2 -33q9 6 20 2" stroke="#f3ead8" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M-10 -14L12 -14L22 2L10 18L-12 18L-22 2Z" stroke="#45424f" strokeWidth={3} fill="none" /></g></g>; };
  return (
    <Svg bg="#f0d39a">
      {R(260).map((i) => <circle key={i} cx={(i * 397) % 1600} cy={(i * 211) % 1080} r={1.6 + (i % 4)} fill={i % 2 ? '#dcb673' : '#fbe8bd'} />)}
      {[[120, '#e3a552'], [60, '#f6b28a'], [0, '#ee6a44'], [-70, '#dd4630']].map(([o, c], i) => <g key={i}><path d={sea(-+o) + 'L2000 1140L2000 -60Z'} transform="translate(-9 9)" fill="#7a2c18" opacity={0.2} /><path d={sea(-+o) + 'L2000 1140L2000 -60Z'} fill={c as string} /></g>)}
      {R(4).map((i) => <path key={i} d={sm(R(13).map((j) => [1640 + i * 74 + Math.sin(j * 1.9 + i) * 22 + wave(t, 2, j * 0.13 + i * 0.1) * 16, j * 100 - 60]))} stroke="#ff8a62" strokeWidth={9} strokeDasharray="70 46" fill="none" opacity={0.7} />)}
      {[[1700, 250, 1], [1810, 690, 0.8], [1640, 930, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 18} ${y + wave(t, 1, i * 0.3 + 0.25) * 14}) rotate(${wave(t, 1, i * 0.2) * 16}) scale(${s})`}>{i === 1 ? <g><circle r={56} fill="#fff6e6" /><circle r={46} fill="#fffdf6" /><path d="M-30 0q14 -22 30 0t30 0" stroke="#f0dcc0" strokeWidth={7} fill="none" /></g> : R(5).map((j) => <path key={j} d="M0 0C-26 -16 -26 -50 0 -62C26 -50 26 -16 0 0Z" transform={`rotate(${j * 72})`} fill={j % 2 ? '#3f9a5c' : '#58b56c'} />)}</g>)}
      {[[330, 250], [820, 620], [420, 860], [1100, 180], [1180, 930]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`}>{i % 2 ? <path d={sm(R(10).map((j) => pol(j % 2 ? 16 : 36, (j / 10) * TAU)), true)} fill="#f08a5c" stroke="#fff3dc" strokeWidth={4} /> : <g><path d="M0 26C-36 16 -40 -20 -20 -30C-10 -36 10 -36 20 -30C40 -20 36 16 0 26Z" fill="#fff3dc" /><path d="M0 22V-30M0 22L-22 -24M0 22L22 -24" stroke="#e0b98a" strokeWidth={4} /></g>}</g>)}
      {R(14).map((i) => <Tu key={i} i={i} />)}
    </Svg>
  );
};
