import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** sebatang lilin di tingkap pondok Ireland | nyalaan berkelip, bayang bingkai di salji | desa senja | depan | flat senja | ungu, amber | kanan */
export const X0369WindowCandleCottage: React.FC = () => {
  const t = useT();
  const fk = 0.06 * wave(t, 7) + 0.05 * wave(t, 11, 0.4), gl = 0.85 + fk, sh = 5 * wave(t, 7) + 4 * wave(t, 4, 0.2);
  return <Sv bg="#4a3a7c"><defs><G id="b" v s="0 #2a2260, .5 #6b4f9c, .78 #d98aa0, 1 #f3b48a" /><R id="g" s="0 #ffe7a0, .3 #ffc45a .45, 1 #ffb040 0" /><G id="sn" v s="0 #cdc3ea, 1 #8f86c4" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 60, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 420} r={1.5 + q[2] * 2.2} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), q[2])} />)}
    <path d="M700 760Q1000 560 1340 690T1920 600V900H700Z" fill="#7f6cb0" /><path d="M900 800Q1300 660 1920 740V900H900Z" fill="#9c8ac6" />{[[1560, 742, 0.8], [1760, 760, 1], [1660, 770, 0.6]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s, 1.2 * wave(t, 1, i / 3))}><path d="M0 40V-60M0 -20Q-50 -60 -56 -120M0 -40Q46 -70 60 -140M0 -60Q-6 -110 4 -170M-30 -58Q-60 -70 -84 -66M36 -74Q66 -80 90 -76" stroke="#4a3a7c" strokeWidth={11} fill="none" strokeLinecap="round" /></g>)}
    <path d="M0 830Q500 780 1000 830T1920 810V1080H0Z" fill="url(#sn)" />
    <path d="M60 850V470H930V850Z" fill="#e9dff5" />{rnd(7, 46, 4).map((q, i) => { const x = 80 + q[0] * 800, y = 490 + q[1] * 320; return <rect key={i} x={x} y={y} width={44 + q[2] * 40} height={24 + q[3] * 12} rx={11} fill={i % 2 ? '#d3c5e9' : '#c3b3de'} />; })}<path d="M60 850V800H930V850Z" fill="#b9a8d8" />
    <path d="M-10 500Q40 300 190 230H800Q950 300 1000 500Q970 530 940 508Q900 536 860 508Q810 536 770 508Q720 536 670 508Q620 536 570 508Q520 536 470 508Q420 536 370 508Q320 536 270 508Q220 536 170 508Q120 536 80 508Q30 534 -10 500Z" fill="#a8764f" />{N(28).map((i) => <path key={i} d={`M${196 + i * 22} 270Q${150 + i * 27} 380 ${20 + i * 35} 500`} stroke="#8a5c3c" strokeWidth={4} fill="none" opacity={0.5} />)}<path d="M30 400Q60 290 180 224Q480 196 810 224Q930 290 962 400Q900 380 860 410Q800 360 740 400Q660 350 600 396Q520 350 450 400Q380 356 310 396Q240 360 180 404Q110 366 30 400Z" fill="#fbf8ff" /><path d="M640 232V120H750V236Z" fill="#c3b3de" /><path d="M624 128Q690 92 766 128V142H624Z" fill="#fbf8ff" />{N(6).map((i) => { const k = fr(i / 6 + t); return <circle key={i} cx={695 + 50 * k + 26 * Math.sin(k * 7)} cy={104 - 170 * k} r={12 + 38 * k} fill="#e9dff5" opacity={0.45 * Math.sin(k * Math.PI)} />; })}
    <path d="M150 850V600Q150 560 200 560H290Q340 560 340 600V850Z" fill="#c9404a" stroke="#fbf8ff" strokeWidth={13} /><path d="M245 566V850" stroke="#a82e3a" strokeWidth={5} /><circle cx={310} cy={720} r={9} fill="#ffd27a" /><circle cx={245} cy={650} r={38} fill="none" stroke="#2f7a4a" strokeWidth={19} />{N(6).map((i) => <circle key={i} cx={245 + 38 * Math.cos(i * 1.05)} cy={650 + 38 * Math.sin(i * 1.05)} r={5} fill="#ffe2a0" />)}
    <circle cx={650} cy={670} r={400} fill="url(#g)" opacity={0.6 * gl} /><rect x={516} y={556} width={268} height={222} rx={8} fill="#fbf8ff" /><rect x={534} y={574} width={232} height={186} fill={mix('#ffb84a', '#ffe08a', gl - 0.3)} /><path d="M534 574Q580 640 548 760H534ZM766 574Q720 640 752 760H766Z" fill="#fff6e4" opacity={0.85} /><circle cx={650} cy={650} r={96} fill="#fff3b0" opacity={0.6 * gl} /><rect x={634} y={672} width={32} height={80} fill="#fffaf0" /><path d="M606 760Q650 736 694 760Z" fill="#b9862e" /><g transform={`translate(650 672) rotate(${4 * wave(t, 3)}) scale(${1 + fk} ${1.1 - fk * 2})`}><path d="M0 0Q-20 -20 0 -66Q20 -20 0 0Z" fill="#ff8a2a" /><path d="M0 -2Q-10 -16 0 -40Q10 -16 0 -2Z" fill="#fff6c0" /></g><path d="M650 574V606M534 650H612M688 650H766" stroke="#fbf8ff" strokeWidth={11} /><path d="M500 776H800V796H500Z" fill="#fff" />
    <path d={`M500 868H800L${980 + sh} 1060H${400 + sh}Z`} fill="#ffd98a" opacity={0.65 * gl} /><path d={`M640 868H660L${706 + sh} 1060H${672 + sh}ZM458 ${950}H${892}L${902} 966H450Z`} fill="#8f86c4" opacity={0.75} /><path d="M0 850Q60 826 140 846T360 844T620 850T960 846V872Q480 890 0 872Z" fill="#fbf8ff" /><Snow p={fall(t, 9, 130)} k={1.2} o={0.95} />
  </Sv>;
};
