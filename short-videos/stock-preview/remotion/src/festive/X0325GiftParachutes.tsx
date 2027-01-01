import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** hadiah berpayung terjun | turun berayun atas lembah | lembah berkampung | jauh | riso | biru, oren | atas */
export const X0325GiftParachutes: React.FC = () => {
  const t = useT();
  const Gf = (x: number, y: number, s: number, a: number, c: number, key: string) => { const p = [['#ff7a4a', '#fff3e0'], ['#2f5fc0', '#fff3e0'], ['#fff3e0', '#ff7a4a'], ['#ffb84a', '#2f5fc0']][c]; return <g key={key} transform={tr(x, y, s, a)}><path d="M-70 -4L-22 92M70 -4L22 92M-24 -2L-8 92M24 -2L8 92" stroke="#1f2f6b" strokeWidth={3.5} /><path d="M-86 0Q-86 -104 0 -106Q86 -104 86 0Q64 -20 46 0Q24 -22 0 0Q-24 -22 -46 0Q-64 -20 -86 0Z" fill={p[0]} /><path d="M-46 0Q-50 -84 0 -106Q50 -84 46 0Q24 -22 0 0Q-24 -22 -46 0Z" fill={p[1]} /><path d="M0 -106Q86 -104 86 0Q64 -20 46 0Q50 -84 0 -106Z" fill="url(#dt)" /><rect x={-32} y={90} width={64} height={54} fill={p[0] === '#fff3e0' ? '#ff7a4a' : p[1]} stroke="#1f2f6b" strokeWidth={4} /><path d="M-6 90H6V144H-6Z" fill="#1f2f6b" /><path d="M0 90q-28 -26 -26 -4q6 8 26 4q28 -26 26 -4q-6 8 -26 4" fill="#1f2f6b" /></g>; };
  return <Sv bg="#9fc4f0"><defs><pattern id="dt" width={12} height={12} patternUnits="userSpaceOnUse"><circle cx={6} cy={6} r={3} fill="#1f2f6b" opacity={0.35} /></pattern><pattern id="d2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={9} cy={9} r={4.6} fill="#2f5fc0" opacity={0.5} /></pattern><G id="b" v s="0 #7fb0ea, .6 #cfe0f2, 1 #ffe2c4" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={260} r={130} fill="#ff9a5a" /><circle cx={1490} cy={266} r={130} fill="url(#dt)" />
    <path d="M0 640L240 360L430 560L640 300L900 600L1140 380L1380 610L1620 340L1920 620V1080H0Z" fill="#5f8fdc" /><path d="M240 360L330 455L270 440L230 480L180 430ZM640 300L760 440L680 420L620 470L550 410ZM1140 380L1240 476L1170 460L1120 500L1060 460ZM1620 340L1740 450L1660 440L1600 480L1540 440Z" fill="#fff3e0" /><path d="M240 360L430 560L470 700H300ZM640 300L900 600L940 760H700ZM1140 380L1380 610L1400 760H1180ZM1620 340L1920 620V760H1680Z" fill="url(#d2)" />
    {rnd(5, 15, 4).map((q, i) => { const u = fr(q[1] + t); return Gf(60 + ((i * 131) % 1800) + 26 * wave(t, 1, q[2]), -140 + u * 900, 0.45 + q[3] * 0.12, 9 * wave(t, 2, q[2]), i % 4, `a${i}`); })}
    <path d="M0 760Q400 680 800 750T1920 730V1080H0Z" fill="#fff3e0" /><path d="M0 760Q400 680 800 750T1920 730V800Q1400 760 900 830T0 840Z" fill="url(#dt)" opacity={0.5} />{[[180, 830, 1], [330, 860, 0.8], [520, 820, 0.9], [1180, 830, 0.9], [1360, 850, 1.1], [1560, 820, 0.8], [1740, 850, 1]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s)}><path d="M-60 50V-30L0 -84L60 -30V50Z" fill={['#ff7a4a', '#2f5fc0', '#ffb84a'][i % 3]} stroke="#1f2f6b" strokeWidth={5} /><path d="M-78 -18L0 -96L78 -18L64 -6L0 -62L-64 -6Z" fill="#fff" stroke="#1f2f6b" strokeWidth={5} strokeLinejoin="round" /><path d="M-36 -14h26v26h-26zM12 -14h26v26h-26z" fill="#fff3e0" stroke="#1f2f6b" strokeWidth={4} /></g>)}{[80, 430, 660, 1060, 1470, 1860].map((x, i) => <path key={x} d="M0 -140L36 -70H18L52 -6H24L62 50H-62L-24 -6H-52L-18 -70H-36Z" fill="#2f5fc0" transform={tr(x, 890 - (i % 2) * 30, 0.9)} />)}<path d="M0 930Q600 860 1100 940T1920 920V1080H0Z" fill="#fff" />
    {rnd(9, 9, 4).map((q, i) => { const u = fr(q[1] + t), s = 1 + q[3] * 0.35; return Gf(140 + i * 206 + 40 * wave(t, 1, q[2]), -240 + u * 1560, s, 10 * wave(t, 1, q[2] + 0.2), (i + 1) % 4, `b${i}`); })}
  </Sv>;
};
