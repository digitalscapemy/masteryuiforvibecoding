import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

const D = 'M-190 16C-150 -44 -60 -74 30 -66C44 -96 74 -120 108 -122C92 -100 92 -78 98 -56C150 -42 190 -14 214 12C236 12 262 18 274 28C258 40 226 40 204 38C160 56 90 62 40 54C34 82 8 104 -22 108C-10 90 -8 70 -12 50C-80 46 -140 40 -176 32C-206 34 -236 54 -252 84C-262 50 -254 26 -234 14C-252 -2 -262 -28 -256 -58C-232 -40 -210 -10 -190 16Z';
export const X0405DolphinWreath: React.FC = () => {
  const t = useT(), P = (k: number) => { const a = lerp(Math.PI * 1.12, -Math.PI * 0.12, k); return [960 + Math.cos(a) * 610, 860 - Math.sin(a) * 590]; };
  const wv = (y: number, a: number, k: number, L: number, sp: number) => sm(ar(41, (i) => [i * 50 - 40, y + Math.sin(TAU * ((i * 50) / L - sp * t) + k) * a])) + `L1980 1100L-60 1100Z`;
  const wr = (front: boolean) => rng(3, 130, (r, i) => { const a = (i / 130) * TAU, j = r() - 0.5, R = 208 + j * 74; const x = Math.cos(a) * R * 0.5, y = Math.sin(a) * R; return (x < 0) === front ? <T key={i} x={x} y={y} r={(a * 180) / Math.PI + 90 + j * 130}><path d={leaf(64, 15)} fill={['#1d6b4f', '#2f8f5f', '#14483d'][i % 3]} /></T> : null; });
  const bows = (front: boolean) => ar(12, (i) => { const a = i * (TAU / 12) + 0.2, x = Math.cos(a) * 104, y = Math.sin(a) * 208; return (x < 0) === front ? <g key={i}><circle cx={f1(x)} cy={f1(y)} r={20} fill={i % 2 ? '#e8412f' : '#ffc84a'} /><circle cx={f1(x - 6)} cy={f1(y - 6)} r={6} fill="#fff4d9" /></g> : null; });
  const cy = 300 + wave(t, 1) * 8;
  return (
    <Svg bg="#fbe9c8">
      <circle cx={960} cy={560} r={430} fill="#ffb649" /><circle cx={960} cy={560} r={352} fill="#ff8f4a" opacity={0.75} />
      {ar(24, (i) => { const a = (i * TAU) / 24 + t * (TAU / 24); return <path key={i} d={poly([[960 + Math.cos(a) * 470, 560 + Math.sin(a) * 470], [960 + Math.cos(a + 0.05) * 1400, 560 + Math.sin(a + 0.05) * 1400], [960 + Math.cos(a + 0.13) * 1400, 560 + Math.sin(a + 0.13) * 1400], [960 + Math.cos(a + 0.08) * 470, 560 + Math.sin(a + 0.08) * 470]])} fill="#f6d9a2" />; })}
      <path d={wv(770, 16, 0, 640, 1)} fill="#2f8fb0" />
      <T x={960} y={cy}>{wr(false)}{bows(false)}</T>
      {[0, 1, 2].map((j) => { const u = mod(t * 2 + j / 3), k = u * 1.15 - 0.075; if (k < -0.07 || k > 1.07) return null; const p = P(k), q = P(k + 0.01), a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI; return <T key={j} x={p[0]} y={p[1]} r={a} s={0.92}><path d={D} fill="#1c4c72" /><path d="M-176 32C-140 40 -80 46 -12 50C90 62 160 56 204 38C226 40 258 40 274 28C262 26 240 26 214 24C150 34 40 20 -60 22C-110 22 -150 24 -176 32Z" fill="#f8efdc" /><path d="M-120 -24C-60 -56 20 -58 90 -46C40 -46 -50 -36 -120 -12Z" fill="#4c8fb5" /><circle cx={172} cy={-2} r={7} fill="#0c2438" /><path d="M-256 -58C-232 -40 -210 -10 -190 16L-204 24C-220 4 -240 -26 -256 -58Z" fill="#123650" /></T>; })}
      <T x={960} y={cy}>{wr(true)}{bows(true)}<path d="M-6 200C-90 130 -130 236 -6 222C118 236 90 130 -6 200ZM-16 218L-74 330L-34 312L0 226L28 316L68 322Z" fill="#e8412f" /></T>
      <path d={wv(812, 24, 1.4, 480, 2)} fill="#1f7397" /><path d={wv(806, 24, 1.4, 480, 2).split('L1980')[0]} stroke="#fbe9c8" strokeWidth={9} fill="none" />
      {[[352, 0.08], [1568, 0.94]].map(([x, c], s) => [0, 1, 2].map((j) => { const p = mod(t * 2 + j / 3 - c) ; return p < 0.3 ? <g key={s + '' + j} fill="#fff8e6">{rng(s * 9 + 2, 20, (r, i) => { const v = r() - 0.5, h = 130 + r() * 190, q = p / 0.3; return <circle key={i} cx={f1(x + v * 320 * q)} cy={f1(850 - h * 4 * q * (1 - q))} r={f1((4 + r() * 13) * (1 - q))} />; })}</g> : null; }))}
      <path d={wv(900, 30, 3, 800, 1)} fill="#14557a" /><path d={wv(892, 30, 3, 800, 1).split('L1980')[0]} stroke="#7cc3d0" strokeWidth={8} fill="none" strokeDasharray="120 40" />
      <path d={wv(1000, 26, 5, 620, 2)} fill="#0e3c5b" />
    </Svg>
  );
};
