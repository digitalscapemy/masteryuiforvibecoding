import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);

export const X0416SaturnPenguin: React.FC = () => {
  const t = useT(), cx = 1180, cy = 560, a = t * TAU, RX = 560, RY = 170, tl = -14, P = (q: number, k = 1) => { const x = Math.cos(q) * RX * k, y = Math.sin(q) * RY * k, c = Math.cos(tl * Math.PI / 180), s = Math.sin(tl * Math.PI / 180); return [cx + x * c - y * s, cy + x * s + y * c]; };
  const p = P(a), sc = 0.72 + 0.4 * (Math.sin(a) + 1) / 2, front = Math.sin(a) >= 0, face = -Math.sin(a) >= 0 ? 1 : -1, lean = Math.cos(a) * -6, sw = wave(t, 8) * 16;
  const hatch = (seed: number, n: number, x: number, y: number, r: number, c: string, o: number, an: number) => <g stroke={c} strokeWidth={7} strokeLinecap="round" opacity={o}>{rng(seed, n, (q, i) => { const u = (q() - 0.5) * 2 * r, v = (q() - 0.5) * 2 * r, l = 26 + q() * 60; return <path key={i} d={`M${f1(x + u)} ${f1(y + v)}l${f1(Math.cos(an) * l)} ${f1(Math.sin(an) * l)}`} />; })}</g>;
  const ring = (f: boolean) => [[1.24, '#f7c98f', 46], [1.06, '#ffe7b0', 62], [0.88, '#e79a86', 40], [0.76, '#c97b9a', 26]].map(([k, c, w]: any, i) => { const d = w / 1000, H2 = (m: number) => ar(41, (j) => P((f ? 0 : Math.PI) + (j / 40) * Math.PI, m)); return <g key={i}><path d={poly([...H2(k + d), ...H2(k - d).reverse()])} fill={c} /><path d={sm(H2(k + d * 0.3))} stroke="#fff" strokeWidth={3} strokeDasharray="34 22 8 30" fill="none" opacity={0.5} /></g>; });
  const Peng = <g transform={`translate(${f1(p[0])} ${f1(p[1] - 8)}) rotate(${f1(lean)}) scale(${f1(face * sc * 100) / 100} ${f1(sc * 100) / 100})`}>
    <ellipse cy={4} rx={80} ry={14} fill="#3a1d5c" opacity={0.3} />
    <g transform={`rotate(${f1(sw)} -14 -60)`}><path d="M-30 -60L-34 -16L-8 -12L-4 -60Z" fill="#2c2450" /><path d="M-46 -18L4 -14L10 -4L-46 -6Z" fill="#ff8a4c" /><path d="M-54 2L16 4" stroke="#dff1ff" strokeWidth={6} strokeLinecap="round" /></g><g transform={`rotate(${f1(-sw)} 18 -60)`}><path d="M4 -60L8 -14L34 -14L36 -60Z" fill="#2c2450" /><path d="M-4 -18L44 -16L54 -4L-2 -6Z" fill="#ffa25e" /><path d="M-10 2L60 2" stroke="#dff1ff" strokeWidth={6} strokeLinecap="round" /></g>
    <path d="M-66 -110C-74 -190 -40 -250 8 -250C60 -250 84 -190 74 -110C68 -50 40 -36 4 -36C-36 -36 -62 -56 -66 -110Z" fill="#332a5e" /><path d="M-22 -112C-28 -170 0 -206 34 -206C66 -202 72 -160 66 -110C60 -62 44 -46 20 -46C-6 -48 -18 -70 -22 -112Z" fill="#fffaf0" />
    <path d={`M-52 -170C-110 ${f1(-170 - sw)} -150 ${f1(-190 - sw * 2)} -168 ${f1(-216 - sw * 2)}C-150 ${f1(-150 - sw)} -100 -120 -58 -126Z`} fill="#2c2450" /><path d={`M62 -168C108 ${f1(-160 + sw)} 142 ${f1(-180 + sw * 2)} 160 ${f1(-204 + sw * 2)}C142 -130 100 -112 68 -124Z`} fill="#3b3170" />
    <path d="M-54 -262C-58 -320 -16 -346 22 -342C66 -338 86 -302 76 -258C66 -222 -46 -220 -54 -262Z" fill="#332a5e" /><path d="M0 -262C-2 -296 24 -306 40 -290C60 -306 80 -290 74 -258C66 -234 4 -234 0 -262Z" fill="#fffaf0" /><circle cx={28} cy={-276} r={8} fill="#1e1838" /><circle cx={60} cy={-276} r={7} fill="#1e1838" /><path d="M36 -262L88 -254L38 -242Z" fill="#ffa63c" /><circle cx={14} cy={-252} r={10} fill="#ff9da0" opacity={0.7} />
    <path d="M-52 -238C-10 -214 50 -214 76 -238L78 -212C50 -190 -10 -190 -54 -212Z" fill="#e8394c" /><path d={`M-44 -224C-96 ${f1(-230 + sw)} -130 ${f1(-206 - sw)} -176 ${f1(-224 + sw)}L-172 ${f1(-194 + sw)}C-130 ${f1(-180 - sw)} -90 ${f1(-200 + sw)} -44 -198Z`} fill="#e8394c" />
    <Hat x={14} y={-330} s={0.82} r={-10} w={sw * 0.3} /></g>;
  return (
    <Svg bg="#3b2472">
      <defs><Rg id="bg" a={[0.6, 0.5, 0.8]} s={[[0, '#7a4db0'], [0.6, '#452a86'], [1, '#241554']]} /></defs><Full f="url(#bg)" />{hatch(5, 260, 960, 540, 960, '#9a6fd0', 0.13, -0.7)}{hatch(6, 160, 960, 540, 960, '#1b0f48', 0.16, -0.7)}
      {rng(7, 48, (r, i) => <path key={i} d={star(r() * W, r() * H, (7 + r() * 16) * (0.8 + 0.25 * wave(t, 1 + (i % 3), r())), i % 3 ? 4 : 5, i % 3 ? 0.3 : 0.5, i * 31)} fill={['#ffe58a', '#fff', '#ffc2d8'][i % 3]} stroke={['#ffe58a', '#fff', '#ffc2d8'][i % 3]} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />)}
      {ring(false)}{!front && Peng}
      <clipPath id="pl"><circle cx={cx} cy={cy} r={270} /></clipPath><circle cx={cx} cy={cy} r={270} fill="#ffcf7a" /><g clipPath="url(#pl)"><g transform={`rotate(${tl} ${cx} ${cy})`}>{[[-190, 60, '#f4a25e'], [-96, 44, '#ffe2a0'], [-20, 66, '#f08a6a'], [76, 48, '#ffdf98'], [150, 70, '#e37a74']].map(([y, h, c]: any, i) => <path key={i} d={sm(ar(15, (j) => [cx - 420 + mod(j * 60 + 0, 900) , cy + y + Math.sin(j * 0.9 + i * 2) * 9])) } stroke={c} strokeWidth={h} fill="none" />)}</g>{hatch(8, 150, cx, cy, 270, '#fff3c8', 0.34, -0.5)}<path d={`M${cx + 60} ${cy - 290}A300 300 0 0 1 ${cx + 20} ${cy + 290}L${cx + 320} ${cy + 290}V${cy - 290}Z`} fill="#5a2468" opacity={0.28} />{hatch(9, 90, cx + 190, cy + 40, 190, '#5a2468', 0.22, -0.5)}</g>
      {ring(true)}{front && Peng}
      {ar(14, (i) => { const q = P(a - 0.14 - i * 0.05), k = 1 - i / 14; return (Math.sin(a - 0.14 - i * 0.05) >= 0) === front ? <circle key={i} cx={f1(q[0])} cy={f1(q[1] - (i % 3) * 7)} r={f1(8 * k * sc)} fill="#fff" opacity={f1(k * 0.9)} /> : null; })}
    </Svg>
  );
};
