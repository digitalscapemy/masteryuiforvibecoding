import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0552LionStilts: React.FC = () => {
  const t = useT(), G = 384, N = 5, Hh = [0, 90, 30, 150, 60], q = t * N, i0 = Math.floor(q) % N, f = q - Math.floor(q), k = ss(0.3, 0.86, f), h0 = Hh[i0], h1 = Hh[(i0 + 1) % N], pan = Math.floor(q) + k, X = 820, yb = 690 - lerp(h0, h1, k) - Math.sin(Math.PI * clamp((f - 0.3) / 0.56)) * 170, wd = (a: number) => Math.abs(mod(f - a + 0.5) - 0.5), sq = (1 - ss(0, 0.13, wd(0.2))) * 0.14 + (1 - ss(0, 0.11, wd(0.94))) * 0.12, air = Math.sin(Math.PI * clamp((f - 0.3) / 0.56)), rot2 = (0.5 - clamp((f - 0.3) / 0.56)) * 34 * (f > 0.3 && f < 0.86 ? 1 : 0) * Math.sin(Math.PI * clamp((f - 0.3) / 0.56)) ** 0.5;
  const B = '#123a7c', Y = '#ffc62c', O = '#f27a2c', C = '#fff4da';
  return (
    <Svg bg="#8fd0f2">
      <defs><Lg id="sk" s={[[0, '#5fb4ea'], [1, '#d4effa']]} /></defs><Full f="url(#sk)" /><circle cx={1560} cy={250} r={120} fill="#fff4da" />{[[260, 190, 0], [1180, 120, 0.5], [1780, 430, 0.3]].map(([x, y, p], i) => <g key={i} fill="#fff" opacity={0.85} transform={`translate(${f1(x + wave(t, 1, p) * 30)} ${y})`}><rect x={-120} y={-20} width={240} height={40} rx={20} /><circle cx={-30} cy={-24} r={44} /><circle cx={40} cy={-16} r={32} /></g>)}
      {[-1, 0, 1, 2].map((m) => <g key={m} transform={`translate(${f1(m * 1920 - (pan / N) * 1920 * 1)} 0)`} opacity={0.9}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${i * 320} 0)`}><path d={`M0 1080V${760 - (i % 3) * 50}H320V1080Z`} fill={i % 2 ? '#3f8fd0' : '#4fa0de'} /><path d={`M-20 ${760 - (i % 3) * 50}L40 ${700 - (i % 3) * 50}H280L340 ${760 - (i % 3) * 50}Z`} fill="#2a6cb0" />{[60, 150, 240].map((x) => <rect key={x} x={x} y={800 - (i % 3) * 50} width={36} height={50} fill="#bfe4f8" />)}</g>)}</g>)}<path d="M0 960H1920V1080H0Z" fill="#1d5aa0" /><path d="M0 960H1920V976H0Z" fill={Y} />
      {ar(9, (j) => { const i = j - 3, x = X + (i - k) * G, hh = Hh[(i0 + i + N * 2) % N], y = 690 - hh; return <g key={j}><ellipse cx={f1(x)} cy={1010} rx={76} ry={13} fill={B} opacity={0.35} /><path d={`M${f1(x - 17)} ${y + 20}H${f1(x + 17)}V1008H${f1(x - 17)}Z`} fill={B} />{ar(5, (m) => <path key={m} d={`M${f1(x - 17)} ${y + 70 + m * 66}l34 -22v22l-34 22Z`} fill={Y} />)}<path d={`M${f1(x - 72)} ${y}H${f1(x + 72)}V${y + 26}H${f1(x - 72)}Z`} fill={O} /><ellipse cx={f1(x)} cy={y} rx={72} ry={11} fill="#ffae5c" /></g>; })}
      <g transform={`translate(${X} ${f1(yb)}) rotate(${f1(-rot2)}) scale(${f1(1 + sq * 0.7)} ${f1(1 - sq)})`}>
        {[[-96, 0], [-52, 1], [44, 0], [88, 1]].map(([x, d], i) => { const sp = air * (i < 2 ? -66 : 66), up = air * (i < 2 ? -12 : -44); return <g key={i}><path d={`M${x} -96L${f1(lerp(x * 0.5, x, 0) + sp)} ${f1(-20 + up)}`} stroke={d ? '#d9571c' : O} strokeWidth={38} strokeLinecap="round" /><circle cx={f1(x * 0.5 + sp)} cy={f1(-36 + up)} r={25} fill={C} /><path d={`M${f1(x * 0.5 + sp - 22)} ${f1(up)}a28 24 0 0 1 56 0Z`} fill={Y} /></g>; })}
        <path d={`M-150 -180C-210 -200 -220 -260 ${f1(-186 - air * 16)} -290`} stroke={O} strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={f1(-186 - air * 16)} cy={-298} r={31} fill={C} />
        <path d="M-166 -150A90 90 0 0 1 -76 -240H70V-80H-96A70 70 0 0 1 -166 -150Z" fill={Y} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-120 + i * 46} -170a23 23 0 0 0 46 0Z`} fill={i % 2 ? O : B} />)}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-116 + i * 42} cy={-82} r={23} fill={C} />)}{[0, 1, 2, 3].map((i) => <circle key={i} cx={-112 + i * 46} cy={-226 + (i === 0 ? 14 : 0)} r={19} fill={C} />)}
        <g transform={`translate(108 -218) rotate(${f1(-8 * air + wave(t, 5) * 4)})`}>{ar(12, (i) => <circle key={i} cx={f1(Math.cos(i * TAU / 12) * 92)} cy={f1(Math.sin(i * TAU / 12) * 92)} r={33} fill={i % 2 ? C : '#ffe08a'} />)}<path d={`M10 40H112A12 12 0 0 1 112 ${f1(66 + air * 24)}L40 ${f1(88 + air * 24)}Z`} fill={O} /><circle r={88} fill={Y} /><path d="M0 -10H100A34 34 0 0 1 100 46H0Z" fill={Y} /><path d="M6 46H122V58H6Z" fill={C} /><path d="M-10 -84L16 -140L42 -80Z" fill={O} /><path d="M-70 -50L-118 -84L-96 -14Z" fill={O} /><circle cx={34} cy={-30} r={36} fill={B} /><circle cx={34} cy={-30} r={29} fill="#fff" /><circle cx={42} cy={-28} r={15} fill={B} /><path d="M-6 -62A44 44 0 0 1 74 -62L66 -52A38 38 0 0 0 2 -52Z" fill={C} /><circle cx={120} cy={4} r={19} fill={O} /><circle cx={-34} cy={22} r={17} fill={O} /></g>
      </g>
    </Svg>
  );
};
