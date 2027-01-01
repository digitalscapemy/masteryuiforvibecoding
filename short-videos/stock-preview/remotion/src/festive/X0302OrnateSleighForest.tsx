import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** giring merah berukir meluncur | melalui hutan bersalji dengan parallax | hutan siang | sisi | ilustrasi klasik | merah, putih, emas | atas */
export const X0302OrnateSleighForest: React.FC = () => {
  const t = useT();
  const pan = (k: number, x: number, per: number) => fr(x / per - t * k) * per - 260, bob = 6 * wave(t, 3) + 3 * wave(t, 7), rl = 1.6 * wave(t, 3, 0.2);
  const tree = (x: number, y: number, s: number, c: string[], key: string) => <g key={key} transform={tr(x, y, s)}><rect x={-13} y={-30} width={26} height={50} fill={c[2]} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M0 ${-430 + i * 92}Q${40 + i * 14} ${-340 + i * 96} ${74 + i * 24} ${-290 + i * 90}Q0 ${-260 + i * 92} ${-74 - i * 24} ${-290 + i * 90}Q${-40 - i * 14} ${-340 + i * 96} 0 ${-430 + i * 92}Z`} fill={i % 2 ? c[0] : c[1]} /><path d={`M0 ${-430 + i * 92}Q${34 + i * 12} ${-350 + i * 96} ${62 + i * 22} ${-300 + i * 90}Q${30 + i * 8} ${-312 + i * 92} ${14} ${-330 + i * 92}Q0 ${-300 + i * 90} ${-24 - i * 4} ${-326 + i * 92}Q${-40 - i * 8} ${-304 + i * 90} ${-62 - i * 22} ${-300 + i * 90}Q${-34 - i * 12} ${-350 + i * 96} 0 ${-430 + i * 92}Z`} fill="#fff" /></g>)}</g>;
  const gx = (x: number, y: number, w: number, h: number, c: string, r: string, a: number) => <g key={`${x}${y}`} transform={tr(x, y, 1, a)}><rect x={-w / 2} y={-h} width={w} height={h} fill={c} /><rect x={-w * 0.1} y={-h} width={w * 0.2} height={h} fill={r} /><path d={`M0 ${-h}q-40 -40 -36 -8q6 14 36 8q40 -40 36 -8q-6 14 -36 8`} fill={r} /></g>;
  return <Sv bg="#cfe6f6"><defs><G id="b" v s="0 #9fd0f0, .6 #e2f2fb, 1 #fff" /><G id="rd" v s="0 #f0503f, .5 #c9252b, 1 #8a1119" /><G id="go" v s="0 #fff0b0, .5 #e0a830, 1 #a06f14" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={380} cy={220} r={220} fill="#fffbe6" opacity={0.6} /><circle cx={380} cy={220} r={80} fill="#fff" />
    {N(9).map((i) => tree(pan(1, i * 270, 2430), 690, 0.62 + (i % 3) * 0.1, ['#a3c9d8', '#8fbccd', '#8aa4b2'], `a${i}`))}<path d="M0 690Q480 650 960 690T1920 680V1080H0Z" fill="#eaf5fb" />{N(7).map((i) => tree(pan(2, i * 360 + 100, 2520), 790, 0.95 + (i % 2) * 0.16, ['#4f9a8a', '#3f8678', '#6b5040'], `b${i}`))}<path d="M0 790Q400 750 900 796T1920 780V1080H0Z" fill="#f6fbfe" />
    <ellipse cx={960} cy={936} rx={470} ry={26} fill="#a9cadd" opacity={0.7} />
    <g transform={`translate(960 ${900 + bob}) rotate(${rl})`}><path d="M-420 20H330Q440 20 452 -70Q456 -130 400 -128Q362 -124 374 -88" stroke="url(#go)" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-280 20L-240 -110M-40 20V-100M200 20L170 -110" stroke="url(#go)" strokeWidth={15} /><path d="M-240 -40Q-140 -90 -40 -40Q60 -90 180 -40" stroke="url(#go)" strokeWidth={9} fill="none" />
      {gx(-150, -330, 130, 130, '#2f8f6f', '#fff3d6', -6)}{gx(-20, -320, 120, 170, '#3f6fc0', '#ffd76b', 4)}{gx(100, -300, 130, 100, '#f0b63c', '#c9252b', 8)}{gx(-80, -430, 100, 80, '#e58fb0', '#fff', 10)}{gx(40, -450, 84, 70, '#fff3d6', '#2f8f6f', -8)}
      <path d="M-440 -420Q-360 -470 -330 -390Q-300 -290 -210 -290H120Q240 -290 290 -360Q330 -400 372 -360Q340 -340 340 -270Q330 -110 200 -96H-220Q-400 -110 -400 -300Q-400 -370 -440 -420Z" fill="url(#rd)" stroke="url(#go)" strokeWidth={11} strokeLinejoin="round" /><path d="M-378 -330Q-330 -150 -200 -124H190Q290 -140 312 -260" stroke="#ff9a80" strokeWidth={6} fill="none" opacity={0.7} />
      {[[-210, 1], [-30, 1], [150, 1]].map(([x], i) => <g key={i} transform={tr(x, -196)}><path d="M0 50Q-60 40 -62 -6Q-50 -44 -20 -30Q0 -14 -20 2M0 50Q60 40 62 -6Q50 -44 20 -30Q0 -14 20 2M0 50V-50" stroke="url(#go)" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cy={-58} r={11} fill="url(#go)" /></g>)}<path d="M-420 -424q-30 -34 -58 -6q-10 34 26 36" stroke="url(#go)" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M364 -362q40 -30 62 6q0 34 -32 30" stroke="url(#go)" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
    {N(22).map((i) => { const k = fr(i / 22 + t * 4), s = i % 3; return <circle key={i} cx={540 - k * 420 + s * 30} cy={918 - Math.sin(k * Math.PI) * (40 + s * 46)} r={(10 + s * 9) * (1 - k * 0.5)} fill="#fff" opacity={0.9 * (1 - k)} />; })}<path d="M0 940Q500 905 1000 944T1920 930V1080H0Z" fill="#fff" />{N(6).map((i) => <path key={i} d={`M${pan(4, i * 400, 2400)} ${978 + (i % 3) * 26}q60 -14 130 0`} stroke="#d3e6f1" strokeWidth={8} fill="none" strokeLinecap="round" />)}<Snow p={fall(t, 4, 60)} k={1.3} />
  </Sv>;
};
