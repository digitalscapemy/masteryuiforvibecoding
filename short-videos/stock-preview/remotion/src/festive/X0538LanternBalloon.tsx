import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0538LanternBalloon: React.FC = () => {
  const t = useT(), bx = 1320 + wave(t, 1) * 44, by = 420 + wave(t, 2, 0.1) * 22, r = wave(t, 1, 0.3) * 3;
  const B = (x: number, y: number, s: number, c: string, d: string, p: number, k: any) => <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(p ? wave(t, 1, p) * 3 : r)}) scale(${s})`}><path d="M-64 196L-40 300M64 196L40 300M-22 204L-16 300M22 204L16 300" stroke="#4a2c20" strokeWidth={5} /><path d="M-74 -214C-330 -150 -310 110 -74 190H74C310 110 330 -150 74 -214Z" fill={c} /><path d="M26 -214C250 -150 240 110 26 190H74C310 110 330 -150 74 -214Z" fill={d} />{[-1, -0.5, 0, 0.5, 1].map((u) => <path key={u} d={`M${u * 70} -214C${u * 262} -130 ${u * 256} 110 ${u * 70} 190`} stroke="#ffd98a" strokeWidth={7} fill="none" />)}<path d="M-84 -238H84V-208H-84ZM-84 184H84V208H-84Z" fill="#f2b84a" /><path d="M-84 -222H84M-84 196H84" stroke="#a8661c" strokeWidth={4} /><ellipse cy={-12} rx={50} ry={86} fill="#ffe9a8" opacity={f1(0.34 + 0.2 * (0.5 + 0.5 * wave(t, 3, p)))} /><path d="M-50 300H50L42 366H-42Z" fill="#b5743c" /><path d="M-54 296H54V310H-54Z" fill="#7a4420" /><path d="M-46 328H46M-44 346H44M-24 310L-20 366M0 310V366M24 310L20 366" stroke="#7a4420" strokeWidth={4} />{[-1, 1].map((s2) => <g key={s2}><path d={`M${s2 * 46} 312v20`} stroke="#4a2c20" strokeWidth={4} /><circle cx={s2 * 48} cy={342} r={13} fill="#e8402f" /></g>)}<path d={`M0 250q${f1(-10 + wave(t, 5) * 4)} -24 0 -44q10 20 0 44Z`} fill="#ffb43c" /></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#f6c46a'], [0.5, '#fbe2a8'], [1, '#fdf2d0']]} /></defs><Full f="url(#sk)" />{ar(18, (i) => <path key={i} d={poly([[1560, 360], ...[0, 1].map((k) => { const a = ((i + k * 0.5) / 18) * TAU + (t * TAU) / 18; return [1560 + Math.cos(a) * 1900, 360 + Math.sin(a) * 1900]; })])} fill="#fff6d8" opacity={0.3} />)}<circle cx={1560} cy={360} r={150} fill="#f08a4a" />
      <path d="M0 560C120 470 200 380 300 420C380 300 480 260 560 360C640 420 720 460 820 430C940 380 1020 480 1140 500C1260 440 1340 420 1440 480C1600 420 1760 460 1920 420V1080H0Z" fill="#9cc0a4" /><path d="M0 660C160 560 300 560 440 620C600 540 760 560 900 620C1100 560 1300 560 1500 620C1660 580 1800 580 1920 560V1080H0Z" fill="#6fa384" />
      {[0, 1, 2].map((i) => { const k = mod(t + i / 3); return <path key={i} transform={`translate(${f1(-700 + k * 3200)} ${596 + i * 36})`} d="M-420 20C-340 -20 -220 -10 -140 -16C-40 -40 80 -30 160 -10C260 -16 360 0 420 20C260 36 -260 36 -420 20Z" fill="#fdf2d0" opacity={f1(0.8 * Math.sin(Math.PI * k))} />; })}
      {ar(9, (j) => { const y = 690 + j * 46 + j * j * 1.6, D = ar(14, (i) => [i * 160 - 80, y + Math.sin(i * 0.8 + j * 0.55) * (26 + j * 5) + (i - 6) * 3]), c = ['#4f9a5a', '#6bb05a', '#8cc25c', '#3f8a54'][j % 4]; return <g key={j}><path d={sm(D) + 'L2100 1100L-100 1100Z'} fill={mix(c, '#245a40', j * 0.05)} /><path d={sm(D)} stroke="#f2e6a0" strokeWidth={4 + j * 0.5} fill="none" /><path d={sm(D.map((p) => [p[0], p[1] + 15 + j * 1.2]))} stroke="#d9f0e0" strokeWidth={8 + j * 1.2} fill="none" opacity={f1(0.36 + 0.16 * wave(t, 2, j * 0.14))} strokeDasharray={`${180 + j * 20} ${70 + j * 8}`} /><path d={sm(D.map((p) => [p[0], p[1] + 27 + j * 2]))} stroke="#245a40" strokeWidth={3} fill="none" opacity={0.3} /></g>; })}
      {[[330, 800, 1], [470, 846, 0.8], [1640, 880, 1.1]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-46 0V-46H46V0Z" fill="#f2dcb0" /><path d="M-66 -40C-46 -46 -30 -66 -20 -84H20C30 -66 46 -46 66 -40Z" fill="#7a3a28" /><path d="M-12 0V-28H12V0Z" fill="#7a3a28" /><path d="M30 -86q-8 -14 2 -26t0 -26" stroke="#fdf2d0" strokeWidth={6} fill="none" opacity={f1(0.5 + 0.3 * wave(t, 2, i * 0.3))} strokeLinecap="round" /></T>)}
      {ar(5, (i) => { const k = mod(t + i * 0.03), f = wave(t, 8, i * 0.2) * 9; return <path key={i} d={`M${f1(-200 + k * 2400 + (i % 2) * 20)} ${f1(190 + i * 24)}q14 ${f1(-12 - f)} 26 0q12 ${f1(-12 - f)} 26 0`} stroke="#5a3a2c" strokeWidth={5} fill="none" strokeLinecap="round" />; })}{B(900 + wave(t, 1, 0.4) * 24, 300 + wave(t, 2, 0.5) * 12, 0.34, '#f2b84a', '#d98a2c', 0.4, 'b')}{B(bx, by, 1.06, '#e2402f', '#b82a28', 0, 'a')}
      <rect x={22} y={22} width={1876} height={1036} fill="none" stroke="#fdf2d0" strokeWidth={44} /><rect x={50} y={50} width={1820} height={980} fill="none" stroke="#b82a28" strokeWidth={6} />
    </Svg>
  );
};
