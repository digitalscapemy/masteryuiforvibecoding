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
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** mesin layan diri awan mengeluarkan fail. */
export const U0615FileVendor: React.FC = () => { const t = useT(); const U = 10, f = Math.floor(t * 60); const R: React.FC<{x: N; y: N; w: N; h: N; c: string; o?: N}> = ({x, y, w, h, c, o}) => <rect x={Math.round(x) * U} y={Math.round(y) * U} width={w * U} height={h * U} fill={c} opacity={o} />; const C = ['#ffd84d', '#ff6fae', '#58e0c0', '#6fa8ff'];
  const Fd = ({x, y, c}: {x: N; y: N; c: string}) => <><R x={x} y={y} w={4} h={2} c={mx(c, '#2a1050', 0.3)} /><R x={x} y={y + 1} w={9} h={6} c={c} /><R x={x + 1} y={y + 2} w={7} h={1} c="#fff" /></>;
  const Cl = ({x, y, c, s = 1}: {x: N; y: N; c: string; s?: N}) => <><R x={x + 4 * s} y={y} w={8 * s} h={3} c={c} /><R x={x + 2 * s} y={y + 2} w={16 * s} h={3} c={c} /><R x={x} y={y + 5} w={21 * s} h={4} c={c} /></>;
  const drop = md(t * 4), slot = Math.floor(t * 4) % 4, sx = 97 + slot * 16, sy = 40;
  return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="crispEdges" style={{position: 'absolute', background: '#1a0f3d'}}>{ra(6, (i) => <R key={i} x={0} y={i * 14} w={192} h={14} c={mx('#150a35', '#4a2178', i / 5)} />)}{ra(40, (i) => <R key={i} x={i * 47 % 190} y={i * 29 % 60} w={1} h={1} c={(f + i * 7) % 30 < 15 ? '#fff' : '#8d6fd0'} />)}
    {ra(12, (i) => <React.Fragment key={i}><R x={i * 17 - 3} y={50 - (i * 13 % 22)} w={15} h={60} c={i % 2 ? '#2b1658' : '#341c68'} />{ra(8, (j) => <R key={j} x={i * 17 + (j % 2) * 6} y={54 - (i * 13 % 22) + Math.floor(j / 2) * 7} w={3} h={3} c={(i * 3 + j + Math.floor(t * 10)) % 5 ? '#241250' : '#ffd84d'} />)}</React.Fragment>)}
    <Cl x={md(t, 1) * 220 - 25} y={12} c="#8d6fd0" /><Cl x={md(t + 0.5, 1) * 220 - 25} y={26} c="#6a4db3" />
    <R x={0} y={92} w={192} h={16} c="#120828" />{ra(24, (i) => <R key={i} x={i * 8 + (i % 2)} y={95 + (i % 3) * 4} w={6} h={1} c="#3b2270" />)}<R x={88} y={95} w={74} h={4} c="#ff6fae" o={0.35} />
    <R x={86} y={18} w={76} h={76} c="#0d0620" /><R x={87} y={19} w={74} h={74} c="#f0f4ff" /><R x={87} y={19} w={3} h={74} c="#b7c2ee" /><R x={90} y={22} w={68} h={12} c="#ff6fae" /><Cl x={113} y={23} c={f % 20 < 10 ? '#fff' : '#ffe3f0'} />
    <R x={92} y={37} w={64} h={34} c="#25104f" />{ra(8, (i) => { const r = Math.floor(i / 4), c = i % 4, x = 95 + c * 16; const push = r === 0 && c === slot ? Math.floor(cl(drop * 5) * 3) : 0; return <React.Fragment key={i}>{!(r === 0 && c === slot && drop > 0.25 && drop < 0.85) && <Fd x={x + 1} y={sy + r * 16 + (push > 2 ? 1 : 0)} c={C[(i + r) % 4]} />}<R x={x - 1} y={sy + 9 + r * 16} w={14} h={2} c="#8f9ad0" />{ra(4, (j) => <R key={j} x={x - 1 + ((j * 4 + (r === 0 && c === slot ? Math.floor(drop * 12) : 0)) % 14)} y={sy + 8 + r * 16} w={2} h={1} c="#dbe2ff" />)}</React.Fragment>; })}
    {drop > 0.25 && drop < 0.62 && <Fd x={sx} y={sy + Math.pow((drop - 0.25) / 0.37, 2) * 38} c={C[slot]} />}<R x={92} y={37} w={2} h={34} c="#6fa8ff" o={0.5} />
    <R x={96} y={76} w={56} h={14} c="#25104f" /><R x={98} y={78} w={52} h={11} c="#0d0620" />{drop > 0.62 && <Fd x={118 + (drop > 0.9 ? 60 * 0 : 0)} y={80} c={C[slot]} />}{drop <= 0.3 && <Fd x={118} y={80} c={C[(slot + 3) % 4]} />}
    <R x={164} y={30} w={2} h={62} c="#0d0620" /><R x={161} y={40} w={6} h={10} c="#58e0c0" /><R x={162} y={42 + (f % 30 < 15 ? 0 : 2)} w={4} h={2} c="#0d0620" />
    <R x={20} y={74} w={2} h={20} c="#8d6fd0" /><R x={14} y={66} w={14} h={9} c="#58e0c0" /><R x={15} y={67} w={12} h={7} c={f % 30 < 15 ? '#123' : '#1d4a50'} /><Cl x={17} y={67} c="#58e0c0" s={0.34} /></svg>; };
