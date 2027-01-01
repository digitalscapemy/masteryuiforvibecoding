import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0542WheelbarrowLamps: React.FC = () => {
  const t = useT(), R = '#e8432f', B = '#1f7f86', D = '#124a54', Y = '#f6b23c', bob = Math.abs(Math.sin(TAU * t * 5)) * -9, tilt = wave(t, 5) * 1.3, off = t * 1920, X = 980, gy = 860;
  const lan = (x: number, y: number, r: number, c: string, p: number, k: any) => <g key={k} transform={`translate(${x} ${y}) rotate(${f1(wave(t, 5, p) * 5)})`}><ellipse rx={r} ry={r * 0.86} fill={c} /><ellipse rx={r} ry={r * 0.86} fill="url(#dt)" /><path d={`M${r * 0.3} ${-r * 0.82}C${r * 1.2} ${-r * 0.5} ${r * 1.2} ${r * 0.5} ${r * 0.3} ${r * 0.82}C${r * 0.8} ${r * 0.4} ${r * 0.8} ${-r * 0.4} ${r * 0.3} ${-r * 0.82}Z`} fill={D} opacity={0.35} />{[-0.6, -0.2, 0.2, 0.6].map((u) => <path key={u} d={`M${u * r * 0.5} ${-r * 0.84}Q${u * r * 1.8} 0 ${u * r * 0.5} ${r * 0.84}`} stroke={D} strokeWidth={4} fill="none" opacity={0.6} />)}<path d={`M${-r * 0.36} ${-r * 0.98}h${r * 0.72}v${r * 0.17}h${-r * 0.72}ZM${-r * 0.36} ${r * 0.81}h${r * 0.72}v${r * 0.17}h${-r * 0.72}Z`} fill={D} /></g>;
  const hill = (y: number, a: number, n: number, sp: number, c: string, k: any) => <path key={k} d={sm(ar(50, (i) => { const x = i * 80 - 80 - ((off * sp) % 1920); return [x, y + Math.sin(((i * 80) / 1920) * TAU * n) * a + Math.sin(((i * 80) / 1920) * TAU * (n + 1) + 1) * a * 0.5]; })) + `L4000 1100L-100 1100Z`} fill={c} />;
  return (
    <Svg bg="#f6ead2">
      <defs><pattern id="dt" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7} cy={7} r={2.6} fill={D} opacity={0.22} /></pattern><pattern id="d2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={9} cy={9} r={4.6} fill={R} opacity={0.5} /></pattern></defs>
      <circle cx={430} cy={330} r={190} fill={Y} /><circle cx={442} cy={338} r={190} fill="url(#d2)" />{[[900, 190, 0], [1500, 270, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 40)} ${y})`}><path d="M-150 20C-170 -20 -110 -40 -80 -24C-60 -70 20 -66 34 -28C70 -50 130 -30 120 20Z" fill={B} opacity={0.3} /><path d="M-142 26C-162 -14 -102 -34 -72 -18C-52 -64 28 -60 42 -22C78 -44 138 -24 128 26Z" fill="none" stroke={D} strokeWidth={4} /></g>)}
      {hill(600, 46, 2, 1, '#9cc8bc', 1)}{hill(700, 36, 3, 1, B, 2)}<path d="M0 640H1920V880H0Z" fill="url(#dt)" />
      {[0, 1].map((m) => <g key={m} transform={`translate(${f1(m * 1920 - off)} 0)`}>{[[260, 800, 1.1], [840, 790, 0.9], [1420, 806, 1.2]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-9 20L-5 -90H7L11 20Z" fill={D} />{[[0, -150, 66], [-46, -110, 46], [48, -112, 48]].map(([a, b, r], j) => <g key={j}><circle cx={a} cy={b} r={r} fill={j ? '#d8392c' : R} /><circle cx={a + 5} cy={b + 5} r={r} fill="url(#dt)" /></g>)}</T>)}{[[560, 812], [1120, 810], [1720, 812]].map(([x, y], i) => <g key={i}><path d={`M${x - 80} ${y}V${y - 76}H${x + 80}V${y}Z`} fill="#f6ead2" stroke={D} strokeWidth={5} /><path d={`M${x - 112} ${y - 66}L${x - 64} ${y - 130}H${x + 64}L${x + 112} ${y - 66}Z`} fill={D} /><path d={`M${x - 20} ${y}V${y - 50}H${x + 20}V${y}Z`} fill={R} /></g>)}</g>)}
      <path d="M0 806H1920V1080H0Z" fill="#e9c98e" /><path d="M0 806H1920V818H0Z" fill={D} /><path d="M0 930H1920V1080H0Z" fill={R} opacity={0.22} />{[0, 1].map((m) => <g key={m} transform={`translate(${f1(m * 1920 - off)} 0)`}>{rng(6, 46, (r, i) => { const x = r() * 1860 + 20, y = 850 + r() * 210; return i % 3 ? <path key={i} d={`M${f1(x)} ${f1(y)}h${f1(20 + r() * 60)}`} stroke={D} strokeWidth={5} strokeLinecap="round" opacity={0.4} /> : <path key={i} d={`M${f1(x)} ${f1(y)}q-4 -22 -16 -32M${f1(x + 5)} ${f1(y)}q0 -24 2 -38M${f1(x + 10)} ${f1(y)}q4 -20 18 -30`} stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />; })}</g>)}
      <ellipse cx={X + 20} cy={gy + 78} rx={480} ry={20} fill={D} opacity={0.3} />
      <g transform={`translate(${X} ${f1(gy + bob)}) rotate(${f1(tilt)})`}>
        {lan(-250, -250, 84, R, 0, 1)}{lan(250, -256, 88, B, 0.2, 2)}{lan(-96, -350, 92, Y, 0.4, 3)}{lan(96, -346, 84, R, 0.6, 4)}{lan(0, -214, 104, R, 0.1, 5)}{lan(-150, -190, 74, B, 0.3, 6)}{lan(150, -190, 78, Y, 0.5, 7)}
        <path d="M-560 -176L-330 -128H360L420 -150" stroke={D} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-560 -184L-330 -136H360" stroke="#c98a4c" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-330 -128L-380 66M-250 -128L-380 66" stroke={D} strokeWidth={18} strokeLinecap="round" /><path d="M-120 -116V-60L0 0L120 -60V-116" stroke={D} strokeWidth={16} fill="none" />
        <path d={sag([-330, -146], [-40, -430], 40, 10).length ? 'M-340 -140C-300 -330 -160 -450 0 -450C160 -450 300 -330 350 -140' : ''} stroke={D} strokeWidth={5} fill="none" strokeDasharray="14 9" />
        <g transform={`rotate(${f1((off / 1920) * 360 * 3)})`}><circle r={104} fill="#f6ead2" /><circle r={104} fill="none" stroke={D} strokeWidth={22} /><circle r={88} fill="none" stroke="#c98a4c" strokeWidth={11} />{ar(8, (i) => <path key={i} d="M0 -18V-86" stroke="#c98a4c" strokeWidth={13} transform={`rotate(${i * 45})`} />)}<circle r={24} fill={D} /><circle r={9} fill={Y} /></g>
      </g>
      {ar(7, (i) => { const k = mod(t * 5 + i / 7); return <circle key={i} cx={f1(X - 110 - k * 300)} cy={f1(gy + 80 - k * (30 + (i % 3) * 24))} r={f1(8 + k * 26)} fill="#c98a4c" opacity={f1(0.45 * (1 - k))} />; })}
    </Svg>
  );
};
