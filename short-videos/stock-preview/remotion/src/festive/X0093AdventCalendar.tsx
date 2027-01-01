import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const X0 = 250, CW = 132, RH = 138, COL = ['#e0705a', '#2f7a66', '#f0b56a', '#f6e6d0', '#8fb9a8'];
const IC = (k: number) => [<path key={0} d={star(0, 0, 34, 15)} fill="#ffd36a" />, <g key={1}><path d="M0 -38L24 -4H12L32 30H-32L-12 -4H-24Z" fill="#4fa57f" /><rect x={-5} y={30} width={10} height={9} fill="#8a5a3a" /></g>, <g key={2}><circle cy={6} r={25} fill="#e0554a" /><rect x={-6} y={-28} width={12} height={10} fill="#f0b56a" /><path d="M-24 2Q0 16 24 2" stroke="#fff" strokeWidth={5} fill="none" /></g>, <g key={3}><path d="M-10 34V-14C-10 -36 22 -36 22 -14" stroke="#fff" strokeWidth={13} fill="none" /><path d="M-10 34V-14C-10 -36 22 -36 22 -14" stroke="#e0554a" strokeWidth={13} fill="none" strokeDasharray="9 9" /></g>, <g key={4}><rect x={-28} y={-12} width={56} height={42} fill="#8a6fc0" /><rect x={-32} y={-22} width={64} height={14} fill="#a58ad6" /><rect x={-6} y={-22} width={12} height={52} fill="#ffd36a" /><path d="M0 -22C-24 -44 -30 -20 0 -22C30 -20 24 -44 0 -22Z" fill="#ffd36a" /></g>, <g key={5}><path d="M0 -34C20 -30 24 -6 30 16H-30C-24 -6 -20 -30 0 -34Z" fill="#f0b56a" /><circle cy={24} r={8} fill="#e0705a" /></g>, <g key={6} stroke="#fff" strokeWidth={6} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -32V32M0 -18L9 -27M0 -18L-9 -27M0 18L9 27M0 18L-9 27" />)}</g>][k % 7];
const DO = seq(22).map((i) => i < 20 ? {x: X0 + 60 + (i % 5) * CW, y: 420 + Math.floor(i / 5) * RH, i} : {x: X0 + 60 + (i - 20 + 1.5) * CW, y: 262, i}).filter((d) => !(d.y > 800 && Math.abs(d.x - (X0 + 60 + 2 * CW)) < 10));
export const X0093AdventCalendar: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#173f3a">
      <defs><RG id="b" c={['#2f6b60', '#1b4a43 .55', '#0c2a27']} x={0.34} y={0.5} r={0.85} /><RG id="g" c={['#fff2c0 0 1', '#ffd98a .7 .9', '#f5b85a']} /><RG id="h" c={['#ffd98a 0 .6', '#ffd98a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1560} cy={230} r={100} fill="#f6e6d0" opacity={0.9} /><circle cx={1520} cy={204} r={88} fill="#22574f" />
      {[[0, '#1f5a50', 860, 40], [1, '#2a6b5f', 930, 30], [2, '#f6ead8', 990, 22]].map(([k, c, y, a]) => <path key={k} d={`M0 ${y}` + seq(25).map((i) => `L${i * 80} ${(+y + +a * Math.sin(i * 0.8 + +k * 2)).toFixed(0)}`).join('') + 'V1080H0Z'} fill={c as string} />)}
      {[[1130, 960, 0.9], [1290, 985, 1.2], [1760, 970, 1.1], [110, 985, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[[0, 62], [-52, 52], [-98, 40]].map(([dy, w], k) => <g key={k}><path d={`M0 ${dy - 78}L${w} ${dy}H${-w}Z`} fill="#0c2a27" opacity={0.35} transform="translate(5 7)" /><path d={`M0 ${dy - 78}L${w} ${dy}H${-w}Z`} fill={['#2f7a66', '#3f9480', '#56ab95'][k]} /></g>)}</g>)}
      <g><path d={`M${X0 - 20} 980V350L${X0 + 60 + 2 * CW} 110L${X0 + 140 + 4 * CW} 350V980Z`} fill="#0a211f" opacity={0.45} transform="translate(18 20)" /><path d={`M${X0 - 20} 980V350L${X0 + 60 + 2 * CW} 110L${X0 + 140 + 4 * CW} 350V980Z`} fill="#f3c9a8" /><path d={`M${X0} 980V360L${X0 + 60 + 2 * CW} 136L${X0 + 120 + 4 * CW} 360V980Z`} fill="#f8dcc2" />
        <path d={`M${X0 - 70} 366L${X0 + 60 + 2 * CW} 74L${X0 + 190 + 4 * CW} 366L${X0 + 150 + 4 * CW} 396L${X0 + 60 + 2 * CW} 134L${X0 - 30} 396Z`} fill="#c9503f" />{seq(13).map((i) => { const u = i / 12, s = u < 0.5 ? u * 2 : (1 - u) * 2, x = X0 - 50 + u * (4 * CW + 220); return <circle key={i} cx={x} cy={382 - s * 262} r={15} fill="#fdf1e0" />; })}
        <rect x={X0 + 440} y={120} width={64} height={130} fill="#c9503f" /><rect x={X0 + 430} y={108} width={84} height={22} fill="#fdf1e0" />{seq(4).map((i) => { const p = mod(t * 2 + i / 4); return <circle key={i} cx={X0 + 472 + 26 * Math.sin(p * 5) + p * 30} cy={104 - p * 110} r={12 + p * 24} fill="#f6ead8" opacity={(1 - p) * 0.55} />; })}</g>
      {DO.map((d, n) => { const op = hold(mod(t + 0.5), 0.03 + ((n * 7) % 20) * 0.022, 0.11 + ((n * 7) % 20) * 0.022, 0.62 + ((n * 7) % 20) * 0.013, 0.7 + ((n * 7) % 20) * 0.013), a = op * 2.3, w = 92 * Math.cos(a), sk = Math.sin(a) * 15, s = 92, c = COL[n % 5]; return <g key={n} transform={`translate(${d.x - 46} ${d.y - 50})`}>{op > 0.02 && <circle cx={46} cy={50} r={100} fill="url(#h)" opacity={op * 0.7} />}<rect x={-5} y={-5} width={s + 10} height={110} fill="#b87a5a" /><rect width={s} height={100} fill={op > 0.02 ? 'url(#g)' : '#7a4a36'} />{op > 0.02 && <g transform={`translate(46 52) scale(${0.5 + 0.5 * op}) rotate(${6 * wave(t, 2, n * 0.1)})`}>{IC(n)}</g>}<path d={`M0 0L${w} ${-sk}V${100 + sk}L0 100Z`} fill={a > 1.57 ? mix(c, '#ffffff', 0.35) : mix(c, '#2a1410', 0.22 * Math.sin(a))} stroke="#7a4a36" strokeWidth={1.5} />{a < 1.5 && <><path d={`M${w * 0.14} ${10 - sk * 0.1}H${w * 0.86}V90H${w * 0.14}Z`} fill="none" stroke={n % 5 === 3 ? '#e0705a' : '#fff4e4'} strokeWidth={3} opacity={0.75} /><circle cx={w * 0.82} cy={50} r={5} fill={n % 5 === 3 ? '#e0705a' : '#fff4e4'} /></>}</g>; })}
      <path d={`M${X0 + 60 + 2 * CW - 52} 980V866Q${X0 + 60 + 2 * CW} 806 ${X0 + 60 + 2 * CW + 52} 866V980Z`} fill="#8a3a30" /><path d={`M${X0 + 60 + 2 * CW - 40} 980V872Q${X0 + 60 + 2 * CW} 826 ${X0 + 60 + 2 * CW + 40} 872V980Z`} fill="#c9503f" /><circle cx={X0 + 60 + 2 * CW} cy={890} r={21} fill="none" stroke="#2f7a66" strokeWidth={11} /><circle cx={X0 + 60 + 2 * CW + 26} cy={930} r={5} fill="#ffd36a" />
      <path d={`M${X0 - 60} 984Q${X0 + 320} 950 ${X0 + 760} 984V1010H${X0 - 60}Z`} fill="#fdf6ea" /><Snow t={t} n={70} s={6} r={[3, 7]} c="#fdf6ea" />
    </Svg>
  );
};
