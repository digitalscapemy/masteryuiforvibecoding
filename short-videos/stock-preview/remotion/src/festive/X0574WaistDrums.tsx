import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0574WaistDrums: React.FC = () => {
  const t = useT(), D = [[480, 560, 1, 0], [960, 480, 1.3, 0.33], [1440, 570, 1.05, 0.66]];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#f2b45c'], [0.5, '#fbdc9a'], [1, '#fff0c8']]} /><Lg id="bd" s={[[0, '#ff7a5c'], [0.4, '#d8282c'], [1, '#7a0f1a']]} /></defs><Full f="url(#sk)" />{rng(3, 34, (r, i) => <path key={i} d={`M${f1(r() * W - 200)} ${f1(r() * 560)}q${f1(160 + r() * 200)} ${f1(r() * 30 - 15)} ${f1(320 + r() * 500)} 0`} stroke={['#fff0c8', '#f6c478', '#ee9c54'][i % 3]} strokeWidth={f1(16 + r() * 36)} opacity={0.26} strokeLinecap="round" fill="none" />)}<circle cx={1610} cy={190} r={100} fill="#fff6dc" /><circle cx={1610} cy={190} r={130} fill="#fff6dc" opacity={0.3} />
      {[[690, '#e0a860', 60, 2], [770, '#cf8c44', 70, 3], [870, '#b8702f', 60, 2], [970, '#96541f', 46, 3]].map(([y, c, a, n]: any, j) => { const P = ar(21, (i) => [i * 100 - 40, y + Math.sin((i / 20) * TAU * n * 0.6 + j * 2) * a + Math.sin(i * 1.7 + j) * 12]); return <g key={j}><path d={sm(P) + 'L2000 1100L-60 1100Z'} fill={c} />{[1, 2, 3].map((m) => <path key={m} d={sm(P.map((p) => [p[0], p[1] + m * 22]))} stroke={m % 2 ? mix(c, '#fff0c8', 0.28) : mix(c, '#5a2c10', 0.28)} strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" strokeDasharray={`${150 + m * 50} ${40 + j * 14}`} />)}</g>; })}
      {[[240, 690, 1], [1740, 730, 0.9]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-90 30V-40C-90 -70 90 -70 90 -40V30Z" fill="#a8622c" /><path d="M-34 30V-10A34 34 0 0 1 34 -10V30Z" fill="#4a2410" /><path d="M0 -44V30M-34 0H34" stroke="#e8b46a" strokeWidth={5} /><path d="M52 -14l16 -14l16 14v20h-32Z" fill="#d8282c" /></T>)}
      {rng(5, 26, (r, i) => { const k = mod(r() + t), x = r() * W; return <Glow key={i} x={f1(x + k * 200)} y={f1(930 - k * 160)} r={f1(70 + k * 150)} c="#f6d8a0" o={f1(0.6 * Math.sin(Math.PI * k))} />; })}
      {D.map(([x, y, s, p], i) => { const a = (t * 2 + p) * TAU, bo = Math.abs(wave(t, 2, p)) * -60, cx = x + wave(t, 1, p) * 24, cy = y + bo + 60, rt = Math.sin(a) * 26, rb = (k: number, c: string, sd: number) => { const P = ar(18, (j) => { const q = j / 17, b = a + sd - q * 3.6, R = 110 + q * 150; return [Math.cos(b) * R, Math.sin(b) * R * 0.62 + q * 34]; }), O = P.map((v, j) => { const q = j / 17, w = 27 * Math.sin(Math.PI * Math.min(1, q * 1.1 + 0.08)) + 3; return [v[0], v[1] + w]; }); return <path key={k} d={sm(P) + 'L' + sm(O.reverse()).slice(1) + 'Z'} fill={c} />; }; return <g key={i} transform={`translate(${f1(cx)} ${f1(cy)}) scale(${s})`}>{rb(1, '#ffc23c', 0)}{rb(2, '#e8402c', Math.PI)}<g transform={`rotate(${f1(rt)})`}><path d="M-128 -62C-60 -96 60 -96 128 -62V62C60 96 -60 96 -128 62Z" fill="url(#bd)" /><path d="M-84 -76C-88 -20 -88 20 -84 76M84 -76C88 -20 88 20 84 76M-30 -86C-32 -20 -32 20 -30 86M30 -86C32 -20 32 20 30 86" stroke="#ffb07a" strokeWidth={5} fill="none" opacity={0.5} /><ellipse cx={-128} rx={25} ry={64} fill="#c98a2c" /><ellipse cx={-130} rx={18} ry={53} fill="#fff0d0" /><ellipse cx={128} rx={25} ry={64} fill="#c98a2c" /><ellipse cx={131} rx={17} ry={52} fill="#ffe3b0" />{[-52, -26, 0, 26, 52].map((v) => <circle key={v} cx={-106} cy={v * 1.15} r={5} fill="#ffdf8a" />)}{[-52, -26, 0, 26, 52].map((v) => <circle key={'r' + v} cx={106} cy={v * 1.15} r={5} fill="#ffdf8a" />)}<path d={star(0, 0, 36, 8, 0.55, 0)} fill="#ffc23c" /></g>{[0, 1].map((m) => { const u = mod(t * 4 + m * 0.5 + p), b = u < 0.2 ? 0 : Math.sin(Math.PI * (u - 0.2) / 0.8); return <g key={m} transform={`translate(${f1((m ? 1 : -1) * (196 + b * 50))} ${f1(-90 - b * 30)}) rotate(${f1((m ? 1 : -1) * (40 + b * 26))})`}><path d="M-6 -70H6V84H-6Z" fill="#8a4a1c" /><path d={`M0 -70C${f1(20 + wave(t, 4, p) * 14)} -110 ${f1(-20 + wave(t, 4, p + 0.2) * 20)} -140 ${f1(wave(t, 4, p + 0.3) * 30)} -180`} stroke="#e8402c" strokeWidth={13} fill="none" strokeLinecap="round" /></g>; })}</g>; })}
      <path d="M0 1080V1030C300 1000 700 1040 1100 1012C1500 994 1700 1030 1920 1010V1080Z" fill="#6a3814" />
    </Svg>
  );
};
