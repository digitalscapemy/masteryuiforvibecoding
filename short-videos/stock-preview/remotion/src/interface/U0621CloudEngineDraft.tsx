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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

const gr = (n: N, r: N, k = 0.16) => { const p: N[][] = []; for (let i = 0; i < n; i++) for (const [o, q] of [[-0.27, 1 - k / 2], [-0.15, 1 + k / 2], [0.15, 1 + k / 2], [0.27, 1 - k / 2]]) { const a = TAU * (i + o) / n; p.push([Math.cos(a) * r * q, Math.sin(a) * r * q]); } return pg(p); };

/** pelan enjin awan dengan gear dan omboh. */
export const U0621CloudEngineDraft: React.FC = () => { const t = useT(); const s = {stroke: '#eaf4ff', strokeWidth: 4, fill: 'none'}; const d = cd(1060, 540, 7, 21); const G: React.FC<{x: N; y: N; n: N; r: N; a: N}> = ({x, y, n, r, a}) => <g transform={`translate(${x} ${y})`} {...s}><circle r={r * 1.16} strokeWidth={1.5} strokeDasharray="10 8" opacity={0.6} /><g transform={`rotate(${a})`}><path d={gr(n, r)} fill="#1a4f94" /><circle r={r * 0.68} strokeWidth={2} /><circle r={r * 0.2} fill="#0f3a75" />{ra(5, (i) => <circle key={i} cx={Math.cos(TAU * i / 5) * r * 0.44} cy={Math.sin(TAU * i / 5) * r * 0.44} r={r * 0.13} strokeWidth={2.5} />)}</g><path d={`M${-r * 1.35} 0H${r * 1.35}M0 ${-r * 1.35}V${r * 1.35}`} strokeWidth={1.2} strokeDasharray="22 6 4 6" /></g>;
  const a = t * 360, th = TAU * t * 2, cx = 1010, cy = 690, cr = 60, px = cx + 300; const jx = cx + Math.cos(th) * cr, jy = cy + Math.sin(th) * cr, pist = jx + Math.sqrt(230 * 230 - (jy - cy) ** 2);
  return <Sv bg="#123f80"><defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#5f93d6" strokeOpacity=".35" strokeWidth="1.2" fill="none" /></pattern><pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#7fb0ec" strokeOpacity=".4" strokeWidth="2.4" fill="none" /></pattern><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#eaf4ff" strokeWidth="2" opacity=".5" /></pattern></defs><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#g2)" />
    <rect x={40} y={40} width={1840} height={1000} {...s} strokeWidth={3} /><path d="M1480 1040V880H1880M1480 960H1880M1680 880V1040" {...s} strokeWidth={3} />{ra(4, (i) => <rect key={i} x={1504 + (i % 2) * 200} y={908 + Math.floor(i / 2) * 80} width={110 + i * 12} height={12} rx={6} fill="#eaf4ff" opacity={0.6} />)}
    <g transform="translate(760 850)"><path d={d} {...s} strokeWidth={7} fill="#123f80" /><path d={d} {...s} strokeWidth={2} transform="translate(0 -16) scale(.95 .93)" strokeDasharray="16 8" strokeDashoffset={-24 * 6 * t} /></g>
    <G x={520} y={650} n={24} r={130} a={a} /><G x={520 + 196} y={650 - 65} n={16} r={86.6} a={-a * 1.5 + 11.25 - 18} /><G x={620} y={440} n={12} r={66} a={-a * 2 + 4} />
    <circle cx={cx} cy={cy} r={cr + 34} {...s} fill="#1a4f94" /><path d={`M${cx} ${cy}L${jx} ${jy}`} {...s} strokeWidth={22} /><path d={`M${jx} ${jy}L${pist} ${cy}`} {...s} strokeWidth={12} strokeLinecap="round" /><circle cx={jx} cy={jy} r={13} {...s} fill="#123f80" /><circle cx={cx} cy={cy} r={14} {...s} fill="#123f80" />
    <rect x={cx + 150} y={cy - 64} width={270} height={12} fill="url(#h)" {...s} /><rect x={cx + 150} y={cy + 52} width={270} height={12} {...s} fill="url(#h)" /><rect x={pist - 20} y={cy - 48} width={64} height={96} {...s} fill="#1a4f94" /><path d={`M${pist + 2} ${cy - 48}v96M${pist + 20} ${cy - 48}v96`} {...s} strokeWidth={2} />
    {ra(3, (i) => <rect key={i} x={830 + i * 92} y={450 + (i % 2) * 20} width={70} height={92 - (i % 2) * 20} rx={6} {...s} />)}{ra(9, (i) => <rect key={i} x={840 + (i % 3) * 92} y={468 + Math.floor(i / 3) * 24} width={34} height={8} fill="#8fd0ff" opacity={wave(t, 3, i * 0.13) > 0 ? 1 : 0.25} />)}
    <path d="M230 900H1290M230 880v40M1290 880v40" {...s} strokeWidth={2} /><path d="M1390 300V850M1370 300h40M1370 850h40" {...s} strokeWidth={2} /><path d="M1000 470L1480 300H1620" {...s} strokeWidth={2} /><circle cx={1000} cy={470} r={6} fill="#eaf4ff" /><g transform="translate(1690 300)"><circle r={60} {...s} /><path d={`M0 0L${44 * Math.cos(wave(t, 2) * 1.1 - 1.57)} ${44 * Math.sin(wave(t, 2) * 1.1 - 1.57)}`} {...s} strokeWidth={5} />{ra(9, (i) => <path key={i} d="M0 -58V-46" {...s} transform={`rotate(${-120 + i * 30})`} />)}</g>
  </Sv>; };
