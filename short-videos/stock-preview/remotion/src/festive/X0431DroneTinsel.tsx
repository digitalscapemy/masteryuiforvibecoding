import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });

export const X0431DroneTinsel: React.FC = () => {
  const t = useT(), C = ['#ff4fa8', '#4ff0ff', '#ffe45c', '#8bff8f'];
  const tower = (x: number, w: number, h: number, c: string, e: string, s: number, k: number) => <g key={k}><rect x={x} y={900 - h} width={w} height={h + 200} fill={c} /><rect x={x + w * 0.62} y={900 - h} width={w * 0.38} height={h + 200} fill="#08021e" opacity={0.35} /><path d={`M${x} ${900 - h}H${x + w}`} stroke={e} strokeWidth={5} />{rng(s, Math.floor(h / 27) * 4, (r, i) => { const a = i % 4, b = Math.floor(i / 4), q = r(), tw = r(); return q > 0.42 ? <rect key={i} x={f1(x + 12 + a * (w - 24) / 4)} y={f1(900 - h + 20 + b * 27)} width={f1((w - 24) / 4 - 8)} height={13} fill={q > 0.9 ? '#4ff0ff' : q > 0.68 ? '#ffb3e6' : '#7a4fd0'} opacity={tw > 0.85 ? (wave(t, 2 + (i % 3), tw * 9) > 0 ? 0.95 : 0.2) : 0.75} /> : null; })}</g>;
  const A = [[300, 330], [700, 480], [1120, 300], [1560, 420]], drone = (x: number, y: number, s: number, r: number) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}><path d="M-84 -14H84" stroke="#dfe3ff" strokeWidth={9} strokeLinecap="round" /><path d="M-36 -20H36L26 20H-26Z" fill="#2c1c66" stroke="#dfe3ff" strokeWidth={5} strokeLinejoin="round" /><circle cy={2} r={10} fill="#4ff0ff" />{[-84, 84].map((u, i) => <g key={u}><path d={`M${u} -14V-30`} stroke="#dfe3ff" strokeWidth={7} /><ellipse cx={u} cy={-33} rx={f1(20 + 34 * Math.abs(wave(t, 30, i * 0.2)))} ry={5} fill="#fff" opacity={0.75} /><circle cx={u} cy={-4} r={6} fill={i ? '#8bff8f' : '#ff4fa8'} /></g>)}<path d="M-14 20V36M14 20V36M-14 36H14" stroke="#dfe3ff" strokeWidth={5} fill="none" /></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0c0530'], [0.45, '#3a0d6e'], [0.78, '#c22a8f'], [1, '#ff8a6b']]} /><Lg id="su" s={[[0, '#ffe96b'], [0.55, '#ff6f91'], [1, '#d6339b']]} /><clipPath id="sc">{ar(9, (i) => <rect key={i} x={600} y={330 + i * 50} width={800} height={f1(46 - i * 4.4)} />)}</clipPath></defs><Full f="url(#sk)" /><Stars t={t} n={120} seed={5} h={520} />
      <Glow x={960} y={620} r={720} c="#ff6fb0" o={0.5} /><g clipPath="url(#sc)"><circle cx={960} cy={580} r={290} fill="url(#su)" /></g>
      {ar(19, (i) => tower(-30 + i * 106, 92, 190 + ((i * 97) % 7) * 34, '#2a0f5e', '#a13fd0', i + 40, i))}
      {[[215, 170, 560, 1], [620, 160, 410, 2], [1030, 180, 590, 3], [1480, 160, 470, 4], [-20, 150, 380, 5], [1760, 190, 530, 6], [420, 130, 300, 7], [870, 120, 330, 8], [1290, 130, 350, 9]].map(([x, w, h, s], i) => tower(x, w, h, '#170642', ['#4ff0ff', '#ff4fa8'][i % 2], s, i))}
      <path d="M0 930H1920V1080H0Z" fill="#0c0530" />{ar(25, (i) => <path key={i} d={`M960 840L${(i - 12) * 260 + 960} 1100`} stroke="#ff4fa8" strokeWidth={2.4} opacity={0.5} clipPath="url(#gc)" />)}<clipPath id="gc"><rect y={930} width={W} height={150} /></clipPath>{ar(6, (i) => { const k = (i + mod(t * 4)) / 6; return <path key={i} d={`M0 ${f1(930 + 150 * k * k)}H1920`} stroke="#ff4fa8" strokeWidth={f1(1 + 3 * k)} opacity={f1(0.2 + 0.5 * k)} />; })}
      {ar(3, (j) => { const a = A[j], b = A[j + 1], k = ss(0, 0.3, mod(t - j * 0.12)) * (1 - ss(0.78, 1, mod(t - j * 0.12))), e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - 130 * Math.sin(Math.PI * k) - 60 * (k > 0.98 ? 0 : 0)], L = sag(a, e, 20 + 90 * k, 26); return <g key={j}><path d={sm(L)} stroke="#f3e8ff" strokeWidth={4} fill="none" />{L.map((p, i) => i % 2 ? (() => { const c = C[(i >> 1) % 4], on = 0.35 + 0.65 * Math.max(0, wave(t, 6, i / 12)); return k > 0.05 ? <g key={i}><Glow x={p[0]} y={p[1] + 9} r={44} c={c} o={f1(on * k)} /><circle cx={f1(p[0])} cy={f1(p[1] + 9)} r={f1(8 * Math.min(1, k * 3))} fill={mix(c, '#ffffff', on * 0.6)} /></g> : null; })() : null)}<g>{drone(e[0], e[1] - 36 + wave(t, 6, j * 0.3) * 5, 1, (wave(t, 1, j * 0.12) ) * 8)}</g></g>; })}
      {A.map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 6}V${y - 40}`} stroke="#dfe3ff" strokeWidth={6} /><Glow x={x} y={y - 44} r={50} c="#ff4fa8" o={0.5 + 0.5 * wave(t, 4, i * 0.25)} /><circle cx={x} cy={y - 44} r={7} fill="#fff" /></g>)}
      {drone(520 + wave(t, 1) * 130, 170 + wave(t, 2) * 22, 0.6, -Math.cos(TAU * t) * -8)}{drone(1420 + wave(t, 1, 0.4) * 150, 130 + wave(t, 2, 0.3) * 20, 0.5, Math.cos(TAU * (t + 0.4)) * 8)}
    </Svg>
  );
};
