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
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** lori penyodok salji mainan | bilah menolak salji kapas, roda berputar | jalan permaidani | sisi | diorama low-poly | teal, kuning | atas */
export const X0288ToySnowplow: React.FC = () => {
  const t = useT();
  const sc = (k: number, per: number, x: number) => fr(x / per - t * k) * per - 200;
  const tree = (x: number, y: number, s: number, i: number) => <g key={`${i}${y}`} transform={tr(x, y, s)}><path d="M-12 0H12V-40H-12Z" fill="#8a5a3a" /><path d="M0 -250L50 -160L0 -140ZM0 -180L70 -80L0 -56ZM0 -110L90 -10L0 20Z" fill="#2c8f82" /><path d="M0 -250L-50 -160L0 -140ZM0 -180L-70 -80L0 -56ZM0 -110L-90 -10L0 20Z" fill="#48b3a2" /><path d="M0 -250L22 -210L0 -200L-22 -210ZM-40 -124L0 -140L10 -110ZM-54 -50L0 -66L16 -30Z" fill="#fff" /></g>;
  const house = (x: number, c: string, i: number) => <g key={i} transform={`translate(${x} 620)`}><path d="M-110 0V-130L-30 -170V0Z" fill={c} /><path d="M-30 0V-170L120 -130V0Z" fill={c} opacity={0.75} /><path d="M-130 -124L-60 -220L90 -190L136 -124L-30 -180Z" fill="#fff" /><rect x={10} y={-100} width={36} height={40} fill="#ffe08a" /><rect x={66} y={-94} width={32} height={36} fill="#ffe08a" /><path d="M-90 0V-70L-54 -80V0Z" fill="#7a4a3a" /></g>;
  const wh = (x: number) => <g key={x} transform={`translate(${x} 800) ${rot(360 * 10 * t)}`}><path d={P(N(10).map((i) => [58 * Math.cos(i * 0.628), 58 * Math.sin(i * 0.628)]))} fill="#27303c" /><path d={P(N(6).map((i) => [28 * Math.cos(i * 1.047), 28 * Math.sin(i * 1.047)]))} fill="#e9eef2" /><path d="M0 -28L24 14H-24Z" fill="#b9c5cf" /></g>, bo = 4 * wave(t, 12);
  return <Sv bg="#bfe6ea"><defs><G id="b" v s="0 #8fd0da, .6 #d6f0ee, 1 #fff" /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M1500 120L1580 150L1600 230L1540 290L1460 280L1420 210L1440 140Z" fill="#ffe08a" /><path d="M1500 120L1580 150L1540 290L1460 280Z" fill="#fff0b8" />
    <path d="M0 620L200 380L420 560L640 330L900 600L1160 400L1400 580L1650 360L1920 600V700H0Z" fill="#a5d3da" /><path d="M200 380L420 560L240 620ZM640 330L900 600L660 620ZM1160 400L1400 580L1180 620ZM1650 360L1920 600L1700 620Z" fill="#8cc3cd" />
    <rect y={600} width={W} height={120} fill="#f2fafb" />{N(3).map((i) => house(sc(1, 2340, i * 780 + 300), ['#e5735f', '#f2b84a', '#6f8fd0'][i], i))}{N(6).map((i) => tree(sc(1, 2340, i * 390 + 60), 640, 0.72, i))}
    <rect y={700} width={W} height={170} fill="#7fbfc4" /><path d="M0 700H1920V716H0Z" fill="#5fa5ac" /><path d={N(16).map((i) => `M${fr(i / 16 - t * 2 / 1 * 1) * 2080 - 80} 782h70v14h-70z`).join('')} fill="#fff" opacity={0.9} /><path d={N(40).map((i) => `M${i * 50} 870v26`).join('')} stroke="#e5735f" strokeWidth={9} /><rect y={856} width={W} height={18} fill="#5fa5ac" />
    <path d={`M1270 870L1290 780L1350 720L1440 706L1520 740L1590 800L1650 830L1940 840V880H1270Z`} fill="#dfeff4" />{N(14).map((i) => { const k = fr(i / 14 + t * 4), x = 1290 + 200 * k + (i % 4) * 30, y = 830 - Math.sin(k * Math.PI) * (110 + (i % 5) * 26); return <path key={i} d={P(N(7).map((q) => { const a = q * 0.9 + k * 5, r = (34 + (i % 4) * 12) * (1 - 0.3 * k); return [x + r * Math.cos(a), y + r * Math.sin(a)]; }))} fill={i % 3 ? '#fff' : '#cfe4ec'} />; })}
    <ellipse cx={920} cy={862} rx={430} ry={18} fill="#2f5f66" opacity={0.45} /><g transform={`translate(0 ${bo})`}><path d="M560 770V500L620 470H900V770Z" fill="#e59a1f" /><path d="M560 500L620 470H900L880 520H580Z" fill="#ffd76b" /><path d="M580 540H870V720H580Z" fill="#c97f12" /><path d={P([[570, 486], [640, 420], [740, 400], [840, 424], [894, 486]])} fill="#fff" /><path d="M740 400L840 424L894 486H720Z" fill="#dfeaf0" />
      <path d="M910 770V430L960 400H1090L1170 560L1250 580V770Z" fill="#f7b92f" /><path d="M960 400H1090L1170 560H960Z" fill="#8fd8ea" /><path d="M1040 400H1090L1170 560H1110Z" fill="#c6eff7" /><path d="M910 620H1250V660H910Z" fill="#e5735f" /><path d="M1250 580V770H1210V590Z" fill="#d9951a" /><path d="M1230 690H1262V726H1230Z" fill="#fff6c8" /><rect x={980} y={366} width={70} height={36} fill={Math.floor(t * 20) % 2 ? '#ff9a2e' : '#ffe08a'} /><path d="M540 760H1260V800H540Z" fill="#3b4654" /></g>{[660, 800, 1130].map(wh)}
    <g transform={`translate(0 ${bo * 0.5})`}><path d="M1240 760L1300 780V820L1240 800Z" fill="#3b4654" /><path d="M1296 690L1350 720Q1310 790 1362 866L1300 870Q1262 780 1296 690Z" fill="#e5735f" /><path d="M1350 720L1372 716Q1332 790 1384 866H1362Q1310 790 1350 720Z" fill="#b94a3a" /><path d="M1306 740L1334 752M1290 800L1322 806" stroke="#fff" strokeWidth={12} /></g>
    <rect y={896} width={W} height={184} fill="#f2fafb" />{N(5).map((i) => tree(sc(3, 2400, i * 480 + 100), 1060, 0.95, i + 20))}<Snow p={fall(t, 5, 80)} k={1.3} />
  </Sv>;
};
