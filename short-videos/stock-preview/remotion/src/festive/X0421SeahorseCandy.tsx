import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0421SeahorseCandy: React.FC = () => {
  const t = useT();
  const Sea: React.FC<{c: string[]; p: number}> = ({c, p}) => {
    const fl = wave(t, 1, p) * 3, spine = [[-58, -250], [-20, -262], [26, -220], [34, -150], [58, -70], [58, 10], [26, 90], [0, 160], [4, 226], [44, 262], [84, 236], [78, 196], [46, 198], [44, 224]], wd = [30, 44, 40, 36, 58, 66, 48, 30, 22, 17, 14, 11, 8, 5];
    const N = 66, at = (u: number) => { const k = clamp(u) * (spine.length - 1), i = Math.min(spine.length - 2, Math.floor(k)), f = k - i, g = (a: number) => spine[clamp(a, 0, spine.length - 1)], cr = (m: number) => { const [a, b, d, e] = [g(i - 1)[m], g(i)[m], g(i + 1)[m], g(i + 2)[m]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }; return [cr(0) + (k > 5 ? 0 : fl * (1 - k / 5)), cr(1), lerp(wd[i], wd[i + 1], f)]; };
    const L: number[][] = [], R: number[][] = []; for (let i = 0; i <= N; i++) { const a = at(i / N), b = at(Math.min(1, i / N + 0.01)), d = at(Math.max(0, i / N - 0.01)), x = b[0] - d[0], y = b[1] - d[1], l = Math.hypot(x, y) || 1; L.push([a[0] - (y / l) * a[2], a[1] + (x / l) * a[2]]); R.push([a[0] + (y / l) * a[2], a[1] - (x / l) * a[2]]); }
    const body = sm([...L, ...R.reverse()], true);
    return <g>
      <path d={sm(ar(9, (i) => { const k = i / 8, y = -96 + k * 130; return [100 + Math.sin(Math.PI * k) * 62 + wave(t, 7, k * 0.8) * 9, y]; })) + 'L96 20L84 -90Z'} fill={c[2]} opacity={0.65} />{ar(8, (i) => <path key={i} d={`M92 ${-82 + i * 14}L${f1(150 - Math.abs(i - 3.5) * 9 + wave(t, 7, i * 0.1) * 8)} ${-88 + i * 17}`} stroke={c[1]} strokeWidth={3} opacity={0.5} />)}
      <path d={body} fill={c[0]} opacity={0.5} transform="translate(5 6)" /><path d={body} fill={c[0]} opacity={0.85} />
      <path d={sm(L.slice(4, 44))} stroke={c[1]} strokeWidth={15} opacity={0.35} fill="none" />{ar(23, (i) => { const k = 0.2 + i * 0.03, j = Math.round(k * N), a = L[j], b = R[N - j]; return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}Q${f1((a[0] + b[0]) / 2)} ${f1((a[1] + b[1]) / 2 + 12)} ${f1(b[0])} ${f1(b[1])}`} stroke={c[1]} strokeWidth={3.6} fill="none" opacity={0.5} />; })}
      <g transform={`translate(${f1(fl)} 0)`}><path d="M-62 -288C-100 -284 -140 -262 -172 -250C-186 -244 -186 -222 -172 -220C-130 -218 -90 -214 -58 -222Z" fill={c[0]} /><path d="M-172 -250C-186 -244 -186 -222 -172 -220L-158 -222L-160 -254Z" fill={c[1]} opacity={0.5} /><path d="M-40 -292L-34 -340L-14 -306L6 -346L16 -300L46 -322L34 -280Z" fill={c[2]} opacity={0.9} /><circle cx={-46} cy={-254} r={15} fill="#fffaf2" /><circle cx={-49} cy={-254} r={9} fill="#33264a" /><circle cx={-53} cy={-258} r={3} fill="#fff" /><circle cx={-22} cy={-226} r={15} fill="#ff8e9e" opacity={0.45} /></g>
    </g>;
  };
  const cane = (x: number, y: number, h: number, f: number, k: string) => { const d = `M0 0V${-h}C0 ${-h - 170} 170 ${-h - 170} 170 ${-h}V${-h + 40}`; return <g transform={`translate(${x} ${y}) scale(${f} 1)`}><path d={d} stroke="#fffaf4" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={d} stroke={k} strokeWidth={54} fill="none" strokeDasharray="26 40" opacity={0.8} /><path d={d} stroke={k} strokeWidth={54} fill="none" strokeDasharray="6 60" strokeDashoffset={-42} opacity={0.6} /><path d={d} stroke="#8a4a70" strokeWidth={12} fill="none" opacity={0.18} transform="translate(17 0)" /></g>; };
  const b = wave(t, 1) * 16, b2 = wave(t, 1, 0.35) * 16;
  return (
    <Svg bg="#e8f8f4">
      <defs><Lg id="bg" s={[[0, '#f4fff9'], [0.5, '#bfeae6'], [1, '#6fbfc9']]} /></defs><Full f="url(#bg)" />
      {rng(4, 34, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(70 + r() * 220)} fill={['#9fe0dc', '#ffd9e2', '#d8f5e4', '#8fcfdc'][i % 4]} opacity={0.16} />)}
      {ar(16, (i) => { const x = i * 128 + 20, h = 190 + (i * 97) % 260; return [0, 1].map((m) => <path key={i + '' + m} d={sm([...ar(6, (j) => [x + m * 7 + wave(t, 1, j * 0.12 + i * 0.07) * j * 6 - 17 * (1 - j / 6), 1090 - (j / 5) * h]), ...ar(6, (j) => [x + m * 7 + wave(t, 1, (5 - j) * 0.12 + i * 0.07) * (5 - j) * 6 + 17 * ((j + 1) / 6), 1090 - ((5 - j) / 5) * h])], true)} fill={['#5fae97', '#3f9492', '#86c79c'][i % 3]} opacity={0.34} />); })}
      <path d="M0 1010C300 980 800 1030 1300 1000C1600 985 1800 1010 1920 995V1080H0Z" fill="#f2d9a6" opacity={0.8} /><path d="M0 1040C500 1010 900 1050 1920 1030V1080H0Z" fill="#d9b67c" opacity={0.6} />
      {cane(1130, 1040, 760, -1, '#e2405a')}{cane(1510, 1040, 820, 1, '#2f9f83')}
      <T x={1530} y={690 + b} s={1.12} r={wave(t, 1, 0.2) * 3}><Sea c={['#ffa08c', '#d1496a', '#ffc872']} p={0} /></T>
      <g transform={`translate(1110 ${f1(660 + b2)}) rotate(${f1(-wave(t, 1, 0.5) * 3)}) scale(-1.12 1.12)`}><Sea c={['#9f9af0', '#5a55b8', '#8fe0e0']} p={0.4} /></g>
      {[[1530, 750 + b, -1], [1110, 720 + b2, 1]].map(([x, y, s], i) => <T key={i} x={x + s * 54} y={y}><path d="M0 0C-40 -34 -62 8 0 8C62 8 40 -34 0 0ZM-6 6L-24 44L-6 36L0 8L8 36L26 42Z" fill={['#2f9f83', '#e2405a'][i]} opacity={0.9} /></T>)}
      {rng(9, 40, (r, i) => { const k = mod(r() + t * (1 + (i % 2))), s = 5 + r() * 20; return <circle key={i} cx={f1(r() * W + wave(t, 2, r()) * 16)} cy={f1(1100 - k * 1160)} r={f1(s)} fill="#fff" fillOpacity={0.28} stroke="#fff" strokeWidth={2.4} opacity={0.75} />; })}
      <path d="M1320 270C1280 220 1220 250 1240 300C1256 340 1290 360 1320 390C1350 360 1384 340 1400 300C1420 250 1360 220 1320 270Z" fill="#ff6f8a" opacity={f1(0.3 + 0.16 * wave(t, 2))} />
    </Svg>
  );
};
