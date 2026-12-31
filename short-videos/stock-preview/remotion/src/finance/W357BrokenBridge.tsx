import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat sumi: jambatan gantung putus di tengah gaung berkabus; hujung geladak dan tali terayun, serpihan jatuh. */
const K = '#16263a', r = mulberry32(357);
const FIB = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 80, a: r() * 180}));
const DEB = Array.from({length: 11}, (_, i) => ({x: 815 + r() * 330, p: r(), w: 12 + r() * 40, h: 5 + r() * 13, s: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 3)), k: 1 + (i % 2)}));
const cliff = (x: number, o: number, sd: number) => { const n = 22, p = Array.from({length: n + 1}, (_, i) => { const u = i / n; return `${(x + sd * (15 * Math.sin(i * 1.9) + 26 * Math.sin(i * 0.7 + 1) - u * 90)).toFixed(0)} ${(610 + u * 500).toFixed(0)}`; }); return `M${sd > 0 ? -30 : W + 30} 600L${p.join('L')}L${sd > 0 ? -30 : W + 30} 1110Z`; };
const Fog: React.FC<{y: number; h: number; k: number; p: number; t: number; o: number}> = ({y, h, k, p, t, o}) => { const x = -(((t * k + p) % 1) * W); return <g opacity={o} transform={`translate(${x} 0)`}>{[0, 1].map((j) => [[200, 560], [860, 700], [1500, 620]].map(([cx, rx], i) => <ellipse key={`${j}${i}`} cx={cx + j * W} cy={y + (i % 2) * 36} rx={rx} ry={h} fill="url(#f357)" />))}</g>; };
export const W357BrokenBridge: React.FC = () => {
  const t = useT(), a = 3.2 * wave(t, 1), b = 3.6 * wave(t, 1, 0.3);
  const half = (s: number, q: number) => { // s: 1 kiri, -1 kanan (dicermin)
    const DX = 360, end = 760, seg = Array.from({length: 13}, (_, i) => { const u = i / 12, sag = u > 0.55 ? (u - 0.55) ** 2 * 660 * (1 + q * 0.05) : 0; return [DX + (end - DX) * u, 600 + sag + (u > 0.55 ? q * (u - 0.55) * 12 : 0)]; });
    return <g transform={s < 0 ? `translate(${W} 0) scale(-1 1)` : undefined} stroke={K} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-40 600H360" strokeWidth={22} /><path d="M-40 574H360" strokeWidth={5} opacity={0.7} /><path d="M322 1100L334 232M398 1100L386 232" strokeWidth={21} /><path d="M334 330H386M332 440H388M330 680H392M326 830H396" strokeWidth={13} /><path d="M326 232H394" strokeWidth={26} />
      <path d="M360 230C240 350 110 480 -40 560" strokeWidth={10} />{[60, 130, 200, 270].map((x) => <path key={x} d={`M${x} ${560 - (x + 40) * 0.82 + ((x + 40) / 400) ** 2 * -4 + 6}V596`} strokeWidth={4} opacity={0.75} />)}
      {/* kabel utama putus: tergantung */}<path d={`M360 230C440 ${330 + q * 3} 500 ${450} ${560 + q * 5} 520C${600 + q * 9} 566 ${624 + q * 15} 660 ${606 + q * 21} 760`} strokeWidth={9} /><path d={`M${606 + q * 21} 760l-12 26M${606 + q * 21} 760l4 32M${606 + q * 21} 760l16 24`} strokeWidth={4} />
      {seg.slice(1, 7).map(([x, y], i) => { const cy = 230 + (x - 360) * (1.5 - i * 0.06); return cy < y - 20 ? <path key={i} d={`M${x} ${cy}L${x} ${y}`} strokeWidth={4} opacity={0.75} /> : null; })}
      {/* geladak melengkung */}<path d={`M${seg.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}`} strokeWidth={21} /><path d={`M${seg.map(([x, y]) => `${x.toFixed(1)} ${(y - 26).toFixed(1)}`).join('L')}`} strokeWidth={4} opacity={0.65} />{seg.map(([x, y], i) => <path key={i} d={`M${x} ${y - 26}V${y}`} strokeWidth={4} opacity={0.65} />)}
      {(() => { const [x, y] = seg[12]; return <g strokeWidth={6}><path d={`M${x} ${y - 6}l34 12M${x} ${y}l26 26M${x - 6} ${y + 4}l10 34`} /></g>; })()}</g>; };
  return (
    <AbsoluteFill style={{background: '#c9dbe5'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="p357" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb2c9" /><stop offset=".6" stopColor="#d3e2ea" /><stop offset="1" stopColor="#6d8798" /></linearGradient><radialGradient id="f357"><stop offset="0" stopColor="#eaf3f7" stopOpacity=".95" /><stop offset=".5" stopColor="#eaf3f7" stopOpacity=".5" /><stop offset="1" stopColor="#eaf3f7" stopOpacity="0" /></radialGradient><linearGradient id="m357" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6482" /><stop offset="1" stopColor="#b9cdd8" stopOpacity="0" /></linearGradient><linearGradient id="c357" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2f45" /><stop offset=".6" stopColor="#4b6880" /><stop offset="1" stopColor="#9db4c2" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#p357)" />{FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} 7 ${f.l} 0`} transform={`rotate(${f.a} ${f.x} ${f.y})`} stroke="#57544c" strokeWidth={1.5} opacity={0.06} fill="none" />)}
      <circle cx={960} cy={300} r={150} fill="#f7fbff" opacity={0.8} /><circle cx={960} cy={300} r={210 + 8 * wave(t, 1)} fill="none" stroke="#f7fbff" strokeWidth={5} opacity={0.55} />
      <path d="M-20 760C140 520 240 420 330 400C420 420 520 640 720 760Z" fill="url(#m357)" opacity={0.5} /><path d="M560 780C740 560 820 470 900 440C1000 470 1120 640 1330 780Z" fill="url(#m357)" opacity={0.36} /><path d="M1180 760C1360 500 1500 380 1600 350C1700 390 1840 600 1960 760Z" fill="url(#m357)" opacity={0.55} />
      <Fog y={700} h={120} k={1} p={0.1} t={t} o={0.9} />
      <path d={cliff(300, 0, 1)} fill="url(#c357)" /><path d={cliff(1620, 0, -1)} fill="url(#c357)" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} stroke="#c9dbe5" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round"><path d={`M${40 + i * 44} ${650 + (i % 3) * 40}q26 110 -10 230`} /><path d={`M${1880 - i * 44} ${660 + (i % 2) * 50}q-26 110 14 220`} /></g>)}
      {half(1, a)}{half(-1, b)}
      {/* pain di tebing */}{[[120, 596, 1], [1780, 596, -1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s} 1)`} stroke={K} strokeLinecap="round" fill="none"><path d="M0 0C10 -70 -20 -120 16 -190" strokeWidth={13} />{[[10, -188, 74], [-34, -140, 60], [36, -120, 56], [-10, -224, 54]].map(([a1, b1, w], i) => <ellipse key={i} cx={a1 + 3 * wave(t, 1, i * 0.2)} cy={b1} rx={w} ry={17} fill={K} stroke="none" opacity={0.86} />)}</g>)}
      {DEB.map((d, i) => { const q = (t * d.k + d.p) % 1, y = 730 + q * q * 420; return <rect key={i} x={-d.w / 2} y={-d.h / 2} width={d.w} height={d.h} fill={K} transform={`translate(${d.x + q * 20} ${y}) rotate(${q * 360 * d.s * 0.5 + i * 40})`} opacity={Math.min(1, q * 8, (1 - q) * 3)} />; })}
      <Fog y={960} h={150} k={1} p={0.55} t={t} o={1} /><Fog y={1040} h={110} k={2} p={0.3} t={t} o={0.95} />
      {[[0, 210, 0.9], [0.1, 170, 0.7], [0.16, 236, 0.6]].map(([p, y, s], i) => { const q = (t + p + 0.3) % 1, f = 15 * wave(t, 9, i * 0.3); return <path key={i} transform={`translate(${-100 + q * (W + 200)} ${y + 24 * Math.sin(TAU * q * 2)}) scale(${s})`} d={`M-44 ${-f}Q-22 ${-20 - f * 0.4} 0 0Q22 ${-20 - f * 0.4} 44 ${-f}`} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
