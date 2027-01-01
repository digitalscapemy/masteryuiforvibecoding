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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0450MeerkatBurrow: React.FC = () => {
  const t = useT(), X = [420, 760, 1100, 1440, 1740];
  const meer = (x: number, i: number) => { const c = mod(t * 2 - [0, 0.34, 0.14, 0.5, 0.24][i]), up = ss(0, 0.07, c) * (1 - ss(0.62, 0.7, c)), y = lerp(925, 612, up) - Math.sin(clamp((c - 0.07) / 0.1) * Math.PI) * 16, look = ss(0.2, 0.26, c) - ss(0.34, 0.4, c) * 2 + ss(0.5, 0.56, c), s = [0.94, 1.1, 1, 1.12, 0.92][i]; return <g key={i} transform={`translate(${x} ${f1(y)}) scale(${s})`}>
    <path d={`M46 150C110 170 130 230 ${f1(120 + wave(t, 2, i * 0.2) * 9)} 300`} stroke="#a06a3a" strokeWidth={17} strokeLinecap="round" fill="none" />
    <path d="M-62 440C-74 200 -62 80 -40 20H42C64 80 76 200 64 440Z" fill="#d39a5a" /><path d="M-38 440C-46 210 -38 110 -20 50H22C40 110 48 210 40 440Z" fill="#f5dcae" />{[90, 130, 170].map((q) => <path key={q} d={`M58 ${q}q-20 4 -26 14M-58 ${q}q20 4 26 14`} stroke="#9a6233" strokeWidth={8} fill="none" strokeLinecap="round" />)}<path d="M-44 90C-50 130 -30 160 -12 160M46 90C52 130 32 160 14 160" stroke="#b9803f" strokeWidth={23} strokeLinecap="round" fill="none" /><path d="M-16 168v15M-8 168v15M10 168v15M18 168v15" stroke="#4a2a1c" strokeWidth={5} strokeLinecap="round" />
    <g transform={`translate(${f1(look * 11)} 0) rotate(${f1(look * 9)} 0 20)`}>{[-1, 1].map((f) => <ellipse key={f} cx={f * 62} cy={-30} rx={17} ry={22} fill="#4a2a1c" />)}<path d="M-64 -34C-64 -96 -36 -116 0 -116C36 -116 64 -96 64 -34C64 10 36 40 0 44C-36 40 -64 10 -64 -34Z" fill="#dfa868" /><path d={`M${-26 + look * 10} -14C${-22 + look * 10} -34 ${26 + look * 10} -34 ${28 + look * 10} -14C${34 + look * 14} 20 ${18 + look * 16} 38 ${look * 18} 40C${-18 + look * 16} 38 ${-32 + look * 14} 20 ${-26 + look * 10} -14Z`} fill="#f7e3ba" />{[-1, 1].map((f) => <g key={f}><ellipse cx={f * 29 + look * 10} cy={-44} rx={19} ry={17} fill="#4a2a1c" /><circle cx={f * 29 + look * 14} cy={-45} r={9.5} fill="#1a0d0a" /><circle cx={f * 29 + look * 14 + 3} cy={-49} r={4} fill="#fff" /></g>)}<path d={`M${-11 + look * 18} 4Q${look * 18} -6 ${11 + look * 18} 4Q${8 + look * 18} 17 ${look * 18} 18Q${-8 + look * 18} 17 ${-11 + look * 18} 4Z`} fill="#2a1612" /><path d={`M${-12 + look * 17} 26Q${look * 17} 34 ${12 + look * 17} 26`} stroke="#2a1612" strokeWidth={4} fill="none" strokeLinecap="round" /><Hat x={2} y={-96} s={1.02} r={-5} w={(1 - up) * -8 + wave(t, 4, i * 0.2) * 3} /></g></g>; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#e2563f'], [0.5, '#ff9a4f'], [1, '#ffe09a']]} /><Lg id="gr" s={[[0, '#c9713a'], [0.3, '#96482c'], [1, '#54222a']]} /></defs><rect width={W} height={760} fill="url(#sk)" /><circle cx={330} cy={420} r={130} fill="#fff0bd" /><circle cx={330} cy={420} r={190} fill="#fff0bd" opacity={0.25} />
      {[[200, 200, 1], [900, 130, 1.3], [1500, 230, 0.9]].map(([x, y, s], i) => <T key={i} x={x + wave(t, 1, i * 0.3) * 30} y={y} s={s}><path d="M-190 8C-130 -22 -70 -12 -30 -24C30 -38 90 -10 190 8C90 20 -90 20 -190 8Z" fill="#ffd08a" opacity={0.7} /></T>)}
      <path d="M0 600C300 540 700 590 1000 560C1400 530 1700 580 1920 560V800H0Z" fill="#d97b43" />{[[1560, 575, 1], [110, 592, 0.75]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-9 10C-4 -60 -20 -110 -60 -150L-48 -156C-20 -130 -6 -110 0 -84C6 -120 30 -150 64 -166L72 -156C34 -130 12 -80 14 10Z" fill="#6b2c2a" /><path d={`M-170 -150C-150 -196 -70 -190 -40 -206C0 -226 80 -220 100 -200C150 -200 190 -170 180 -150C120 -136 -110 -136 -170 -150Z`} fill="#8a4a33" /></T>)}
      {ar(70, (i) => { const x = i * 28, h = 34 + (i * 29) % 46, s = wave(t, 2, -x / 900) * 9; return <path key={i} d={`M${x - 5} 704Q${f1(x + s * 0.4)} ${704 - h * 0.6} ${f1(x + s + 8)} ${704 - h}Q${f1(x + 5 + s * 0.3)} ${704 - h * 0.5} ${x + 6} 704Z`} fill={['#e9a850', '#c9813a'][i % 2]} />; })}
      <path d="M0 690C400 670 800 704 1200 684C1500 672 1700 694 1920 680V1080H0Z" fill="url(#gr)" />
      {rng(5, 60, (r, i) => { const x = r() * W, y = 760 + r() * 300, s = 8 + r() * 20; return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(s * 1.3)} ry={f1(s)} fill={['#b5613a', '#7a3a2c', '#d98a55'][i % 3]} opacity={0.5} />; })}
      {X.map((x, i) => <path key={i} d={`M${x - 92} 672C${x - 84} 760 ${x - 92} 850 ${x - 130} 930H${x + 130}C${x + 92} 850 ${x + 84} 760 ${x + 92} 672Z`} fill="#3a1620" />)}<path d="M240 900C420 850 700 890 900 870C1200 850 1600 890 1880 870C1900 930 1890 1000 1840 1020C1400 1050 800 1040 300 1020C230 1000 220 940 240 900Z" fill="#3a1620" />
      {[[340, 976, '#d6303c'], [590, 990, '#2f8f6a'], [1290, 992, '#3f7fd0'], [1620, 980, '#d6303c']].map(([x, y, c]: any, i) => <T key={i} x={x} y={y}><path d="M-34 24V-26H34V24Z" fill={c} /><path d="M-7 24V-26H7V24ZM-34 -6H34V6H-34Z" fill="#ffe7b0" /><path d="M0 -26C-34 -40 -24 -62 0 -28C24 -62 34 -40 0 -26Z" fill="#ffe7b0" /></T>)}{sag([250, 884], [1870, 878], 26, 36).map((p, i) => { const c = ['#ffd03c', '#ff6a5a', '#7be0ff', '#8be36b'][i % 4], on = 0.5 + 0.5 * wave(t, 3, i * 0.25); return <g key={i}><Glow x={p[0]} y={p[1] + 12} r={60} c={c} o={f1(on * 0.8)} /><circle cx={f1(p[0])} cy={f1(p[1] + 12)} r={9} fill={mix(c, '#ffffff', on * 0.4)} /></g>; })}
      <clipPath id="mc"><path d="M0 0H1920V700H0Z M0 690H1920V1012H0Z" /></clipPath><g clipPath="url(#mc)">{X.map(meer)}</g>
      {X.map((x, i) => [-1, 1].map((f) => <g key={i + '' + f}><path d={`M${x + f * 190} 716C${x + f * 170} 664 ${x + f * 120} 644 ${x + f * 86} 664C${x + f * 66} 680 ${x + f * 72} 706 ${x + f * 84} 724C${x + f * 120} 738 ${x + f * 160} 734 ${x + f * 190} 716Z`} fill="#d98a4a" /><path d={`M${x + f * 178} 700C${x + f * 160} 664 ${x + f * 120} 650 ${x + f * 90} 666`} stroke="#f0b06a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>))}
    </Svg>
  );
};
