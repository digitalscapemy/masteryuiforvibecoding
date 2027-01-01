import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0509LanternAlley: React.FC = () => {
  const t = useT(), F = 900, CX = 960, CY = 500, N = 9, D = 1000, pr = (x: number, y: number, z: number) => { const s = F / z; return [CX + x * s, CY + y * s, s]; };
  const Z = ar(N + 2, (i) => ({z: 260 + (i - 1 - mod(t * 2)) * (D / 2), o: mod(i + Math.floor(t * 2 + 1e-9), 2)})).filter((v) => v.z > 212 - D / 2).sort((a, b) => b.z - a.z);
  const fog = (z: number) => clamp(1 - (z - 300) / 4300), q = (p: number[][]) => poly(p.map((v) => pr(v[0], v[1], v[2])));
  return (
    <Svg bg="#14122e">
      <defs><Lg id="sk" s={[[0, '#0c1030'], [1, '#3a3470']]} /><Rg id="ln" a={[0.42, 0.4, 0.62]} s={[[0, '#ffe9a0'], [0.4, '#ff7a3c'], [0.85, '#d2241f'], [1, '#8f1016']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={70} seed={5} h={380} /><Glow x={CX} y={CY + 20} r={520} c="#ffb56a" o={0.75} />
      <path d={`M0 ${H}L${CX} ${CY}L${W} ${H}Z`} fill="#3a2f58" />
      {Z.map(({z, o}) => { const z1 = z + D / 2, f = fog(z), c = (a: string) => mix('#8a5a6a', a, f), zz = Math.max(z, 205); return <g key={f1(z)}>
        <path d={q([[-430, 300, zz], [430, 300, zz], [430, 300, z1], [-430, 300, z1]])} fill={c(o ? '#4a3f6a' : '#54487a')} />{ar(6, (k) => { const za = zz + ((z1 - zz) * k) / 6, zb = za + (z1 - zz) / 6.6; return ar(5, (m) => <path key={k + '-' + m} d={q([[-410 + m * 165 + (k % 2) * 40, 300, za], [-262 + m * 165 + (k % 2) * 40 - (m === 4 ? 30 : 0), 300, za], [-262 + m * 165 + (k % 2) * 40 - (m === 4 ? 30 : 0), 300, zb], [-410 + m * 165 + (k % 2) * 40, 300, zb]])} fill={c(['#6a5c8e', '#74669a', '#5f5284'][(k + m + o) % 3])} />); })}
        {[-1, 1].map((s) => { const hi = o === (s > 0 ? 1 : 0) ? -470 : -390, x = s * 430; return <g key={s}><path d={q([[x, 300, zz], [x, hi, zz], [x, hi, z1], [x, 300, z1]])} fill={c(s < 0 ? '#5a4668' : '#4a3a5c')} />{ar(7, (k) => <path key={k} d={(() => { const a = pr(x, 300 - k * 104, zz), b = pr(x, 300 - k * 104, z1); return `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; })()} stroke="#1c1430" strokeWidth={f1(Math.min(6, a1(zz) * 3))} opacity={0.3} />)}
          {(() => { const za = lerp(zz, z1, 0.28), zb = lerp(zz, z1, 0.74); return <g><path d={q([[x, 300, za], [x, -90, za], [x, -90, zb], [x, 300, zb]])} fill={c(o ? '#7a2420' : '#2f2444')} /><path d={q([[x - s * 2, 60, lerp(za, zb, 0.12)], [x - s * 2, -60, lerp(za, zb, 0.12)], [x - s * 2, -60, lerp(za, zb, 0.88)], [x - s * 2, 60, lerp(za, zb, 0.88)]])} fill={c('#ffc46a')} />{[0.3, 0.5, 0.7].map((u) => { const e = pr(x - s * 3, 60, lerp(za, zb, u)), g = pr(x - s * 3, -60, lerp(za, zb, u)); return <path key={u} d={`M${f1(e[0])} ${f1(e[1])}L${f1(g[0])} ${f1(g[1])}`} stroke="#3a1420" strokeWidth={f1(Math.min(12, e[2] * 9))} />; })}</g>; })()}
          <path d={q([[x + s * 20, hi - 90, zz], [x - s * 110, hi + 16, zz], [x - s * 110, hi + 16, z1], [x + s * 20, hi - 90, z1]])} fill={c('#2a2448')} /><path d={q([[x - s * 110, hi + 16, zz], [x - s * 110, hi + 40, zz], [x - s * 110, hi + 40, z1], [x - s * 110, hi + 16, z1]])} fill={c('#8a2c24')} /></g>; })}
        {z > 215 && [-1, 1].map((s) => { const a = pr(s * 330, 300, z), b = pr(s * 330, -60, z), L = pr(s * 268, 10, z), k = L[2], g = (0.8 + 0.15 * wave(t, 4, s * 0.2 + o * 0.3)) * f, sw = wave(t, 2, s * 0.2 + o * 0.4) * 5; return <g key={s} opacity={f1(clamp((z - 215) / 110))}><path d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke={c('#5a1c18')} strokeWidth={f1(20 * k)} strokeLinecap="round" /><path d={`M${f1(b[0])} ${f1(b[1] + 6 * k)}Q${f1(b[0] - s * 20 * k)} ${f1(b[1] - 40 * k)} ${f1(L[0])} ${f1(L[1] - 70 * k)}`} stroke={c('#5a1c18')} strokeWidth={f1(11 * k)} fill="none" strokeLinecap="round" /><Glow x={L[0]} y={L[1]} r={230 * k} c="#ff8a3c" o={f1(g * 0.8)} /><g transform={`rotate(${f1(sw)} ${f1(L[0])} ${f1(L[1] - 70 * k)})`}><ellipse cx={f1(L[0])} cy={f1(L[1])} rx={f1(56 * k)} ry={f1(48 * k)} fill="url(#ln)" />{[-0.5, 0, 0.5].map((u) => <path key={u} d={`M${f1(L[0] + u * 40 * k)} ${f1(L[1] - 45 * k)}Q${f1(L[0] + u * 100 * k)} ${f1(L[1])} ${f1(L[0] + u * 40 * k)} ${f1(L[1] + 45 * k)}`} stroke="#8f1016" strokeWidth={f1(2.4 * k)} fill="none" opacity={0.55} />)}<path d={`M${f1(L[0] - 24 * k)} ${f1(L[1] - 50 * k)}h${f1(48 * k)}v${f1(-11 * k)}h${f1(-48 * k)}ZM${f1(L[0] - 24 * k)} ${f1(L[1] + 46 * k)}h${f1(48 * k)}v${f1(11 * k)}h${f1(-48 * k)}Z`} fill="#e9b94a" />{[-8, 0, 8].map((u) => <path key={u} d={`M${f1(L[0] + u * k)} ${f1(L[1] + 57 * k)}v${f1(52 * k)}`} stroke="#d2241f" strokeWidth={f1(5 * k)} />)}</g></g>; })}</g>; })}
      <rect width={W} height={H} fill="url(#vg)" /><Rg id="vg" s={[[0, '#000', 0], [0.6, '#000', 0], [1, '#06041a', 0.6]]} />
    </Svg>
  );
};
const a1 = (z: number) => 900 / Math.max(220, z);
