import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Stained glass: lambang farmasi, ular melilit mangkuk Hygieia. Sisik bergerak sepanjang badan, sinaran jejari berputar cahaya. */
const LEAD = '#14181f', r = mulberry32(295);
const RAY = 24, RG = [150, 268, 392, 540, 720, 1150];
const COL = [['#f7d774', '#ffe9a6'], ['#4fb8a5', '#7fd6bd'], ['#2f7fb0', '#5aa9d0'], ['#1f5c8c', '#3b86b8'], ['#1d4a7a', '#2f6fa5']];
const PH = Array.from({length: RAY * 5}, () => r());
// laluan ular: ekor di bawah tapak -> lilit tangkai -> atas bibir mangkuk -> kepala menghadap mangkuk
const K: [number, number][] = [[660, 905], [760, 948], [900, 930], [1010, 880], [1060, 815], [980, 762], [880, 742], [856, 690], [930, 648], [1040, 620], [1200, 560], [1290, 440], [1262, 306], [1150, 232], [1040, 236]];
const pt = (u: number): [number, number] => {const x = Math.min(0.99999, Math.max(0, u)) * (K.length - 1), i = Math.floor(x), f = x - i, a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], q = (m: number) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f ** 3); return [q(0), q(1)];};
export const D295HygieiaBowl: React.FC = () => {
  const t = useT(), NS = 72;
  const sn = (u: number): [number, number, number] => {const [x, y] = pt(u), k = Math.min(1, Math.max(0, (u - 0.62) / 0.38)); return [x + wave(t, 2, u * 1.2) * 13 * k, y + wave(t, 2, u * 1.2 + 0.25) * 10 * k, (12 + 27 * Math.min(1, u * 2.6)) * (u > 0.93 ? 1 - (u - 0.93) * 2.4 : 1)];};
  const seg = (u0: number, u1: number) => {const [x0, y0, w0] = sn(u0), [x1, y1, w1] = sn(u1), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l; return `M${x0 + nx * w0} ${y0 + ny * w0}L${x1 + nx * w1} ${y1 + ny * w1}L${x1 - nx * w1} ${y1 - ny * w1}L${x0 - nx * w0} ${y0 - ny * w0}Z`;};
  const range = (a: number, b: number) => {
    const n = Math.round((b - a) * NS), o: React.ReactNode[] = []; const us = Array.from({length: n + 1}, (_, i) => a + ((b - a) * i) / n);
    const E = us.map(sn), side = (s: number) => us.map((_, i) => {const p = E[Math.max(0, i - 1)], q = E[Math.min(n, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return `${(E[i][0] + (-(q[1] - p[1]) / l) * E[i][2] * s).toFixed(1)} ${(E[i][1] + ((q[0] - p[0]) / l) * E[i][2] * s).toFixed(1)}`;}), out = `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`;
    o.push(<path key="o" d={out} fill={LEAD} stroke={LEAD} strokeWidth={17} strokeLinejoin="round" />);
    for (let i = 0; i < n; i++) {const v = us[i] * NS - t * 12 * 1, m = ((Math.floor(v / 2 + 1000) % 3) + 3) % 3; o.push(<path key={i} d={seg(us[i], us[i + 1])} fill={['#3fae5a', '#f2c94c', '#2a8a4a'][m]} stroke={['#3fae5a', '#f2c94c', '#2a8a4a'][m]} strokeWidth={1.5} />);}
    const N2 = Math.ceil(NS / 2) + 2; for (let i = 0; i < N2; i++) {const u = (i * 2 + ((t * 12) % 2)) / NS; if (u > a + 0.004 && u < b - 0.004) {const [x, y, w] = sn(u), [x2, y2] = sn(u + 0.01), an = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; o.push(<path key={`l${i}`} d={`M${x + Math.cos(an) * w} ${y + Math.sin(an) * w}L${x - Math.cos(an) * w} ${y - Math.sin(an) * w}`} stroke={LEAD} strokeWidth={6} />);}}
    return <g>{o}</g>;
  };
  const [hx, hy] = sn(1), [h2x, h2y] = sn(0.965), ha = (Math.atan2(hy - h2y, hx - h2x) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g" cx="0.5" cy="0.36" r="0.75"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.55" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#020811" stopOpacity="0.62" /></radialGradient><pattern id="tx" width="60" height="46" patternUnits="userSpaceOnUse"><path d="M4 10q10-8 20 0t20 0M22 34q9-7 18 0t18 0" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.13} /></pattern><linearGradient id="bo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9861a" /><stop offset="0.35" stopColor="#ffe08a" /><stop offset="1" stopColor="#b8730f" /></linearGradient></defs>
        <g transform="translate(960 400)">
          {RG.slice(0, 5).flatMap((R0, k) => Array.from({length: RAY}, (_, i) => {const a0 = ((i + (k % 2) * 0.5) / RAY) * TAU, a1 = a0 + TAU / RAY, R1 = RG[k + 1], li = Math.max(0, Math.cos(TAU * ((i / RAY) * 2 - t * 2 + k * 0.12))) ** 5, c = COL[k][(i + k) % 2], d = `M${Math.cos(a0) * R0} ${Math.sin(a0) * R0}L${Math.cos(a0) * R1} ${Math.sin(a0) * R1}A${R1} ${R1} 0 0 1 ${Math.cos(a1) * R1} ${Math.sin(a1) * R1}L${Math.cos(a1) * R0} ${Math.sin(a1) * R0}A${R0} ${R0} 0 0 0 ${Math.cos(a0) * R0} ${Math.sin(a0) * R0}Z`; return <g key={`${k}${i}`}><path d={d} fill={c} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" /><path d={d} fill="#fff" opacity={0.07 + PH[k * RAY + i] * 0.1 + li * 0.32} /></g>;}))}
          <circle r={150} fill="#fff3c4" stroke={LEAD} strokeWidth={9} />
        </g>
        {/* ekor di belakang tangkai */}
        {range(0.3, 0.52)}
        {/* mangkuk: tangkai, tapak */}
        <path d="M914 660C930 720 930 780 900 850H1020C990 780 990 720 1006 660Z" fill="url(#bo)" stroke={LEAD} strokeWidth={13} strokeLinejoin="round" /><path d="M790 930C800 880 880 850 960 850S1120 880 1130 930Z" fill="url(#bo)" stroke={LEAD} strokeWidth={13} strokeLinejoin="round" /><path d="M770 930H1150V962H770Z" fill="#e0a02c" stroke={LEAD} strokeWidth={13} strokeLinejoin="round" /><path d="M900 852L880 928M960 850V928M1020 852L1040 928M916 748H1004" stroke={LEAD} strokeWidth={8} />
        <path d="M680 440C690 580 800 672 960 672S1230 580 1240 440Z" fill="url(#bo)" stroke={LEAD} strokeWidth={14} strokeLinejoin="round" /><path d="M790 446C800 560 850 640 900 666M960 446V670M1130 446C1120 560 1070 640 1020 666M712 540H1208" stroke={LEAD} strokeWidth={8} fill="none" />
        {[[738, 480], [860, 486], [1060, 486], [1184, 480]].map(([x, y], i) => <path key={i} d="M0 -22L18 0L0 22L-18 0Z" transform={`translate(${x} ${y})`} fill={['#e2563f', '#3fae9a', '#3fae9a', '#e2563f'][i]} stroke={LEAD} strokeWidth={7} />)}
        <ellipse cx={960} cy={440} rx={282} ry={46} fill="#ffe9a6" stroke={LEAD} strokeWidth={14} /><ellipse cx={960} cy={442} rx={244} ry={32} fill="#3bb7d9" stroke={LEAD} strokeWidth={8} />{[0, 1, 2].map((i) => {const u = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={960} cy={442} rx={24 + u * 210} ry={3 + u * 27} fill="none" stroke="#d6f6ff" strokeWidth={6} opacity={Math.sin(u * Math.PI)} />;})}
        {/* titis ubat dari kepala ular */}
        {[0, 1].map((i) => {const u = (t * 2 + i * 0.5) % 1; return <path key={i} d="M0 -22C8 -7 15 0 15 9A15 15 0 0 1 -15 9C-15 0 -8 -7 0 -22Z" transform={`translate(${hx - 48} ${hy + 34 + u * u * 160}) scale(${Math.min(1, u * 6) * (u > 0.93 ? (1 - u) / 0.07 : 1)})`} fill="#bff3ff" stroke={LEAD} strokeWidth={5} />;})}
        {range(0, 0.31)}{range(0.51, 1)}
        {/* kepala */}
        <g transform={`translate(${hx} ${hy}) rotate(${ha})`}><path d="M-34 -36C10 -56 62 -40 86 -8C92 2 88 14 76 18C40 40 0 46 -34 34C-48 12 -48 -14 -34 -36Z" fill="#3fae5a" stroke={LEAD} strokeWidth={12} strokeLinejoin="round" /><path d="M-30 6C10 14 50 14 82 8" stroke={LEAD} strokeWidth={6} fill="none" /><circle cx={26} cy={-14} r={11} fill="#f2c94c" stroke={LEAD} strokeWidth={5} /><path d={`M88 6H${112 + 14 * Math.max(0, wave(t, 6))}l14 -9m-14 9l14 9`} stroke="#e2563f" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        <rect width={W} height={H} fill="url(#tx)" /><rect width={W} height={H} fill="url(#g)" /><rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke={LEAD} strokeWidth={28} />
      </svg>
    </AbsoluteFill>
  );
};
