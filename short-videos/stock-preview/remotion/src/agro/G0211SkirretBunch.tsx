import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0211SkirretBunch: React.FC = () => {
  const t = useT(), k = hold(t + 0.6, 0.02, 0.52, 0.66, 0.98), r = mulberry32(77);
  const roots = R(9).map((i) => { const a = (i - 4) * 9.5, L = 240 + (i % 3) * 40 + (4 - Math.abs(i - 4)) * 16; return R(8).map((j) => { const u = j / 7, q = ((90 - a) * Math.PI) / 180; return [620 + Math.cos(q) * L * u * 1.1 + (i - 4) * 9 + Math.sin(u * 6 + i * 2) * 11, 620 + Math.sin(q) * L * u]; }); });
  const umb = R(4).map((m) => { const X = [470, 640, 800, 560][m], Y = [290, 170, 300, 360][m]; return {X, Y, rays: R(11).map((i) => { const a = -Math.PI / 2 + (i - 5) * 0.25; return [X + Math.cos(a) * 92, Y + Math.sin(a) * 74]; })}; });
  const P = ({d, w, c, a, b}: {d: string; w: number; c: string; a: number; b: number}) => <path d={d} pathLength={1} strokeDasharray="1 1.02" strokeDashoffset={1 - ss(a, b, k)} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" opacity={ss(a, a + 0.02, k)} />;
  return (
    <Svg bg="#ead9b0">
      <defs><Rg id="v" c={['#f8ecd0', '#eddcb2', '#c19f63']} r={0.78} /><Lg id="g" c={['#d9a53a', '#8c5a12', '#e8c368']} /></defs><rect width={W} height={H} fill="url(#v)" />
      {R(70).map((i) => <path key={i} d={blob(20 + r() * 90, 10 + r() * 50, i, 0.3, 8)} transform={`translate(${r() * W} ${r() * H})`} fill="#a67a3c" opacity={0.035} />)}
      <g stroke="#8f2f22" fill="none"><rect x={70} y={60} width={1780} height={960} strokeWidth={3} /><rect x={84} y={74} width={1752} height={932} strokeWidth={9} stroke="url(#g)" /></g>
      {R(4).map((i) => <g key={i} transform={`translate(${i % 2 ? 1835 : 85} ${i > 1 ? 1005 : 75}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`}>{[30, 52, 76].map((q, j) => <path key={q} d={`M0 ${q * 2}C${q} ${q * 2} ${q * 2} ${q} ${q * 2} 0`} stroke={j % 2 ? '#8f2f22' : '#20558a'} strokeWidth={5} fill="none" />)}<circle cx={34} cy={34} r={16 + wave(t, 1, i / 4) * 3} fill="url(#g)" /></g>)}
      <path d="M190 620C400 604 860 634 1080 616" stroke="#4a3320" strokeWidth={3} fill="none" strokeDasharray="2 12" strokeLinecap="round" />
      {roots.map((p, i) => <g key={i} opacity={ss(0.02 + i * 0.03, 0.3 + i * 0.03, k)}><path d={sm(p)} stroke="#fffdf2" strokeWidth={33} strokeLinecap="round" fill="none" /></g>)}
      {roots.map((p, i) => { const off = p.map(([x, y], j) => [x + 17 * (1 - j / 9), y]), of2 = p.map(([x, y], j) => [x - 17 * (1 - j / 9), y]).reverse(); return <P key={i} d={sm([...off, ...of2])} w={5} c="#3d2a1a" a={0.02 + i * 0.03} b={0.34 + i * 0.03} />; })}
      {roots.map((p, i) => p.slice(1, 7).map(([x, y], j) => <P key={`${i}-${j}`} d={`M${x - 11} ${y}q10 6 20 1`} w={3} c="#8a6a44" a={0.3 + i * 0.03} b={0.36 + i * 0.03} />))}
      {umb.map((u, m) => <g key={m}><P d={sm([[620 + m * 4, 620], [600 + m * 20, 500], [(620 + u.X) / 2, (560 + u.Y) / 2], [u.X, u.Y]])} w={8} c="#4d6b38" a={0.3} b={0.62 + m * 0.03} />{u.rays.map(([x, y], i) => <g key={i}><P d={`M${u.X} ${u.Y}Q${(u.X + x) / 2} ${u.Y - 20} ${x} ${y}`} w={3.5} c="#4d6b38" a={0.62 + m * 0.03} b={0.78 + m * 0.03} /><g transform={`translate(${x} ${y}) scale(${ss(0.76 + m * 0.03, 0.9 + m * 0.03, k)}) rotate(${wave(t, 1, i * 0.1) * 12})`}>{R(6).map((q) => <circle key={q} cx={Math.cos(q * 1.047) * 10} cy={Math.sin(q * 1.047) * 8} r={6.5} fill="#fffef8" stroke="#3d2a1a" strokeWidth={2} />)}<circle r={5} fill="url(#g)" /></g></g>)}</g>)}
      {[[610, 520, -70], [640, 480, 66], [590, 430, -48], [690, 400, 52]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 4}) scale(${ss(0.5 + i * 0.04, 0.7 + i * 0.04, k)})`}>{[-1, 1].map((s) => [40, 90].map((q) => <path key={`${s}${q}`} d={leaf(86, 26)} transform={`translate(0 ${-q}) rotate(${s * 62})`} fill="#8aa35a" stroke="#3d2a1a" strokeWidth={3} />))}<path d={leaf(100, 30)} transform="translate(0 -120)" fill="#9bb468" stroke="#3d2a1a" strokeWidth={3} /><path d="M0 0V-200" stroke="#3d2a1a" strokeWidth={4} /></g>)}
    </Svg>
  );
};
