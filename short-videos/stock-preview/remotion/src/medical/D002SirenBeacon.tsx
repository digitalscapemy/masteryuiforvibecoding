import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);

/** Makro kubah siren: pemantul berputar, pancaran menyapu dari satu sumber. */
const RIBS = N(17);
export const D002SirenBeacon: React.FC = () => {
  const t = useT(), a = TAU * t * 5, cx = 1230, cy = 610;
  const beam = (o: number) => { const c = Math.cos(a + o), s = Math.sin(a + o); return {c, s, front: Math.max(0, s)}; };
  const A = beam(0), B = beam(Math.PI);
  const ray = (q: {c: number; s: number}, i: number) => { const wd = 46 + 210 * Math.abs(q.s), len = 1650 * q.c; return <path key={i} d={`M${cx} ${cy - 22}L${cx + len} ${cy - 40 - wd - 60}V${cy + 40 + wd - 60}L${cx} ${cy + 22}Z`} fill={q.c > 0 ? 'url(#rayR)' : 'url(#rayL)'} opacity={0.75 * Math.abs(q.c)} />; };
  return (
    <Sv bg="#050b1c">
      <defs><R id="bg" cx={0.64} cy={0.55} r={0.75} s="0 #17459c, .35 #0c2259, 1 #040918" /><G id="rayR" s="0 #d9f2ff .95, .3 #56adff .5, 1 #2a74ff 0" /><G id="rayL" s="0 #2a74ff 0, .7 #56adff .5, 1 #d9f2ff .95" />
        <G id="dome" s="0 #0d3aa3, .2 #2c7bf5, .5 #1a55c9, .82 #3d92ff, 1 #0a2a7c" /><G id="metal" s="0 #20262f, .25 #aab6c2, .4 #5a6672, .7 #d9e2ea, 1 #1c222a" /><G id="roof" v s="0 #e9eef3, .1 #9fb0c0, 1 #1a2432" /><R id="hot" s="0 #fff, .25 #d6f0ff .9, 1 #6cbcff 0" /><G id="gl" v s="0 #fff .75, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {L(24, 4, (r, i) => { const x = r() * W, y = r() * 760, s = 14 + r() * 46, d = Math.abs(Math.atan2(y - cy, x - cx)); return <circle key={i} cx={x} cy={y} r={s} fill={r() > 0.7 ? '#ffb65c' : '#5ea8ff'} opacity={0.05 + 0.1 * (0.5 + 0.5 * Math.cos(a - d))} />; })}
      {ray(A, 1)}{ray(B, 2)}
      <path d="M0 930Q960 850 1920 915V1080H0Z" fill="url(#roof)" /><path d="M0 930Q960 850 1920 915" stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} />
      <ellipse cx={cx + A.c * 130} cy={935} rx={560} ry={60} fill="url(#hot)" opacity={0.28 + 0.3 * A.front} />
      <ellipse cx={cx} cy={905} rx={420} ry={52} fill="#02050d" opacity={0.6} />
      <path d={`M${cx - 350} 890V800Q${cx - 350} 780 ${cx - 330} 776H${cx + 330}Q${cx + 350} 780 ${cx + 350} 800V890Q${cx} 960 ${cx - 350} 890Z`} fill="url(#metal)" />
      {N(23).map((i) => <rect key={i} x={cx - 338 + i * 30} y={800} width={8} height={84} rx={4} fill="#10151c" opacity={0.35} />)}
      <path d={`M${cx - 290} 780V430Q${cx - 280} 250 ${cx} 236Q${cx + 280} 250 ${cx + 290} 430V780Q${cx} 822 ${cx - 290} 780Z`} fill="url(#dome)" opacity={0.92} />
      <g>
        <rect x={cx - 14} y={640} width={28} height={150} fill="#0a1c4d" />
        <ellipse cx={cx} cy={cy} rx={34} ry={64} fill="#eaf7ff" />
        <path d={`M${cx - 30 - 90 * A.c} ${cy - 150}Q${cx - 170 * A.c} ${cy} ${cx - 30 - 90 * A.c} ${cy + 130}L${cx + 40 - 60 * A.c} ${cy + 130}Q${cx - 120 * A.c} ${cy} ${cx + 40 - 60 * A.c} ${cy - 150}Z`} fill="#d5e4f2" opacity={0.85} />
        <circle cx={cx + 40 * A.c} cy={cy} r={120 + 210 * A.front} fill="url(#hot)" opacity={0.55 + 0.45 * A.front} />
      </g>
      {RIBS.map((i) => { const u = (i / 16) * 2 - 1, x = cx + 284 * Math.sin((u * Math.PI) / 2), g = Math.max(0, Math.cos(u * 1.5 - A.c * 1.5)) * (0.15 + 0.85 * A.front); return <path key={i} d={`M${x} 786V${430 - 40 * (1 - u * u)}Q${cx + u * 236} ${300 - 30 * (1 - u * u)} ${cx + u * 90} 246`} stroke={g > 0.45 ? '#e6f6ff' : '#8cc4ff'} strokeWidth={5} fill="none" opacity={0.16 + 0.6 * g} />; })}
      {[430, 520, 610, 700].map((y) => <path key={y} d={`M${cx - 289} ${y}Q${cx} ${y + 40} ${cx + 289} ${y}`} stroke="#bfe0ff" strokeWidth={3} fill="none" opacity={0.25} />)}
      <path d={`M${cx - 250} 720V440Q${cx - 240} 320 ${cx - 130} 285Q${cx - 205} 340 ${cx - 208} 450V720Z`} fill="url(#gl)" opacity={0.6} /><ellipse cx={cx} cy={250} rx={60} ry={9} fill="#fff" opacity={0.5} />
      <g opacity={Math.abs(A.s)}>{ray(A.s >= 0 ? A : B, 3)}</g>
    </Sv>
  );
};
