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

/** Kokpit ambulans waktu hujan: pengelap menyapu titisan, peta GPS bergerak, jarum meter hidup. */
const DR = L(190, 8, (r) => ({x: r() * 1920, y: 40 + r() * 600, s: 3 + r() * 8, k: 1 + Math.floor(r() * 3), p: r(), q: r()}));
const BOK = L(26, 5, (r) => ({x: (r() - 0.5) * 2, y: (r() - 0.5) * 0.5, p: r(), c: Math.floor(r() * 4)}));
export const D019WiperDashboard: React.FC = () => {
  const t = useT(), cyc = mod(t * 5), ang = -78 + 118 * (0.5 - 0.5 * Math.cos(TAU * cyc)), b = 0.5 + 0.5 * wave(t, 10);
  const wiped = (x: number, y: number) => [[520, 760], [1240, 760]].some(([cx, cy]) => { const dx = x - cx, dy = y - cy, rr = Math.hypot(dx, dy), a = (Math.atan2(dx, -dy) * 180) / Math.PI; return rr > 120 && rr < 600 && a > -80 && a < 42; });
  const hit = (x: number, y: number) => { const [cx, cy] = Math.hypot(x - 520, y - 760) < Math.hypot(x - 1240, y - 760) || x < 880 ? [520, 760] : [1240, 760]; const a = (Math.atan2(x - cx, cy - y) * 180) / Math.PI, k = Math.acos(Math.max(-1, Math.min(1, 1 - (2 * (a + 78)) / 118))) / TAU; return Math.min(mod(cyc - k), mod(cyc + k)); };
  const Gau: React.FC<{x: number; r: number; v: number; c: string}> = ({x, r, v, c}) => <g transform={`translate(${x} 880)`}><circle r={r + 12} fill="#0a0e14" /><circle r={r} fill="#121a24" stroke="#33445a" strokeWidth={3} />{N(25).map((i) => <path key={i} transform={`rotate(${-130 + i * 10.83})`} d={`M0 ${-r + 8}v${i % 4 ? 11 : 20}`} stroke={i > 19 ? '#ff6a4a' : '#dbe8f5'} strokeWidth={i % 4 ? 2.5 : 5} />)}<path d={`M${-r * 0.55} ${r * 0.62}A${r * 0.83} ${r * 0.83} 0 0 1 ${r * 0.55} ${r * 0.62}`} fill="none" stroke={c} strokeWidth={7} opacity={0.6} transform="rotate(180)" /><g transform={`rotate(${v})`}><path d={`M-6 16L-2 ${-r + 24}H2L6 16Z`} fill="#ff7a4a" /></g><circle r={16} fill="#33445a" /></g>;
  return (
    <Sv bg="#0a1020">
      <defs><G id="sky" v s="0 #101b3c, .6 #2b3c69, .75 #6d6a86, 1 #1d2539" /><G id="dash" v s="0 #2a333f, .12 #171e28, 1 #090c12" /><R id="o" s="0 #ffcf80 .95, .5 #ffb050 .5, 1 #ffb050 0" /><R id="r" s="0 #ff8a78 .95, .5 #ff4a40 .5, 1 #ff4a40 0" /><R id="g" s="0 #a5ffd8 .95, .5 #45e0a0 .5, 1 #45e0a0 0" /><R id="w" s="0 #fff .9, .5 #cfe0ff .4, 1 #cfe0ff 0" /><R id="bl" s="0 #4aa8ff .7, 1 #4aa8ff 0" /><clipPath id="map"><rect x={1130} y={796} width={470} height={236} rx={16} /></clipPath></defs>
      <rect width={W} height={760} fill="url(#sky)" /><path d="M0 760L880 420H940L1920 700V760Z" fill="#151c2e" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const p = mod(i / 6 + t * 4), z = Math.pow(p, 2.4); return <path key={i} d={`M${910 - 4 - z * 300} ${424 + z * 330}L${910 + 4 - z * 260} ${424 + z * 330}L${911 - z * 230} ${424 + z * 280}L${908 - z * 250} ${424 + z * 280}Z`} fill="#e8eefc" opacity={0.75 * p} />; })}
      {BOK.map((q, i) => { const p = mod(q.p + t * 2), z = Math.pow(p, 2.2), x = 910 + q.x * (60 + z * 1500), y = 405 + q.y * (50 + z * 900), R0 = 10 + z * 90; return <circle key={i} cx={x} cy={y} r={R0} fill={`url(#${['o', 'r', 'g', 'w'][q.c]})`} opacity={Math.min(1, p * 5, (1 - p) * 5)} />; })}
      <rect width={W} height={760} fill="url(#bl)" opacity={0.28 * b} />
      {DR.map((d, i) => { const wp = wiped(d.x, d.y), age = wp ? Math.min(1, hit(d.x, d.y) * 3.4) : 1, sl = wp ? 0 : mod(d.p + t * d.k) * 90 - 45, o = wp ? age : Math.sin(Math.PI * mod(d.p + t * d.k)), s = d.s * (wp ? age : 1); return o > 0.03 ? <g key={i} transform={`translate(${d.x} ${d.y + sl})`} opacity={o}><ellipse rx={s} ry={s * 1.25} fill="#8fb0dc" opacity={0.45} /><ellipse cx={-s * 0.25} cy={s * 0.4} rx={s * 0.55} ry={s * 0.45} fill="#e8f3ff" opacity={0.7} /><circle cx={s * 0.3} cy={-s * 0.55} r={s * 0.2} fill="#fff" /></g> : null; })}
      {[520, 1240].map((x) => <g key={x} transform={`translate(${x} 768) rotate(${ang})`}><path d="M-9 0L-4 -380H4L9 0Z" fill="#10151d" /><path d="M-7 -120H9V-600H-7Z" fill="#05080c" /><path d="M9 -120V-600" stroke="#5c6f88" strokeWidth={2} /></g>)}
      <path d="M0 0H1920V60Q960 18 0 60Z" fill="#0b0f16" /><path d="M0 0H70Q30 380 0 760ZM1920 0H1850Q1890 380 1920 760Z" fill="#0b0f16" />
      <g transform="translate(1010 120)"><path d="M-10 -90h20v60h-20z" fill="#0b0f16" /><rect x={-190} y={-44} width={380} height={96} rx={30} fill="#0b0f16" /><rect x={-176} y={-32} width={352} height={72} rx={22} fill="#36507a" /><path d="M-60 40L-10 -8H20L90 40Z" fill="#1a2438" /><circle cx={-50 + 6 * wave(t, 2)} cy={6} r={9} fill="#fff1c0" /><circle cx={-20 + 6 * wave(t, 2)} cy={6} r={9} fill="#fff1c0" /></g>
      <path d="M0 780Q480 700 960 716Q1440 700 1920 780V1080H0Z" fill="url(#dash)" /><path d="M0 780Q480 700 960 716Q1440 700 1920 780" stroke="#51627a" strokeWidth={4} fill="none" />
      <path d="M260 1080V840Q280 750 560 748Q840 750 860 840V1080Z" fill="#0c1118" /><Gau x={420} r={112} v={30 + 34 * wave(t, 1) + 8 * wave(t, 3)} c="#4aa8ff" /><Gau x={700} r={112} v={-10 + 46 * wave(t, 2, 0.1)} c="#45e0a0" />
      <rect x={1116} y={782} width={498} height={264} rx={24} fill="#05080c" stroke="#33445a" strokeWidth={4} />
      <g clipPath="url(#map)"><rect x={1130} y={796} width={470} height={236} fill="#0d2230" /><g transform={`translate(1365 960) rotate(${6 * wave(t, 1)}) translate(0 ${mod(t * 4) * 120})`}>{N(7).map((i) => <path key={i} d={`M-400 ${-i * 120 + 240}H400`} stroke="#1f4a5c" strokeWidth={14} />)}{[-240, -110, 130, 260].map((x) => <path key={x} d={`M${x} -700V500`} stroke="#1f4a5c" strokeWidth={14} />)}</g><path d="M1365 1040V930Q1365 890 1395 880L1470 850Q1490 840 1490 780" stroke="#3ff0a8" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.9} /><path d="M1365 1040V930Q1365 890 1395 880L1470 850Q1490 840 1490 780" stroke="#eafff5" strokeWidth={5} fill="none" strokeDasharray="14 26" strokeDashoffset={-t * 40 * 20} /><circle cx={1365} cy={970} r={32} fill="#3ff0a8" opacity={0.25 + 0.15 * wave(t, 5)} /><path d="M1365 944L1384 988L1365 978L1346 988Z" fill="#fff" /></g>
      {N(5).map((i) => <g key={i} transform={`translate(${1690 + (i % 2) * 84} ${822 + Math.floor(i / 2) * 78})`}><rect x={-32} y={-26} width={64} height={52} rx={10} fill="#1d2733" stroke="#3a4c62" strokeWidth={2.5} /><circle r={9} fill={['#4aa8ff', '#ff6a4a', '#45e0a0', '#ffc24a', '#4aa8ff'][i]} opacity={0.3 + 0.7 * pulse(mod(t * (i % 2 ? 5 : 10)), i / 5, 0.22)} /></g>)}
    </Sv>
  );
};
