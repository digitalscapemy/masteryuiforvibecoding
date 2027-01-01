import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0520PeacockSilk: React.FC = () => {
  const t = useT(), X = 1220, Y = 790, op = 0.66 + 0.34 * ss(-0.7, 0.7, wave(t, 1)), R = (i: number, r: number, n: number) => { const a = (-90 + ((i / (n - 1)) - 0.5) * 176 * op) * Math.PI / 180; return [X + Math.cos(a) * r, Y + Math.sin(a) * r, a]; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0a0826'], [0.6, '#1c1650'], [1, '#3a1f5e']]} /><Lg id="bd" a={[0, 0, 1, 0.3]} s={[[0, '#7af0ff'], [0.45, '#2f8cf0'], [1, '#3a2fc0']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={90} seed={4} h={560} />
      {ar(9, (i) => <path key={i} d={`M${i * 230 - 60} 900C${i * 230 - 90} ${640 - (i % 3) * 60} ${i * 230 + 200} ${640 - (i % 3) * 60} ${i * 230 + 180} 900Z`} fill={['#151040', '#1c154c'][i % 2]} />)}<Glow x={X} y={620} r={820} c="#3fd0c8" o={0.4} /><path d="M0 880C500 850 1300 890 1920 865V1080H0Z" fill="#120d34" /><ellipse cx={X} cy={930} rx={560} ry={60} fill="#4fe0d0" opacity={0.2} />
      {[[23, 640, 0], [19, 520, 1], [15, 400, 2]].map(([n, r, k]) => ar(n, (i) => i).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2)).map((i) => { const p = R(i, r, n), o = 0.5 + 0.5 * wave(t, 3, -Math.abs(i - (n - 1) / 2) * 0.07 - k * 0.15), a = (p[2] * 180) / Math.PI, C = [['#1fb89a', '#7a4ff0', '#ff9a3c'], ['#2fa0e0', '#1fd0a8', '#ffd05c'], ['#7a4ff0', '#3fd8ff', '#ff6a9a']][k]; return <g key={k + '-' + i}><path d={`M${X} ${Y}Q${f1(lerp(X, p[0], 0.5) + Math.cos(p[2] + 1.57) * 20)} ${f1(lerp(Y, p[1], 0.5))} ${f1(p[0])} ${f1(p[1])}`} stroke={mix(C[0], '#0a0826', 0.3)} strokeWidth={9} fill="none" /><g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(a)})`}>{k === 0 && <Glow x={0} y={0} r={90} c="#3fd0c8" o={f1(0.3 + 0.3 * o)} />}<path d="M-120 0C-80 -46 20 -66 66 -24C84 -8 84 8 66 24C20 66 -80 46 -120 0Z" fill={mix(C[0], '#0a0826', 0.34 - 0.3 * o)} stroke="#d8fff0" strokeWidth={3} /><path d="M-40 0C-20 -40 40 -44 58 0C40 44 -20 40 -40 0Z" fill={mix(C[1], '#ffffff', 0.2 * o)} /><ellipse cx={14} rx={25} ry={21} fill={C[2]} /><ellipse cx={18} rx={13} ry={12} fill="#1c1a5c" /><circle cx={22} cy={-5} r={4.4} fill="#fff" />{[-1, 1].map((s) => <path key={s} d={`M-96 ${s * 7}L-52 ${s * 27}M-76 ${s * 5}L-34 ${s * 34}`} stroke="#d8fff0" strokeWidth={2.4} opacity={0.6} />)}</g></g>; }))}
      <path d={`M${X - 56} 880L${X - 66} 926M${X + 24} 884L${X + 28} 928`} stroke="#ffc46a" strokeWidth={12} strokeLinecap="round" /><path d={`M${X - 100} 934h66M${X - 4} 936h66`} stroke="#ffc46a" strokeWidth={9} strokeLinecap="round" />
      <g transform={`rotate(${f1(wave(t, 2) * 1.6)} ${X} 880)`}><path d={`M${X - 130} ${Y + 20}C${X - 150} ${Y - 70} ${X - 120} ${Y - 150} ${X - 100} ${Y - 220}C${X - 84} ${Y - 290} ${X - 100} ${Y - 330} ${X - 76} ${Y - 366}C${X - 46} ${Y - 400} ${X + 2} ${Y - 380} ${X} ${Y - 330}C${X - 4} ${Y - 260} ${X + 20} ${Y - 180} ${X + 80} ${Y - 120}C${X + 150} ${Y - 50} ${X + 130} ${Y + 70} ${X + 30} ${Y + 100}C${X - 50} ${Y + 120} ${X - 116} ${Y + 90} ${X - 130} ${Y + 20}Z`} fill="url(#bd)" stroke="#d8f6ff" strokeWidth={5} />{ar(5, (r) => ar(6 - (r > 3 ? 1 : 0), (i) => <path key={r + '-' + i} d={`M${X - 104 + i * 37 + (r % 2) * 18} ${Y - 74 + r * 34}q18 26 37 0`} stroke="#d8f6ff" strokeWidth={4} fill="none" opacity={f1(0.5 + 0.4 * wave(t, 3, r * 0.1 + i * 0.05))} />))}
        <path d={`M${X - 78} ${Y - 330}L${X - 138} ${Y - 318}L${X - 82} ${Y - 300}Z`} fill="#ffc46a" /><circle cx={X - 42} cy={Y - 342} r={15} fill="#fff" /><circle cx={X - 45} cy={Y - 342} r={8} fill="#14103a" />{[-30, -8, 14].map((a, i) => <g key={i} transform={`rotate(${f1(a + wave(t, 2, i * 0.1) * 6)} ${X - 34} ${Y - 378})`}><path d={`M${X - 34} ${Y - 378}V${Y - 446}`} stroke="#7af0ff" strokeWidth={5} /><circle cx={X - 34} cy={Y - 452} r={12} fill={['#ffd05c', '#ff6a9a', '#ffd05c'][i]} /></g>)}</g>
      {[[260, 940, 1, '#ff6a9a'], [480, 990, 0.8, '#ffd05c'], [110, 1010, 0.7, '#7af0ff'], [1780, 960, 1, '#ff6a9a'], [1640, 1010, 0.7, '#7af0ff']].map(([x, y, s, c]: any, i) => { const o = 0.6 + 0.4 * wave(t, 2, i * 0.23); return <g key={i}><Glow x={x} y={y - 60 * s} r={150 * s} c={c} o={f1(o * 0.6)} /><T x={x} y={y} s={s}><path d="M-5 30V-40H5V30Z" fill="#1fb87a" />{ar(7, (k) => <path key={k} d="M0 0C-24 -24 -20 -70 0 -76C20 -70 24 -24 0 0Z" fill={mix(c, '#ffffff', (k % 2) * 0.35)} transform={`translate(0 -44) rotate(${(k - 3) * 27})`} stroke="#fff" strokeWidth={2} />)}</T></g>; })}
    </Svg>
  );
};
