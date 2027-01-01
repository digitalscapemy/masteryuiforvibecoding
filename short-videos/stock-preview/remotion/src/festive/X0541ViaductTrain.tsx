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

export const X0541ViaductTrain: React.FC = () => {
  const t = useT(), Y = 636, CW = 250, N = 8, L = N * CW + 560, x0 = -L + t * (W + L + 120), C = ['#e2402f', '#f2a03c', '#d8307a', '#e2402f'];
  const car = (x: number, i: number) => { const bob = wave(t, 20, i * 0.3) * 1.6, c = C[i % 4]; return x < -320 || x > W + 320 ? null : <g key={i} transform={`translate(${f1(x)} ${f1(Y + bob)})`}><Glow x={110} y={-76} r={210} c="#ff9a4a" o={0.5} /><path d="M-30 -24H250" stroke="#1a1438" strokeWidth={9} /><path d="M24 -140C-30 -124 -30 -36 24 -20H196C250 -36 250 -124 196 -140Z" fill={c} /><path d="M24 -140C-30 -124 -30 -36 24 -20H196C250 -36 250 -124 196 -140Z" fill="url(#cs)" />{[0.2, 0.5, 0.8].map((u) => <path key={u} d={`M${24 + u * 172} -140C${24 + (u - 0.5) * 300 + 86} -110 ${24 + (u - 0.5) * 300 + 86} -50 ${24 + u * 172} -20`} stroke="#8f1c2c" strokeWidth={3.4} fill="none" opacity={0.55} />)}{[52, 110, 168].map((w) => <g key={w}><rect x={w - 19} y={-106} width={38} height={44} rx={17} fill="#fff0b0" /><path d={`M${w} -106V-62`} stroke={mix(c, '#3a1020', 0.3)} strokeWidth={4} /></g>)}<rect x={20} y={-152} width={180} height={15} rx={5} fill="#f2c65c" /><rect x={20} y={-24} width={180} height={15} rx={5} fill="#f2c65c" />{[56, 164].map((w) => <g key={w}><circle cx={w} cy={-4} r={19} fill="#1a1438" /><circle cx={w} cy={-4} r={8} fill="#f2c65c" /><path d="M0 -14V14M-14 0H14" stroke="#f2c65c" strokeWidth={3} transform={`translate(${w} -4) rotate(${f1((x / 19) * 57.3)})`} /></g>)}{[-5, 0, 5].map((u) => <path key={u} d={`M${-4 + u} -60q-8 16 -4 34`} stroke="#f2c65c" strokeWidth={3} fill="none" />)}</g>; };
  const ex = x0 + N * CW;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0f1440'], [0.6, '#2c3a80'], [1, '#5a5aa8']]} /><Lg id="cs" s={[[0, '#ffe9a0', 0.5], [0.5, '#ffe9a0', 0], [1, '#3a0a20', 0.42]]} /></defs><Full f="url(#sk)" /><Stars t={t} n={130} seed={3} h={560} /><circle cx={1480} cy={220} r={104} fill="#f6efd8" /><circle cx={1446} cy={192} r={18} fill="#dcd0b8" /><circle cx={1510} cy={258} r={26} fill="#dcd0b8" /><Glow x={1480} y={220} r={380} c="#f6efd8" o={0.42} />
      {[[300, 190, 0], [900, 130, 0.4], [1700, 400, 0.7]].map(([x, y, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 40)} ${y})`} fill="#4a5298" opacity={0.75}><rect x={-130} y={-15} width={260} height={30} rx={15} /><rect x={-70} y={-40} width={150} height={34} rx={17} /></g>)}
      <path d="M0 560L180 400L300 480L480 330L680 500L820 430L1020 560L1200 440L1380 540L1560 420L1740 520L1920 430V1080H0Z" fill="#343c80" /><path d="M480 330L540 382L500 400L470 380L430 396ZM1560 420L1610 448L1572 466L1540 450L1510 462Z" fill="#8a94cc" /><path d="M0 720C300 600 500 680 800 640C1100 600 1500 690 1920 610V1080H0Z" fill="#242c66" />
      <path d="M0 980C400 900 800 960 1200 930C1500 910 1700 950 1920 920V1080H0Z" fill="#182050" /><path d="M700 1080C780 1010 900 980 1040 960C1100 952 1120 940 1080 930C1180 936 1200 956 1120 980C1000 1010 940 1040 920 1080Z" fill="#5a6ab8" />{ar(5, (i) => <path key={i} d={`M${800 + i * 50} ${1060 - i * 24}h${f1(60 + 24 * wave(t, 2, i * 0.2))}`} stroke="#c8d0f8" strokeWidth={4} strokeLinecap="round" opacity={f1(0.5 + 0.3 * wave(t, 2, i * 0.3))} />)}
      <g>{ar(8, (i) => { const x = i * 260 - 50; return <path key={i} d={`M${x} ${Y + 20}H${x + 260}V1080H${x + 216}V${Y + 190}A86 100 0 0 0 ${x + 44} ${Y + 190}V1080H${x}Z`} fill="#6a5a88" />; })}{ar(8, (i) => { const x = i * 260 - 50; return <g key={i}><path d={`M${x + 216} ${Y + 190}A86 100 0 0 0 ${x + 44} ${Y + 190}`} stroke="#8f7ca8" strokeWidth={13} fill="none" strokeDasharray="22 4" /><path d={`M${x - 44} ${Y + 200}H${x + 44}V${Y + 214}H${x - 44}Z`} fill="#8f7ca8" /><path d={`M${x + 20} ${Y + 214}V1080H${x + 44}V${Y + 214}Z`} fill="#4a3e70" />{ar(5, (j) => <path key={j} d={`M${x - 36 + (j % 2) * 20} ${Y + 246 + j * 42}h34`} stroke="#54477a" strokeWidth={5} />)}</g>; })}<path d={`M0 ${Y + 16}H1920V${Y + 42}H0Z`} fill="#8f7ca8" /><path d={`M0 ${Y + 38}H1920V${Y + 48}H0Z`} fill="#4a3e70" /></g>
      {ar(13, (i) => <g key={i}><path d={`M${i * 160 + 20} ${Y + 16}V${Y - 200}H${i * 160 + 54}`} stroke="#1a1438" strokeWidth={6} fill="none" opacity={0} /></g>)}
      {ar(N, (i) => car(x0 + i * CW, i))}
      {ex > -400 && ex < W + 400 && <g transform={`translate(${f1(ex)} ${f1(Y + wave(t, 20) * 1.6)})`}><path d="M330 -70L1100 -130V40L330 -40Z" fill="url(#bm)" opacity={0.35} /><Lg id="bm" a={[0, 0, 1, 0]} s={[[0, '#fff0b0'], [1, '#fff0b0', 0]]} /><path d="M-20 -20V-150H90V-110H230C300 -110 332 -80 332 -20Z" fill="#a82438" /><path d="M-32 -164H102V-146H-32Z" fill="#f2c65c" /><path d="M6 -132H64V-88H6Z" fill="#fff0b0" /><path d="M180 -110V-160H168V-176H226V-160H214V-110Z" fill="#1a1438" /><path d="M120 -110C120 -136 156 -136 156 -110Z" fill="#f2c65c" /><path d="M-20 -32H340V-14H-20Z" fill="#f2c65c" /><circle cx={326} cy={-68} r={17} fill="#fff6d0" /><path d="M322 -20L366 8H300V-20Z" fill="#1a1438" />{[[30, 30], [120, 24], [190, 24], [260, 24]].map(([w, r]) => <g key={w}><circle cx={w} cy={14 - r} r={r} fill="#1a1438" stroke="#f2c65c" strokeWidth={5} /><path d={`M0 ${-r}V${r}M${-r} 0H${r}`} stroke="#f2c65c" strokeWidth={4} transform={`translate(${w} ${14 - r}) rotate(${f1((ex / r) * 57.3)})`} /></g>)}{ar(9, (i) => { const k = mod(i / 9 + t * 6); return <circle key={i} cx={f1(197 - k * 520)} cy={f1(-186 - k * 90 + Math.sin(i * 2) * 12 * k)} r={f1(13 + k * 42)} fill="#c8c0e0" opacity={f1(0.62 * (1 - k))} />; })}</g>}
    </Svg>
  );
};
