import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0317TenchaShade: React.FC = () => {
  const t = useT(), K = '#14181a';
  const net = (y: number, k: number) => R(41).map((i) => [i * 50 - 40, y + Math.sin(TAU * (i / 10 - t * 2) + k) * 9 + Math.sin(TAU * (i / 20 + t)) * 12 + Math.abs(((i + 4) % 8) - 4) * 9]);
  const row = (i: number, n: number) => { const x0 = 960 + (i - n / 2) * 52, x1 = 960 + (i - n / 2) * 330; return [x0, x1]; };
  return (
    <Svg bg="#f4f6ee">
      <defs><pattern id="d" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={3.6} fill={K} /></pattern><pattern id="d2" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={6.5} cy={6.5} r={4.6} fill={K} /></pattern><Lg id="f" c={['#fff', '#fff']} o={[0, 1]} /><mask id="m"><rect y={0} width={1920} height={430} fill="url(#f)" /></mask></defs>
      <rect width={W} height={430} fill="url(#d)" opacity={0.35} mask="url(#m)" />
      {R(3).map((i) => <g key={i} transform={`translate(${fr(i / 3 + t) * 2500 - 300} ${110 + i * 60})`}><path d="M-150 34C-180 0 -120 -36 -84 -18C-60 -74 30 -74 54 -28C100 -54 164 -16 140 26C134 46 -130 50 -150 34Z" fill="#fff" stroke={K} strokeWidth={6} /><path d="M-100 26q20 -24 46 -6M-10 14q24 -22 50 0" stroke={K} strokeWidth={4} fill="none" /></g>)}
      <path d="M0 400C200 300 420 330 620 380S1000 290 1240 350S1700 300 1920 380V480H0Z" fill="#8fc96a" stroke={K} strokeWidth={7} /><path d="M0 400C200 300 420 330 620 380S1000 290 1240 350S1700 300 1920 380V480H0Z" fill="url(#d)" opacity={0.3} />{R(30).map((i) => <path key={i} d={`M${i * 66} ${392 - Math.abs(Math.sin(i * 0.7)) * 40}c16 -14 34 -14 50 0`} stroke={K} strokeWidth={4} fill="none" opacity={0.7} />)}
      <path d="M0 470H1920V1080H0Z" fill="#2c5f2e" />
      {R(15).map((i) => { const [a, b] = row(i, 14), [c, d] = row(i + 0.66, 14); return <g key={i}><path d={`M${a} 470L${b} 1080H${d}L${c} 470Z`} fill={i % 2 ? '#4f9a3c' : '#5cab44'} stroke={K} strokeWidth={6} /><path d={`M${lerp(a, c, 0.6)} 470L${lerp(b, d, 0.6)} 1080H${d}L${c} 470Z`} fill="url(#d2)" opacity={0.5} />{R(11).map((j) => { const v = Math.pow((j + 1) / 11, 1.8), y = 470 + v * 610, xa = lerp(a, b, v), xc = lerp(c, d, v), w = (xc - xa) / 4; return <path key={j} d={`M${xa} ${y}` + R(4).map(() => `q${w / 2} ${-w * 0.6} ${w} 0`).join('')} stroke={K} strokeWidth={2 + v * 4} fill="none" opacity={0.8} />; })}</g>; })}
      <clipPath id="c"><path d="M0 470H1920V1080H0Z" /></clipPath><g clipPath="url(#c)">{R(7).map((i) => { const q = fr(i / 7 + t), v = Math.pow(q, 2.1), y = 470 + v * 680, h = 12 + v * 60; return <path key={i} d={`M0 ${y}C480 ${y - h * 0.3} 1440 ${y + h * 0.4} 1920 ${y}V${y + h}C1440 ${y + h * 1.3} 480 ${y + h * 0.7} 0 ${y + h}Z`} fill="#eaff9a" opacity={0.5} />; })}</g>
      {[[0.16, 0.5], [0.42, 0.75], [1, 1.2]].map(([v, s], k) => { const y = 430 - v * 250 + k * 46, yb = 470 + v * 600, N = net(y + 50, k); return <g key={k}>{R(7).map((i) => { const x = 960 + (i - 3) * (150 + v * 500); return <path key={i} d={`M${x} ${y + 44}V${yb}`} stroke={K} strokeWidth={6 + v * 20} />; })}<path d={sm(N) + `L${1990} ${y + 20 + s * 90}` + sm(N.map(([a, b]) => [a, b + 26 + s * 52]).reverse()).replace('M', 'L') + 'Z'} fill={K} opacity={0.93} />{R(33).map((i) => { const [a, b] = N[i + 2]; return <path key={i} d={`M${a} ${b}l12 ${26 + s * 52}`} stroke="#5f7a5c" strokeWidth={3} opacity={0.8} />; })}<path d={sm(N.map(([a, b]) => [a, b + 12 + s * 20]))} stroke="#5f7a5c" strokeWidth={3} fill="none" /><path d={sm(N.map(([a, b]) => [a, b + 26 + s * 52]))} stroke="#dfeec0" strokeWidth={4} fill="none" /></g>; })}
    </Svg>
  );
};
