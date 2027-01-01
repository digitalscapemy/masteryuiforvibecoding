import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0503SkyLanternPeaks: React.FC = () => {
  const t = useT(), HZ = 800, pk = (s: number, n: number, h0: number, h1: number, w: number) => { const r = mulberry32(s); let d = `M-60 ${HZ}`; for (let i = 0; i < n; i++) { const x = -40 + (i / n) * 2040 + r() * 40, h = lerp(h0, h1, r()), W2 = w * (0.7 + r() * 0.5); d += `L${f1(x)} ${HZ}C${f1(x + W2 * 0.12)} ${f1(HZ - h * 0.6)} ${f1(x + W2 * 0.24)} ${f1(HZ - h)} ${f1(x + W2 * 0.46)} ${f1(HZ - h)}C${f1(x + W2 * 0.72)} ${f1(HZ - h * 0.98)} ${f1(x + W2 * 0.82)} ${f1(HZ - h * 0.5)} ${f1(x + W2)} ${HZ}`; } return d + `L2000 ${HZ}Z`; };
  const A = pk(3, 9, 200, 470, 300), B = pk(8, 7, 140, 380, 360), C = pk(14, 6, 60, 210, 420);
  const lan = (x: number, y: number, s: number, p: number, k: any, o = 1) => { const g = 0.85 + 0.15 * wave(t, 6, p); return <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(wave(t, 2, p) * 5)}) scale(${f1(s)})`} opacity={f1(o)}><Glow x={0} y={10} r={120} c="#ff9a3c" o={0.55 * g} /><path d="M-34 -44C-30 -62 30 -62 34 -44C42 -10 38 26 27 46H-27C-38 26 -42 -10 -34 -44Z" fill="url(#la)" /><path d="M-12 -56C-16 -20 -14 20 -9 46M12 -56C16 -20 14 20 9 46" stroke="#b8481a" strokeWidth={1.8} opacity={0.5} fill="none" /><ellipse cy={46} rx={27} ry={6} fill="#7a2c10" /><path d={`M-6 46C-8 36 -3 30 0 ${f1(22 - 5 * g)}C3 30 8 36 6 46Z`} fill="#fffbe0" /></g>; };
  const L = rng(21, 48, (r, i) => { const z = r(); return {x: 40 + r() * 1840, z, s: 0.16 + 1.1 * z ** 2.4, p: r(), k: 1, a: 20 + 50 * r()}; }).sort((a, b) => a.s - b.s), pos = (l: any) => { const q = mod(l.p + t * l.k), top = -90 * l.s - 30; return {x: l.x + wave(t, 1, l.p) * l.a * l.s, y: lerp(HZ - 10, top, q), o: Math.min(1, q * 9) * (l.z > 0.55 ? 1 : Math.min(1, (1 - q) * 5))}; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#141a4a'], [0.45, '#3f4590'], [0.75, '#c97a9a'], [1, '#ffc69a']]} /><Lg id="la" s={[[0, '#c8481c'], [0.45, '#ff8a2c'], [1, '#ffe9a0']]} /><Lg id="wa" s={[[0, '#ffc69a', 0.15], [0.3, '#2a2f6e', 0.55], [1, '#0c1036', 0.92]]} /><g id="land"><rect width={W} height={HZ} fill="url(#sk)" /><path d={A} fill="#7a78b0" /><rect y={480} width={W} height={320} fill="url(#mi)" /><path d={B} fill="#4a4c8c" /><rect y={560} width={W} height={240} fill="url(#mi)" opacity={0.7} /><path d={C} fill="#25285c" /></g><Lg id="mi" s={[[0, '#ffd9c0', 0], [1, '#ffd9c0', 0.5]]} /></defs>
      <use href="#land" /><Stars t={t} n={110} seed={6} h={380} />
      {L.filter((l) => l.s < 0.4).map((l, i) => { const p = pos(l); return lan(p.x, p.y, l.s, l.p, i, p.o); })}
      <g transform={`translate(0 ${HZ * 2}) scale(1 -1)`}><use href="#land" /></g>{L.filter((l) => l.s < 0.5).map((l, i) => { const p = pos(l); return p.y > 400 ? <ellipse key={i} cx={f1(p.x)} cy={f1(HZ * 2 - p.y)} rx={f1(26 * l.s)} ry={f1(50 * l.s)} fill="#ffb05c" opacity={f1(0.5 * p.o)} /> : null; })}<rect y={HZ} width={W} height={280} fill="url(#wa)" />
      {rng(5, 60, (r, i) => { const k = r(), y = HZ + 8 + 262 * k ** 1.3; return <path key={i} d={`M${f1(r() * W + wave(t, 1, r()) * 30)} ${f1(y)}h${f1(40 + k * 170)}`} stroke="#ffd9c0" strokeWidth={f1(1 + 2.4 * k)} opacity={f1(0.1 + 0.18 * (0.5 + 0.5 * wave(t, 2, r())))} strokeLinecap="round" />; })}
      <g transform={`translate(${f1(520 + wave(t, 1) * 26)} 860)`}><path d="M-130 0C-90 26 90 26 130 -4C90 8 -90 10 -130 0Z" fill="#0c0e30" /><path d="M-40 4V-34C-34 -52 34 -52 40 -34V4Z" fill="#14173f" /><rect x={-20} y={-28} width={40} height={22} fill="#ffd28a" /><path d="M-96 30H110" stroke="#ffd9c0" strokeWidth={3} opacity={0.35} /></g>
      {L.filter((l) => l.s >= 0.4).map((l, i) => { const p = pos(l); return lan(p.x, p.y, l.s, l.p, i, p.o); })}
    </Svg>
  );
};
