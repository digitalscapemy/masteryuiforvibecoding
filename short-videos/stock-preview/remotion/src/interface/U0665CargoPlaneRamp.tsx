import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** pelan kapal terbang kargo dimuatkan kotak binaan. */
export const U0665CargoPlaneRamp: React.FC = () => { const t = useT(); const s = {stroke: '#eef6ff', strokeWidth: 4, fill: 'none', strokeLinejoin: 'round' as const}; const at = (q: N): N[] => q < 0.42 ? [1840 - q / 0.42 * 420, 872 - Math.max(0, q / 0.42 * 420 - 40) * 0.395, q / 0.42 * 420 > 40 ? 21 : 0] : [1420 - (q - 0.42) / 0.58 * 860, 722, 0];
  return <Sv bg="#174a8c"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#8fbdf0" strokeOpacity=".28" strokeWidth="1.5" fill="none" /></pattern></defs><rect width={W} height={H} fill="url(#g)" /><rect x={36} y={36} width={1848} height={1008} {...s} strokeWidth={3} />
    <path d="M200 620C210 540 300 470 430 460H1380L1640 300L1730 290L1690 480L1560 560C1500 600 1440 690 1410 740H430C300 740 200 700 200 620Z" {...s} strokeWidth={7} fill="#1d569f" /><path d="M1640 300L1560 470H1690" {...s} /><path d="M1410 740L1830 905" {...s} strokeWidth={9} /><path d="M1400 560V736M1380 462L1400 560" {...s} strokeDasharray="14 10" />
    <path d="M430 480V722H1380M430 500H1370" {...s} strokeWidth={3} />{ra(15, (i) => <path key={i} d={`M${480 + i * 62} 480V722`} {...s} strokeWidth={2} opacity={0.5} />)}<path d="M230 580L330 510H400V590H250Z" {...s} fill="#2c6bb8" /><path d="M330 510V590M210 640H420" {...s} strokeWidth={3} />
    <path d="M560 740H1400L1440 760H520Z" {...s} /><path d="M0 912H1920" {...s} strokeWidth={5} />{ra(40, (i) => <path key={i} d={`M${i * 50} 912l-26 26`} {...s} strokeWidth={2} />)}{[330, 900, 990].map((x) => <g key={x}><path d={`M${x} 740V870`} {...s} strokeWidth={8} /><circle cx={x} cy={880} r={32} {...s} fill="#174a8c" /><circle cx={x} cy={880} r={12} {...s} /></g>)}
    {ra(9, (i) => { const q = md(i / 9 + t), [x, y, a] = at(q), o = Math.min(1, q * 20, (1 - q) * 14); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}><rect x={-40} y={-82} width={80} height={70} {...s} fill="#2c6bb8" /><path d={i % 3 === 0 ? 'M-22 -30L0 -66L22 -30Z' : i % 3 === 1 ? 'M-22 -64H22V-30H-22ZM-22 -52H22' : 'M-20 -46L-6 -32L22 -62'} {...s} strokeWidth={5} /><circle cx={-24} cy={-6} r={7} {...s} strokeWidth={3} /><circle cx={24} cy={-6} r={7} {...s} strokeWidth={3} /></g>; })}
    {[620, 1010].map((x, k) => <g key={x}><path d={`M${x - 90} 430Q${x - 96} 388 ${x - 60} 384H${x + 150}L${x + 190} 410L${x + 150} 436H${x - 60}Q${x - 88} 438 ${x - 90} 430Z`} {...s} fill="#1d569f" /><path d={`M${x - 90} 410h-26`} {...s} strokeWidth={9} /><g transform={`translate(${x - 116} 410)`}>{ra(4, (i) => { const c = Math.cos(TAU * (t * 10 + i / 4 + k * 0.1)); return <path key={i} d={`M-5 0L-9 ${c * 60}L0 ${c * 128}L9 ${c * 60}L5 0Z`} {...s} strokeWidth={3} fill="#4f8ed6" fillOpacity={0.5} />; })}<ellipse rx={13} ry={130} {...s} strokeWidth={1.5} strokeDasharray="8 8" /></g></g>)}<path d="M480 456L700 420H1240L1300 456" {...s} fill="#1d569f" />
    <path d="M200 980H1730M200 964v32M1730 964v32" {...s} strokeWidth={2.5} /><path d="M1500 180L1420 640" {...s} strokeWidth={2} /><circle cx={1500} cy={160} r={22} {...s} /><path d="M300 200L330 500" {...s} strokeWidth={2} /><circle cx={298} cy={178} r={22} {...s} />{ra(5, (i) => <rect key={i} x={360} y={130 + i * 24} width={[190, 140, 170, 110, 60][i]} height={9} rx={4} fill="#eef6ff" opacity={0.55} />)}{ra(4, (i) => <rect key={i} x={1560} y={130 + i * 24} width={[170, 120, 150, 80][i]} height={9} rx={4} fill="#eef6ff" opacity={0.55} />)}
  </Sv>; };
