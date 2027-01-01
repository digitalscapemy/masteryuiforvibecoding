import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0382VictoriaLily: React.FC = () => {
  const t = useT();
  const Pad = ({x, y, r, a, k}: {x: number; y: number; r: number; a: number; k: number}) => { const rr = r * (0.3 + 0.7 * k), n = 20; const spk = (1 - k) * 0.24; const ed = (q: number) => sm(R(40).map((i) => { const u = (i / 40) * TAU, e = rr * q * (1 + spk * Math.sin(u * 10)); return [Math.cos(u) * e, Math.sin(u) * e]; }), true); return <g transform={`translate(${x} ${y}) rotate(${a})`}><g transform={`rotate(${-a}) translate(12 20)`}><circle r={rr * 1.02} fill="#020c10" opacity={0.6} /></g><path d={ed(1)} fill="#a8344c" /><path d={ed(0.965)} fill="#d9e86a" /><path d={ed(0.93)} fill="#3f9a4c" /><path d={ed(0.9)} fill="url(#pd)" />{R(n).map((i) => { const u = (i / n) * TAU, p = (q: number, d: number) => `${Math.cos(u + d) * rr * q} ${Math.sin(u + d) * rr * q}`; return <g key={i} fill="none" strokeLinecap="round"><path d={`M${p(0.05, 0)}L${p(0.56, 0)}M${p(0.56, 0)}L${p(0.88, 0.09)}M${p(0.56, 0)}L${p(0.88, -0.09)}`} stroke="#bfe07a" strokeWidth={rr * 0.014 + 1} opacity={0.8} /></g>; })}{[0.28, 0.44, 0.6, 0.76].map((q) => <path key={q} d={ed(q)} stroke="#bfe07a" strokeWidth={2.6} fill="none" opacity={0.45} />)}<path d={`M0 0L${rr * 1.02} ${-rr * 0.035}V${rr * 0.035}Z`} fill="#06222a" /><circle r={rr * 0.06} fill="#e6f29a" /></g>; };
  const cy = (p: number) => 0.5 - 0.5 * Math.cos(TAU * (t + p));
  const Fw = ({x, y, s, p}: {x: number; y: number; s: number; p: number}) => { const k = cy(p), c = (q: number) => mix(mix('#ffffff', '#f9c9dc', q), mix('#f29ac0', '#d9367c', q), k); return <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={10} cy={16} r={118} fill="#020c10" opacity={0.5} />{[[16, 128, 30, 0, 0], [14, 104, 27, 11, 0.3], [12, 80, 23, 4, 0.6], [9, 56, 18, 14, 0.9]].map(([n, l, w, o, q], j) => R(n).map((i) => <path key={`${i}${j}`} d={leaf(l * (0.8 + 0.2 * k), w)} transform={`rotate(${(i * 360) / n + o + (j % 2 ? 1 : -1) * k * 9})`} fill={c(q)} stroke={mix('#dfe6d6', '#b31f5f', k)} strokeWidth={1.8} />))}<circle r={20} fill="#ffd75c" />{R(10).map((i) => <circle key={i} cx={Math.cos(i * 0.628) * 13} cy={Math.sin(i * 0.628) * 13} r={4} fill="#d98a1c" />)}</g>; };
  return (
    <Svg>
      <defs><Rg id="b" c={['#12424c', '#0a2a34', '#04141c']} x={0.35} y={0.45} r={0.9} /><Rg id="pd" c={['#8fd05c', '#55ae50', '#2f8a4c']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(26).map((i) => <path key={i} d={`M${(i * 353) % 1900} ${(i * 197) % 1080}q40 -14 80 0t80 0`} transform={`translate(${wave(t, 1, i * 0.11) * 24} 0)`} stroke="#2c7480" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.5} />)}
      {R(4).map((i) => { const q = fr(t + i / 4); return <circle key={i} cx={1590} cy={760} r={20 + q * 300} stroke="#4fa0a8" strokeWidth={4} fill="none" opacity={0.5 * (1 - q)} />; })}
      <Pad x={330} y={300} r={290} a={wave(t, 1) * 5 + 30} k={1} /><Pad x={930} y={770} r={310} a={wave(t, 1, 0.3) * 5 - 140} k={1} /><Pad x={300} y={880} r={225} a={wave(t, 1, 0.6) * 6 + 100} k={lerp(0.25, 1, cy(0))} /><Pad x={900} y={190} r={205} a={wave(t, 1, 0.8) * 6 - 50} k={lerp(0.2, 1, cy(0.5))} /><Pad x={1330} y={330} r={130} a={wave(t, 1, 0.2) * 8} k={lerp(0.15, 1, cy(0.25))} /><Pad x={1400} y={1010} r={150} a={wave(t, 1, 0.5) * 8 + 200} k={1} />
      <Fw x={620} y={580} s={1.3} p={0} /><Fw x={1190} y={500} s={0.72} p={0.5} /><Fw x={60} y={610} s={0.66} p={0.25} />
      {[[0, '#ff7a3c'], [0.5, '#ffd24a']].map(([p, c], i) => { const a = TAU * (t + (p as number)), x = 1590 + Math.cos(a) * 190, y = 760 + Math.sin(a) * 130; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.atan2(Math.cos(a) * 130, -Math.sin(a) * 190) * 57.3})`} opacity={0.8}><path d={`M34 0C16 -17 -16 -13 -34 0C-16 13 16 17 34 0Z`} fill={c as string} /><path d={`M-30 0L-62 ${-16 + wave(t, 12) * 10}L-54 0L-62 ${16 + wave(t, 12) * 10}Z`} fill={c as string} /><circle cx={12} r={9} fill="#fff" opacity={0.6} /></g>; })}
    </Svg>
  );
};
