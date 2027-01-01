import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0549WatermelonLamp: React.FC = () => {
  const t = useT(), X = 1260, Y = 560, R = 290, N = 8, A = (t * TAU) / N * 2, g = 0.9 + 0.06 * wave(t, 3) + 0.04 * wave(t, 7), FL = (r: number) => ar(6, (i) => { const a = i * TAU / 6, P = (q: number, b: number) => `${f1(Math.cos(a + b) * q)} ${f1(Math.sin(a + b) * q)}`; return `M${P(r * 0.26, 0)}C${P(r * 0.6, -0.5)} ${P(r, -0.26)} ${P(r, 0)}C${P(r, 0.26)} ${P(r * 0.6, 0.5)} ${P(r * 0.26, 0)}Z`; }).join('');
  const surf = (lo: number, la: number) => { const c = Math.cos(la); return [X + R * 1.04 * c * Math.sin(lo), Y - R * Math.sin(la), c * Math.cos(lo)]; };
  return (
    <Svg>
      <defs><Lg id="bg" s={[[0, '#0c2430'], [0.6, '#17463f'], [1, '#215a44']]} /><Rg id="ml" a={[X - 80, Y - 110, 430]} u s={[[0, '#4fae5c'], [0.5, '#2f8a48'], [1, '#0e3c28']]} /><Rg id="cu" a={[X, Y, 320]} u s={[[0, '#fffbd0'], [0.5, '#ffd76a'], [1, '#f08a3c']]} /><Lg id="tb" s={[[0, '#a8643a'], [1, '#5a2e1c']]} /><clipPath id="cp"><ellipse cx={X} cy={Y} rx={R * 1.04} ry={R} /></clipPath></defs><Full f="url(#bg)" />
      {rng(5, 26, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * 640)} r={f1(24 + r() * 70)} fill={['#ffd76a', '#8ad06a', '#4fae9c'][i % 3]} opacity={f1(0.06 + 0.06 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r())))} />)}{ar(7, (i) => <path key={i} d={leaf(230, 50)} transform={`translate(${-20 + i * 330} -30) rotate(${f1(60 + (i % 3) * 24 + wave(t, 1, i * 0.2) * 3)})`} fill={i % 2 ? '#123c34' : '#18503f'} />)}
      <path d="M0 800H1920V1080H0Z" fill="url(#tb)" /><path d="M0 800H1920V814H0Z" fill="#d9945c" />{[856, 920, 1000].map((y, i) => <path key={y} d={`M0 ${y}C600 ${y - 10} 1300 ${y + 12} 1920 ${y}`} stroke="#3a1c10" strokeWidth={4 + i} fill="none" opacity={0.5} />)}<ellipse cx={X} cy={880} rx={640} ry={100} fill="#ffc86a" opacity={f1(0.4 * g)} />{ar(N, (i) => { const a = (i / N) * TAU + A + 0.4, s = Math.cos(a); return s > 0.05 ? <ellipse key={i} cx={f1(X + Math.sin(a) * 620)} cy={f1(870 + s * 90)} rx={82} ry={24} fill="#fff0b0" opacity={f1(0.4 * s)} /> : null; })}
      <Glow x={X} y={Y} r={700} c="#ffb84a" o={f1(0.5 * g)} /><Shade x={X} y={858} w={320} h={40} /><ellipse cx={X} cy={852} rx={190} ry={30} fill="#3a1c10" /><ellipse cx={X} cy={842} rx={180} ry={26} fill="#c98a4c" />
      <ellipse cx={X} cy={Y} rx={R * 1.04} ry={R} fill="url(#ml)" />
      <g clipPath="url(#cp)">{ar(N * 2, (i) => { const lo = ((i + 0.5) / (N * 2)) * TAU + A; if (Math.cos(lo) < -0.1) return null; const P = ar(15, (j) => surf(lo + Math.sin(j * 1.9 + (i % 4)) * 0.05, -1.5 + j * 0.214)), Q = ar(15, (j) => surf(lo + 0.13 + Math.sin(j * 2.3 + (i % 4) + 1) * 0.05, 1.5 - j * 0.214)); return <path key={i} d={sm([...P, ...Q], true)} fill="#14502e" opacity={0.8} />; })}
        {ar(N, (i) => { const lo = (i / N) * TAU + A, [x, y, z] = surf(lo, 0.05); if (z < 0.06) return null; const sx = z, o = clamp(z * 4); return <g key={i} opacity={f1(o)}><g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(sx)} 1)`}><circle r={104} fill="#dff0c0" /><circle r={94} fill="#6fbf6a" /><path d={FL(90)} fill="url(#cu)" stroke="#dff0c0" strokeWidth={5} /><circle r={18} fill="#fffbd0" /></g>{[1, -1].map((v) => { const [a, b, zz] = surf(lo, 0.05 + v * 0.66); return <g key={v} transform={`translate(${f1(a)} ${f1(b)}) scale(${f1(Math.max(0.05, zz * 1.2))} ${v > 0 ? 0.8 : -0.8})`}><path d="M-56 24C-60 -20 -30 -44 0 -52C30 -44 60 -20 56 24C34 6 16 14 0 30C-16 14 -34 6 -56 24Z" fill="#ffd76a" stroke="#dff0c0" strokeWidth={6} /></g>; })}</g>; })}
        {ar(N, (i) => { const lo = ((i + 0.5) / N) * TAU + A, z = Math.cos(lo); if (z < 0.08) return null; return <g key={i} opacity={f1(clamp(z * 4))}>{[-0.5, -0.25, 0, 0.25, 0.5].map((la) => { const [x, y] = surf(lo, la + 0.05); return <ellipse key={la} cx={f1(x)} cy={f1(y)} rx={f1((la ? 10 : 15) * z)} ry={la ? 13 : 19} fill="#ffe9a0" stroke="#dff0c0" strokeWidth={4} />; })}</g>; })}
        <ellipse cx={X} cy={Y} rx={R * 1.04} ry={R} fill="url(#sh)" opacity={0.75} /><path d={`M${X - 210} ${Y - 90}C${X - 190} ${Y - 180} ${X - 120} ${Y - 230} ${X - 50} ${Y - 246}`} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.28} /></g>
      <path d={`M${X - 150} ${Y - 250}L${X - 112} ${Y - 216}L${X - 76} ${Y - 244}L${X - 38} ${Y - 212}L${X} ${Y - 242}L${X + 38} ${Y - 212}L${X + 76} ${Y - 244}L${X + 112} ${Y - 216}L${X + 150} ${Y - 250}C${X + 90} ${Y - 300} ${X - 90} ${Y - 300} ${X - 150} ${Y - 250}Z`} fill="#fff3c0" /><path d={`M${X - 140} ${Y - 292}L${X - 105} ${Y - 262}L${X - 70} ${Y - 288}L${X - 35} ${Y - 260}L${X} ${Y - 286}L${X + 35} ${Y - 260}L${X + 70} ${Y - 288}L${X + 105} ${Y - 262}L${X + 140} ${Y - 292}C${X + 80} ${Y - 352} ${X - 80} ${Y - 352} ${X - 140} ${Y - 292}Z`} fill="#3a9650" stroke="#dff0c0" strokeWidth={5} /><path d={`M${X} ${Y - 332}C${X - 6} ${Y - 376} ${X + 20} ${Y - 400} ${X + 56} ${Y - 396}C${X + 80} ${Y - 390} ${X + 70} ${Y - 366} ${X + 54} ${Y - 372}`} stroke="#7a9a3c" strokeWidth={13} fill="none" strokeLinecap="round" />
      {[[330, 880, -8, 1], [560, 920, 10, 0.85]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Shade x={0} y={16} w={190} h={28} /><path d="M-160 0A160 160 0 0 1 160 0Z" fill="#2f8a48" /><path d="M-144 0A144 144 0 0 1 144 0Z" fill="#eaf6d0" /><path d="M-130 0A130 130 0 0 1 130 0Z" fill="#ec3f48" /><path d="M-160 0H160V10H-160Z" fill="#c42c38" />{[[-76, -26], [-40, -66], [-20, -22], [20, -84], [34, -36], [74, -48], [88, -16]].map(([a, b], j) => <ellipse key={j} cx={a} cy={b} rx={6} ry={10} fill="#2a1418" transform={`rotate(${a * 0.4} ${a} ${b})`} />)}</g>)}
      {rng(9, 24, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(X - 420 + r() * 840 + wave(t, 1, r()) * 30)} cy={f1(840 - k * 760)} r={f1(1.6 + r() * 3)} fill="#ffeaa8" opacity={f1(0.7 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
