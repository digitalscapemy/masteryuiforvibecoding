import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0514IceLanternTower: React.FC = () => {
  const t = useT(), hue = (k: number) => { const C = ['#3fd0ff', '#6a7bff', '#d25cff', '#ff5c9a', '#ffb04a', '#5cf0a8'], u = mod(k) * 6, i = Math.floor(u); return mix(C[i % 6], C[(i + 1) % 6], ss(0, 1, u - i)); }, X = 1260;
  const blk = (x: number, y: number, w: number, h: number, k: number, key: any, d = 0.5) => { const c = hue(k - t * 2 + (900 - y) / 1500), g = 0.5 + 0.5 * wave(t, 2, x * 0.003 + y * 0.002), a = mix(c, '#ffffff', 0.5 + 0.2 * g), b = mix(c, '#0a1040', 0.24), e = mix(c, '#0a1040', 0.5); return <g key={key}><path d={poly([[x, y], [x + w * d, y], [x + w * 0.2, y + h * 0.55]])} fill={a} /><path d={poly([[x, y], [x + w * 0.2, y + h * 0.55], [x, y + h]])} fill={mix(c, '#ffffff', 0.24)} /><path d={poly([[x + w * d, y], [x + w, y + h * 0.4], [x + w * 0.2, y + h * 0.55]])} fill={mix(c, '#ffffff', 0.1)} /><path d={poly([[x + w * d, y], [x + w, y], [x + w, y + h * 0.4]])} fill={b} /><path d={poly([[x + w * 0.2, y + h * 0.55], [x + w, y + h * 0.4], [x + w, y + h], [x + w * 0.5, y + h]])} fill={e} /><path d={poly([[x + w * 0.2, y + h * 0.55], [x + w * 0.5, y + h], [x, y + h]])} fill={b} /><path d={poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])} fill="none" stroke="#f0fbff" strokeWidth={2.4} opacity={0.55} /></g>; };
  const roof = (y: number, w: number, h: number, k: number) => { const c = hue(k - t * 2 + (900 - y) / 1500); return <g key={'r' + k + y}><path d={poly([[X - w, y + 8], [X - w * 0.62, y - h * 0.5], [X - w * 0.3, y - h], [X, y - h], [X, y + 20], [X - w * 0.7, y + 16]])} fill={mix(c, '#ffffff', 0.62)} /><path d={poly([[X + w, y + 8], [X + w * 0.62, y - h * 0.5], [X + w * 0.3, y - h], [X, y - h], [X, y + 20], [X + w * 0.7, y + 16]])} fill={mix(c, '#ffffff', 0.2)} /><path d={poly([[X - w * 0.3, y - h], [X - w * 0.1, y + 18], [X - w * 0.46, y + 17]])} fill={mix(c, '#ffffff', 0.36)} /><path d={poly([[X + w * 0.3, y - h], [X + w * 0.46, y + 17], [X + w * 0.16, y + 19]])} fill={mix(c, '#0a1040', 0.24)} />{[-1, 1].map((s) => <path key={s} d={poly([[X + s * w, y + 8], [X + s * (w + 32), y - 24], [X + s * w * 0.86, y - 16]])} fill="#f0fbff" />)}{ar(7, (i) => <path key={i} d={poly([[X - w * 0.8 + i * w * 0.27 - 7, y + 14], [X - w * 0.8 + i * w * 0.27 + 7, y + 14], [X - w * 0.8 + i * w * 0.27, y + 38 + (i % 3) * 12]])} fill="#dff4ff" opacity={0.85} />)}</g>; };
  const fl = [[230, 880, 150], [186, 700, 130], [142, 544, 112], [100, 410, 94]];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#060a2a'], [0.6, '#1a1f5e'], [1, '#3f3a8c']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={150} seed={7} h={700} />
      {[[300, 1], [1700, 0.6]].map(([x, p], i) => <path key={i} d={poly([[x - 14, 900], [x + 14, 900], [x + 260 * wave(t, 1, p) + 90, -20], [x + 260 * wave(t, 1, p) - 90, -20]])} fill={hue(t * 1 + p)} opacity={0.12} />)}
      {ar(13, (i) => { const x = -60 + i * 164, h = 90 + (i * 71) % 130; return <g key={i}><path d={poly([[x, 880], [x + 70, 880 - h], [x + 96, 880]])} fill="#4a55a0" /><path d={poly([[x + 70, 880 - h], [x + 190, 880], [x + 96, 880]])} fill="#2c3478" /></g>; })}
      {[[150, 250, 110, 0.1], [420, 190, 86, 0.4], [690, 300, 96, 0.7]].map(([x, h, w, k], i) => <g key={i}>{ar(Math.floor(h / 50), (j) => blk(x - w / 2, 890 - (j + 1) * 50, w, 50, k, j))}{(() => { const y = 890 - Math.floor(h / 50) * 50, c = hue(k - t * 2); return <g><path d={poly([[x - w * 0.7, y], [x, y - 86], [x, y + 8]])} fill={mix(c, '#ffffff', 0.6)} /><path d={poly([[x + w * 0.7, y], [x, y - 86], [x, y + 8]])} fill={mix(c, '#0a1040', 0.14)} /></g>; })()}</g>)}
      <Glow x={X} y={640} r={700} c="#7fa8ff" o={0.5 + 0.08 * wave(t, 1)} />
      {fl.map(([w, y, h], f) => <g key={f}>{ar(2, (r) => ar(4, (i) => blk(X - w + (i * w) / 2, y - h + 24 + r * ((h - 24) / 2), w / 2, (h - 24) / 2, f * 0.08, r + '-' + i, 0.4 + 0.2 * ((i + r) % 2))))}<path d={`M${X - w * 0.2} ${y}V${y - h * 0.4}A${w * 0.2} ${w * 0.2} 0 0 1 ${X + w * 0.2} ${y - h * 0.4}V${y}Z`} fill="#fff6cf" opacity={0.9} /><path d={`M${X} ${y}V${y - h * 0.6}`} stroke="#8fb0ff" strokeWidth={5} />{roof(y - h + 24, w * 1.36, h * 0.42, f * 0.08 + 0.05)}</g>)}
      <path d={poly([[X - 24, 282], [X, 130], [X, 292]])} fill="#fff" /><path d={poly([[X + 24, 282], [X, 130], [X, 292]])} fill={hue(0.3 - t * 2)} /><Glow x={X} y={128} r={130} c="#dff4ff" o={0.7 + 0.25 * wave(t, 3)} /><path d={star(X, 128, 42, 4, 0.16)} fill="#fff" />
      <path d={poly([[X - 330, 900], [X + 330, 900], [X + 420, 960], [X - 420, 960]])} fill="#cfe4ff" /><path d={poly([[X - 90, 880], [X + 90, 880], [X + 180, 1080], [X - 180, 1080]])} fill="#e6f1ff" />{ar(6, (i) => <path key={i} d={`M${X - 96 - i * 17} ${900 + i * 32}H${X + 96 + i * 17}`} stroke="#9fb8e6" strokeWidth={5} />)}
      {(() => { const r = mulberry32(5), o: any[] = [], P = ar(3, (j) => ar(13, (i) => [i * 168 - 60 + (r() - 0.5) * 50, 890 + j * 100 + (r() - 0.5) * (j ? 36 : 16)])); for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) { const m = (i * 168 - X) / 900, c = mix(mix('#b9ccf2', '#e9f2ff', r()), hue(0.2 - t * 2), 0.26 * Math.exp(-m * m * 3)); o.push(<path key={j + '-' + i} d={poly([P[j][i], P[j][i + 1], P[j + 1][i]])} fill={c} opacity={Math.abs(i * 168 + 20 - X) < 130 ? 0 : 1} />, <path key={j + '-' + i + 'b'} d={poly([P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]])} fill={mix(c, '#7f93d0', 0.22)} opacity={Math.abs(i * 168 + 20 - X) < 130 ? 0 : 1} />); } return o; })()}
      <Snow t={t} n={120} seed={9} r={[2, 7]} />
    </Svg>
  );
};
