import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Helikopter perubatan dari sisi, menghadap kanan, pusat badan. ~560 lebar. r = fasa rotor 0..1. */
const Heli: React.FC<{r: number; c?: string; c2?: string; glass?: string; cross?: string; b?: number}> = ({r, c = '#e8582f', c2 = '#b93c1f', glass = '#1f3448', cross = '#fff', b = 0}) => { const s = Math.cos(TAU * r), q = Math.sin(TAU * r); return (
  <g>
    <path d="M-60 -34L-290 -52L-318 -112H-290L-262 -62L-40 -60Z" fill={c2} /><path d="M-300 -58L-330 -22H-306L-272 -52Z" fill={c2} />
    <path d="M-92 -40C-84 -84 -30 -96 40 -94C110 -92 168 -58 184 -8C190 26 164 48 120 50H-20C-70 48 -100 10 -92 -40Z" fill={c} /><path d="M-90 0C-30 14 100 16 184 -2C188 28 162 48 120 50H-20C-62 48 -88 24 -90 0Z" fill={c2} />
    <path d="M88 -78C132 -66 162 -36 172 -6L96 -4Q84 -4 84 -16V-66Q84 -78 88 -78Z" fill={glass} /><path d="M98 -66L128 -10H112L94 -44Z" fill="#fff" opacity={0.2} />
    <rect x={-10} y={-70} width={78} height={62} rx={10} fill={glass} opacity={0.92} /><path d="M-62 -50h16v16h16v16h-16v16h-16v-16h-16v-16h16z" fill={cross} transform="translate(12 4)" />
    <path d="M-34 -94L-20 -118H56L74 -92Z" fill={c2} /><rect x={12} y={-140} width={10} height={26} fill="#39444e" />
    <path d="M-30 50L-42 84M100 50L112 84M-86 84H140Q160 84 166 72" stroke="#39444e" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={17} cy={-142} rx={300} ry={9} fill="#9fb0bc" opacity={0.22} /><path d={`M${17 - 300 * s} ${-142 - 6 * q}L17 -146L${17 + 300 * s} ${-142 + 6 * q}L17 -137Z`} fill="#2d3740" /><path d={`M${17 - 300 * q} ${-142 + 6 * s}L17 -146L${17 + 300 * q} ${-142 - 6 * s}L17 -137Z`} fill="#2d3740" opacity={0.75} />
    <g transform={`translate(-304 -88) rotate(${r * 720})`}><path d="M-4 -42H4V42H-4ZM-42 -4H42V4H-42Z" fill="#2d3740" /></g><circle cx={-304} cy={-88} r={44} fill="#9fb0bc" opacity={0.2} />
    <circle cx={-300} cy={-116} r={6} fill="#ff5b4a" opacity={0.3 + 0.7 * b} /><circle cx={40} cy={54} r={6} fill="#fff" opacity={1 - 0.7 * b} />
  </g>); };

/** Kon angin helipad: gelang kain berjalur menggelembung dan beralun, dikira sebagai pusat garis + jejari. */
export const D039Windsock: React.FC = () => {
  const t = useT(), n = 84, x0 = 1010, y0 = 330;
  const c = N(n + 1).map((i) => { const u = i / n; return {u, x: x0 - u * 800 + 14 * u * wave(t, 2, u), y: y0 + 40 * u * u + u * (62 * wave(t, 2, -u * 0.9) + 22 * wave(t, 5, -u * 1.7)), r: 92 - 44 * u + 7 * u * wave(t, 4, -u * 2)}; });
  const nm = (i: number) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y); return [-(b.y - a.y) / l, (b.x - a.x) / l]; };
  const pt = (i: number, v: number): [number, number] => { const [a, b] = nm(i); return [c[i].x - a * c[i].r * v, c[i].y - b * c[i].r * v]; };
  const band = (i0: number, i1: number, v0: number, v1: number) => P([...N(i1 - i0 + 1).map((k) => pt(i0 + k, v0)), ...N(i1 - i0 + 1).map((k) => pt(i1 - k, v1))]);
  return (
    <Sv bg="#f6d9c0">
      <defs><G id="sky" v s="0 #5c8fb5, .45 #b7cfd6, .75 #f9dcc0, 1 #ffbf90" /><R id="sun" s="0 #fffbe9, .1 #fff0c4, .16 #ffdf9e .6, 1 #ffcf8a 0" /><G id="gr" v s="0 #8a9a5c, .3 #54703f, 1 #22381f" /><G id="pl" s="0 #8b9aa3, .35 #f7fafb, 1 #5d6d77" /></defs>
      <rect width={W} height={H} fill="url(#sky)" /><circle cx={1480} cy={760} r={520} fill="url(#sun)" />
      {[[200, 640, 1.2], [900, 560, 0.9], [1500, 170, 1.3], [2200, 260, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${2300 - mod(x / 2600 + t) * 2600} ${y}) scale(${s})`} opacity={0.55}><path d="M-220 18Q-190 -12 -130 -8Q-90 -44 -20 -30Q50 -56 110 -18Q180 -20 230 16Q100 30 -220 18Z" fill="#fff4e4" /></g>)}
      <path d="M0 840L260 740L480 800L760 710L1010 800L1280 730L1560 810L1920 730V900H0Z" fill="#7f97a0" opacity={0.7} /><path d="M0 860Q500 800 1000 850T1920 830V1080H0Z" fill="url(#gr)" />
      <ellipse cx={560} cy={960} rx={330} ry={52} fill="#d5dcd6" /><ellipse cx={560} cy={956} rx={306} ry={46} fill="#5e726b" /><path d={P([[530, 930], [590, 930], [594, 946], [690, 946], [702, 968], [600, 968], [606, 986], [514, 986], [520, 968], [418, 968], [430, 946], [526, 946]])} fill="#f2f6f1" />{N(10).map((i) => { const q = (i / 10) * TAU; return <circle key={i} cx={560 + 320 * Math.cos(q)} cy={958 + 50 * Math.sin(q)} r={8} fill={mix('#3f6a4c', '#c4ff9a', pulse(mod(t * 4), i / 10, 0.14))} />; })}
      <g transform={`translate(${1700 - 40 * wave(t, 1)} ${560 + 12 * wave(t, 2)}) scale(-.36 .36)`}><Heli r={mod(t * 24)} c="#3a4d5e" c2="#2a3a48" glass="#8fb4c8" cross="#f2f6f1" b={0.5 + 0.5 * wave(t, 10)} /></g>
      <rect x={1096} y={170} width={26} height={760} fill="url(#pl)" /><path d="M1076 930H1142L1156 966H1062Z" fill="#5d6d77" /><circle cx={1109} cy={160} r={19} fill="#e8553c" /><circle cx={1109} cy={160} r={70} fill="#ff8a6a" opacity={0.3 * pulse(mod(t * 5), 0.5, 0.2)} />
      <path d={`M1109 250L${c[0].x} ${c[0].y - 90}M1109 410L${c[0].x} ${c[0].y + 90}M1109 250V410`} stroke="#5d6d77" strokeWidth={9} />
      <ellipse cx={c[0].x + 2} cy={c[0].y} rx={26} ry={93} fill="#8c2f17" />
      {N(7).map((b) => { const i0 = b * 12, i1 = i0 + 12, or = b % 2 === 0, k = or ? ['#ff9a4a', '#f4702a', '#c94a16'] : ['#ffffff', '#f3e9e2', '#c5b5b4']; return <g key={b}><path d={band(i0, i1, 1, -1)} fill={k[1]} /><path d={band(i0, i1, 0.85, 0.3)} fill={k[0]} opacity={0.8} /><path d={band(i0, i1, -0.45, -1)} fill={k[2]} opacity={0.75} /></g>; })}
      {N(n - 8).map((i) => { const s = wave(t, 4, -i / n * 2.4) + 0.6 * wave(t, 7, -i / n * 4.1); return s > 0.25 ? <path key={i} d={band(i + 3, i + 4, 0.97, -0.97)} fill="#5a1e0c" opacity={(s - 0.25) * 0.11} /> : <path key={i} d={band(i + 3, i + 4, 0.9, -0.3)} fill="#fff" opacity={Math.max(0, -s - 0.2) * 0.13} />; })}
      {[0.62, 0, -0.62].map((v, i) => <path key={i} d={'M' + N(n + 1).map((k) => pt(k, v).map((q) => q.toFixed(1)).join(' ')).join('L')} stroke="#7a2f14" strokeOpacity={0.22} strokeWidth={3} strokeDasharray="10 7" fill="none" />)}
      <ellipse cx={c[0].x} cy={c[0].y} rx={27} ry={94} fill="none" stroke="#e9eef0" strokeWidth={9} />
      {L(26, 4, (r, i) => { const p = mod(r() + t * (1 + Math.floor(r() * 2))); return <path key={i} d={`M${1980 - p * 2100} ${120 + r() * 760}q-60 ${-10 + 20 * r()} -${80 + r() * 90} 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.4 * Math.sin(Math.PI * p)} strokeLinecap="round" />; })}
      {N(80).map((i) => { const x = i * 24.5, h = 40 + ((i * 37) % 50), s = -14 - 12 * wave(t, 3, i / 26); return <path key={i} d={`M${x - 6} 1084Q${x} ${1084 - h * 0.6} ${x + s} ${1084 - h}Q${x + 6} ${1084 - h * 0.5} ${x + 8} 1084Z`} fill={i % 2 ? '#1c3119' : '#2d4a26'} />; })}
    </Sv>
  );
};
