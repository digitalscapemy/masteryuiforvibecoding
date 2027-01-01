import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const PTH = (x0: number, a: number, k: number, ph: number) => seq(160).map((i) => { const y = -60 + i * 7.6; return [x0 + Math.sin((y / H) * TAU * k + ph) * a * (0.7 + 0.3 * Math.sin(y / 330)), y]; });
const TK = [PTH(700, 120, 3, 0), PTH(880, 96, 4, 1.4)];
const TR = (() => { const r = mulberry32(12), o: {x: number; y: number; s: number; a: number}[] = []; let g = 0; while (o.length < 76 && g++ < 4000) { const x = r() * W, y = r() * (H + 80) - 20, s = 0.55 + r() * 0.75; if (x > 1080 && x < 1700) continue; if (TK.some((p) => p.some((q) => Math.hypot(q[0] - x, q[1] - y) < 62 + 50 * s))) continue; if (o.some((q) => Math.hypot(q.x - x, q.y - y) < 64 * (q.s + s) * 0.72)) continue; o.push({x, y, s, a: r() * 360}); } return o.sort((a, b) => a.y - b.y); })();
export const X0113SkiTracks: React.FC = () => {
  const t = useT();

  const tr = [mod(t + 0.1), mod(t + 0.6)];
  return (
    <Svg bg="#f3f8fd">
      <defs><LG id="b" d c={['#ffffff', '#edf4fb .6', '#d6e5f3']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(3, 26, (r, i) => <path key={i} d={`M${r() * W - 200} ${r() * H}q${160 + r() * 200} ${40 + r() * 70} ${400 + r() * 360} ${r() * 40}`} stroke="#c9dcee" strokeWidth={18 + r() * 50} fill="none" strokeLinecap="round" opacity={0.22} />)}
      {TK.map((p, k) => { const u = tr[k], hd = cl(u / 0.5) * 159, fa = 1 - ss(0.82, 0.99, u), n = Math.max(2, Math.floor(hd)), q = p.slice(0, n + 1), nm = q.map((a, i) => { const b = p[Math.min(159, i + 1)], c = p[Math.max(0, i - 1)], L = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1; return [-(b[1] - c[1]) / L, (b[0] - c[0]) / L]; }), off = (d: number) => q.map((a, i) => [a[0] + nm[i][0] * d, a[1] + nm[i][1] * d]), i = Math.min(159, n), dx = p[i][0] - p[Math.max(0, i - 3)][0]; return <g key={k} opacity={fa} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={poly(off(0), false)} stroke="#ffffff" strokeWidth={46} /><path d={poly(off(0).map(([x, y], j) => [x + Math.sign(Math.cos((y / H) * TAU * (k ? 4 : 3) + (k ? 1.4 : 0))) * 20, y + (j % 2)]), false)} stroke="#dbe8f4" strokeWidth={16} opacity={0.8} />{[-10, 10].map((d) => <g key={d}><path d={poly(off(d), false)} stroke="#a8c3dd" strokeWidth={9} /><path d={poly(off(d + 2.4), false)} stroke="#e9f2fa" strokeWidth={3} /></g>)}
        {u < 0.5 && rg(k + 20, 26, (r, j) => { const m = mod(r() + t * 14), s = Math.sign(dx) || 1; return <circle key={j} cx={p[i][0] + s * (14 + m * 90) * (0.4 + r()) + (r() - 0.5) * 20} cy={p[i][1] - 14 - m * 40 * r() + (r() - 0.3) * 30} r={4 + r() * 10 * (1 - m * 0.4)} fill={j % 3 ? '#ffffff' : '#d3e3f2'} stroke="none" opacity={1 - m} />; })}</g>; })}
      {TR.map((q, i) => { const sw = 1.4 * wave(t, 2, q.x / 1500 + q.y / 2200), R = 64 * q.s; return <g key={i} transform={`translate(${q.x} ${q.y})`}><path d={`M-8 0L${R * 1.9} ${R * 1.5}L${R * 1.5} ${R * 1.9}L0 8Z`} fill="#9dbad6" opacity={0.5} /><ellipse cx={R * 1.1} cy={R * 1.1} rx={R * 0.95} ry={R * 0.7} transform={`rotate(45 ${R * 1.1} ${R * 1.1})`} fill="#9dbad6" opacity={0.5} /><g transform={`rotate(${q.a + sw})`}>{[[1, 11, '#1f4a42'], [0.74, 9, '#2c6355'], [0.48, 8, '#3f7f6b'], [0.25, 6, '#62a08a']].map(([s, n, c], l) => <g key={l} transform={`translate(${-l * 2} ${-l * 2})`}><path d={poly(seq(+n * 2).map((j) => { const a = (j / (+n * 2)) * TAU + l * 0.4, d = R * +s * (j % 2 ? 0.56 : 1); return [Math.cos(a) * d, Math.sin(a) * d]; }))} fill={c as string} />{seq(+n).map((j) => { const a = (j / +n) * TAU + l * 0.4; return j % 3 !== 1 && <path key={j} d={poly([[Math.cos(a) * R * +s * 0.95, Math.sin(a) * R * +s * 0.95], [Math.cos(a + 0.16) * R * +s * 0.6, Math.sin(a + 0.16) * R * +s * 0.6], [Math.cos(a - 0.16) * R * +s * 0.6, Math.sin(a - 0.16) * R * +s * 0.6]])} fill="#f4f9fe" />; })}</g>)}<circle r={R * 0.1} fill="#fff" /></g></g>; })}
      {[0, 0.5].map((p, i) => { const q = mod(t + p); return <ellipse key={i} cx={q * 3200 - 640} cy={300 + i * 420} rx={430} ry={170} fill="#8fb0d0" opacity={0.13 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
