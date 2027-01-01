import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** lembah sunyi bersalji dan satu cahaya | kabus bergerak, salji perlahan | lembah alps | jauh | ink wash | kelabu, biru | atas */
export const X0376SilentValley: React.FC = () => {
  const t = useT();
  const rg = (sd: number, y: number, a: number, n = 24) => { const r = rnd(sd, n + 1, 2); return N(n + 1).map((i) => [(i / n) * 2000 - 40, y - a * (0.5 * r[i][0] + 0.5 * Math.abs(Math.sin(i * 0.8 + sd)))]); }, Ms = (y: number, n: number, o: number, sd: number, dir: number) => rnd(sd, n, 4).map((q, i) => { const k = fr(q[0] + t * dir), e = Math.sin(k * Math.PI); return <ellipse key={`${sd}${i}`} cx={-500 + k * 2920} cy={y + (q[1] - 0.5) * 70} rx={340 + q[2] * 260} ry={44 + q[3] * 40} fill="url(#m)" opacity={o * e} />; });
  const Pn = (x: number, y: number, s: number, c: string, k: number) => <path key={k} d={`M0 0V-16L-26 -14L-10 -40L-22 -38L-7 -66L-15 -64L0 -100L15 -64L7 -66L22 -38L10 -40L26 -14L0 -16Z`} fill={c} transform={`translate(${x} ${y}) scale(${s})`} />;
  return <Sv bg="#e6ecf0"><defs><G id="b" v s="0 #c9d5de, .5 #eef3f5, 1 #f8fafb" /><R id="m" s="0 #fff .95, .6 #fff .45, 1 #fff 0" />{[['a', '#9fb3c2'], ['c', '#6f8799'], ['d', '#46607a'], ['e', '#26405c']].map(([i, c]) => <G key={i} id={i} v s={`0 ${c}, .55 ${c} .55, 1 ${c} 0`} />)}<R id="g" s="0 #ffcf6a .9, .2 #ffb84a .45, 1 #ffb84a 0" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1420} cy={250} r={70} fill="#fff" opacity={0.85} />
    <path d={P([...rg(3, 470, 210), [1960, 900], [-40, 900]])} fill="url(#a)" />{Ms(560, 7, 0.9, 11, 1)}<path d={P([...rg(7, 600, 230, 18), [1960, 980], [-40, 980]])} fill="url(#c)" />{rg(7, 600, 230, 18).filter((_, i) => i % 2).map(([x, y], i) => <path key={i} d={`M${x} ${y}q-20 40 -60 70q40 -10 56 -30q10 40 40 60q-4 -50 -36 -100z`} fill="#fff" opacity={0.75} />)}{Ms(700, 8, 0.95, 12, -1)}
    <path d={P([[-40, 560], [140, 610], [300, 700], [470, 760], [640, 830], [760, 880], [-40, 1080]])} fill="url(#d)" /><path d={P([[1960, 520], [1780, 600], [1600, 690], [1420, 770], [1240, 840], [1120, 890], [1960, 1080]])} fill="url(#d)" />{rnd(6, 44, 3).map((q, i) => { const l = i % 2, x = l ? q[0] * 620 : 1920 - q[0] * 620, y = 640 + q[0] * 240 + q[1] * 60; return Pn(x, y, 0.6 + q[2] * 0.6, '#3a536c', i); })}{Ms(830, 7, 0.9, 13, 1)}<path d="M-20 900Q500 820 960 880T1940 870V1100H-20Z" fill="#fbfdfe" /><path d="M700 1080Q820 980 930 950T960 890Q990 930 1100 960T1280 1080Z" fill="#dbe5ec" opacity={0.6} />
    <circle cx={970} cy={868} r={190} fill="url(#g)" opacity={0.8 + 0.12 * wave(t, 2)} /><path d="M920 890V850H1020V890Z" fill="#2c3f52" /><path d="M904 856L970 806L1036 856Z" fill="#2c3f52" /><path d="M898 856L970 798L1042 856Q1010 846 1000 836L970 818L940 838Q924 850 898 856Z" fill="#fff" /><rect x={955} y={858} width={28} height={24} fill="#ffcf6a" /><path d="M969 858V882M955 870H983" stroke="#2c3f52" strokeWidth={3} /><path d="M1000 826V800h13v34z" fill="#2c3f52" />{N(6).map((i) => { const k = fr(i / 6 + t); return <circle key={i} cx={1006 + 44 * k + 10 * Math.sin(k * 7)} cy={796 - 150 * k} r={6 + 22 * k} fill="#9fb0bf" opacity={0.4 * Math.sin(k * Math.PI)} />; })}
    {[[120, 1030, 2.6], [250, 1060, 2], [1760, 1040, 2.8], [1620, 1070, 1.9], [1880, 1070, 2.3], [20, 1070, 2.2]].map(([x, y, s], i) => Pn(x, y, s, 'url(#e)', i))}{Ms(1000, 5, 0.75, 14, -1)}<Snow p={fall(t, 9, 150)} k={1} o={0.95} c="#ffffff" />
  </Sv>;
};
