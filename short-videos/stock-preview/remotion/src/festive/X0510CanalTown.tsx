import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };

export const X0510CanalTown: React.FC = () => {
  const t = useT(), P = (x: number, y: number, z = 0) => iso(x, y, z), q = (v: number[][]) => poly(v.map(([x, y, z]) => P(x, y, z)));
  const house = (x: number, y: number, a: number, b: number, h: number, k: number) => <g key={k}><Box x={x} y={y} a={a} b={b} h={h} c={['#fff', '#f4efe4', '#d3ccc0']} />{ar(Math.floor(a / 62), (i) => { const u = x + 20 + i * 62, on = wave(t, 1, (k + i) * 0.23) > -0.7; return <g key={i}><path d={q([[u, y + b, h * 0.72], [u + 34, y + b, h * 0.72], [u + 34, y + b, h * 0.36], [u, y + b, h * 0.36]])} fill={on ? '#ffc96a' : '#8a7a6a'} /><path d={`M${P(u + 17, y + b, h * 0.72)}L${P(u + 17, y + b, h * 0.36)}M${P(u, y + b, h * 0.54)}L${P(u + 34, y + b, h * 0.54)}`} stroke="#5a3a28" strokeWidth={3} /></g>; })}{ar(Math.floor(b / 76), (i) => <path key={i} d={q([[x + a, y + 22 + i * 76, h * 0.7], [x + a, y + 52 + i * 76, h * 0.7], [x + a, y + 52 + i * 76, h * 0.3], [x + a, y + 22 + i * 76, h * 0.3]])} fill={i % 2 ? '#7a4630' : '#e8a850'} />)}
    <path d={q([[x - 14, y + b + 16, h - 6], [x + a + 14, y + b + 16, h - 6], [x + a + 14, y + b / 2, h + 62], [x - 14, y + b / 2, h + 62]])} fill="#4a5064" /><path d={q([[x - 14, y - 16, h - 6], [x + a + 14, y - 16, h - 6], [x + a + 14, y + b / 2, h + 62], [x - 14, y + b / 2, h + 62]])} fill="#2f3446" /><path d={q([[x + a, y, h - 2], [x + a, y + b, h - 2], [x + a, y + b / 2, h + 54]])} fill="#dcd5c8" /><path d={q([[x + a + 14, y - 16, h - 6], [x + a + 14, y + b / 2, h + 62], [x + a + 14, y + b / 2, h + 50], [x + a + 14, y - 8, h - 10]]) + q([[x + a + 14, y + b + 16, h - 6], [x + a + 14, y + b / 2, h + 62], [x + a + 14, y + b / 2, h + 50], [x + a + 14, y + b + 6, h - 10]])} fill="#1f2332" />{ar(Math.floor(a / 20), (i) => <path key={i} d={`M${P(x + i * 20 + 4, y + b + 16, h - 6)}L${P(x + i * 20 + 4, y + b / 2, h + 62)}`} stroke="#353a4e" strokeWidth={3} />)}<path d={`M${P(x - 14, y + b / 2, h + 64)}L${P(x + a + 14, y + b / 2, h + 64)}`} stroke="#1f2332" strokeWidth={9} strokeLinecap="round" /></g>;
  const lan = (x: number, y: number, z: number, s: number, k: any) => { const p = P(x, y, z), g = 0.8 + 0.15 * wave(t, 4, x * 0.01 + y * 0.013); return <g key={k}><Glow x={p[0]} y={p[1]} r={78 * s} c="#ff7a3c" o={g * 0.75} /><ellipse cx={f1(p[0])} cy={f1(p[1])} rx={15 * s} ry={13 * s} fill="#e2302a" /><ellipse cx={f1(p[0] - 2)} cy={f1(p[1])} rx={6 * s} ry={11 * s} fill="#ffb05a" /><path d={`M${f1(p[0] - 7 * s)} ${f1(p[1] - 13 * s)}h${14 * s}M${f1(p[0] - 7 * s)} ${f1(p[1] + 13 * s)}h${14 * s}M${f1(p[0])} ${f1(p[1] + 13 * s)}v${14 * s}`} stroke="#f0c24a" strokeWidth={4 * s} /></g>; };
  const boat = (o: number, s: number, c: string, k: any) => { const u = mod(o + t * s), x = lerp(-900, 900, u); return <g key={k} transform={`translate(0 ${f1(wave(t, 3, o) * 3)})`}><path d={q([[x - 96, -26, 4], [x + 96, -26, 4], [x + 124, 0, 20], [x + 96, 26, 4], [x - 96, 26, 4], [x - 124, 0, 20]])} fill="#3a2418" /><path d={q([[x - 88, -19, 15], [x + 88, -19, 15], [x + 108, 0, 24], [x + 88, 19, 15], [x - 88, 19, 15], [x - 108, 0, 24]])} fill="#8a5a38" /><path d={(() => { const a = [x - 44, x + 40]; const A = ar(7, (i) => P(a[0], -26 + (i / 6) * 52, 15 + 46 * Math.sin((i / 6) * Math.PI))), B = ar(7, (i) => P(a[1], 26 - (i / 6) * 52, 15 + 46 * Math.sin((i / 6) * Math.PI))); return poly([...A, ...B]); })()} fill={c} />{ar(4, (i) => <path key={i} d={sm(ar(7, (m) => P(x - 40 + i * 26, -26 + (m / 6) * 52, 15 + 46 * Math.sin((m / 6) * Math.PI))))} stroke="#2a1a12" strokeWidth={3} fill="none" opacity={0.5} />)}{lan(x + 76, 0, 52, 0.9, 'l')}</g>; };
  return (
    <Svg bg="#e9dcc8">
      <defs><Lg id="bg" s={[[0, '#2f3568'], [0.6, '#7a6a9c'], [1, '#d99a8a']]} /></defs><Full f="url(#bg)" /><Stars t={t} n={60} seed={5} h={360} />
      <g transform="translate(1040 560)">
        <path d={q([[-1700, -620, 0], [1700, -620, 0], [1700, 1900, 0], [-1700, 1900, 0]])} fill="#8f8a92" /><path d={q([[-1700, -96, 0], [1700, -96, 0], [1700, 96, 0], [-1700, 96, 0]])} fill="#2f6f7a" />{ar(6, (cc) => rng(6, 9, (r, i) => { const x = mod(r() * 400 + t * 400, 400) - 1200 + cc * 400, y = -84 + r() * 168, l = 30 + r() * 70, a = P(x, y), b = P(x + l, y); return <path key={i} d={`M${a.map(f1)}L${b.map(f1)}`} stroke={i % 4 ? '#6fb3b8' : '#ffb07a'} strokeWidth={3.4} strokeLinecap="round" opacity={0.55} />; }))}
        {[[-1100, -120, 24]].map(([x, y, b], i) => <Box key={i} x={x} y={y} z={-4} a={2200} b={b} h={18} c={['#c9c2bc', '#a39c9a', '#8a8486']} />)}
        {house(-820, -400, 250, 180, 150, 1)}{house(-520, -420, 210, 200, 210, 2)}{house(-250, -390, 270, 170, 140, 3)}{house(240, -410, 240, 190, 190, 4)}{house(520, -390, 260, 170, 150, 5)}{ar(13, (i) => lan(-820 + i * 125, -150, 46, 1, 'u' + i))}
        {[[-300, -140], [180, -160]].map(([x, y], i) => { const p = P(x, y, 0); return <g key={i} transform={`translate(${f1(p[0])} ${f1(p[1])})`}><path d="M-5 0C-8 -50 -2 -90 4 -130L14 -128C8 -90 8 -40 9 0Z" fill="#5a4030" />{ar(13, (j) => <path key={j} d={`M${8} -128Q${f1((j - 6) * 15)} -166 ${f1((j - 6) * 17 + wave(t, 1, j * 0.06 + i * 0.3) * 8)} ${-54 + Math.abs(j - 6) * 5}`} stroke={j % 2 ? '#6f9a5a' : '#8db56c'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; })}
        {boat(0.1, 1, '#a5734a', 1)}{boat(0.6, 1, '#8a5f3c', 2)}
        {(() => { const A = ar(13, (i) => [-140 + (i / 12) * 280, 78 * Math.sin((i / 12) * Math.PI) + 14]); const ar1 = (y: number) => A.map(([b, z]) => P(60, b * 1, z + y)); return <g><path d={poly([...A.map(([b, z]) => P(0, b, z)), ...A.slice().reverse().map(([b, z]) => P(96, b, z))])} fill="#d8d0c8" />{A.map(([b, z], i) => <path key={i} d={`M${P(0, b, z)}L${P(96, b, z)}`} stroke="#a8a09c" strokeWidth={3} />)}<path d={poly([...A.map(([b, z]) => P(96, b, z)), ...ar(13, (i) => { const a = (i / 12) * Math.PI; return P(96, Math.cos(a) * 78, Math.sin(a) * 58); })]) } fill="#a59d9a" /><path d={sm(A.map(([b, z]) => P(96, b, z + 24)))} stroke="#efe8de" strokeWidth={8} fill="none" />{A.filter((_, i) => i % 2 === 0).map(([b, z], i) => <path key={i} d={`M${P(96, b, z)}L${P(96, b, z + 30)}`} stroke="#efe8de" strokeWidth={7} />)}{ar1(0).length > 99 ? 1 : null}{[1, 6, 11].map((i) => lan(96, A[i][0], A[i][1] + 46, 1, 'b' + i))}</g>; })()}
        <Box x={-1100} y={96} z={-4} a={2200} b={24} h={18} c={['#c9c2bc', '#a39c9a', '#8a8486']} />{ar(9, (i) => <g key={i}>{lan(-700 + i * 170, 136, 30, 1.1, 'd' + i)}</g>)}
        {house(-560, 190, 260, 170, 120, 6)}{house(-230, 200, 200, 170, 160, 7)}{house(180, 190, 270, 180, 130, 8)}{house(520, 200, 220, 170, 170, 9)}
      </g>
      <rect width={W} height={330} fill="url(#fd)" /><Lg id="fd" s={[[0, '#2f3568', 0.96], [0.5, '#434378', 0.7], [1, '#7a6a9c', 0]]} /><Snow t={t} n={50} seed={9} r={[2, 5]} />
    </Svg>
  );
};
