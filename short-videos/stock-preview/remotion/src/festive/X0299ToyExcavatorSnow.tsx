import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** jengkaut mainan mengorek salji | lengan mengorek dan menuang salji dalam trak | salji halaman | sisi | clay mainan | kuning, biru | atas */
export const X0299ToyExcavatorSnow: React.FC = () => {
  const t = useT();
  const sw = win(t, 0.34, 0.5, 0.66, 0.9), dg = win(t, 0.06, 0.2, 0.24, 0.36), full = t > 0.2 && t < 0.57 ? 1 : 0, dump = win(t, 0.52, 0.6, 0.64, 0.74), bx = 760, by = 760;
  const A1 = lp(lp(-62, -22, dg), -25, sw), A2 = lp(lp(104, 112, dg), 10, sw), A3 = lp(lp(20, 60, dg), 43, sw) + 100 * dump, r1 = (A1 * Math.PI) / 180, L1 = 330, L2 = 260, dir = 1;
  const S0 = [bx + 90, by - 170], E = [S0[0] + L1 * Math.cos(r1), S0[1] + L1 * Math.sin(r1)], r2 = r1 + (A2 * Math.PI) / 180, K = [E[0] + L2 * Math.cos(r2), E[1] + L2 * Math.sin(r2)], ba = ((r2 * 180) / Math.PI) + A3, fillT = seg(t, 0.56, 0.66) * (1 - seg(t, 0.92, 0.99));
  const st = (d: string, c: string, c2: string, w: number) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c2} strokeWidth={w} transform="translate(4 8)" /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.16} opacity={0.5} transform={`translate(0 ${-w * 0.26})`} /></g>;
  return <Sv bg="#cfe9f5"><defs><G id="b" v s="0 #a9d8ee, .6 #e3f4fa, 1 #fff" /><G id="ye" v s="0 #ffd95e, 1 #f0a51e" /><G id="bl" v s="0 #6fb4f0, 1 #2f78c4" /></defs><rect width={W} height={H} fill="url(#b)" />{N(13).map((i) => <g key={i}><path d={`M${i * 160 - 10} 640V470L${i * 160 + 50} 430L${i * 160 + 110} 470V640Z`} fill="#fff" opacity={0.75} /></g>)}<path d="M0 520H1920V550H0ZM0 600H1920V626H0Z" fill="#fff" opacity={0.75} />
    <path d="M0 660Q400 600 900 650T1920 640V1080H0Z" fill="#eaf5fb" /><path d={S([[1130, 900], [1180, 800], [1290, 740 + 20 * dg], [1400, 770], [1490, 850], [1560, 910]], false) + 'V1000H1100Z'} fill="#fff" opacity={0} />
    <ellipse cx={1500} cy={902} rx={320} ry={26} fill="#8fb4c8" opacity={0.5} /><g transform={`translate(0 ${4 * seg(t, 0.58, 0.62) * (1 - seg(t, 0.62, 0.68))})`}>{fillT > 0.01 && <path d={`M1400 690Q1470 ${690 - 110 * fillT} 1560 ${690 - 90 * fillT}Q1650 ${690 - 110 * fillT} 1710 690Z`} fill="#fff" />}<path d="M1370 660H1740L1710 820H1400Z" fill="url(#bl)" /><path d="M1370 660H1740L1736 684H1374Z" fill="#a9d4f8" />{[1450, 1530, 1610].map((x) => <path key={x} d={`M${x} 700V806`} stroke="#25609f" strokeWidth={9} strokeLinecap="round" />)}<path d="M1740 820V700Q1740 680 1760 680H1820L1870 760V820Z" fill="#e5533f" /><path d="M1764 700H1812L1842 756H1764Z" fill="#d6f2ff" /><path d="M1360 812H1876V846H1360Z" fill="#3b4a5c" />{[1450, 1560, 1810].map((x) => <g key={x}><circle cx={x} cy={856} r={50} fill="#33404f" /><circle cx={x} cy={856} r={24} fill="#ffd95e" /><circle cx={x - 12} cy={842} r={7} fill="#fff" opacity={0.5} /></g>)}</g>
    <path d={S([[930, 930], [980, 860], [1060, 820 + 30 * dg], [1150, 824 + 40 * dg], [1230, 870], [1290, 930], [1100, 960]])} fill="#fff" /><path d={S([[960, 926], [1060, 880], [1180, 890], [1260, 926]], false)} stroke="#cfe2ec" strokeWidth={13} fill="none" strokeLinecap="round" />
    <ellipse cx={640} cy={906} rx={340} ry={26} fill="#8fb4c8" opacity={0.5} /><rect x={380} y={790} width={520} height={112} rx={56} fill="#33404f" /><rect x={404} y={812} width={472} height={68} rx={34} fill="#5c6c7e" />{N(5).map((i) => <circle key={i} cx={440 + i * 100} cy={846} r={30} fill="#33404f" stroke="#8fa0b2" strokeWidth={8} />)}{N(14).map((i) => <rect key={i} x={410 + i * 34} y={784} width={20} height={12} rx={4} fill="#4a5868" />)}
    <g transform={`translate(0 ${3 * wave(t, 14)})`}><path d="M400 770V620Q400 590 436 590H640L700 770Z" fill="url(#ye)" /><path d="M424 620H540M424 650H540M424 680H540" stroke="#c9801a" strokeWidth={10} strokeLinecap="round" /><path d="M600 770V470Q600 430 640 430H760Q800 430 814 470L880 640V770Z" fill="url(#ye)" /><path d="M634 480Q634 462 652 462H752Q772 462 780 480L830 620H634Z" fill="#d6f2ff" /><path d="M660 480L720 600" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.8} /><rect x={410} y={756} width={480} height={34} rx={12} fill="#e59a1a" /><rect x={466} y={520} width={26} height={76} rx={12} fill="#5c6c7e" /></g>{N(4).map((i) => { const k = fr(i / 4 + t * 6); return <circle key={i} cx={480 - 50 * k} cy={510 - 130 * k} r={12 + 26 * k} fill="#c9d6de" opacity={0.7 * (1 - k)} />; })}
    {st(`M${S0[0]} ${S0[1]}Q${(S0[0] + E[0]) / 2} ${(S0[1] + E[1]) / 2 - 70} ${E[0]} ${E[1]}`, '#ffc93c', '#c9801a', 62)}{st(`M${E[0]} ${E[1]}L${K[0]} ${K[1]}`, '#ffc93c', '#c9801a', 48)}<circle cx={E[0]} cy={E[1]} r={22} fill="#5c6c7e" /><circle cx={S0[0]} cy={S0[1]} r={26} fill="#5c6c7e" />
    <g transform={`translate(${K[0]} ${K[1]}) rotate(${ba - 90})`}>{full ? <path d="M-46 76Q10 20 112 62L96 110H-30Z" fill="#fff" stroke="#d9e8f0" strokeWidth={4} /> : null}<path d="M-34 -10Q-70 60 -40 120Q10 160 90 132L118 78L84 70Q40 110 4 78Q-10 40 22 -6Z" fill="#5c6c7e" /><path d="M118 78L136 92L112 104L124 120L94 122" fill="#8fa0b2" /><circle r={18} fill="#33404f" /></g>
    {N(16).map((i) => { const k = cl((t - 0.555 - i * 0.004) / 0.08); return k > 0 && k < 1 ? <circle key={i} cx={K[0] - 10 + (i % 5) * 18} cy={lp(K[1] + 60, 690, k * k)} r={12 + (i % 4) * 5} fill="#fff" stroke="#d9e8f0" strokeWidth={3} /> : null; })}
    <path d="M0 960Q500 900 1000 960T1920 940V1080H0Z" fill="#fff" /><Snow p={fall(t, 7, 60)} k={1.3} />
  </Sv>;
};
