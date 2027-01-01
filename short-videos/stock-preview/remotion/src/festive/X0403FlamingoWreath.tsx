import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0403FlamingoWreath: React.FC = () => {
  const t = useT(), k = ss(-0.3, 0.75, wave(t, 1)), q = ss(0.1, 1, k);
  const body = [1230, 560], hx = lerp(925, 870, k), hy = lerp(215, 782, k);
  const neck = [[1085, 560], [lerp(985, 975, k), lerp(600, 560, k)], [lerp(930, 905, k), lerp(520, 545, k)], [lerp(1000, 868, k), lerp(400, 590, k)], [lerp(1020, 866, k), lerp(290, 670, k)], [lerp(985, 878, k), lerp(212, 735, k)], [hx, hy]];
  const wash = (d: string, c: string, o = 0.5) => <g>{[0, 1, 2].map((i) => <path key={i} d={d} fill={c} opacity={o * (0.5 + i * 0.15)} transform={`translate(${(i - 1) * 7} ${(i - 1) * 5})`} />)}</g>;
  const wr = [neck[1][0] + 15, neck[1][1] - 18];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#fff6ee'], [0.5, '#ffe3df'], [1, '#d8f0e6']]} /><Lg id="wt" s={[[0, '#a9dccf'], [1, '#5fb3ae']]} /><Rg id="fl" a={[0.4, 0.3, 0.8]} s={[[0, '#ffc3cb'], [0.55, '#f7829b'], [1, '#d94f78']]} /></defs>
      <Full f="url(#sk)" />
      {rng(5, 26, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * 600)} r={f1(60 + r() * 190)} fill={['#ffd0cc', '#cfeadf', '#ffe9c6'][i % 3]} opacity={0.22} />)}
      <circle cx={1540} cy={250} r={120} fill="#ffb9a0" opacity={0.55} /><circle cx={1546} cy={254} r={104} fill="#ffcdb0" opacity={0.6} />
      {wash('M0 700C160 620 300 640 460 668C640 600 820 650 1000 676C1200 620 1460 610 1920 690L1920 760L0 760Z', '#8fc9ae', 0.5)}
      {ar(9, (i) => { const x = 1420 + i * 62, s = wave(t, 1, i * 0.1) * 12; return <path key={i} d={`M${x} 800Q${x + s * 0.4} 620 ${x + 24 + s + (i % 3) * 26} ${470 + (i % 4) * 40}Q${x + 18} 640 ${x + 15} 800Z`} fill={i % 2 ? '#5d9f86' : '#86bf9c'} opacity={0.6} />; })}
      <path d="M0 735C500 715 1200 745 1920 725L1920 1080L0 1080Z" fill="url(#wt)" opacity={0.85} />
      {rng(12, 44, (r, i) => { const y = 760 + r() * 300; return <path key={i} d={`M${f1(r() * W + wave(t, 1, r()) * 26)} ${f1(y)}q40 ${f1(-7 - r() * 6)} ${f1(60 + r() * 120)} 0`} stroke={i % 3 ? '#e9fff6' : '#3f8f93'} strokeWidth={f1(2 + r() * 4)} fill="none" opacity={0.5} strokeLinecap="round" />; })}
      <g opacity={0.3}>{[1215, 1290].map((x) => <path key={x} d={sm(ar(9, (i) => [x + wave(t, 2, i * 0.2) * (4 + i), 860 + i * 24]))} stroke="#d94f78" strokeWidth={14} fill="none" />)}<ellipse cx={1250} cy={1000} rx={150} ry={52} fill="#f7829b" /></g>
      <path d="M1215 680L1196 790L1214 868L1180 874" stroke="#e0637f" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M1282 680L1304 786L1288 874L1254 880" stroke="#c94f72" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={1197} cy={790} r={12} fill="#d94f78" /><circle cx={1304} cy={786} r={12} fill="#b9446a" />
      {[1205, 1276].map((x, j) => [0, 0.5].map((o) => { const p = mod(t * 2 + o + j * 0.2); return <ellipse key={x + '' + o} cx={x} cy={872} rx={f1(20 + p * 110)} ry={f1(4 + p * 20)} stroke="#f5fffb" strokeWidth={4} fill="none" opacity={f1(0.9 * (1 - p))} />; }))}
      <path d="M1455 545C1560 560 1600 610 1610 650C1540 650 1460 640 1400 610Z" fill="#d94f78" /><path d={`M1070 560C1070 440 1230 400 1350 440C1450 470 1490 540 1520 ${590 + br(t)}C1420 660 1300 710 1190 690C1110 676 1070 640 1070 560Z`} fill="url(#fl)" />
      {ar(6, (i) => <path key={i} d={`M${1180 + i * 42} ${500 + i * 8}C${1260 + i * 38} ${500 + i * 10} ${1320 + i * 36} ${540 + i * 12} ${1350 + i * 38} ${592 + i * 7 + wave(t, 1, i * 0.08) * 4}C${1290 + i * 34} ${600 + i * 6} ${1220 + i * 36} ${580 + i * 5} ${1180 + i * 42} ${500 + i * 8}Z`} fill={['#ffb0bd', '#f58ea4', '#ef7590', '#e4607f', '#d24d72', '#a93b60'][i]} opacity={0.8} />)}
      <path d={sm(neck)} stroke="#f07d98" strokeWidth={58} fill="none" strokeLinecap="round" /><path d={sm(neck.map((p) => [p[0] - 9, p[1] - 5]))} stroke="#ffb3bf" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.8} />
      <T x={hx} y={hy} r={lerp(-14, 34, k)}><ellipse rx={54} ry={42} fill="#f58ea4" /><path d="M-34 -24C-80 -22 -116 6 -112 62C-104 76 -88 74 -84 62C-78 40 -60 34 -34 30Z" fill="#fff1e6" /><path d="M-96 16C-118 28 -120 60 -112 66C-102 78 -88 74 -84 62C-80 46 -76 40 -66 34Z" fill="#33263b" /><circle cx={-16} cy={-9} r={10} fill="#ffe9a8" /><circle cx={-17} cy={-9} r={5.5} fill="#2b1b2b" /></T>
      <T x={wr[0]} y={wr[1]} r={lerp(20, 34, k) + wave(t, 2) * 3}>{rng(7, 46, (r, i) => { const a = (i / 46) * TAU, R = 74 + (r() - 0.5) * 26; return <T key={i} x={Math.cos(a) * R} y={Math.sin(a) * R * 0.8} r={(a * 180) / Math.PI + 60 + r() * 70}><path d={leaf(46, 13)} fill={['#3d8f62', '#2c7350', '#63ad77'][i % 3]} opacity={0.88} /></T>; })}{ar(9, (i) => <circle key={i} cx={f1(Math.cos(i * 0.7) * 74)} cy={f1(Math.sin(i * 0.7) * 60)} r={9} fill="#d3304a" />)}<path d="M0 62C-46 30 -62 78 0 74C62 78 46 30 0 62ZM-4 70L-28 124L-8 112L2 74L16 114L34 120Z" fill="#e0304c" /></T>
      {q > 0.9 || k > 0.9 ? [0, 0.5].map((o) => { const p = mod(t * 4 + o); return <ellipse key={o} cx={hx - 70} cy={838} rx={f1(14 + p * 90)} ry={f1(3 + p * 15)} stroke="#fff" strokeWidth={4} fill="none" opacity={f1((1 - p) * ss(0.9, 1, k))} />; }) : null}
      {body[0] > 0 && rng(31, 24, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(2 + r() * 7)} fill={i % 2 ? '#f58ea4' : '#5fb3ae'} opacity={0.22} />)}
    </Svg>
  );
};
const br = (t: number) => wave(t, 1, 0.2) * 5;
