import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0410FennecDune: React.FC = () => {
  const t = useT(), up = wave(t, 1) * 9, bl = Math.max(pulse(t, 0.22, 0.012), pulse(t, 0.63, 0.012), pulse(t, 0.67, 0.012)), e1 = pulse(t, 0.4, 0.03) * 13 + wave(t, 2) * 2, e2 = pulse(t, 0.8, 0.03) * -13 + wave(t, 2, 0.2) * 2;
  const ear = (f: number, r: number) => <g transform={`translate(${f * 72} -96) rotate(${f1(f * 20 + r)})`}><path d="M-62 30C-84 -80 -50 -220 4 -290C60 -210 84 -80 58 34Z" fill="url(#fu)" /><path d="M-34 24C-50 -70 -28 -176 4 -236C38 -170 52 -70 34 26Z" fill="#f2a79a" /><path d="M-34 24C-42 -20 -40 -80 -26 -130C-22 -70 -8 -20 2 26Z" fill="#fff0dc" opacity={0.85} /></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0b1440'], [0.55, '#27347e'], [1, '#8d6bb0']]} /><Lg id="d1" s={[[0, '#7c6aa8'], [1, '#3c3a7c']]} /><Lg id="d2" s={[[0, '#d9a179'], [0.4, '#a8708a'], [1, '#4a3a70']]} /><Lg id="d3" s={[[0, '#f0bd88'], [0.35, '#c98a78'], [1, '#54406f']]} /><Rg id="fu" a={[0.45, 0.3, 0.8]} s={[[0, '#ffe3b5'], [0.6, '#f0bb7c'], [1, '#c07d55']]} /></defs>
      <Full f="url(#sk)" /><Stars t={t} n={130} seed={2} h={640} />
      <Glow x={1420} y={220} r={360} c="#fff0b8" o={0.8 + 0.2 * wave(t, 2)} /><path d={star(1420, 220, 66 + 7 * wave(t, 2), 4, 0.16)} fill="#fffbe6" /><path d={star(1420, 220, 36, 4, 0.22, -45)} fill="#ffeeb0" />
      {[0.15, 0.6].map((s) => { const k = clamp(mod(t - s) / 0.12); return k < 1 ? <path key={s} d={`M${f1(300 + s * 500 + k * 420)} ${f1(90 + k * 170)}l-120 -48`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={f1(Math.sin(Math.PI * k))} /> : null; })}
      <path d="M0 640C300 520 520 560 760 640C1060 520 1380 500 1920 640L1920 1080L0 1080Z" fill="url(#d1)" /><path d="M0 760C420 620 700 720 980 780C1300 640 1660 660 1920 740L1920 1080L0 1080Z" fill="url(#d2)" />
      <path d="M980 780C1300 640 1660 660 1920 740L1920 800C1640 740 1320 760 980 780Z" fill="#f6c795" opacity={0.45} />
      <path d="M140 1080C180 800 380 700 620 712C880 720 1060 860 1100 1080Z" fill="url(#d3)" /><path d="M330 1000C330 830 460 772 620 772C790 772 916 840 916 1000C916 1060 330 1060 330 1000Z" fill="#241a44" />
      <g transform={`translate(620 ${f1(760 - up)}) rotate(${f1(6 + wave(t, 1, 0.15) * 2.4)})`}>
        <path d="M-130 260C-150 130 -110 60 0 50C110 60 160 130 140 260Z" fill="url(#fu)" /><path d="M-50 260C-70 150 -40 90 6 84C60 90 80 150 62 260Z" fill="#fff3e2" />
        {ear(-1, e1)}{ear(1, e2)}
        <path d="M-150 -26C-158 -110 -90 -150 0 -150C92 -150 160 -110 152 -26C146 24 92 50 48 82C22 102 -20 102 -46 82C-92 50 -142 24 -150 -26Z" fill="url(#fu)" /><path d="M-150 -14C-120 0 -80 -8 -46 22C-24 44 26 44 48 22C82 -8 122 0 152 -14C146 30 92 52 48 82C22 102 -20 102 -46 82C-92 52 -142 30 -150 -14Z" fill="#fff6e8" />
        {[-70, 72].map((x) => <g key={x}><ellipse cx={x} cy={-22} rx={27} ry={f1(Math.max(2.5, 32 * (1 - bl)))} fill="#231634" />{bl < 0.5 && <g><circle cx={x + 10} cy={-34} r={9} fill="#fff" /><circle cx={x - 8} cy={-10} r={4.5} fill="#ffe7a8" /></g>}</g>)}
        <path d="M-17 40C-8 32 12 32 20 40C18 56 6 62 2 62C-4 62 -14 56 -17 40Z" fill="#2c1a30" /><path d="M2 62V72M2 72C-8 82 -22 80 -28 72M2 72C12 82 26 80 32 72" stroke="#2c1a30" strokeWidth={4} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={s + '' + i} d={`M${s * 52} ${48 + i * 9}Q${s * 110} ${34 + i * 15} ${s * 168} ${36 + i * 22}`} stroke="#fff" strokeWidth={2.4} opacity={0.65} fill="none" />))}
        <path d="M-132 92C-70 140 80 140 138 92C156 110 156 140 142 156C74 194 -70 194 -138 156C-154 136 -150 108 -132 92Z" fill="#d6283d" /><path d="M-138 130C-70 170 80 168 146 128L142 156C74 194 -70 194 -138 156Z" fill="#9f1733" /><g transform={`rotate(${f1(wave(t, 2, 0.1) * 6)} 80 150)`}><path d="M52 150L118 138L146 290L74 300Z" fill="#e8394c" /><path d="M66 236L138 224M70 262L142 250" stroke="#fff1dc" strokeWidth={10} /></g>
      </g>
      <path d="M140 1080C180 960 260 930 360 962C470 1000 560 966 660 980C780 1000 840 960 930 944C1030 930 1090 1000 1100 1080Z" fill="url(#d3)" /><path d="M330 966C470 1004 560 968 660 982C780 1002 840 962 930 946" stroke="#ffd9a6" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
      {[[470, 972], [770, 972]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y - up * 0.3} rx={50} ry={32} fill="url(#fu)" /><path d={`M${x - 16} ${y + 16}v-14M${x + 12} ${y + 16}v-14`} stroke="#a7694a" strokeWidth={4} strokeLinecap="round" /></g>)}
      <path d="M1180 1080C1400 930 1700 900 1920 950L1920 1080Z" fill="#3a2e62" />
      {rng(9, 26, (r, i) => { const p = r(), k = mod(t + p); return <circle key={i} cx={f1(r() * W + k * 260)} cy={f1(760 + r() * 280 - Math.sin(k * 6) * 10)} r={f1(1.5 + r() * 2.4)} fill="#ffe0b0" opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
