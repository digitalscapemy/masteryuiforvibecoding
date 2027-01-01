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

/** mesin pasta menggelek helaian laman web dari doh. */
export const U0672PastaRollerPages: React.FC = () => { const t = useT(); const K = '#211c18', P = '#f6ead0', B = '#2f5d8a'; const Pg: React.FC<{v: N}> = ({v}) => <g fill="none" stroke={K} strokeWidth={5}><rect x={-70} y={-48} width={140} height={96} rx={6} fill="#fff8e6" /><path d="M-70 -26H70" /><circle cx={-58} cy={-37} r={3.5} fill={B} /><circle cx={-46} cy={-37} r={3.5} fill={B} />{v === 0 ? <><rect x={-58} y={-14} width={52} height={50} fill={B} /><path d="M8 -8H56M8 8H48M8 24H56" /></> : v === 1 ? <><path d="M-58 -10H58" strokeWidth={12} stroke={B} /><rect x={-58} y={4} width={32} height={32} /><rect x={-16} y={4} width={32} height={32} /><rect x={26} y={4} width={32} height={32} /></> : <><rect x={-58} y={-14} width={116} height={28} fill={B} /><path d="M-58 26H20M-58 38H-6" /></>}</g>;
  const L = 1500, at = (d: N): N[] => { if (d < 300) return [1010 - d * 0.25, 640 + d * 0.82, 107]; const u = (d - 300); const x = 920 - u; return [x, 905 + 18 * Math.sin(x / 90) * Math.exp(-Math.max(0, 900 - x) / 300), 180]; };
  return <><Sv bg={P}>{ra(20, (i) => <path key={i} d={`M${i * 100} 0V720`} stroke="#ead9b4" strokeWidth={38} />)}<path d="M0 860H1920V1080H0Z" fill={B} />{ra(40, (i) => <path key={i} d={`M${(i * 131) % 1920 - 60} ${884 + (i * 37 % 190)}q60 -8 ${120 + i % 5 * 40} 0`} stroke={K} strokeWidth={4} fill="none" opacity={0.5} />)}<path d="M0 860H1920" stroke={K} strokeWidth={12} />
    <path d={`M1120 130C${1060 + wave(t, 2) * 14} 250 1090 330 1096 420H1160C1164 330 1190 240 1260 130Z`} fill="#fff8e6" stroke={K} strokeWidth={9} />{ra(6, (i) => <path key={i} d={`M1108 ${md(i / 6 + t * 3) * 280 + 140}h34`} stroke={K} strokeWidth={4} opacity={0.5} />)}
    <path d="M1060 560H980L900 900H-60V930H910Z" fill="none" /><g>{(() => { const top = ra(60, (i) => at(i / 59 * L)); return <><path d={pg([...top.map((p, i) => i < 13 ? [p[0] - 64, p[1]] : [p[0], p[1] - 46]), ...top.slice().reverse().map((p, i) => i > 46 ? [p[0] + 64, p[1]] : [p[0], p[1] + 62])])} fill="#fff8e6" stroke={K} strokeWidth={9} strokeLinejoin="round" /></>; })()}{ra(8, (i) => { const d = md(i / 8 + t * 2 / 8 * 3 / 3) * L; if (d < 430) return null; const p = at(d); return <g key={i} transform={`translate(${p[0]} ${p[1] + 8}) scale(1 .86)`}><Pg v={md(i - 0, 3) === 2 && i === 7 ? 1 : i % 2 ? 1 : 0} /></g>; })}</g>
    <g stroke={K} strokeWidth={10}><path d="M960 880L1000 660H1300L1340 880Z" fill="#cfd9e2" /><rect x={980} y={430} width={340} height={270} rx={20} fill="#e6edf2" />{ra(14, (i) => <path key={i} d={`M${1000 + i * 23} 660v28`} strokeWidth={5} />)}<circle cx={1090} cy={520} r={56} fill="#fff" /><circle cx={1204} cy={520} r={56} fill="#fff" />{[1090, 1204].map((x, k) => <g key={x} transform={`translate(${x} 520) rotate(${(k ? 1 : -1) * t * 360 * 4})`}>{ra(4, (i) => <path key={i} d="M0 -18V-44" strokeWidth={7} transform={`rotate(${i * 90})`} />)}<circle r={12} fill={B} /></g>)}<path d="M1040 606H1260" strokeWidth={7} /><path d="M1050 628H1230" strokeWidth={5} /></g>
    {(() => { const a = -t * TAU * 2, hx = 1400 + Math.cos(a) * 120, hy = 560 + Math.sin(a) * 120; return <g><path d="M1320 560H1400" stroke={K} strokeWidth={24} /><path d={`M1400 560L${hx} ${hy}`} stroke={K} strokeWidth={26} strokeLinecap="round" /><path d={`M${hx} ${hy}h94`} stroke={K} strokeWidth={46} strokeLinecap="round" /><path d={`M${hx + 10} ${hy}h80`} stroke="#c97b3a" strokeWidth={28} strokeLinecap="round" /><circle cx={1400} cy={560} r={20} fill="#fff" stroke={K} strokeWidth={9} /></g>; })()}
    <g transform="translate(1600 880)" stroke={K} strokeWidth={9}><path d="M-110 0C-130 -80 -70 -140 0 -140S130 -80 110 0Z" fill="#fff8e6" />{ra(7, (i) => <path key={i} d={`M${-76 + i * 22} ${-20 - i % 3 * 22}q12 -14 26 0`} strokeWidth={5} fill="none" />)}</g><g transform="translate(1780 900) rotate(-8)" stroke={K} strokeWidth={8}><ellipse rx={52} ry={66} fill="#fff" /></g>
  </Sv><Gr a={0.28} n={30000} c={['#f6ead0', '#211c18']} s={1.8} /></>; };
