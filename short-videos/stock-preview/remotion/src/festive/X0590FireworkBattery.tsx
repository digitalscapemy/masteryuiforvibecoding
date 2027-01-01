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
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];

export const X0590FireworkBattery: React.FC = () => {
  const t = useT(), N = 4, CX = 620, CY = 700, S = 92, H0 = 250;
  return (
    <Svg bg="#101c4c">
      <defs><Lg id="bg" s={[[0, '#0c1440'], [1, '#243a86']]} /></defs><Full f="url(#bg)" /><Stars t={t} n={90} seed={3} h={800} />
      <g transform={`translate(${CX} ${CY})`}><path d={poly([iso(-420, -420), iso(420, -420), iso(420, 420), iso(-420, 420)])} fill="#1c2f74" />{ar(7, (i) => <path key={i} d={`M${iso(-420 + i * 140, -420).map(f1).join(' ')}L${iso(-420 + i * 140, 420).map(f1).join(' ')}M${iso(-420, -420 + i * 140).map(f1).join(' ')}L${iso(420, -420 + i * 140).map(f1).join(' ')}`} stroke="#35509c" strokeWidth={3} />)}<path d={poly([iso(-200, -200), iso(290, -200), iso(290, 250), iso(-200, 250)])} fill="#0c1440" opacity={0.5} />
        <path d={poly([iso(-195, -195, 0), iso(195, -195, 0), iso(195, 195, 0), iso(-195, 195, 0)])} fill="#8a5a1c" /><path d={poly([iso(-195, -195, 0), iso(195, -195, 0), iso(195, -195, H0), iso(-195, -195, H0)])} fill="#c98a2c" /><path d={poly([iso(-195, -195, 0), iso(-195, 195, 0), iso(-195, 195, H0), iso(-195, -195, H0)])} fill="#a86c1e" />
        {ar(N * N, (m) => { const r = Math.floor(m / N), q = m % N, x = (q - 1.5) * S, y = (r - 1.5) * S, o = (r * N + (r % 2 ? N - 1 - q : q)), u = mod(t * 1 - o / 16), lit = Math.max(0, 1 - u * 9), pre = ss(0.93, 1, u), [a, b] = iso(x, y, 0), [c, d] = iso(x, y, H0), rx = 37, ry = 21, cut = r === N - 1, glow = Math.max(lit, pre); return <g key={m}><path d={`M${f1(a - rx)} ${f1(b)}V${f1(d)}A${rx} ${ry} 0 0 0 ${f1(c + rx)} ${f1(d)}V${f1(b)}A${rx} ${ry} 0 0 1 ${f1(a - rx)} ${f1(b)}Z`} fill={q % 2 === r % 2 ? '#e8b23c' : '#3f6ad0'} /><path d={`M${f1(a + rx * 0.3)} ${f1(b + ry * 0.95)}V${f1(d + ry * 0.95)}A${rx} ${ry} 0 0 0 ${f1(c + rx)} ${f1(d)}V${f1(b)}A${rx} ${ry} 0 0 1 ${f1(a + rx * 0.3)} ${f1(b + ry * 0.95)}Z`} fill="#0c1440" opacity={0.28} />
          {cut && <g><path d={`M${f1(a - 22)} ${f1(b + 12)}V${f1(d + 30)}H${f1(c + 22)}V${f1(b + 12)}Z`} fill="#0e1846" /><path d={`M${f1(a - 22)} ${f1(b + 12)}V${f1(b - 40)}H${f1(c + 22)}V${f1(b + 12)}Z`} fill={mix('#6a7490', '#ffb43c', glow)} />{u > 0.06 && u < 1 ? <circle cx={f1(a)} cy={f1(b - 66)} r={20} fill={mix('#e8402f', '#fff0b0', pre)} opacity={f1(ss(0.4, 0.6, u))} /> : null}{lit > 0 && <path d={`M${f1(a - 16)} ${f1(b - 40)}L${f1(a)} ${f1(d)}L${f1(a + 16)} ${f1(b - 40)}Z`} fill="#fff0b0" opacity={f1(lit)} />}</g>}
          <ellipse cx={f1(c)} cy={f1(d)} rx={rx} ry={ry} fill={mix(q % 2 === r % 2 ? '#ffdf8a' : '#7a9cf0', '#fffbe0', glow * 0.6)} /><ellipse cx={f1(c)} cy={f1(d)} rx={rx * 0.74} ry={ry * 0.74} fill={mix('#1a1438', '#ffd35c', glow)} /></g>; })}
        <path d={poly([iso(195, -195, 0), iso(195, 195, 0), iso(195, 195, H0 * 0.3), iso(195, 60, H0 * 0.42), iso(195, -60, H0 * 0.9), iso(195, -195, H0)])} fill="#e8402f" opacity={0.96} /><path d={poly([iso(195, -195, H0), iso(195, -60, H0 * 0.9), iso(195, 60, H0 * 0.42), iso(195, 195, H0 * 0.3)], false)} stroke="#ffdf8a" strokeWidth={6} fill="none" /><path d={poly([iso(-195, 195, 0), iso(195, 195, 0), iso(195, 195, H0 * 0.3), iso(-195, 195, H0 * 0.2)])} fill="#b82a24" /><path d={poly([iso(195, 195, H0 * 0.3), iso(-195, 195, H0 * 0.2)], false)} stroke="#ffdf8a" strokeWidth={6} />{[-90, 20].map((y, i) => { const [a, b] = iso(195, y, 62 - i * 16); return <path key={y} d={star(a, b, 26, 8, 0.5, 0)} fill="#ffc84c" transform={`skewY(0)`} />; })}
        {ar(N * N, (m) => { const r = Math.floor(m / N), q = m % N, o = r * N + (r % 2 ? N - 1 - q : q), u = mod(t - o / 16), [c, d] = iso((q - 1.5) * S, (r - 1.5) * S, H0), col = ['#ffd35c', '#ff7a5c', '#7ad0ff', '#ffe9b0'][o % 4], tx = (q - 1.5) * 130 + (r - 1.5) * 60, ty = -300 - ((o * 37) % 5) * 26, f = clamp(u / 0.17), e = 1 - (1 - f) ** 2, px = c + tx * e, py = d + (ty - d * 0.3) * e; return <g key={m}>{u < 0.19 && <g opacity={f1(1 - ss(0.15, 0.19, u))}><path d={`M${f1(c + tx * Math.max(0, e - 0.34))} ${f1(d + (ty - d * 0.3) * Math.max(0, e - 0.34))}L${f1(px)} ${f1(py)}`} stroke={col} strokeWidth={9} strokeLinecap="round" opacity={0.55} /><circle cx={f1(px)} cy={f1(py)} r={13} fill="#fffbe0" /></g>}{u > 0.16 && u < 0.5 && ar(14, (i) => { const k = (u - 0.16) / 0.34, g = 1 - (1 - k) ** 3, a = (i / 14) * TAU + o, R0 = g * 128, R1 = Math.max(0, g - 0.22 * (1 - k)) * 128, X = c + tx, Y = d + ty - d * 0.3 + 34 * k * k; return <path key={i} d={`M${f1(X + Math.cos(a) * R1)} ${f1(Y + Math.sin(a) * R1)}L${f1(X + Math.cos(a) * R0)} ${f1(Y + Math.sin(a) * R0)}`} stroke={i % 2 ? col : '#fffbe0'} strokeWidth={f1(8 * (1 - k * 0.7))} strokeLinecap="round" opacity={f1(Math.min(1, (1 - k) * 1.7))} />; })}</g>; })}
      </g>
    </Svg>
  );
};
