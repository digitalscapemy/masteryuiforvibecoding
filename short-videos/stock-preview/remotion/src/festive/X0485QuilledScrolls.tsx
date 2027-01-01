import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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

export const X0485QuilledScrolls: React.FC = () => {
  const t = useT();
  const coil = (x: number, y: number, r: number, n: number, c: string, k: any, a = 0, tear = 0) => { const op = 1 + 0.07 * wave(t, 1, (x + y) / 900), P = ar(Math.round(n * 15) + 1, (i) => { const u = i / (n * 15), q = a + u * n * TAU * op, m = r * Math.pow(u, 0.72); const px = Math.cos(q) * m, py = Math.sin(q) * m; return [px + (tear && u > 0.55 ? Math.max(0, px / r) ** 3 * r * 0.9 * tear : 0), py * (tear && u > 0.55 ? 1 - Math.max(0, px / r) ** 2 * 0.7 : 1)]; }); return <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 180) / Math.PI * (tear ? 1 : 0))})`}><path d={sm(P)} stroke="#5a4a38" strokeWidth={6.5} opacity={0.24} fill="none" transform="translate(7 10)" strokeLinecap="round" /><path d={sm(P)} stroke={mix(c, '#000000', 0.34)} strokeWidth={6.4} fill="none" strokeLinecap="round" transform="translate(1.6 2.6)" /><path d={sm(P)} stroke={c} strokeWidth={4.6} fill="none" strokeLinecap="round" /><path d={sm(P)} stroke="#fff" strokeWidth={1.3} fill="none" opacity={0.5} transform="translate(-0.8 -1)" /></g>; };
  const scroll = (P: number[][], c: string, k: any) => <g key={k} fill="none" strokeLinecap="round"><path d={sm(P)} stroke="#5a4a38" strokeWidth={7} opacity={0.24} transform="translate(7 10)" /><path d={sm(P)} stroke={mix(c, '#000000', 0.34)} strokeWidth={7} transform="translate(1.6 2.6)" /><path d={sm(P)} stroke={c} strokeWidth={5} /><path d={sm(P)} stroke="#fff" strokeWidth={1.4} opacity={0.5} /></g>;
  const sw = wave(t, 1) * 7, stem = ar(15, (i) => { const k = i / 14; return [1760 - k * 780, 930 - Math.sin(k * 1.9) * 640 + k * 40 + sw * k]; }), G = ['#2f8f66', '#1f6f50', '#57b184', '#8fcf9f'];
  return (
    <Svg bg="#fbf6ec">
      <defs><Rg id="bg" a={[0.6, 0.45, 0.8]} s={[[0, '#ffffff'], [0.6, '#fbf4e6'], [1, '#ecdcbf']]} /></defs><Full f="url(#bg)" />
      {[0, 1, 2].map((j) => scroll(stem.map(([x, y]) => [x + (j - 1) * 9, y + (j - 1) * 7]), ['#8a5f3c', '#a97c50', '#6e4a2c'][j], 's' + j))}
      {ar(12, (i) => { const q = stem[1 + i], n = stem[2 + i], a = Math.atan2(n[1] - q[1], n[0] - q[0]), f = i % 2 ? 1 : -1, l = 200 - i * 6, b = a + f * (0.85 + 0.06 * wave(t, 1, i * 0.1)); const P = ar(9, (m) => { const u = m / 8; return [q[0] + Math.cos(b + f * u * 0.5) * l * u, q[1] + Math.sin(b + f * u * 0.5) * l * u]; }); return <g key={i}>{scroll(P, G[i % 4], 'p')}{ar(5, (m) => { const u = P[2 + m + (m > 3 ? 1 : 0)] ?? P[8]; return [1, -1].map((s) => coil(u[0] + Math.cos(b + s * 1.2) * 32, u[1] + Math.sin(b + s * 1.2) * 32, 25 - m * 1.6, 3, G[(i + m + (s > 0 ? 1 : 0)) % 4], m + '' + s, b + s * 0.9, 0.9)); })}{coil(P[8][0], P[8][1], 21, 3, G[(i + 1) % 4], 'e', b, 1)}</g>; })}
      {[[1420, 430], [1474, 470], [1400, 490], [1120, 420], [1170, 462], [1640, 640], [1690, 600]].map(([x, y], i) => coil(x + sw * 0.5, y + sw * 0.4, 36, 5.5, i % 2 ? '#c3202f' : '#e0404a', 'b' + i, i))}
      {[[250, 250, 78], [520, 760, 92], [200, 880, 56], [620, 330, 50]].map(([x, y, r], j) => <g key={'f' + j}><g transform={`rotate(${f1(wave(t, 1, j * 0.25) * 16)} ${x} ${y})`}>{ar(6, (i) => { const a = (i / 6) * TAU; return <g key={i}>{coil(x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.34, 3, ['#7fb8dc', '#4f8fc4'][j % 2], i, a, 1.2)}{coil(x + Math.cos(a + 0.52) * r * 0.56, y + Math.sin(a + 0.52) * r * 0.56, r * 0.17, 2, '#a9d4ec', 'q' + i, a)}</g>; })}{coil(x, y, r * 0.27, 3, '#f0b94a', 'c')}</g></g>)}
    </Svg>
  );
};
