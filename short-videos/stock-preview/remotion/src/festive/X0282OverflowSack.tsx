import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });

/** guni baldu penuh mainan | hadiah menyembul keluar masuk | salji | depan | komik halftone | merah, kuning | kiri */
export const X0282OverflowSack: React.FC = () => {
  const t = useT();
  const cx = 1310, u = (p: number, k = 2) => Math.max(0, wave(t, k, p)), sq = 1 + 0.025 * wave(t, 4);
  const O = {stroke: '#1a1030', strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const it = [[-200, 430, -24, 0, <g key="0" {...O}><rect x={-80} y={-80} width={160} height={170} fill="#ffd23c" /><path d="M-18 -80H18V90H-18ZM-80 -10H80V20H-80Z" fill="#e5383b" /><path d="M0 -80Q-70 -150 -60 -90Q-40 -70 0 -80Q70 -150 60 -90Q40 -70 0 -80Z" fill="#e5383b" /></g>], [-70, 360, -8, 0.35, <g key="1" {...O}><circle cx={-50} cy={-70} r={28} fill="#c9783a" /><circle cx={50} cy={-70} r={28} fill="#c9783a" /><circle r={82} fill="#d98c4a" /><ellipse cy={26} rx={38} ry={28} fill="#ffe3b8" /><path d="M-12 14H12L0 28Z" fill="#1a1030" /><circle cx={-28} cy={-14} r={6} fill="#1a1030" /><circle cx={28} cy={-14} r={6} fill="#1a1030" /></g>], [70, 330, 8, 0.6, <g key="2" {...O}><path d="M-10 160V-60Q-10 -130 44 -130Q98 -130 98 -70V-50H62V-70Q62 -94 44 -94Q26 -94 26 -60V160Z" fill="#fff" /><path d="M-10 110L26 80V40L-10 70ZM-10 30L26 0V-40L-10 -10ZM4 -106L36 -94L60 -126L40 -130ZM98 -74L62 -70" fill="#e5383b" /></g>], [200, 420, 26, 0.15, <g key="3" {...O}><circle r={84} fill="#2fb3e8" /><path d="M-84 0Q0 -50 84 0Q0 50 -84 0Z" fill="#fff" /><path d={P(star(0, 0, 34, 15))} fill="#ffd23c" /></g>], [-10, 460, 0, 0.8, <g key="4" {...O}><path d="M-120 20L60 -30L120 -74V60L60 30L-120 30Z" fill="#ffb21e" /><path d="M-60 24v34q20 20 40 0v-44" fill="none" /><circle cx={-130} cy={25} r={12} fill="#ffb21e" /></g>]] as [number, number, number, number, React.ReactNode][];
  return <Sv bg="#ff4f79"><defs><pattern id="h1" width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={17} cy={17} r={8} fill="#ff86a2" /></pattern><pattern id="h2" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={11} cy={11} r={6.5} fill="#7a1230" /></pattern><R id="m" x={0.68} y={0.5} r={0.7} s="0 #ff4f79 0, .5 #ff4f79 .3, 1 #ff4f79 1" /></defs><rect width={W} height={H} fill="url(#h1)" /><rect width={W} height={H} fill="url(#m)" />
    <path d={P(N(40).map((i) => { const a = (i / 40) * TAU + 0.05 * wave(t, 2), r = i % 2 ? 620 : 470 + 26 * wave(t, 4, i / 40); return [cx + r * Math.cos(a), 480 + r * 0.86 * Math.sin(a)]; }))} fill="#ffe14a" stroke="#1a1030" strokeWidth={10} strokeLinejoin="round" />
    <path d="M0 950Q480 880 960 940T1920 930V1080H0Z" fill="#fff" stroke="#1a1030" strokeWidth={9} />
    {it.map(([x, y, a, p, g], i) => <g key={i} transform={tr(cx + x + x * 0.35 * u(p), y + 110 - 190 * u(p), 1, a * (1 + 0.5 * u(p)) + 8 * wave(t, 4, p))}>{g}</g>)}
    <g transform={`translate(${cx} 960) scale(${1 / sq} ${sq})`}><path d="M-240 -470Q-330 -300 -310 -140Q-300 0 -200 6H200Q300 0 310 -140Q330 -300 240 -470Z" fill="#d81e3a" {...O} strokeWidth={11} /><path d="M70 -470Q190 -240 120 6H200Q300 0 310 -140Q330 -300 240 -470Z" fill="url(#h2)" /><path d="M-240 -470Q-330 -300 -310 -140Q-300 0 -200 6H200Q300 0 310 -140Q330 -300 240 -470" fill="none" {...O} strokeWidth={11} /><path d="M-200 -380Q-260 -240 -240 -120M-110 -360Q-130 -260 -120 -180M60 -350Q90 -240 70 -160" fill="none" stroke="#1a1030" strokeWidth={8} strokeLinecap="round" /><path d="M-262 -500Q-290 -450 -246 -424Q-200 -400 -160 -428Q-110 -396 -60 -424Q0 -394 56 -424Q110 -396 158 -428Q206 -400 250 -426Q290 -454 260 -500Q140 -462 0 -464Q-140 -462 -262 -500Z" fill="#fff" {...O} /><path d={P(star(-30, -190, 66, 28))} fill="#ffe14a" {...O} /></g>
    {N(10).map((i) => { const p = fr(i / 10 + t * 2), a = -Math.PI * (0.12 + 0.76 * ((i * 0.37) % 1)); return <path key={i} d={i % 2 ? P(star(0, 0, 24, 10)) : 'M-5 -20V20M-20 0H20'} fill="#fff" stroke="#1a1030" strokeWidth={6} transform={tr(cx + (200 + 420 * p) * Math.cos(a), 480 + (160 + 380 * p) * Math.sin(a), Math.sin(p * Math.PI) + 0.01, 360 * p)} />; })}
    {fall(t, 7, 40).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2] * 2.2} fill="#fff" stroke="#1a1030" strokeWidth={3} opacity={q[3]} />)}
  </Sv>;
};
