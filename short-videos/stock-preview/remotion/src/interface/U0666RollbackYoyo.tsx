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

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** yoyo turun dan kembali naik sebagai lambang undur versi. */
export const U0666RollbackYoyo: React.FC = () => { const t = useT(); const d = Math.pow(Math.abs(Math.sin(Math.PI * t * 2)), 0.75), y = 210 + d * 620, rot = d * 1800, lv = Math.round(d * 5);
  return <><Sv bg="#fff3dd"><defs><pattern id="z" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 20L15 6L30 20L45 6L60 20" stroke="#19b8c9" strokeWidth="6" fill="none" /></pattern><pattern id="d" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="5" fill="#e5308a" /><circle cx="26" cy="26" r="5" fill="#e5308a" /></pattern></defs><rect width={740} height={H} fill="#e5308a" /><path d="M740 0L860 0L620 1080H500Z" fill="#fff3dd" /><path d="M600 0H740L500 1080H360Z" fill="#19b8c9" /><rect x={1500} y={640} width={420} height={440} fill="url(#d)" /><path d="M1160 0H1920V250Z" fill="url(#z)" /><circle cx={1690} cy={430} r={130} fill="#ffc21c" /><path d="M1560 430A130 130 0 0 1 1690 300V430Z" fill="#221a3a" /><path d="M960 940l70 -120l70 120Z" fill="#19b8c9" stroke="#221a3a" strokeWidth={8} /><path d="M1330 120q40 -50 80 0t80 0t80 0" stroke="#221a3a" strokeWidth={15} fill="none" strokeDasharray="1 24" strokeLinecap="round" strokeDashoffset={-25 * 8 * t} />
    <g transform="translate(1180 210)">{ra(6, (i) => { const on = i === lv; return <g key={i} transform={`translate(${on ? -26 : 0} ${i * 124})`}><rect x={10} y={12} width={300} height={100} fill="#221a3a" /><rect width={300} height={100} fill={on ? '#ffc21c' : ['#fff', '#fff', '#fff', '#fff', '#fff', '#fff'][i]} stroke="#221a3a" strokeWidth={8} /><circle cx={52} cy={50} r={22} fill={on ? '#e5308a' : '#19b8c9'} stroke="#221a3a" strokeWidth={7} /><rect x={96} y={30} width={170 - i * 18} height={14} fill="#221a3a" /><rect x={96} y={58} width={110 + i * 8} height={14} fill="#221a3a" opacity={0.35} />{on && <path d="M-74 26L-22 50L-74 74Z" fill="#e5308a" stroke="#221a3a" strokeWidth={7} strokeLinejoin="round" />}</g>; })}</g>
    <path d={`M560 -10V${y}`} stroke="#221a3a" strokeWidth={6} /><path d="M520 0h80v52h-80Z" fill="#ffc21c" stroke="#221a3a" strokeWidth={8} />{ra(4, (i) => { const o = Math.cos(TAU * t * 2); return <path key={i} d={`M${410 + i * 100} ${y - Math.sign(Math.sin(TAU * t * 2)) * (190 + i % 2 * 30)}v${-Math.sign(Math.sin(TAU * t * 2)) * 80 * Math.abs(o)}`} stroke="#fff3dd" strokeWidth={12} strokeLinecap="round" opacity={Math.abs(o)} />; })}
    <g transform={`translate(560 ${y})`}><circle r={150} cx={14} cy={16} fill="#221a3a" /><g transform={`rotate(${rot})`}><circle r={150} fill="#ffc21c" stroke="#221a3a" strokeWidth={10} />{ra(8, (i) => <path key={i} d={pg([[0, 0], [Math.cos(i / 8 * TAU) * 142, Math.sin(i / 8 * TAU) * 142], [Math.cos((i + 0.5) / 8 * TAU) * 142, Math.sin((i + 0.5) / 8 * TAU) * 142]])} fill="#19b8c9" />)}<circle r={82} fill="#fff3dd" stroke="#221a3a" strokeWidth={9} /><path d="M-34 24A42 42 0 1 0 -40 -14M-64 -24L-40 -12L-26 -36" stroke="#e5308a" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><path d="M-112 -74A134 134 0 0 1 -40 -126" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
  </Sv><Gr a={0.06} /></>; };
