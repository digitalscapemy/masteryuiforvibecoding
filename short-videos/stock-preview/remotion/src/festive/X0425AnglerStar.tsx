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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0425AnglerStar: React.FC = () => {
  const t = useT(), j = ss(-0.4, 0.9, wave(t, 2)) * 15, sw = wave(t, 1) * 9, gl = 0.78 + 0.22 * wave(t, 3), I = '#f3e6c8';
  const X = 740 + wave(t, 1) * 12, Y = 560 + wave(t, 1, 0.25) * 16, lx = 410 + sw * 2, ly = -150 + wave(t, 2) * 14;
  const body = 'M40 -230C160 -262 300 -210 352 -96C330 -70 300 -50 262 -40C196 -18 170 30 190 84C120 190 -60 250 -210 190C-330 150 -400 60 -400 0C-390 -110 -200 -220 40 -230Z';
  return (
    <Svg bg="#0d1519">
      <defs><Rg id="bg" a={[1150, 400, 1100]} u s={[[0, '#33474a'], [0.35, '#1b2a2f'], [1, '#090e12']]} /><clipPath id="b"><path d={body} /></clipPath><Lg id="bo" a={[1, 0, 0, 0.6]} s={[[0, '#5d6a62'], [0.5, '#2c3836'], [1, '#121a1c']]} /></defs><Full f="url(#bg)" />
      {ar(56, (i) => { const y = 12 + i * 19.5, r = mulberry32(i * 3 + 1); let d = ''; for (let x = -80 + r() * 120; x < W; ) { const l = 60 + r() * 260; d += `M${f1(x)} ${f1(y)}q${f1(l / 4)} -6 ${f1(l / 2)} 0t${f1(l / 2)} 0`; x += l + 30 + r() * 190; } return <path key={i} d={d} stroke={I} strokeWidth={1.8} fill="none" opacity={0.13} transform={`translate(${f1(wave(t, 1, i * 0.07) * 18)} 0)`} />; })}
      <T x={X} y={Y}>
        <g transform={`translate(-380 10) rotate(${f1(wave(t, 3) * 9)})`}><path d="M20 -44C-60 -80 -150 -150 -210 -140C-180 -80 -190 -40 -170 0C-190 50 -180 90 -216 150C-150 150 -60 90 20 50Z" fill="url(#bo)" stroke={I} strokeWidth={4} />{ar(13, (i) => <path key={i} d={`M0 ${-30 + i * 5}L${-196 + Math.abs(i - 6) * -1} ${-122 + i * 21}`} stroke={I} strokeWidth={2} opacity={0.7} />)}</g>
        <path d="M-120 -196C-150 -280 -90 -330 -60 -322C-60 -290 -20 -300 0 -310C0 -280 30 -270 40 -226Z" fill="#2c3836" stroke={I} strokeWidth={4} />{ar(8, (i) => <path key={i} d={`M${-96 + i * 16} -206L${-88 + i * 14} ${-306 + Math.abs(i - 1) * 7}`} stroke={I} strokeWidth={2} opacity={0.7} />)}
        <g transform={`rotate(${f1(j)} 60 60)`}><path d="M190 84C160 110 100 130 60 120C90 200 190 210 280 170C320 150 350 110 340 70C300 100 240 110 190 84Z" fill="#38453f" stroke={I} strokeWidth={4.5} />{ar(9, (i) => <path key={i} d={`M${f1(182 + i * 18)} ${f1(94 + Math.sin(i / 8 * Math.PI) * 9 - i * 1.6)}l${4 + (i % 2) * 3} ${-46 - (i % 3) * 20}l12 ${44 + (i % 3) * 20}Z`} fill={I} stroke="#0d1519" strokeWidth={2} />)}{ar(12, (i) => <path key={i} d={`M${110 + i * 17} ${f1(140 + Math.sin(i / 11 * 3) * 20)}q10 16 8 ${26 - i}`} stroke={I} strokeWidth={2} fill="none" opacity={0.6} />)}</g>
        <path d={body} fill="url(#bo)" stroke={I} strokeWidth={5} />
        <g clipPath="url(#b)">{ar(30, (i) => <path key={i} d={`M${-420 + i * 27} -260C${-380 + i * 26} -120 ${-400 + i * 26} 60 ${-360 + i * 24} 260`} stroke={I} strokeWidth={f1(1 + 2.4 * Math.abs(Math.sin(i * 0.5)))} fill="none" opacity={0.28 + 0.014 * i} />)}{ar(20, (i) => <path key={i} d={`M-420 ${60 + i * 11}Q-100 ${140 + i * 13} 220 ${40 + i * 12}`} stroke="#070b0d" strokeWidth={4} fill="none" opacity={0.5} />)}{rng(4, 46, (r, i) => <circle key={i} cx={f1(-360 + r() * 560)} cy={f1(-190 + r() * 330)} r={f1(3 + r() * 9)} fill="none" stroke={I} strokeWidth={2} opacity={0.5} />)}</g>
        <path d="M352 -96C330 -70 300 -50 262 -40C196 -18 170 30 190 84" stroke={I} strokeWidth={9} fill="none" />{ar(9, (i) => { const k = i / 8, x = lerp(340, 190, k) - Math.sin(k * 3) * 26, y = lerp(-84, 66, k); return <path key={i} d={`M${f1(x - 6)} ${f1(y - 6)}L${f1(x + 26 + (i % 3) * 9)} ${f1(y + 34 + (i % 2) * 26)}L${f1(x - 14)} ${f1(y + 12)}Z`} fill={I} stroke="#0d1519" strokeWidth={2} />; })}
        <circle cx={196} cy={-126} r={42} fill={I} stroke="#0d1519" strokeWidth={6} /><circle cx={208} cy={-124} r={23} fill="#0d1519" /><circle cx={216} cy={-133} r={8} fill="#ffe49a" />{ar(10, (i) => <path key={i} d={`M${f1(196 + Math.cos(i * 0.63) * 50)} ${f1(-126 + Math.sin(i * 0.63) * 50)}L${f1(196 + Math.cos(i * 0.63) * 66)} ${f1(-126 + Math.sin(i * 0.63) * 66)}`} stroke={I} strokeWidth={2.4} />)}
        <g transform={`translate(-40 60) rotate(${f1(wave(t, 3, 0.2) * 16)})`}><path d="M20 -40C-60 -50 -130 -10 -150 50C-110 50 -100 80 -60 76C-40 90 0 70 24 30Z" fill="#38453f" stroke={I} strokeWidth={4} />{ar(7, (i) => <path key={i} d={`M8 ${-20 + i * 6}L${-130 + i * 13} ${40 + i * 6}`} stroke={I} strokeWidth={2} />)}</g>
        <path d={`M96 -234C110 -400 ${280 + sw} -420 ${lx} ${f1(ly - 62)}`} stroke={I} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M96 -234C110 -400 ${280 + sw} -420 ${lx} ${f1(ly - 62)}`} stroke="#0d1519" strokeWidth={3} strokeDasharray="4 9" fill="none" />
        <Glow x={lx} y={ly} r={430} c="#ffdf8a" o={gl * 0.8} /><path d={star(lx, ly, 78, 5, 0.45, -90 + sw)} fill="#ffe49a" stroke="#fffbe8" strokeWidth={5} strokeLinejoin="round" />{ar(10, (i) => { const a = (-90 + sw + i * 36) * Math.PI / 180; return <path key={i} d={`M${f1(lx)} ${f1(ly)}L${f1(lx + Math.cos(a) * (i % 2 ? 34 : 74))} ${f1(ly + Math.sin(a) * (i % 2 ? 34 : 74))}`} stroke="#b5822e" strokeWidth={3} />; })}{ar(20, (i) => { const a = (i * TAU) / 20 + t * TAU / 20, r0 = 112, r1 = 140 + (i % 2) * 44 * gl; return <path key={i} d={`M${f1(lx + Math.cos(a) * r0)} ${f1(ly + Math.sin(a) * r0)}L${f1(lx + Math.cos(a) * r1)} ${f1(ly + Math.sin(a) * r1)}`} stroke="#ffe49a" strokeWidth={3} strokeLinecap="round" opacity={0.8} />; })}
      </T>
      {rng(6, 60, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W + wave(t, 2, r()) * 16)} cy={f1(1100 - k * 1130)} r={f1(2 + r() * 7)} fill="none" stroke={I} strokeWidth={2} opacity={f1(0.55 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
