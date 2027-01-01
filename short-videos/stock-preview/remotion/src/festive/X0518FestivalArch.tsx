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

export const X0518FestivalArch: React.FC = () => {
  const t = useT(), on = (i: number) => 0.38 + 0.62 * clamp(0.5 + 0.9 * Math.sin(TAU * (t * 2 - i * 0.14))), X = 960;
  const curl = (s: number, c: string, o: number, k: any) => <g key={k}><path d="M0 0C40 -40 110 -40 120 10C126 50 80 70 56 46C40 30 56 6 76 16" stroke={c} strokeWidth={17} fill="none" strokeLinecap="round" opacity={f1(0.4 + 0.6 * o)} transform={`scale(${s})`} /><path d="M0 0C40 -40 110 -40 120 10C126 50 80 70 56 46C40 30 56 6 76 16" stroke="#fff6d8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={f1(o)} transform={`scale(${s})`} /></g>;
  const roof = (y: number, w: number, h: number, i: number) => { const o = on(i); return <g key={i}><Glow x={X} y={y} r={w * 0.9} ry={160} c="#ff9a3c" o={0.35 * o} /><path d={`M${X - w} ${y}C${X - w - 50} ${y - 6} ${X - w - 74} ${y - 40} ${X - w - 70} ${y - 74}C${X - w - 40} ${y - 44} ${X - w * 0.75} ${y - 40} ${X - w * 0.6} ${y - h}H${X + w * 0.6}C${X + w * 0.75} ${y - 40} ${X + w + 40} ${y - 44} ${X + w + 70} ${y - 74}C${X + w + 74} ${y - 40} ${X + w + 50} ${y - 6} ${X + w} ${y}Z`} fill={mix('#7a1a1c', '#ff6a3c', o)} stroke="#ffd76a" strokeWidth={6} strokeLinejoin="round" />{ar(Math.round(w / 21), (j) => { const u = -1 + (j + 0.5) / (w / 42); return <path key={j} d={`M${f1(X + u * w * 0.58)} ${y - h + 6}Q${f1(X + u * w * 0.72)} ${y - 30} ${f1(X + u * w * 0.97)} ${y - 4}`} stroke="#ffd76a" strokeWidth={4} fill="none" opacity={0.7} />; })}{ar(Math.round(w / 32), (j) => { const x = X - w + 16 + j * (2 * w - 32) / (Math.round(w / 32) - 1); return <circle key={j} cx={f1(x)} cy={y + 11} r={9} fill={mix('#a86a1c', '#fff3b0', on(i + j * 0.16))} />; })}</g>; };
  const pan = (x: number, y: number, w: number, h: number, i: number, k: number) => { const o = on(i), C = [['#1f5f4a', '#5cf0b0'], ['#7a1a3a', '#ff7aa8'], ['#1c3f7a', '#6ab8ff'], ['#7a4a10', '#ffd05c']][k % 4]; return <g key={x + '-' + y}><rect x={x} y={y} width={w} height={h} rx={10} fill={mix(C[0], C[1], o)} stroke="#ffd76a" strokeWidth={6} /><rect x={x + 9} y={y + 9} width={w - 18} height={h - 18} rx={6} fill="#fff" opacity={f1(0.1 + 0.16 * o)} /><g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${Math.min(w, h) / 120})`}>{ar(8, (m) => <path key={m} d="M0 0C-16 -14 -15 -40 0 -44C15 -40 16 -14 0 0Z" fill={m % 2 ? '#fff6e0' : '#ffe08a'} transform={`rotate(${m * 45})`} opacity={f1(0.5 + 0.5 * o)} />)}<circle r={9} fill="#d8302c" /></g></g>; };
  return (
    <Svg bg="#0d0a26">
      <defs><Lg id="sk" s={[[0, '#0a0822'], [0.7, '#2a1850'], [1, '#5a2458']]} /><Lg id="co" a={[0, 0, 1, 0]} s={[[0, '#7a1216'], [0.4, '#f0503c'], [1, '#6a0e14']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={120} seed={4} h={620} /><Glow x={X} y={720} r={760} c="#ff8a4a" o={0.42} />
      {ar(12, (i) => { const x = 60 + i * 164, h = 90 + (i * 53) % 80; return Math.abs(x - X) < 620 ? null : <path key={i} d={`M${x} 900v-50M${x - 56} 850C${x - 70} ${850 - h} ${x + 70} ${850 - h} ${x + 56} 850Z`} fill="#1c1238" stroke="#1c1238" strokeWidth={9} />; })}
      <path d="M0 890H1920V1080H0Z" fill="#1a0f30" /><path d="M700 890H1220L1560 1080H360Z" fill="#8a2430" /><path d="M740 890H1180L1480 1080H440Z" fill="#b8323a" />{ar(5, (i) => <path key={i} d={`M${700 - i * 62} ${902 + i * 38}H${1220 + i * 62}`} stroke="#ffb45a" strokeWidth={3} opacity={0.35} />)}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${X} 0) scale(${s} 1)`}>
        {[[330, 440], [640, 500]].map(([x, y], i) => <g key={i}><rect x={x - 32} y={y} width={64} height={900 - y} fill="url(#co)" />{ar(7, (j) => <path key={j} d={`M${x - 32} ${y + 60 + j * 58}C${x - 10} ${y + 74 + j * 58} ${x + 10} ${y + 40 + j * 58} ${x + 32} ${y + 50 + j * 58}`} stroke="#ffd76a" strokeWidth={8} fill="none" opacity={f1(0.4 + 0.6 * on(6 - j * 0.6))} />)}<path d={`M${x - 52} 900V866H${x + 52}V900Z`} fill="#c98a2c" /><path d={`M${x - 44} ${y}V${y - 26}H${x + 44}V${y}Z`} fill="#ffd05c" /></g>)}
        <g transform="translate(700 520)">{curl(1.25, '#ffb43c', on(3), 'a')}</g><g transform="translate(700 650)">{curl(0.95, '#5cf0b0', on(4), 'b')}</g><g transform="translate(700 760) rotate(20)">{curl(0.8, '#ff7aa8', on(5), 'c')}</g><g transform="translate(470 250) rotate(-20)">{curl(1.1, '#6ab8ff', on(1), 'd')}</g></g>)}
      {pan(340, 470, 260, 70, 3, 0)}{pan(1320, 470, 260, 70, 3, 0)}{pan(660, 430, 130, 80, 2.4, 1)}{pan(810, 430, 300, 80, 2, 3)}{pan(1130, 430, 130, 80, 2.4, 1)}{roof(470, 690, 74, 2.8)}<rect x={600} y={306} width={720} height={92} fill="#5a1418" stroke="#ffd76a" strokeWidth={6} />{pan(630, 318, 120, 68, 1.6, 2)}{pan(770, 318, 120, 68, 1.4, 0)}{pan(910, 318, 100, 68, 1.2, 3)}{pan(1030, 318, 120, 68, 1.4, 0)}{pan(1170, 318, 120, 68, 1.6, 2)}{roof(312, 430, 84, 1)}{pan(870, 166, 180, 62, 0.4, 1)}{roof(166, 210, 66, 0)}
      <Glow x={X} y={76} r={130} c="#fff0a8" o={0.8 * on(-0.5)} /><path d={`M${X} 40C${X + 30} 70 ${X + 24} 98 ${X} 106C${X - 24} 98 ${X - 30} 70 ${X} 40Z`} fill="#fff3b0" />
      {[-1, 1].map((s) => [470, 790].map((d, j) => { const x = X + s * d, y = j ? 540 : 560, o = on(3 + j); return j ? null : <g key={s + '' + j} transform={`rotate(${f1(wave(t, 1, s * 0.2) * 4)} ${x} ${y})`}><path d={`M${x} ${y}v34`} stroke="#ffd76a" strokeWidth={4} /><Glow x={x} y={y + 90} r={150} c="#ff7a3c" o={f1(o * 0.8)} /><ellipse cx={x} cy={y + 90} rx={60} ry={54} fill={mix('#a81f1c', '#ff7a4a', o)} /><ellipse cx={x} cy={y + 90} rx={26} ry={52} fill="#ffe08a" opacity={f1(0.5 * o)} /><path d={`M${x - 24} ${y + 32}h48v11h-48ZM${x - 24} ${y + 138}h48v11h-48Z`} fill="#ffd05c" />{[-10, 0, 10].map((u) => <path key={u} d={`M${x + u} ${y + 149}v54`} stroke="#e2302c" strokeWidth={6} />)}</g>; }))}
      {rng(8, 50, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W + wave(t, 2, r()) * 20)} cy={f1(1000 - k * 980)} r={f1(1.5 + r() * 3.4)} fill="#ffd28a" opacity={f1(0.7 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
