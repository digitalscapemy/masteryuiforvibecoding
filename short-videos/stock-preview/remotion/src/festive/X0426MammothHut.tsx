import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0426MammothHut: React.FC = () => {
  const t = useT(), bob = wave(t, 8) * 5, sw = wave(t, 4) * 7;
  const leg = (x: number, ph: number, c: string, c2: string, k: string) => { const a = wave(t, 4, ph) * 13, l = Math.max(0, wave(t, 4, ph + 0.25)) * 20; return <g key={k} transform={`translate(${x} ${f1(-l)}) rotate(${f1(-a)})`}><path d="M-52 -40C-60 60 -52 150 -50 214H50C54 150 62 60 56 -40Z" fill={c} /><path d="M-54 190C-40 176 40 176 54 190L56 218H-56Z" fill={c2} />{[-34, -6, 22].map((u) => <path key={u} d={`M${u} 216a13 13 0 0 1 26 0Z`} fill="#e8d3b6" />)}{ar(6, (i) => <path key={i} d={`M${-46 + i * 18} ${20 + (i % 2) * 30}q4 30 -4 56`} stroke={c2} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; };
  const ridge = (y: number, a: number, s: number, sp: number, c: string) => { const p = ar(12, (i) => [i * 160, y - a * (0.5 + 0.5 * Math.sin(i * TAU / 12 * 2 + s)) - a * 0.6 * ((i * 7 + s * 3) % 3) / 2]); const d = poly([...p, ...p.map((q) => [q[0] + W, q[1]]), [W * 2, p[0][1]], [W * 2, 1100], [0, 1100]]); return <path d={d} fill={c} transform={`translate(${f1(-mod(t * sp) * W)} 0)`} />; };
  const fringe = (x0: number, x1: number, y: number, n: number, l: number, c: string, s: number) => <g>{rng(s, n, (r, i) => { const k = i / n, x = lerp(x0, x1, k), h = l * (0.7 + r() * 0.5), m = wave(t, 4, k * 0.5) * 9; return <path key={i} d={`M${f1(x - 17)} ${y}Q${f1(x - 10 + m * 0.4)} ${f1(y + h * 0.6)} ${f1(x + m)} ${f1(y + h)}Q${f1(x + 12 + m * 0.3)} ${f1(y + h * 0.5)} ${f1(x + 19)} ${y}Z`} fill={c} />; })}</g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#1c2c5e'], [0.45, '#5b5a9c'], [0.75, '#e08a8f'], [1, '#ffc79a']]} /><Lg id="sn" s={[[0, '#e6edfb'], [1, '#9fb4dc']]} /><Lg id="fu" s={[[0, '#a8623c'], [0.5, '#7b4230'], [1, '#4b2726']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={70} seed={3} h={380} />
      <Glow x={420} y={650} r={560} c="#ffd9a0" /><circle cx={420} cy={600} r={74} fill="#fff1cf" />
      {ridge(740, 190, 1, 1, '#8b86bd')}{ridge(800, 120, 2.4, 1, '#6f74b0')}<path d="M0 800C500 770 1200 820 1920 790V1080H0Z" fill="url(#sn)" />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(-mod(t * 2) * W + c * W)} 0)`}>{[[220, 0.8], [700, 1.05], [1290, 0.7], [1730, 0.95]].map(([x, s], i) => <T key={i} x={x} y={822 + (i % 2) * 10} s={s}><path d="M-8 0V-30H8V0Z" fill="#4b2f3c" />{[[-24, 84, 92], [-82, 64, 86], [-134, 44, 76]].map(([y, w, h], j) => <g key={j}><path d={`M0 ${y - h}L${w} ${y}Q0 ${y + 22} ${-w} ${y}Z`} fill="#31546f" /><path d={`M0 ${y - h}L${w * 0.66} ${y - h * 0.34}Q20 ${y - h * 0.3} 0 ${y - h * 0.42}Q-24 ${y - h * 0.3} ${-w * 0.66} ${y - h * 0.34}Z`} fill="#f4f8ff" /></g>)}</T>)}</g>)}
      <Shade x={1180} y={968} w={470} h={44} />
      <g transform={`translate(1180 ${f1(740 + bob)})`}>
        {leg(-190, 0.5, '#4f2a28', '#3a1f22', 'a')}{leg(150, 0, '#4f2a28', '#3a1f22', 'b')}
        <path d={`M-318 -110C-370 -60 -372 20 ${f1(-352 + sw)} 76`} stroke="#5b3029" strokeWidth={22} strokeLinecap="round" fill="none" /><path d={`M${f1(-352 + sw)} 60l-16 50l30 -6Z`} fill="#3a1f22" />
        {fringe(-320, 250, 60, 30, 120, '#4b2726', 5)}
        <path d="M-330 60C-356 -60 -320 -190 -190 -226C-60 -256 60 -230 130 -250C180 -330 280 -350 350 -300C420 -250 430 -150 400 -70C360 40 300 90 200 90H-240C-290 90 -322 86 -330 60Z" fill="url(#fu)" />
        {fringe(-326, 280, 10, 32, 96, '#6b3a2c', 8)}{fringe(-316, 260, -60, 30, 84, '#8a4f36', 11)}
        {leg(-120, 0, '#6b3a2c', '#4b2726', 'c')}{leg(218, 0.5, '#6b3a2c', '#4b2726', 'd')}
        <path d="M170 -270C190 -350 270 -380 330 -340C400 -310 430 -230 424 -150C420 -90 400 -50 360 -40C280 -30 190 -80 170 -270Z" fill="#a8623c" /><path d="M210 -336C240 -400 330 -400 356 -330C320 -350 260 -350 210 -336Z" fill="#6b3a2c" />
        <path d={`M392 -190C450 -150 470 -60 ${f1(456 + sw)} 40C${f1(450 + sw)} 90 ${f1(480 + sw * 1.6)} 116 ${f1(516 + sw * 2)} 100C${f1(530 + sw * 2)} 128 ${f1(480 + sw * 1.6)} 150 ${f1(438 + sw)} 130C${f1(396 + sw)} 106 396 20 380 -60Z`} fill="#8a4f36" />{ar(7, (i) => <path key={i} d={`M${f1(398 + i * 4 + sw * i / 7)} ${-60 + i * 24}q28 8 ${52 - i * 2} -2`} stroke="#5b3029" strokeWidth={5} fill="none" opacity={0.7} />)}
        <path d="M350 -70C380 60 500 110 590 20C560 120 420 150 356 60C330 20 326 -30 330 -66Z" fill="#fff3dc" /><path d="M352 20C400 100 500 110 590 20C560 120 420 150 356 60Z" fill="#d9c1a0" />
        <path d={`M210 -250C150 -260 ${f1(120 - sw)} -170 ${f1(146 - sw)} -120C190 -100 240 -140 246 -210Z`} fill="#6b3a2c" /><circle cx={352} cy={-206} r={13} fill="#1f1118" /><circle cx={357} cy={-211} r={4.5} fill="#fff" />{fringe(226, 380, -310, 9, 76, '#5b3029', 14)}
        <path d="M-270 -214C-180 -246 20 -250 86 -236L76 -170C0 -186 -180 -182 -262 -150Z" fill="#c92f42" /><path d="M-264 -172C-180 -204 10 -206 78 -192" stroke="#ffd98a" strokeWidth={9} strokeDasharray="16 14" fill="none" />{ar(11, (i) => <g key={i}><circle cx={-256 + i * 33} cy={f1(-146 - Math.sin(i / 10 * 3.1) * 28 + wave(t, 8, i * 0.1) * 3)} r={9} fill="#ffd98a" /></g>)}
        <g transform={`translate(-92 -232) rotate(${f1(wave(t, 4, 0.12) * 1.8)})`}>
          <path d="M-150 0V-150H150V0Z" fill="#9c5f38" />{ar(6, (i) => <path key={i} d={`M-150 ${-12 - i * 25}H150`} stroke="#6d3d25" strokeWidth={6} />)}<path d="M-26 0V-104H44V0Z" fill="#5f2f22" /><circle cx={32} cy={-50} r={5} fill="#ffd98a" /><circle cx={9} cy={-74} r={17} fill="#3c8d5e" /><circle cx={9} cy={-74} r={8} fill="#5f2f22" />
          {[-92, 100].map((x) => <g key={x}><Glow x={x} y={-82} r={120} c="#ffcf6b" o={0.75 + 0.15 * wave(t, 5, x)} /><rect x={x - 30} y={-112} width={60} height={58} fill="#ffe9a6" /><path d={`M${x} -112v58M${x - 30} -83h60`} stroke="#5f2f22" strokeWidth={6} /></g>)}
          <path d="M84 -206V-284H122V-180Z" fill="#8a5a50" /><path d="M78 -284H128V-298H78Z" fill="#f4f8ff" /><path d="M-190 -140L0 -268L190 -140Z" fill="#7b3a30" /><path d="M-204 -134C-150 -190 -60 -246 0 -284C60 -246 150 -190 204 -134C180 -120 164 -150 140 -142C120 -130 100 -168 70 -158C40 -140 20 -190 0 -186C-30 -190 -40 -146 -70 -158C-100 -170 -120 -130 -146 -142C-166 -150 -186 -118 -204 -134Z" fill="#f6faff" />
          {ar(9, (i) => { const k = i / 8, x = lerp(-180, 180, k), y = -124 + 18 * Math.abs(Math.sin(k * Math.PI * 4)), c = ['#ff6b6b', '#ffe27a', '#7be0c9'][i % 3]; return <g key={i}><Glow x={x} y={y} r={30} c={c} o={0.5 + 0.5 * wave(t, 3, i * 0.3)} /><circle cx={f1(x)} cy={f1(y)} r={6} fill={c} /></g>; })}
          {ar(6, (i) => { const k = mod(t * 2 + i / 6); return <circle key={i} cx={f1(103 - k * 150 + wave(t, 2, i * 0.2) * 8)} cy={f1(-304 - k * 150)} r={f1(12 + k * 34)} fill="#fff" opacity={f1(0.5 * (1 - k) * Math.min(1, k * 8))} />; })}
        </g>
      </g>
      <path d="M0 980C400 950 900 1000 1400 965C1650 950 1800 975 1920 960V1080H0Z" fill="#f4f8ff" /><Snow t={t} n={130} seed={6} r={[2, 8]} k={1} />
    </Svg>
  );
};
