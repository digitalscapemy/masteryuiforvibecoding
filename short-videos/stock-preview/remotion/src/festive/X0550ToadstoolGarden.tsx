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

export const X0550ToadstoolGarden: React.FC = () => {
  const t = useT(), br = (p: number) => 0.5 + 0.5 * wave(t, 2, p), M = (x: number, y: number, s: number, a: string, b: string, p: number, k: any) => { const g = br(p), A = mix(a, b, g); return <g key={k}><Glow x={x} y={y - 210 * s} r={380 * s} c={a} o={f1(0.34 + 0.26 * g)} /><ellipse cx={x} cy={y} rx={230 * s} ry={34 * s} fill={A} opacity={0.3} /><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 0C-30 -60 -34 -130 -26 -200H26C34 -130 30 -60 44 0C20 12 -20 12 -44 0Z" fill={mix(A, '#fff6ea', 0.72)} /><path d="M-22 -4C-14 -70 -16 -130 -12 -200M0 2V-200M22 -4C14 -70 16 -130 12 -200" stroke={mix(A, '#3a2060', 0.3)} strokeWidth={3} fill="none" opacity={0.5} /><ellipse cy={-196} rx={186} ry={34} fill={mix(A, '#2a1050', 0.35)} />{ar(13, (i) => <path key={i} d={`M0 -196L${f1((i - 6) * 30)} ${f1(-196 + 32 * Math.sqrt(1 - ((i - 6) / 6.3) ** 2))}`} stroke={mix(A, '#ffffff', 0.5)} strokeWidth={3} opacity={0.6} />)}<path d="M-196 -196C-200 -330 -90 -400 0 -400C90 -400 200 -330 196 -196C120 -226 -120 -226 -196 -196Z" fill={A} /><path d="M-196 -196C-200 -330 -90 -400 0 -400C90 -400 200 -330 196 -196C120 -226 -120 -226 -196 -196Z" fill="url(#cp)" />{[-0.66, -0.34, 0, 0.34, 0.66].map((u) => <path key={u} d={`M0 -400Q${u * 250} -330 ${u * 196} ${f1(-216 + Math.abs(u) * 14)}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.45} />)}{[[-92, -290, 27, 31], [0, -340, 33, 25], [96, -282, 29, 31], [-20, -256, 22, 19], [-146, -236, 14, 18], [150, -240, 14, 18], [56, -232, 13, 11]].map(([X, Y, r, q], i) => <ellipse key={i} cx={X} cy={Y} rx={r} ry={q} fill="#fff6ea" opacity={0.9} />)}</g></g>; };
  const Lo = (x: number, y: number, s: number, a: string, b: string, p: number, k: any) => { const g = br(p), A = mix(a, b, g); return <g key={k}><Glow x={x} y={y - 50 * s} r={250 * s} c={a} o={f1(0.35 + 0.28 * g)} /><g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={8} rx={170} ry={27} fill="#2f8a7a" /><ellipse cy={3} rx={160} ry={23} fill="#4fc0a0" />{[[-78, 0.92], [78, 0.92], [-54, 1.05], [54, 1.05], [-28, 1.16], [28, 1.16], [0, 1.22], [-42, 0.8], [42, 0.8], [-16, 0.86], [16, 0.86]].map(([r, l], i) => <g key={i} transform={`rotate(${f1(r + wave(t, 2, p) * r * 0.04)}) scale(${l})`}><path d="M0 0C-50 -40 -40 -110 0 -142C40 -110 50 -40 0 0Z" fill={mix(A, '#ffffff', i < 7 ? 0.12 : 0.4)} stroke="#fff" strokeWidth={3} strokeOpacity={0.6} /><path d="M0 -10V-126" stroke="#fff" strokeWidth={2} opacity={0.4} /></g>)}<ellipse cy={-30} rx={21} ry={17} fill="#ffe27a" /></g></g>; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#1b1450'], [0.55, '#4a2f8c'], [1, '#c06ab8']]} /><Lg id="cp" a={[0, 0, 1, 1]} s={[[0, '#fff', 0.5], [0.4, '#fff', 0], [1, '#2a1050', 0.34]]} /><Lg id="pt" s={[[0, '#ffc8e0'], [1, '#8a6ad0']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={120} seed={5} h={520} /><path d="M0 640C260 560 500 600 760 610C1000 590 1400 560 1920 630V1080H0Z" fill="#3a2878" /><path d="M0 690C400 640 800 650 960 650C1200 640 1600 650 1920 690V1080H0Z" fill="#2c2068" />
      <path d="M940 652C900 740 1180 780 1060 860C960 930 660 980 560 1080H1420C1380 980 1340 900 1290 850C1230 770 1000 740 980 652Z" fill="url(#pt)" />{ar(8, (i) => { const k = mod(i / 8 - t * 1), q = k ** 1.6; return <ellipse key={i} cx={f1(lerp(962, 990, q) + Math.sin(q * 7) * 90 * q)} cy={f1(664 + q * 420)} rx={f1(8 + q * 190)} ry={f1(2 + q * 15)} fill="#fff" opacity={f1(0.26 * Math.sin(Math.PI * k))} />; })}
      {M(700, 690, 0.42, '#5ad0e8', '#8a8cff', 0.1, 1)}{M(1210, 690, 0.46, '#ff8ac0', '#ffb86a', 0.4, 2)}{M(1390, 730, 0.3, '#9ae07a', '#5ad0b0', 0.7, 3)}{M(560, 740, 0.3, '#ffb86a', '#ff7a9a', 0.55, 4)}{Lo(820, 770, 0.42, '#ff8ac0', '#c08aff', 0.3, 5)}{Lo(1400, 830, 0.55, '#8a9cff', '#5ad0e8', 0.6, 6)}
      {M(330, 900, 1.06, '#ff6a9c', '#ff9a5c', 0, 7)}{M(1620, 900, 1.16, '#8a6aff', '#e06ad8', 0.5, 8)}{M(90, 950, 0.66, '#4ac8d8', '#7ae0a0', 0.3, 9)}{M(1850, 960, 0.7, '#ffb04a', '#ff7a7a', 0.8, 10)}{Lo(560, 950, 0.86, '#ffb0d0', '#ff7ab0', 0.2, 11)}{Lo(1400, 980, 0.9, '#a0e0ff', '#a08aff', 0.45, 12)}{Lo(200, 1050, 0.9, '#c09aff', '#ff9ac8', 0.65, 13)}{Lo(1740, 1060, 0.95, '#ffc07a', '#ff8ab0', 0.95, 14)}
      {rng(6, 60, (r, i) => { const p = r(); return <circle key={i} cx={f1(r() * W + wave(t, 1, p) * 40)} cy={f1(420 + r() * 620 + wave(t, 2, p) * 24)} r={f1(2 + r() * 4)} fill={['#fff3c0', '#ffc0e0', '#b0f0ff'][i % 3]} opacity={f1(0.45 + 0.45 * wave(t, 2 + (i % 2), p * 7))} />; })}
    </Svg>
  );
};
