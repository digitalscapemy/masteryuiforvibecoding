import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0209SunchokeKnobs: React.FC = () => {
  const t = useT(), r = mulberry32(31);
  const knob = (s: number, k: number) => sm(R(18).map((i) => { const a = (i / 18) * TAU, b = 1 + (0.09 * k) * Math.cos(a * 5 + s) + 0.09 * Math.cos(a * 3 + s * 2); return [Math.cos(a) * 74 * b, Math.sin(a) * 56 * b]; }), true);
  const Fl = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const sw = wave(t, 1, ph) * 26; return <g>
    <path d={`M${x} 640C${x - 10} ${y + 260} ${x + sw * 0.3} ${y + 130} ${x + sw} ${y}`} stroke="#161311" strokeWidth={17} fill="none" />
    {[0.3, 0.5, 0.7].map((u, i) => <g key={u} transform={`translate(${x + sw * (1 - u) * 0.5} ${lerp(y, 640, u)}) rotate(${(i % 2 ? -1 : 1) * 68 + wave(t, 1, ph + u) * 6})`}><path d={leaf(170, 46)} fill="#161311" /><path d="M0 -14V-150M0 -40L16 -62M0 -40L-16 -62M0 -76L15 -98M0 -76L-15 -98M0 -110L9 -126M0 -110L-9 -126" stroke="#f3e7c6" strokeWidth={4.5} fill="none" /></g>)}
    <g transform={`translate(${x + sw} ${y}) rotate(${sw * 0.7}) scale(${s})`}>{R(12).map((i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 -30C34 -60 30 -130 0 -152C-30 -130 -34 -60 0 -30Z`} fill="#e0a41c" stroke="#161311" strokeWidth={6} /><path d="M-7 -60V-112M7 -60V-118" stroke="#161311" strokeWidth={4} /></g>)}<circle r={42} fill="#161311" />{R(18).map((i) => { const [a, b] = pol(7 * Math.sqrt(i * 1.5), i * 2.4); return <circle key={i} cx={a} cy={b} r={3.6} fill="#e0a41c" />; })}</g></g>; };
  const S = [[330, 800, 1.1], [520, 870, 1.35], [750, 810, 1.15], [930, 900, 1.3], [300, 960, 0.95], [700, 980, 1], [1110, 800, 1]];
  return (
    <Svg bg="#f3e7c6">
      {R(38).map((i) => <path key={i} d={`M${r() * 1900} ${30 + r() * 560}h${40 + r() * 130}`} stroke="#dcc996" strokeWidth={3 + r() * 4} strokeLinecap="round" />)}
      <path d="M0 640C300 618 700 660 1100 636S1700 626 1920 644V1080H0Z" fill="#161311" />
      {R(330).map((i) => { const x = r() * W, y = 672 + r() * 400; return S.some((q) => Math.hypot(x - q[0], (y - q[1]) * 1.2) < 112 * q[2]) ? null : <path key={i} d={`M${x} ${y}q${12 + r() * 14} ${r() * 10 - 5} ${24 + r() * 34} 0`} stroke="#f3e7c6" strokeOpacity={0.75} strokeWidth={2 + r() * 4} strokeLinecap="round" fill="none" />; })}
      {S.map(([x, y], i) => <path key={i} d={sm([[[330, 620, 900][i % 3], 640], [x + (i % 2 ? 30 : -30), (y + 640) / 2], [x, y]])} stroke="#f3e7c6" strokeWidth={9} fill="none" />)}
      {S.map(([x, y, s], i) => { const k = 0.6 + 0.55 * (0.5 + 0.5 * wave(t, 1, i * 0.17)); return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31}) scale(${s * (0.86 + 0.16 * k)})`}><path d={knob(i, k * 1.5)} fill="#161311" stroke="#161311" strokeWidth={20} /><path d={knob(i, k * 1.5)} fill="#cf8a3a" /><path d="M-44 -16q20 -20 44 -12M-30 14q30 14 62 -6M8 -34q20 4 30 16M-50 6q6 14 16 18" stroke="#161311" strokeWidth={5.5} strokeLinecap="round" fill="none" /><path d="M-34 -30q24 -14 50 -6" stroke="#f3e7c6" strokeWidth={6} strokeLinecap="round" fill="none" /></g>; })}
      <Fl x={360} y={250} s={0.95} ph={0} /><Fl x={640} y={165} s={1.15} ph={0.22} /><Fl x={910} y={300} s={0.9} ph={0.45} />
    </Svg>
  );
};
