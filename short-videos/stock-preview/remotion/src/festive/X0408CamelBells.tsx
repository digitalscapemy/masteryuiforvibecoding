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
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0408CamelBells: React.FC = () => {
  const t = useT(), w = wave(t, 5) * 7;
  const dune = (y: number, seed: number, sp: number, a: number, c: string, e: string) => { const pts = ar(13, (i) => [i * 160, y + Math.sin(i * TAU / 12 * 2 + seed) * a + Math.sin(i * TAU / 12 * 3 + seed * 2) * a * 0.5]), o = mod(t * sp) * W; const d = sm([...pts.slice(0, 12), ...pts.slice(0, 12).map((p) => [p[0] + W, p[1]]), [W * 2, pts[0][1]], [W * 2 + 160, pts[1][1]]]); return <g transform={`translate(${f1(-o)} 0)`}><path d={d + 'L4000 1100L0 1100Z'} fill="#1b0620" opacity={0.28} transform="translate(0 -14)" /><path d={d + 'L4000 1100L0 1100Z'} fill={c} /><path d={d} stroke={e} strokeWidth={5} fill="none" /></g>; };
  const leg = (x: number, ph: number, c: string, hind = false) => { const a = wave(t, 5, ph), lift = Math.max(0, wave(t, 5, ph + 0.25)), th = a * 17, kn = lift * (hind ? 30 : 42); return <g transform={`translate(${x} 0) rotate(${f1(-th)})`}><path d={hind ? 'M-46 -30C-50 30 -22 80 -12 120L18 120C24 80 52 20 42 -40Z' : 'M-34 -20C-36 40 -18 80 -12 118L16 118C20 70 36 20 34 -20Z'} fill={c} /><g transform={`translate(2 116) rotate(${f1(kn)})`}><circle r={18} fill={c} /><path d="M-13 0L-9 118L-20 140L26 140L14 118L14 0Z" fill={c} /></g></g>; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#2b1142'], [0.5, '#7c2350'], [0.85, '#e0603f'], [1, '#f7a14b']]} /></defs><Full f="url(#sk)" />
      {[560, 430, 300, 180].map((r, i) => <circle key={r} cx={430} cy={270} r={r + wave(t, 1, i * 0.1) * 7} fill="#ffcf6b" opacity={0.085} />)}
      <T x={430} y={270} s={f1(10 + wave(t, 2) * 0.6) / 10}><path d={star(5, 9, 104, 8, 0.34)} fill="#1b0620" opacity={0.3} /><path d={star(0, 0, 104, 8, 0.34)} fill="#ffe08a" /><path d={star(0, 0, 60, 8, 0.4)} fill="#fff7d8" /><path d="M-12 60L0 330L12 60Z" fill="#ffe9ae" /></T>
      <Stars t={t} n={60} seed={6} h={480} c="#ffe5bd" r={3.4} />
      {dune(640, 0.4, 1, 46, '#c8443f', '#ea6f52')}{dune(740, 2.1, 1, 52, '#a12a45', '#d1504f')}
      {dune(868, 3.3, 2, 20, '#7a1d42', '#b93c4c')}
      <g transform={`translate(1180 ${f1(620 - Math.abs(w) * 0.7)}) scale(1.12)`}>
        <Shade x={0} y={262} w={330} h={26} />
        {leg(-150, 0.5, '#8a5126', true)}{leg(108, 0, '#8a5126')}
        <g transform="translate(8 12)" opacity={0.35} fill="#1b0620"><path d="M-206 -40C-210 -130 -120 -140 -80 -176C-50 -226 -10 -226 20 -178C60 -130 130 -150 168 -116C214 -84 222 -140 232 -196C240 -250 262 -270 300 -266L372 -250C392 -240 388 -218 366 -214L306 -208C292 -150 292 -60 220 -14C150 20 -60 30 -160 10C-190 4 -204 -16 -206 -40Z" /></g>
        <path d={`M-200 -70C-236 -40 -236 10 ${-226 + w} 60`} stroke="#8a5126" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={-226 + w} cy={66} r={13} fill="#5a2d1a" />
        <path d="M-206 -40C-210 -130 -120 -140 -80 -176C-50 -226 -10 -226 20 -178C60 -130 130 -150 168 -116C214 -84 222 -140 232 -196C240 -250 262 -270 300 -266L372 -250C392 -240 388 -218 366 -214L306 -208C292 -150 292 -60 220 -14C150 20 -60 30 -160 10C-190 4 -204 -16 -206 -40Z" fill="#d79a52" /><path d="M-206 -40C-204 -16 -190 4 -160 10C-60 30 150 20 220 -14C292 -60 292 -150 306 -208L290 -206C276 -130 250 -70 190 -44C100 -10 -130 -6 -206 -40Z" fill="#a8683a" />
        <path d="M262 -262L256 -296L284 -268Z" fill="#a8683a" /><circle cx={314} cy={-242} r={7} fill="#2b1142" /><path d="M344 -222L382 -226" stroke="#5a2d1a" strokeWidth={5} strokeLinecap="round" />
        {leg(-128, 0, '#c4843f', true)}{leg(138, 0.5, '#c4843f')}
        <path d="M-118 -150C-70 -236 10 -236 52 -148L92 -6C20 14 -70 14 -140 -8Z" fill="#1b0620" opacity={0.3} transform="translate(7 9)" /><path d="M-118 -150C-70 -236 10 -236 52 -148L92 -6C20 14 -70 14 -140 -8Z" fill="#d6273c" /><path d="M-112 -110C-50 -92 10 -92 66 -112L72 -86C10 -66 -56 -66 -118 -84Z" fill="#ffd166" />{ar(5, (i) => <path key={i} d={star(-92 + i * 37, -44 + Math.sin(i * 0.8) * 6, 17, 6, 0.5)} fill="#fff2cf" />)}
        {ar(9, (i) => { const k = i / 8, x = lerp(-138, 90, k), y = lerp(-6, -4, k) + 17 * Math.sin(Math.PI * k); return <g key={i} transform={`rotate(${f1(wave(t, 5, i * 0.07) * 14)} ${f1(x)} ${f1(y)})`}><path d={`M${f1(x)} ${f1(y)}v12`} stroke="#8a1f2d" strokeWidth={4} /><circle cx={f1(x)} cy={f1(y + 21)} r={11} fill="#ffcf4f" /><path d={`M${f1(x - 6)} ${f1(y + 24)}h12`} stroke="#8a5a14" strokeWidth={3} /></g>; })}
        <path d="M196 -72C214 -52 252 -66 276 -96" stroke="#d6273c" strokeWidth={15} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <g key={i} transform={`rotate(${f1(wave(t, 5, i * 0.12) * 16)} ${212 + i * 26} ${-62 - i * 8})`}><circle cx={212 + i * 26} cy={-42 - i * 9} r={17} fill="#ffcf4f" /><path d={`M${203 + i * 26} ${-38 - i * 9}h18`} stroke="#8a5a14" strokeWidth={4} /><circle cx={207 + i * 26} cy={-48 - i * 9} r={5} fill="#fff6d0" /></g>)}
      </g>
      {dune(985, 5.1, 3, 24, '#4c1038', '#8d2c49')}
    </Svg>
  );
};
