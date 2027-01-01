import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0571BarrelDrum: React.FC = () => {
  const t = useT(), X = 960, Y = 640, n = 8, hit = (o: number) => mod(t * n / 2 + o), sw = (u: number) => u < 0.12 ? lerp(0, 1, ss(0, 0.12, u)) : u < 0.7 ? 1 : 1 - ss(0.7, 1, u) ** 1.6, a1 = sw(hit(0)), a2 = sw(hit(0.5)), sk = mod(t * n), vib = Math.exp(-sk * 7) * Math.sin(sk * 60) * 5, dust = (k0: number, sd: number) => rng(sd, 34, (r, i) => { const u = mod(hit(k0)) * 1.0, a = -Math.PI * (0.12 + r() * 0.76), v = 160 + r() * 330, x = X + (r() - 0.5) * 480 + Math.cos(a) * v * u, y = Y - 168 + Math.sin(a) * v * u + 250 * u * u - (r() - 0.5) * 30; return <circle key={sd + '-' + i} cx={f1(x)} cy={f1(y)} r={f1(2 + r() * 4)} fill="#ffe2b0" opacity={f1(0.85 * (1 - ss(0.25, 0.95, u)))} />; });
  const stick = (s: number, a: number, k: string) => <g key={k} transform={`translate(${X + s * 430} ${Y - 420}) rotate(${f1(s * lerp(-34, 12, a) + s * -14)}) scale(${s} 1)`}><path d="M14 -8L-330 84C-346 92 -340 114 -322 110L20 24Z" fill="url(#st)" /><ellipse cx={-334} cy={98} rx={28} ry={23} fill="#e9c08a" /><ellipse cx={-341} cy={91} rx={12} ry={9} fill="#fff2d8" opacity={0.7} /><path d="M14 -8L-60 12L-54 40L20 24Z" fill="#c8202c" /><path d={`M18 8C60 ${f1(20 + wave(t, 4) * 10)} 70 60 ${f1(96 + wave(t, 4, 0.1) * 20)} 110M18 12C50 40 40 80 ${f1(60 + wave(t, 4, 0.2) * 20)} 130`} stroke="#e8303a" strokeWidth={13} fill="none" strokeLinecap="round" /></g>;
  return (
    <Svg bg="#1c0a10">
      <defs><Rg id="bg" a={[960, 480, 1150]} u s={[[0, '#8a2c24'], [0.5, '#431420'], [1, '#14060e']]} /><Lg id="dr" a={[0, 0, 1, 0]} s={[[0, '#4a0812'], [0.2, '#b01824'], [0.42, '#f0493c'], [0.62, '#c81e28'], [1, '#3a060e']]} /><Lg id="gd" a={[0, 0, 1, 0]} s={[[0, '#6a3c10'], [0.25, '#e0a038'], [0.45, '#fff0b0'], [0.65, '#d9942c'], [1, '#5a300c']]} /><Rg id="sk" a={[0.46, 0.4, 0.6]} s={[[0, '#fff6e0'], [0.6, '#f0d9ae'], [1, '#b88a54']]} /><Lg id="st" s={[[0, '#f0c890'], [0.5, '#c98a4c'], [1, '#7a4420']]} /><Lg id="sp" s={[[0, '#ffe2a8', 0.5], [1, '#ffe2a8', 0]]} /><Lg id="fl" s={[[0, '#6a2c20'], [1, '#200a0c']]} /></defs><Full f="url(#bg)" />
      {ar(13, (i) => <path key={i} d={`M${i * 160 - 20} 0C${i * 160 + 30 + wave(t, 1, i * 0.1) * 6} 300 ${i * 160 - 30} 600 ${i * 160 + 6} 880H${i * 160 + 90}C${i * 160 + 60} 600 ${i * 160 + 110 + wave(t, 1, i * 0.1) * 6} 300 ${i * 160 + 80} 0Z`} fill="#000" opacity={0.2} />)}<path d="M0 860H1920V1080H0Z" fill="url(#fl)" />{ar(15, (i) => <path key={i} d={`M${960 + (i - 7) * 140} 860L${960 + (i - 7) * 310} 1080`} stroke="#14060a" strokeWidth={4} opacity={0.5} />)}
      {[[260, -1], [1660, 1]].map(([x, s], i) => <path key={i} d={`M${x - 26} -20H${x + 26}L${f1(960 - s * 90 + wave(t, 1, i * 0.5) * 60)} 980H${f1(960 - s * 90 - (-s) * 0 + 420 * -s * -1 + wave(t, 1, i * 0.5) * 60)}Z`} fill="url(#sp)" opacity={0.42} />)}
      <ellipse cx={X} cy={980} rx={470} ry={46} fill="#0a0306" opacity={0.6} /><path d={`M${X - 330} 980L${X - 250} 800H${X - 200}L${X - 270} 980ZM${X + 330} 980L${X + 250} 800H${X + 200}L${X + 270} 980Z`} fill="#5a2418" /><path d={`M${X - 310} 900H${X + 310}V930H${X - 310}Z`} fill="#7a3420" />
      <path d={`M${X - 318} ${Y - 176}C${X - 430} ${Y - 60} ${X - 420} ${Y + 110} ${X - 300} ${Y + 210}C${X - 200} ${Y + 262} ${X + 200} ${Y + 262} ${X + 300} ${Y + 210}C${X + 420} ${Y + 110} ${X + 430} ${Y - 60} ${X + 318} ${Y - 176}Z`} fill="url(#dr)" />{[-0.78, -0.44, 0, 0.44, 0.78].map((u) => <path key={u} d={`M${f1(X + u * 318)} ${Y - 130}Q${f1(X + u * 430)} ${Y + 20} ${f1(X + u * 300)} ${Y + 236}`} stroke="#3a060e" strokeWidth={4} fill="none" opacity={0.5} />)}
      <path d={`M${X - 372} ${Y - 96}C${X - 200} ${Y - 26} ${X + 200} ${Y - 26} ${X + 372} ${Y - 96}L${X + 384} ${Y - 62}C${X + 200} ${Y + 12} ${X - 200} ${Y + 12} ${X - 384} ${Y - 62}Z`} fill="url(#gd)" /><path d={`M${X - 342} ${Y + 164}C${X - 200} ${Y + 232} ${X + 200} ${Y + 232} ${X + 342} ${Y + 164}L${X + 318} ${Y + 196}C${X + 200} ${Y + 262} ${X - 200} ${Y + 262} ${X - 318} ${Y + 196}Z`} fill="url(#gd)" />
      {[-0.6, 0, 0.6].map((u) => <g key={u} transform={`translate(${f1(X + u * 400)} ${f1(Y + 92 - Math.abs(u) * 34)}) scale(${f1(1 - Math.abs(u) * 0.34)} 1)`}>{ar(8, (i) => <path key={i} d="M0 0C-18 -20 -16 -44 0 -58C16 -44 18 -20 0 0Z" fill="url(#gd)" transform={`rotate(${i * 45})`} />)}<circle r={15} fill="#fff0b0" /></g>)}{[-1, 1].map((s) => <g key={s}><circle cx={X + s * 398} cy={Y + 20} r={13} fill="url(#gd)" /><circle cx={X + s * 408} cy={Y + 58} r={36} fill="none" stroke="url(#gd)" strokeWidth={11} /></g>)}
      <ellipse cx={X} cy={Y - 172} rx={326} ry={88} fill="#3a060e" /><ellipse cx={X} cy={f1(Y - 180)} rx={318} ry={82} fill="url(#sk)" />{[0.84, 0.6, 0.36].map((q, i) => <ellipse key={q} cx={X} cy={f1(Y - 180 + vib * (1 - q))} rx={f1(318 * q)} ry={f1(82 * q)} fill="none" stroke="#a8743c" strokeWidth={f1(2 + Math.abs(vib) * 0.9)} opacity={f1(0.2 + Math.abs(vib) * 0.08)} />)}{ar(30, (i) => { const a = (i / 30) * TAU; return <circle key={i} cx={f1(X + Math.cos(a) * 308)} cy={f1(Y - 180 + Math.sin(a) * 77)} r={f1(7 + Math.sin(a) * 2)} fill="url(#gd)" />; })}
      {dust(0, 3)}{dust(0.5, 9)}{stick(-1, a1, 'l')}{stick(1, a2, 'r')}{rng(21, 40, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W)} cy={f1(900 - k * 860)} r={f1(1.2 + r() * 2.4)} fill="#ffe2b0" opacity={f1(0.4 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
