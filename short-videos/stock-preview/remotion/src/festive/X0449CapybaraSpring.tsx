import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0449CapybaraSpring: React.FC = () => {
  const t = useT(), pool = sm(ar(16, (i) => { const a = (i / 16) * TAU, m = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 5); return [1130 + Math.cos(a) * 690 * m, 560 + Math.sin(a) * 430 * m]; }), true);
  const capy = (x: number, y: number, r: number, s: number, p: number, hat: number) => { const dx = wave(t, 1, p) * 12, dy = wave(t, 1, p + 0.25) * 9, bl = pulse(t, mod(0.3 + p), 0.016), ear = pulse(t, mod(0.6 + p), 0.02) * 20; return <g key={p} transform={`translate(${f1(x + dx)} ${f1(y + dy)}) rotate(${f1(r + wave(t, 1, p + 0.1) * 3)}) scale(${s})`}>
    {[0, 1, 2].map((i) => { const k = mod(t * 2 + i / 3 + p); return <ellipse key={i} cx={0} cy={30} rx={f1(120 + k * 110)} ry={f1(200 + k * 110)} stroke="#e4fffb" strokeWidth={4} fill="none" opacity={f1(0.5 * (1 - k) * Math.min(1, k * 6))} />; })}
    <ellipse cy={40} rx={112} ry={196} fill="#0e6f7c" opacity={0.35} /><path d="M-96 40C-104 150 -70 226 0 230C70 226 104 150 96 40C90 -20 -90 -20 -96 40Z" fill="#8a5a38" opacity={0.75} /><path d="M-88 40C-94 120 -60 176 0 178C60 176 94 120 88 40Z" fill="#a66f45" />
    {ar(9, (i) => <path key={i} d={`M${-60 + i * 15} ${60 + (i % 3) * 30}q3 14 0 26`} stroke="#7a4c2c" strokeWidth={5} strokeLinecap="round" fill="none" />)}{[-1, 1].map((f) => <path key={f} d={`M${f * 62} -30C${f * (96 + ear)} -42 ${f * (102 + ear)} -4 ${f * 74} 8Z`} fill="#6b4026" />)}
    <path d="M-76 0C-84 -90 -62 -176 0 -180C62 -176 84 -90 76 0C64 50 -64 50 -76 0Z" fill="#b67c4e" /><path d="M-50 -104C-54 -160 -30 -184 0 -184C30 -184 54 -160 50 -104C30 -84 -30 -84 -50 -104Z" fill="#8f5d3a" /><path d="M-22 -168C-16 -178 -8 -176 -6 -166M22 -168C16 -178 8 -176 6 -166" stroke="#3a2018" strokeWidth={7} strokeLinecap="round" fill="none" />
    {[-1, 1].map((f) => <path key={f} d={`M${f * 66} -66q${f * -12} ${bl > 0.5 ? 0 : 14} ${f * -24} 2`} stroke="#2a1612" strokeWidth={7} strokeLinecap="round" fill="none" />)}
    {hat ? <g transform="translate(0 -26)"><circle r={54} fill="#fff" /><circle r={44} fill="#d6303c" /><path d={`M0 0Q${40} ${10 + wave(t, 2, p) * 5} ${84} ${30 + wave(t, 2, p) * 9}L74 54Q30 44 -10 30Z`} fill="#b3202f" /><circle cx={84} cy={46 + wave(t, 2, p) * 9} r={19} fill="#fff" /></g> : <g transform="translate(0 -30)"><circle r={38} fill="#ffc62e" /><circle r={38} fill="url(#sh)" /><circle cx={-10} cy={-10} r={11} fill="#fff" opacity={0.55} /><path d="M0 -4l7 10h-14Z" fill="#5f8f3a" /><path d="M0 0C18 -18 36 -14 42 -4C28 6 12 6 0 0Z" fill="#4f9a4a" /></g>}</g>; };
  return (
    <Svg bg="#f3f8fc">
      <defs><Rg id="wa" a={[0.5, 0.45, 0.6]} s={[[0, '#9ff0e2'], [0.55, '#4fc8c6'], [1, '#1f93a3']]} /><clipPath id="pc"><path d={pool} /></clipPath></defs>
      {rng(4, 70, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(r() * H)} rx={f1(20 + r() * 90)} ry={f1(10 + r() * 40)} fill="#dbe8f3" opacity={0.6} />)}
      <path d={pool} fill="#b6c6d6" transform="translate(14 22)" opacity={0.7} stroke="#b6c6d6" strokeWidth={110} />
      <path d={pool} fill="url(#wa)" />
      <g clipPath="url(#pc)">{rng(9, 60, (r, i) => { const x = 420 + r() * 1420, y = 130 + r() * 860, s = 30 + r() * 60; return <path key={i} d={`M${f1(x + wave(t, 1, r()) * 18)} ${f1(y)}q${f1(s * 0.5)} ${f1(-12 * wave(t, 1, r()))} ${f1(s)} 0t${f1(s)} 0`} stroke="#e4fffb" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />; })}
        {rng(7, 15, (r, i) => { const a0 = r() * TAU, R = 0.45 + r() * 0.42, a = a0 + wave(t, 1, r()) * 0.16, x = 1130 + Math.cos(a) * 600 * R, y = 560 + Math.sin(a) * 370 * R, q = 25 + r() * 11; return <g key={i}><ellipse cx={f1(x + 8)} cy={f1(y + 12)} rx={q} ry={q * 0.9} fill="#0e6f7c" opacity={0.3} /><Ball x={x} y={y} r={q} c="#ffbf2a" /><circle cx={f1(x + 2)} cy={f1(y + 1)} r={4} fill="#6f8f3a" />{i % 3 === 0 && <T x={x} y={y} r={i * 50}><path d={leaf(38, 11)} fill="#4f9a4a" /></T>}</g>; })}{capy(930, 480, 62, 1.02, 0, 1)}{capy(1380, 620, -38, 1.1, 0.4, 0)}{capy(1180, 300, 168, 0.72, 0.7, 1)}</g>
      {rng(5, 34, (r, i) => { const a = (i / 34) * TAU, m = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 5), x = 1130 + Math.cos(a) * 720 * m, y = 560 + Math.sin(a) * 458 * m, s = 56 + r() * 34, c = ['#8794a3', '#6f7c8c', '#a0acb9'][i % 3], sh = (k: number, ox: number, oy: number) => sm(ar(9, (j) => { const q = (j / 9) * TAU, e = s * k * (0.9 + 0.18 * Math.sin(j * 2.3 + i)); return [x + ox + Math.cos(q) * e * 1.1, y + oy + Math.sin(q) * e]; }), true); return <g key={i}><path d={sh(1, 5, 8)} fill="#4f5c6b" opacity={0.5} /><path d={sh(1, 0, 0)} fill={c} /><path d={sh(0.72, -4, -7)} fill="#ffffff" opacity={i % 4 === 1 ? 0.25 : 0.95} /></g>; })}
      {[[170, 880, 1], [1850, 160, 0.9], [60, 130, 0.8]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s} r={i * 24 + wave(t, 1, i * 0.3) * 2}>{[150, 108, 66].map((R, j) => <g key={j}><path d={star(6, 9, R, 9, 0.66)} fill="#9fb5c8" opacity={0.5} /><path d={star(0, 0, R, 9, 0.66, j * 14)} fill={['#2b6e58', '#37866a', '#48a07f'][j]} /><path d={star(0, 0, R * 0.78, 9, 0.5, j * 14)} fill="#fff" opacity={0.65} /></g>)}<circle r={16} fill="#ffd257" /></T>)}
      {ar(13, (i) => { const k = mod(t + i / 13), x = 560 + (i * 431) % 1150, y = 300 + (i * 277) % 560; return <circle key={i} cx={f1(x + k * 130 + wave(t, 2, i * 0.2) * 14)} cy={f1(y - k * 150)} r={f1(60 + k * 130)} fill="url(#vp)" opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}<Rg id="vp" s={[[0, '#fff', 0.75], [0.6, '#fff', 0.25], [1, '#fff', 0]]} />
      <Snow t={t} n={70} seed={11} r={[2, 6]} c="#ffffff" />
    </Svg>
  );
};
