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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0528PersimmonLamps: React.FC = () => {
  const t = useT(), P = [[820, 690, 1, 0], [1110, 660, 1.3, 1], [1420, 690, 1.06, 2], [1690, 672, 1.2, 3]];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#16234e'], [0.6, '#3a4f8a'], [1, '#8fa4cc']]} /><Rg id="pe" a={[0.4, 0.34, 0.72]} s={[[0, '#fff0a8'], [0.3, '#ffb43c'], [0.7, '#f4742a'], [1, '#b83c16']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={70} seed={4} h={420} /><circle cx={330} cy={220} r={86} fill="#f6f2e0" /><Glow x={330} y={220} r={300} c="#f6f2e0" o={0.5} />
      <path d="M0 620C300 520 620 560 900 600C1200 520 1600 560 1920 540V800H0Z" fill="#4f649c" />{[[1560, 1], [180, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x} 800) scale(${s})`} stroke="#22305c" fill="none" strokeLinecap="round"><path d={`M0 0C-10 -160 20 -300 -10 -520`} strokeWidth={30} /><path d="M6 -260C60 -340 130 -380 210 -400M-4 -340C-70 -420 -130 -440 -200 -470M0 -430C50 -500 90 -530 120 -590" strokeWidth={13} /><path d="M130 -378C150 -420 190 -450 200 -480M-120 -436C-130 -480 -160 -510 -190 -530M60 -506C90 -520 130 -520 160 -530" strokeWidth={6} /><path d="M6 -268C60 -350 130 -390 210 -410M-4 -348C-70 -430 -130 -450 -200 -480" stroke="#f2f6ff" strokeWidth={6} /></g>)}
      <path d="M0 770H1920V1080H0Z" fill="#6a5a68" />{ar(5, (j) => ar(13, (i) => { const r = mulberry32(j * 17 + i)(); return <rect key={j + '-' + i} x={i * 160 - (j % 2) * 80 + 4} y={800 + j * 60} width={152} height={52} rx={5} fill={mix('#8a7480', '#5c4c5c', r)} />; }))}
      {P.map(([x, , s, i]) => <ellipse key={i} cx={x} cy={840} rx={250 * s} ry={110} fill="#ff9a3c" opacity={f1(0.2 + 0.05 * wave(t, 3, i * 0.25))} />)}
      <path d="M-20 800C-20 750 60 736 140 742C300 730 420 752 560 744C760 732 900 754 1080 744C1300 734 1500 752 1680 742C1800 736 1940 742 1940 790C1930 824 1860 806 1800 822C1740 838 1700 806 1620 816C1540 830 1500 806 1420 812C1320 822 1280 848 1220 818C1140 804 1060 826 980 812C880 800 820 834 740 814C660 800 560 820 480 810C400 804 360 838 290 814C200 800 100 826 -20 800Z" fill="#f2f6ff" /><path d="M-20 790C200 776 500 800 800 786C1200 776 1600 800 1940 780" stroke="#c3d0ea" strokeWidth={9} fill="none" opacity={0.7} />
      {P.map(([x, y, s, i]) => { const g = 0.84 + 0.1 * wave(t, 3, i * 0.25) + 0.06 * wave(t, 7, i * 0.4), b = wave(t, 2, i * 0.25) * 0.012; return <g key={i}><Glow x={x} y={y} r={330 * s} c="#ff9a3c" o={f1(g * 0.75)} /><ellipse cx={x} cy={766} rx={118 * s} ry={15} fill="#b87a5c" opacity={0.5} /><g transform={`translate(${x} 764) scale(${f1(s * (1 + b))} ${f1(s * (1 - b))}) translate(0 -84)`}><path d="M0 -76C70 -88 134 -50 134 8C134 66 80 88 0 88C-80 88 -134 66 -134 8C-134 -50 -70 -88 0 -76Z" fill="url(#pe)" />{[-0.66, -0.3, 0.3, 0.66].map((u) => <path key={u} d={`M${u * 40} -70Q${u * 190} 10 ${u * 60} 86`} stroke="#c8501c" strokeWidth={4} fill="none" opacity={0.5} />)}<ellipse cy={16} rx={56} ry={50} fill="#fff6c8" opacity={f1(0.5 * g)} /><path d="M-76 -40C-60 -58 -40 -64 -22 -66" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M0 -70C-30 -96 -70 -92 -88 -70C-60 -66 -44 -54 -30 -44C-20 -56 -10 -60 0 -56C10 -60 20 -56 30 -44C44 -54 60 -66 88 -70C70 -92 30 -96 0 -70Z" fill="#4f8a4a" /><path d="M0 -70C10 -80 50 -90 88 -70C60 -66 44 -54 30 -44C20 -56 10 -60 0 -56Z" fill="#33663a" /><path d="M-7 -70C-9 -92 -4 -108 8 -118L18 -112C10 -102 8 -90 9 -70Z" fill="#6b4426" /><path d="M-60 -92C-40 -108 30 -110 50 -94C30 -84 20 -92 0 -88C-20 -86 -40 -80 -60 -92Z" fill="#f2f6ff" /></g></g>; })}
      <path d="M-20 1080V1040C300 1010 700 1050 1100 1024C1500 1004 1700 1040 1940 1020V1080Z" fill="#f2f6ff" /><Snow t={t} n={130} seed={6} r={[2, 8]} />
    </Svg>
  );
};
