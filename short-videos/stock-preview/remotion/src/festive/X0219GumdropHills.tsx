import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** landskap bukit gumdrop dan sungai sirap | sungai gula mengalir, awan gula kapas melintas | negeri gula-gula | pandang jauh | papercut berlapis | merah jambu, ungu | atas */
export const X0219GumdropHills: React.FC = () => {
  const t = useT();
  const gd = (x: number, y: number, s: number, c: string, sd: number, k: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s} ${s * (1 + 0.018 * wave(t, 2, k))})`}><path d="M-150 8Q-150 -230 0 -240Q150 -230 150 8Q0 44 -150 8Z" fill="#3c1550" opacity={0.25} transform="translate(12 10)" /><path d="M-150 0Q-150 -230 0 -240Q150 -230 150 0Q0 36 -150 0Z" fill={c} /><path d="M-116 -40Q-110 -190 -10 -206" stroke="#fff" strokeWidth={18} opacity={0.35} fill="none" strokeLinecap="round" />{rnd(sd, 46, 3).map((q, i) => { const yy = -230 * q[1], w = 145 * Math.sqrt(1 - q[1] ** 2); return <rect key={i} x={(q[0] * 2 - 1) * w} y={yy} width={7} height={7} fill="#fff" opacity={0.35 + 0.5 * (i % 3 === 0 ? 0.5 + 0.5 * wave(t, 2, q[2]) : 0.5)} transform={rot(q[2] * 90, (q[0] * 2 - 1) * w, yy)} />; })}</g>;
  const cl0 = (y: number, s: number, k: number, c: string) => { const x = -300 + fr(k + t) * 2520; return <g transform={tr(x, y, s)}><path d="M-150 30Q-190 -20 -130 -40Q-120 -100 -50 -86Q-10 -140 50 -96Q120 -110 130 -44Q190 -30 160 30Z" fill="#6b2a7a" opacity={0.2} transform="translate(8 12)" /><path d="M-150 30Q-190 -20 -130 -40Q-120 -100 -50 -86Q-10 -140 50 -96Q120 -110 130 -44Q190 -30 160 30Z" fill={c} /></g>; };
  const lol = (x: number, y: number, s: number, c: string) => <g key={x} transform={`translate(${x} ${y}) scale(${s}) ${rot(2.5 * wave(t, 1, x / 700))}`}><rect x={-7} y={-230} width={14} height={240} fill="#fff6fb" /><circle cx={6} cy={-262} r={74} fill="#3c1550" opacity={0.2} /><circle cy={-270} r={74} fill="#fff6fb" /><path d={P(N(90).map((i) => { const a = (i / 89) * TAU * 3 + TAU * t, r = (i / 89) * 62; return [r * Math.cos(a), -270 + r * Math.sin(a)]; }), false)} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" /></g>;
  const riv = 'M1010 560C900 640 1260 690 1060 780C860 870 760 920 820 1100H1420C1300 960 1500 900 1400 790C1320 700 1060 650 1040 560Z';
  return <Sv bg="#7b4fb5"><defs><G id="b" v s="0 #6a3fb0, .45 #c46cc4, .8 #ffb0c0, 1 #ffd6b8" /><clipPath id="r"><path d={riv} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
    <circle cx={1020} cy={520} r={190} fill="#ffe7c2" opacity={0.55} /><circle cx={1020} cy={520} r={130} fill="#fff3d6" opacity={0.8} />
    {rnd(2, 40, 3).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 380, 8 + q[2] * 8, 3, 4))} fill="#fff" opacity={0.3 + 0.35 * (1 + wave(t, 1 + (i % 2), q[2]))} />)}
    {cl0(330, 0.8, 0.2, '#ffd3ea')}{cl0(250, 1.1, 0.7, '#ffe3f3')}
    {[[120, 660, 1.1, '#9c6be0'], [420, 640, 0.9, '#7f8ff0'], [760, 620, 0.8, '#b583ea'], [1290, 620, 0.85, '#8fa2f5'], [1590, 640, 1.05, '#a673e2'], [1880, 660, 0.9, '#7f8ff0']].map(([x, y, s, c], i) => gd(+x, +y, +s, String(c), i + 1, i / 6))}
    <path d="M0 620Q480 560 1020 560Q1500 556 1920 620V1080H0Z" fill="#ff9ec4" /><path d="M0 620Q480 560 1020 560Q1500 556 1920 620" stroke="#ffd6e6" strokeWidth={10} fill="none" />
    <path d={riv} fill="#a33a1f" transform="translate(-10 0)" /><path d={riv} fill="#e4772e" /><g clipPath="url(#r)">{N(14).map((i) => { const k = fr(i / 14 + t * 2 / 14 * 7), y = 540 + k * k * 560 + 20, w = 40 + k * 420, x = 1030 + 130 * Math.sin(k * 5.2) * k; return <path key={i} d={`M${x - w / 2} ${y}q${w / 4} ${18 * k + 4} ${w / 2} 0t${w / 2} 0`} stroke={i % 2 ? '#ffb35a' : '#ffd79a'} strokeWidth={4 + 12 * k} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />; })}</g>
    {lol(620, 720, 0.75, '#ff5f8f')}{lol(1640, 730, 0.8, '#53c3b4')}{lol(250, 800, 1.05, '#ffb02e')}{gd(470, 860, 0.95, '#ff5f7e', 21, 0.1)}{gd(1640, 900, 1.1, '#3fc0a2', 22, 0.4)}{lol(1830, 900, 1.2, '#ff5f8f')}{gd(70, 1000, 1.3, '#ffb02e', 23, 0.7)}
    <path d="M0 980Q300 900 640 1010Q700 1040 760 1080H0ZM1920 960Q1640 930 1460 1080H1920Z" fill="#d8488c" />
  </Sv>;
};
