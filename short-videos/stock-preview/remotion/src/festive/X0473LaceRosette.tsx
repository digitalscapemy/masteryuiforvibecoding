import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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

export const X0473LaceRosette: React.FC = () => {
  const t = useT(), X = 1240, Y = 540;
  const layer = (k: number) => <g fill="none" stroke="#fffaf0" strokeLinecap="round" strokeLinejoin="round">
    {k === 0 && <g>{ar(36, (i) => <g key={i} transform={`rotate(${i * 10})`}><path d="M424 0C470 -34 500 -18 496 0C500 18 470 34 424 0Z" strokeWidth={5} /><circle cx={468} r={8} strokeWidth={4} /><circle cx={507} r={5} fill="#fffaf0" strokeWidth={0} /><path d="M424 0A424 424 0 0 1 417.6 73.6" strokeWidth={6} /></g>)}{ar(72, (i) => <path key={i} d="M372 0L398 16L424 0L398 -16Z" strokeWidth={2.8} transform={`rotate(${i * 5})`} />)}<circle r={372} strokeWidth={6} /><circle r={362} strokeWidth={2.4} strokeDasharray="4 7" /></g>}
    {k === 1 && <g>{ar(12, (i) => <g key={i} transform={`rotate(${i * 30})`}><path d="M176 0C230 -76 330 -62 356 0C330 62 230 76 176 0Z" strokeWidth={6} /><path d="M206 0C244 -44 304 -38 326 0C304 38 244 44 206 0Z" strokeWidth={3.4} />{ar(5, (j) => <circle key={j} cx={236 + j * 20} r={5.4} strokeWidth={3} />)}{[-1, 1].map((s) => <g key={s}>{ar(4, (j) => <path key={j} d={`M${226 + j * 30} ${s * (18 + (j % 3 ? 10 : 2))}L${232 + j * 30} ${s * (46 - (j % 3 ? 0 : 10))}`} strokeWidth={2.4} />)}</g>)}</g>)}{ar(12, (i) => <g key={i} transform={`rotate(${i * 30 + 15})`}><path d="M196 0L262 -20L352 0L262 20Z" strokeWidth={3} /><path d="M352 0V-46M352 0V46M310 0m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0" strokeWidth={2.6} /><circle cx={232} r={7} fill="#fffaf0" strokeWidth={0} /></g>)}</g>}
    {k === 2 && <g><circle r={176} strokeWidth={6} />{ar(48, (i) => <path key={i} d="M152 0L164 9L176 0L164 -9Z" strokeWidth={2.4} transform={`rotate(${i * 7.5})`} />)}<circle r={150} strokeWidth={4} />{ar(6, (i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M18 0H142M60 0L92 32M60 0L92 -32M92 0L122 28M92 0L122 -28" strokeWidth={9} /><path d="M74 42Q104 20 130 44M74 -42Q104 -20 130 -44" strokeWidth={3} /></g>)}<circle r={34} fill="#fffaf0" strokeWidth={0} /><circle r={22} stroke="#6a1028" strokeWidth={4} /></g>}</g>;
  return (
    <Svg bg="#5c0d22">
      <defs><Rg id="bg" a={[0.62, 0.45, 0.85]} s={[[0, '#8f1a36'], [0.5, '#5c0d22'], [1, '#240410']]} /></defs><Full f="url(#bg)" />
      {ar(5, (i) => <path key={i} d={sm(ar(9, (j) => [j * 260 - 80, 90 + i * 240 + Math.sin(j * 0.9 + i * 1.7) * 60 + wave(t, 1, j * 0.1 + i * 0.2) * 12]))} stroke={i % 2 ? '#a8243f' : '#3a0716'} strokeWidth={96} opacity={0.16} fill="none" />)}
      {[0, 1, 2].map((k) => { const a = [1, -1, 1][k] * t * [10 * 2, 30, 60][k]; return <g key={k}><g transform={`translate(${X + 18 - k * 3} ${Y + 26 - k * 5}) rotate(${f1(a)})`} opacity={0.55} style={{filter: 'brightness(0)'}}>{layer(k)}</g></g>; })}
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${X} ${Y}) rotate(${f1([1, -1, 1][k] * t * [20, 30, 60][k])})`}>{layer(k)}</g>)}
      <circle cx={X} cy={Y} r={18} fill="#fff" /><circle cx={X - 5} cy={Y - 6} r={6} fill="#fff" /><circle cx={X} cy={Y} r={18} fill="url(#sh)" />
      {rng(6, 36, (r, i) => { const x = r() * 760, y = r() * H, k = Math.max(0, wave(t, 1 + (i % 3), r())); return <path key={i} d={star(x, y, f1(13 * k), 4, 0.2)} fill="#ffd9c4" opacity={0.7} />; })}
    </Svg>
  );
};
