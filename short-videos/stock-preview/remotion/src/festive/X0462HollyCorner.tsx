import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0462HollyCorner: React.FC = () => {
  const t = useT(), g = ss(0, 0.34, t) * (1 - ss(0.74, 1, t)) * 0.72 + 0.28;
  const HL = (l: number, w: number) => { const n = 4, p: string[] = ['M0 0']; for (const s of [-1, 1]) { const seg = ar(n, (i) => i); (s < 0 ? seg : seg.slice().reverse()).forEach((i) => { const a = i / n, b = (i + 1) / n, W2 = (u: number) => w * Math.sin(Math.PI * Math.min(0.96, 0.1 + u * 0.86)); if (s < 0) p.push(`Q${f1(l * (a + b) / 2)} ${f1(-W2((a + b) / 2) * 0.5)} ${f1(l * b)} ${f1(i === n - 1 ? 0 : -W2(b) * 1.25)}`); else p.push(`Q${f1(l * (a + b) / 2)} ${f1(W2((a + b) / 2) * 0.5)} ${f1(l * a)} ${f1(i === 0 ? 0 : W2(a) * 1.25)}`); }); } return p.join('') + 'Z'; };
  const PT = [[40, 30], [150, 62], [270, 78], [390, 64], [500, 84], [610, 70], [720, 92]], PV = [[30, 40], [58, 140], [80, 240], [62, 340], [86, 430], [70, 520]];
  const branch = (P: number[][], s: number, k: number) => { const n = (P.length - 1), L = ar(61, (i) => { const u = (i / 60) * n, j = Math.min(n - 1, Math.floor(u)), f = u - j; return [lerp(P[j][0], P[j + 1][0], f) , lerp(P[j][1], P[j + 1][1], f) + Math.sin(u * 2) * 5]; }), m = Math.max(2, Math.round(g * 60)); return <g>
    <path d={sm(L.slice(0, m + 1))} stroke="#6b4a2c" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={sm(L.slice(0, m + 1))} stroke="#a97c4c" strokeWidth={3} fill="none" strokeLinecap="round" />
    {ar(12, (i) => { const u = (i + 0.7) / 12.6, a = ss(u - 0.02, u + 0.16, g); if (a <= 0.01) return null; const q = L[Math.min(60, Math.round(u * 60))], f = i % 2 ? 1 : -1, dir = P === PT ? 0 : 90, r = dir + f * 56 + wave(t, 1, i * 0.1 + s) * 3, le = (108 + (i * 17) % 34) * a; return <T key={i} x={q[0]} y={q[1]} r={r}><path d={HL(le, 34 * a)} fill={['#2c6b4a', '#3f8a5c', '#1f5540'][i % 3]} stroke="#163c2c" strokeWidth={2.6} strokeLinejoin="round" /><path d={`M4 0H${f1(le - 6)}`} stroke="#a9d3a2" strokeWidth={2.8} />{[0.3, 0.5, 0.7].map((v) => <path key={v} d={`M${f1(le * v)} 0l${f1(15 * a)} ${f1(-17 * a)}M${f1(le * v)} 0l${f1(15 * a)} ${f1(17 * a)}`} stroke="#a9d3a2" strokeWidth={1.7} opacity={0.8} />)}<path d={`M${f1(le * 0.12)} ${f1(5 * a)}Q${f1(le * 0.5)} ${f1(15 * a)} ${f1(le * 0.86)} ${f1(4 * a)}`} stroke="#0f2f24" strokeWidth={7 * a} opacity={0.18} fill="none" /></T>; })}
    {ar(5, (i) => { const u = 0.12 + i * 0.19, a = ss(u + 0.06, u + 0.2, g), q = L[Math.round(u * 60)]; return a > 0.01 ? [[-12, 10], [13, 14], [2, -12]].map(([x, y], j) => <g key={i + '' + j}><circle cx={f1(q[0] + x)} cy={f1(q[1] + y)} r={f1(15 * a)} fill="#c3202f" stroke="#6e0f1c" strokeWidth={2.4} /><circle cx={f1(q[0] + x - 4)} cy={f1(q[1] + y - 5)} r={f1(4.5 * a)} fill="#ffd9d2" /><circle cx={f1(q[0] + x + 3)} cy={f1(q[1] + y + 5)} r={f1(2 * a)} fill="#3a0a12" /></g>) : null; })}</g>; };
  const corner = (k: number) => <g>{branch(PV, 0.3 + k, 1)}{branch(PT, 0.1 + k, 0)}</g>;
  return (
    <Svg bg="#f8efdc">
      <defs><Rg id="bg" s={[[0, '#fffaf0'], [0.65, '#f8eed9'], [1, '#e6d2ad']]} /></defs><Full f="url(#bg)" />{rng(4, 260, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(0.8 + r() * 2)} fill="#b89a6a" opacity={0.25} />)}
      <rect x={110} y={100} width={1700} height={880} stroke="#b8924e" strokeWidth={3} fill="none" /><rect x={126} y={116} width={1668} height={848} stroke="#b8924e" strokeWidth={1.4} fill="none" />
      <g transform="translate(60 52)">{corner(0)}</g><g transform="translate(1860 1028) rotate(180)">{corner(0.5)}</g><g transform="translate(1860 52) scale(-0.72 0.72)">{corner(0.25)}</g><g transform="translate(60 1028) scale(0.72 -0.72)">{corner(0.75)}</g>
      {ar(9, (i) => { const k = mod(t + i / 9), x = 520 + (i * 307) % 900; return <path key={i} d={star(x + wave(t, 1, i * 0.2) * 20, 190 + k * 700, 9, 4, 0.3, k * 180)} fill="#c9a050" opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
