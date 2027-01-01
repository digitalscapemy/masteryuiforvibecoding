import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0250PetaiPods: React.FC = () => {
  const t = useT();
  const Pd = ({x, y, l, a, ph, c, w}: {x: number; y: number; l: number; a: number; ph: number; c: string[]; w: number}) => { const n = 60, E = (m: number) => R(n + 1).map((i) => { const u = i / n, th = u * 7.2 + TAU * (t + ph), wd = w * Math.min(1, u * 7, (1 - u) * 7) ** 0.6; return [m * Math.cos(th) * wd + Math.sin(u * 2.4) * 26, u * l]; }), A = E(1), B = E(-1); return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 3})`}>
    <path d={sm([...A, ...B.slice().reverse()], true)} fill={c[0]} opacity={0.1} />{[22, 11].map((q) => <path key={q} d={sm(A) + sm(B)} stroke={c[0]} strokeWidth={q} strokeOpacity={0.11} strokeLinecap="round" fill="none" />)}<path d={sm(A) + sm(B)} stroke={c[0]} strokeWidth={6} strokeLinecap="round" fill="none" /><path d={sm(A) + sm(B)} stroke="#f4fff0" strokeWidth={2} strokeLinecap="round" fill="none" />
    {R(13).map((i) => { const u = (i + 1.1) / 14.2, th = u * 7.2 + TAU * (t + ph), f = Math.abs(Math.cos(th)), gl = 0.35 + 0.65 * pulse(t * 2, u + ph, 0.14); return <g key={i} transform={`translate(${Math.sin(u * 2.4) * 26} ${u * l})`}><ellipse rx={w * 0.52 * f + 3} ry={19} fill={c[1]} opacity={0.16 * f + gl * 0.25} /><ellipse rx={w * 0.52 * f + 3} ry={19} fill="none" stroke={c[1]} strokeWidth={4.5} opacity={0.35 + gl * 0.65} /></g>; })}</g>; };
  return (
    <Svg bg="#030a08">
      <defs><Rg id="g" c={['#0d4a30', '#06201a', '#030a08']} x={0.36} y={0.4} r={0.7} /></defs><rect width={W} height={H} fill="url(#g)" />
      {R(24).map((i) => { const x = (i * 353) % 1950, y = (i * 211) % 1080, a = i * 53; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.09) * 5})`} opacity={0.5}><path d="M0 0V-280" stroke="#0f5a3c" strokeWidth={4} />{R(13).map((j) => [-1, 1].map((m) => <path key={`${j}${m}`} d={`M0 ${-26 - j * 20}l${m * (62 - j * 2.6)} -16`} stroke="#0f5a3c" strokeWidth={6} strokeLinecap="round" />))}</g>; })}
      <path d="M180 -10C300 60 420 90 560 84S860 60 1120 -10" stroke="#8a5cff" strokeWidth={24} strokeOpacity={0.13} fill="none" /><path d="M180 -10C300 60 420 90 560 84S860 60 1120 -10" stroke="#b08cff" strokeWidth={7} fill="none" /><path d="M180 -10C300 60 420 90 560 84S860 60 1120 -10" stroke="#fff" strokeWidth={2} fill="none" />
      <Pd x={330} y={66} l={760} a={9} ph={0} w={58} c={['#4dff88', '#e4ff4d']} /><Pd x={500} y={86} l={880} a={3} ph={0.3} w={64} c={['#39f5b0', '#ffe14d']} /><Pd x={700} y={78} l={700} a={-4} ph={0.6} w={56} c={['#8dff4d', '#4dffd8']} /><Pd x={880} y={52} l={820} a={-10} ph={0.15} w={60} c={['#4dff88', '#e4ff4d']} />
      {R(26).map((i) => { const q = fr(t + i * 0.137), x = (i * 271) % 1300 + Math.sin(q * 8 + i) * 50; return <g key={i} opacity={Math.sin(q * Math.PI)}><circle cx={x} cy={1080 - q * 1080} r={12} fill="#e4ff4d" opacity={0.14} /><circle cx={x} cy={1080 - q * 1080} r={3.6} fill="#f8ffc0" /></g>; })}
    </Svg>
  );
};
