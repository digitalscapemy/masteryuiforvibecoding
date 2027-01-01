import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0374CamelliaFall: React.FC = () => {
  const t = useT();
  const Ca = ({s, a}: {s: number; a: number}) => <g transform={`rotate(${a}) scale(${s})`}>{R(6).map((i) => <path key={i} d="M0 0C-52 -20 -60 -86 -20 -110C-4 -118 14 -118 28 -106C62 -76 48 -18 0 0Z" transform={`rotate(${i * 60})`} fill={i % 2 ? '#c9203a' : '#e0364c'} />)}{R(6).map((i) => <path key={i} d="M0 0C-36 -14 -40 -58 -12 -74C10 -82 40 -60 28 -24C22 -10 12 -2 0 0Z" transform={`rotate(${i * 60 + 28})`} fill={i % 2 ? '#ee5564' : '#d32c44'} />)}<circle r={27} fill="#fff3c4" />{R(16).map((i) => <circle key={i} cx={Math.cos(i * 0.3927) * 20} cy={Math.sin(i * 0.3927) * 20} r={5.5} fill="#f5b92c" />)}<circle r={9} fill="#f5d77a" /></g>;
  const L = [[1130, 760, 0.9, 20, 0], [1420, 560, 1.05, 70, 0.17], [1650, 850, 0.95, 130, 0.33], [1260, 960, 0.8, 200, 0.5], [1790, 600, 0.85, 260, 0.67], [1500, 760, 1, 310, 0.83], [980, 930, 0.72, 50, 0.25], [1040, 560, 0.7, 95, 0.58]];
  return (
    <Svg bg="#8fae6a">
      <defs><Rg id="b" c={['#a5c27a', '#86a862', '#5f8450']} x={0.4} y={0.4} r={0.9} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(330).map((i) => <path key={i} d={`M${((i * 0.61803) % 1) * 1920} ${((i * 0.75488 + (i % 7) * 0.031) % 1) * 1080}q7 -15 14 0q7 -13 14 0`} stroke={i % 2 ? '#b9d48c' : '#6f9458'} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} />)}{R(26).map((i) => <path key={i} d={blob(70 + (i * 29) % 90, 40 + (i * 17) % 50, i + 3, 0.14, 10)} transform={`translate(${(i * 431) % 1920} ${(i * 277) % 1080})`} fill={i % 2 ? '#9cbc70' : '#789c58'} opacity={0.55} />)}
      {[[1190, 1010, 190, 96, 4], [1370, 740, 200, 110, 7], [1610, 520, 180, 96, 11], [1790, 270, 170, 90, 15], [980, 1100, 130, 60, 20]].map(([x, y, a, b, s]) => <g key={s}><path d={blob(a, b, s, 0.08, 11)} transform={`translate(${x + 10} ${y + 18})`} fill="#4f7044" opacity={0.6} /><path d={blob(a, b, s, 0.08, 11)} transform={`translate(${x} ${y})`} fill="#a9aaa8" /><path d={blob(a * 0.9, b * 0.84, s, 0.08, 11)} transform={`translate(${x - 5} ${y - 9})`} fill="#c0c1bd" />{R(9).map((i) => <circle key={i} cx={x - a * 0.6 + (i * 53) % (a * 1.2)} cy={y - b * 0.4 + (i * 31) % (b * 0.8)} r={4 + (i % 3) * 3} fill="#969894" opacity={0.6} />)}</g>)}
      {R(5).map((i) => <ellipse key={i} cx={-300 + fr(t + i / 5) * 2500} cy={200 + i * 190} rx={360} ry={90} fill="#dbe9b0" opacity={0.13} />)}
      {[[860, 460, 30], [1230, 330, 80], [1880, 930, 20], [1080, 380, 140]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.9}><Ca s={0.34 + (i % 2) * 0.1} a={0} /></g>)}
      {L.map(([x, y, s, a, p], i) => { const u = fr(t + p), f = Math.min(1, u / 0.2), z = (1 - f * f), b = u > 0.2 && u < 0.27 ? Math.sin((u - 0.2) / 0.07 * Math.PI) * 0.05 : 0, h = z + b, o = ss(0, 0.03, u) * (1 - ss(0.86, 1, u)), r0 = a - z * 160; return <g key={i} opacity={o}><ellipse cx={x + 12 + h * 150} cy={y + 20 + h * 210} rx={104 * s * (1 - h * 0.35)} ry={92 * s * (1 - h * 0.35)} fill="#35552f" opacity={0.42 - h * 0.28} />{u > 0.2 && u < 0.34 ? R(7).map((j) => { const q = (u - 0.2) / 0.14, [dx, dy] = pol(70 * s + q * 70, j * 0.9 + i); return <path key={j} d="M-7 0L0 -12L7 0L0 7Z" transform={`translate(${x + dx} ${y + dy}) rotate(${j * 50})`} fill="#c5dc96" opacity={1 - q} />; }) : null}<g transform={`translate(${x - h * 30} ${y - h * 260})`}><Ca s={s * (1 + h * 0.55)} a={r0} /></g></g>; })}
      <g><path d="M1940 60C1780 90 1640 60 1500 110C1420 140 1330 130 1260 90" stroke="#5f4632" strokeWidth={19} strokeLinecap="round" fill="none" /><path d="M1620 76C1560 20 1520 0 1470 -20M1780 76C1760 140 1770 180 1800 220" stroke="#5f4632" strokeWidth={11} strokeLinecap="round" fill="none" />{[[1270, 96, -100], [1340, 124, 170], [1400, 134, -40], [1480, 116, 150], [1560, 84, -30], [1640, 74, 160], [1720, 80, 10], [1800, 210, 170], [1790, 150, 100], [1850, 76, -20], [1880, 80, 150], [1500, 0, -60]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.1) * 4})`}><path d="M0 0C-38 -24 -40 -90 0 -132C40 -90 38 -24 0 0Z" fill={i % 2 ? '#2c6045' : '#1f4c38'} /><path d="M6 -8C26 -34 28 -80 2 -120" stroke="#6fae82" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M0 0V-122" stroke="#5f9a74" strokeWidth={3} /></g>)}{[[1450, 120, 0.56], [1690, 70, 0.66], [1830, 120, 0.52]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, i * 0.3) * 4})`}><Ca s={s} a={i * 40} /></g>)}</g>
    </Svg>
  );
};
