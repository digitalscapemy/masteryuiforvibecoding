import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0270SafflowerDye: React.FC = () => {
  const t = useT();
  const bl = useMemo(() => { const r = mulberry32(36); return R(13).map((i) => ({x: 900 + r() * 940, y: 560 + r() * 440, s: 0.6 + r() * 1.1, p: i / 13, c: ['#d81e4a', '#f5b01e', '#f2622a', '#e83a5a', '#ffd24a'][i % 5], l: R(5).map((j) => blob(150, 128, i * 7 + j, 0.24, 13))})); }, []);
  const Fl = ({x, y, s, a, ph}: {x: number; y: number; s: number; a: number; ph: number}) => { const o = 0.55 + 0.45 * wave(t, 1, ph), q = mulberry32(Math.floor(ph * 90) + 2); return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 3}) scale(${s})`}>
    <path d="M0 40C-14 200 10 400 -20 640" stroke="#6b8f4a" strokeWidth={15} strokeLinecap="round" opacity={0.8} fill="none" /><path d="M0 40C-14 200 10 400 -20 640" stroke="#3f6b3a" strokeWidth={5} opacity={0.5} fill="none" transform="translate(4 0)" />
    {[[210, 1], [330, -1], [450, 1]].map(([Y, m], i) => <g key={i} transform={`translate(-4 ${Y}) rotate(${m * (62 + i * 8) + wave(t, 1, ph + i * 0.2) * 3})`}>{[1, 0.94, 0.86].map((k, j) => <path key={j} d={`M0 0L${40 * k} -50L${30 * k} -66L${60 * k} -104L${38 * k} -120L${46 * k} -168L${14 * k} -190L0 -236L${-14 * k} -190L${-46 * k} -168L${-38 * k} -120L${-60 * k} -104L${-30 * k} -66L${-40 * k} -50Z`} fill={['#9ab86a', '#6f9a52', '#4f7f48'][j]} opacity={0.38} strokeLinejoin="round" stroke={['#9ab86a', '#6f9a52', '#4f7f48'][j]} strokeWidth={6} />)}<path d="M0 0V-220" stroke="#e6efc8" strokeWidth={3} opacity={0.7} /></g>)}
    {R(54).map((i) => { const u = (i / 53 - 0.5) * 2, an = u * (30 + o * 42) + (q() - 0.5) * 9, L = 150 + q() * 62 - Math.abs(u) * 30, c = ['#f7a51e', '#f2622a', '#e23a2e', '#ffc83c', '#d81e3c'][Math.floor(q() * 5)]; return <path key={i} d={`M0 0C${(q() - 0.5) * 30} ${-L * 0.4} ${(q() - 0.5) * 24} ${-L * 0.7} ${(q() - 0.5) * 20} ${-L}`} transform={`translate(0 -20) rotate(${an})`} stroke={c} strokeWidth={6 + q() * 6} strokeOpacity={0.55} strokeLinecap="round" fill="none" />; })}
    {[1, 0.9].map((k, j) => <path key={j} d="M-62 -14C-86 50 -40 92 0 92C40 92 86 50 62 -14C30 -40 -30 -40 -62 -14Z" transform={`scale(${k})`} fill={j ? '#6f9a52' : '#a5bd72'} opacity={0.6} />)}{R(9).map((i) => <path key={i} d={leaf(74, 15)} transform={`translate(${(i - 4) * 14} ${40 - Math.abs(i - 4) * 2}) rotate(${(i - 4) * 15})`} fill={i % 2 ? '#5f8a48' : '#86aa5c'} opacity={0.7} />)}</g>; };
  return (
    <Svg bg="#fbf5e8">
      {R(20).map((i) => <path key={i} d={`M${i * 100} 0V1080M0 ${i * 56}H1920`} stroke="#e9dfc8" strokeWidth={3} strokeOpacity={0.6} />)}
      {bl.map((q, i) => { const u = fr(t + q.p), o = Math.min(1, u * 5) * (1 - ss(0.55, 1, u)); return <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s * (0.15 + 1.35 * Math.pow(u, 0.55))})`}>{q.l.map((d, j) => <path key={j} d={d} transform={`rotate(${j * 40}) scale(${1 - j * 0.13})`} fill={q.c} opacity={0.15 * o} />)}<path d={q.l[0]} fill="none" stroke={q.c} strokeWidth={4} opacity={0.4 * o} /></g>; })}
      {bl.map((q, i) => { const u = fr(t + q.p + 0.16) / 0.16; return u < 1 ? <path key={i} d="M0 -16C5 -4 9 2 9 8A9 9 0 0 1 -9 8C-9 2 -5 -4 0 -16Z" transform={`translate(${q.x} ${lerp(430, q.y, u * u)})`} fill={q.c} opacity={0.85} /> : null; })}
      <Fl x={1660} y={440} s={0.86} a={9} ph={0.55} /><Fl x={1060} y={430} s={0.8} a={-10} ph={0.3} /><Fl x={1370} y={330} s={1.18} a={0} ph={0} />
      {R(12).map((i) => { const u = fr(t + i / 12), x = 1100 + (i * 131) % 620; return <path key={i} d="M0 0C10 -18 6 -40 0 -56" transform={`translate(${x + Math.sin(u * 8 + i) * 50} ${320 + u * 620}) rotate(${u * 300 + i * 40})`} stroke={i % 2 ? '#f2622a' : '#f7a51e'} strokeWidth={8} strokeLinecap="round" fill="none" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
    </Svg>
  );
};
