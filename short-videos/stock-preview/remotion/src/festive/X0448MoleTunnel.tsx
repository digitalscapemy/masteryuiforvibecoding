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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0448MoleTunnel: React.FC = () => {
  const t = useT(), d = wave(t, 10), sh = Math.abs(d) * 5, C = ['#ff5f57', '#ffd03c', '#43c7ff', '#7be36b'], pan = mod(t * 2) * 960, Y = 690;
  const tl = (f: () => React.ReactNode) => [0, 1, 2].map((c) => <g key={c} transform={`translate(${f1(pan - 960 + c * 960 - (c > 1 ? 0 : 0))} 0)`}>{f()}</g>);
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#27356e'], [1, '#8a8fd0']]} /><Lg id="so" s={[[0, '#7a4a32'], [0.5, '#4f2c26'], [1, '#2a1620']]} /><Lg id="tu" s={[[0, '#21101a'], [0.5, '#3d2022'], [1, '#54302a']]} /><Rg id="fu" a={[0.4, 0.28, 0.8]} s={[[0, '#8d86a8'], [0.5, '#5a5478'], [1, '#2d2946']]} /><Lg id="be" a={[1, 0, 0, 0]} s={[[0, '#fff2b0', 0.75], [1, '#fff2b0', 0]]} /></defs><rect width={W} height={320} fill="url(#sk)" /><Stars t={t} n={60} seed={3} h={240} />
      {tl(() => <g>{[[120, 0.8], [420, 1.05], [760, 0.7]].map(([x, s], i) => <T key={i} x={x} y={262} s={s}>{[[0, 70, 90], [-56, 52, 78], [-106, 34, 64]].map(([y, w, h], j) => <g key={j}><path d={`M0 ${y - h}L${w} ${y}H${-w}Z`} fill="#3b5f86" /><path d={`M0 ${y - h}L${w * 0.5} ${y - h * 0.5}Q10 ${y - h * 0.44} ${-w * 0.5} ${y - h * 0.5}Z`} fill="#fff" /></g>)}</T>)}</g>)}
      <path d="M0 262H1920V1080H0Z" fill="url(#so)" /><path d={sm(ar(25, (i) => [i * 80, 262 + 9 * Math.sin(i * 1.3)])) + 'L1920 330C1700 300 1500 344 1300 318C1000 300 700 350 400 314C250 300 100 330 0 316Z'} fill="#f4f8ff" />
      {tl(() => <g>{rng(8, 44, (r, i) => { const x = r() * 960, y = 360 + r() * 700, s = 12 + r() * 32; return Math.abs(y - Y) < 190 ? null : <path key={i} d={sm(ar(7, (j) => { const a = (j / 7) * TAU, m = s * (0.8 + 0.3 * Math.sin(j * 2.7 + i)); return [x + Math.cos(a) * m * 1.25, y + Math.sin(a) * m]; }), true)} fill={['#8c5f48', '#6b4038', '#a67a5c', '#3c2226'][i % 4]} />; })}{ar(6, (i) => <path key={i} d={`M${80 + i * 160} 320C${100 + i * 160} 380 ${60 + i * 160} 420 ${84 + i * 160} ${460 + (i % 3) * 24}M${86 + i * 160} 390C${110 + i * 160} 410 ${120 + i * 160} 430 ${118 + i * 160} 452`} stroke="#c79a72" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />)}{[[260, 940], [700, 1000]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}q26 -26 52 0t52 0t52 0`} stroke="#f29a9a" strokeWidth={19} strokeLinecap="round" fill="none" /><path d={`M${x} ${y - 4}q26 -26 52 0t52 0t52 0`} stroke="#ffc4bd" strokeWidth={5} strokeLinecap="round" fill="none" /></g>)}</g>)}
      <path d={`M1960 ${Y - 170}C1700 ${Y - 186} 1400 ${Y - 160} 1060 ${Y - 176}C930 ${Y - 182} 836 ${Y - 110} 832 ${Y}C834 ${Y + 110} 920 ${Y + 176} 1060 ${Y + 166}C1400 ${Y + 156} 1700 ${Y + 176} 1960 ${Y + 162}Z`} fill="url(#tu)" stroke="#1d0d16" strokeWidth={9} />
      {tl(() => <g>{ar(6, (i) => <g key={i}>{[0].map(() => { const x = 80 + i * 160; return <path key={i} d={`M${x - 80} ${Y - 138}Q${x} ${Y - 66} ${x + 80} ${Y - 138}`} stroke="#16302a" strokeWidth={6} fill="none" />; })}</g>)}</g>).map((g, i) => <g key={i} clipPath="url(#tc)">{g}</g>)}<clipPath id="tc"><rect x={1230} y={0} width={720} height={H} /></clipPath>
      <g clipPath="url(#tc)">{ar(26, (i) => { const x = mod(i * 80 + 40 + pan, 1920 + 160) - 80, u = mod(x - pan, 160) / 160, y = Y - 138 + 4 * 36 * u * (1 - u), c = C[i % 4], on = 0.5 + 0.5 * wave(t, 4, i * 0.25); return x > 1240 ? <g key={i}><Glow x={x} y={y + 22} r={120} c={c} o={f1(on * 0.8)} /><path d={`M${f1(x - 8)} ${f1(y)}h16v14h-16Z`} fill="#16302a" /><ellipse cx={f1(x)} cy={f1(y + 28)} rx={13} ry={18} fill={mix(c, '#ffffff', on * 0.35)} /></g> : null; })}</g>
      <path d={`M880 ${Y - 30}L-40 ${Y - 330}V${Y + 250}L880 ${Y + 20}Z`} fill="url(#be)" opacity={0} />
      <Shade x={1180} y={Y + 158} w={290} h={22} />
      <g transform={`translate(${f1(1130 - sh)} ${f1(Y + 20 - sh * 0.6)})`}>
        <path d={`M210 70C280 60 ${f1(310)} ${f1(20 + d * 14)} 330 ${f1(-10 + d * 18)}`} stroke="#d99a94" strokeWidth={15} strokeLinecap="round" fill="none" /><ellipse cx={130} cy={130} rx={70} ry={26} fill="#e9a8a0" />
        <path d="M-150 30C-160 -80 -60 -140 50 -136C170 -130 236 -50 230 30C226 110 130 140 30 138C-70 136 -142 110 -150 30Z" fill="url(#fu)" /><path d="M-120 60C-90 120 0 136 90 130C20 100 -30 80 -120 60Z" fill="#a59dc0" opacity={0.6} />{rng(6, 30, (r, i) => { const a = r() * 3 - 0.4, q = 60 + r() * 60; return <path key={i} d={`M${f1(50 + Math.cos(-a) * q * 1.4)} ${f1(Math.sin(-a) * q - 6)}l16 10`} stroke="#a59dc0" strokeWidth={4} strokeLinecap="round" opacity={0.45} />; })}
        <path d="M-70 -116C-20 -60 -10 60 -60 128L-26 136C30 60 20 -70 -36 -130Z" fill="#d2303e" /><g transform={`rotate(${f1(d * 7)} 0 -110)`}><path d="M-20 -126C40 -170 110 -176 170 -150L160 -116C110 -140 50 -134 -4 -96Z" fill="#d2303e" /><path d="M130 -162L124 -122M146 -158L142 -120" stroke="#fff1d0" strokeWidth={7} /></g>
        <path d="M-60 -116C-150 -110 -210 -60 -236 -10C-240 20 -210 46 -160 60C-110 70 -60 60 -40 20C-20 -40 -20 -90 -60 -116Z" fill="url(#fu)" /><path d="M-236 -16C-262 -24 -276 -4 -264 12C-252 26 -230 24 -222 8Z" fill="#ff9fa4" />{[-1, 0, 1].map((i) => <path key={i} d={`M-214 ${14 + i * 9}l-50 ${26 + i * 16}`} stroke="#e9e4f5" strokeWidth={3} strokeLinecap="round" opacity={0.7} />)}
        <g><circle cx={-134} cy={-36} r={33} fill="#fff" fillOpacity={0.35} stroke="#f0c14a" strokeWidth={9} /><circle cx={-138} cy={-34} r={9} fill="#16101e" /><circle cx={-142} cy={-38} r={3} fill="#fff" /><path d="M-102 -40L-20 -66" stroke="#f0c14a" strokeWidth={8} /></g><path d="M-190 34Q-160 52 -136 36" stroke="#1d182e" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-150 -92C-140 -150 -60 -170 -20 -116C-60 -112 -110 -104 -150 -92Z" fill="#f2b632" /><path d="M-164 -84C-120 -104 -60 -116 -8 -114L-10 -98C-60 -100 -120 -88 -160 -68Z" fill="#d1901e" /><circle cx={-142} cy={-112} r={19} fill="#fffbe0" stroke="#8a8fa8" strokeWidth={6} />
        {[[-120, 96, d], [-60, 110, -d]].map(([x, y, q], i) => <g key={i} transform={`translate(${f1(x - 20 - q * 40)} ${f1(y - 30 - q * 30)}) rotate(${f1(-14 + q * 26)})`}><path d="M60 -20C10 -50 -60 -40 -80 0C-90 30 -50 50 0 40C40 34 70 10 60 -20Z" fill="#f2b0a8" stroke="#c97f7c" strokeWidth={4} />{[-26, -8, 10, 28].map((u) => <path key={u} d={`M-70 ${u - 6}L-116 ${u * 1.3 + 2}L-72 ${u + 10}Z`} fill="#fff6e6" />)}</g>)}
      </g>
      <path d={`M988 ${Y - 92}L560 ${Y - 300}C470 ${Y - 120} 470 ${Y + 130} 560 ${Y + 250}L988 ${Y - 60}Z`} fill="url(#be)" opacity={0.8} />
      {ar(26, (i) => { const k = mod(t * 10 + i / 26), v = 90 + (i * 53) % 220, a = -0.5 - (i % 7) * 0.28; return <circle key={i} cx={f1(880 + Math.cos(a) * v * k + k * 120)} cy={f1(Y + 40 + Math.sin(a) * v * k + 260 * k * k)} r={f1((6 + (i % 4) * 5) * (1 - k * 0.5))} fill={['#8c5f48', '#6b4038', '#a67a5c'][i % 3]} opacity={f1(1 - k * k)} />; })}<Snow t={t} n={50} seed={5} r={[2, 5]} bot={270} />
    </Svg>
  );
};
