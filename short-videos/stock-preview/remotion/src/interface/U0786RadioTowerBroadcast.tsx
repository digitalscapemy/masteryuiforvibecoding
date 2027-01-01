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

/** menara penyiar menghantar gelombang kepada penerima di bumbung. */
export const U0786RadioTowerBroadcast: React.FC = () => { const t = useT(); const R = '#d42a1e', K = '#17130f', Cm = '#f0e2c4', tx = 1290, ty = 230; const rf: N[][] = [[760, 800, 170], [960, 730, 150], [1560, 760, 160], [1750, 690, 190]]; return <><Sv bg={Cm}><path d={pg([[tx, ty], [-100, 560], [-100, 1180], [700, 1180]])} fill={R} /><path d={pg([[tx, ty], [1980, -60], [1980, 420]])} fill={R} opacity={0.9} /><circle cx={tx} cy={ty + 150} r={330} fill={K} /><circle cx={tx} cy={ty + 150} r={296} fill={Cm} /><path d={`M${tx} ${ty - 146}A296 296 0 0 1 ${tx} ${ty + 446}Z`} fill={R} />
    {ra(5, (i) => { const q = md(t * 2 + i / 5), r = 50 + q * 1050; return <g key={i} fill="none" stroke={K} strokeWidth={lp(24, 7, q)} opacity={Math.min(1, (1 - q) * 2.2, q * 12)}>{[[-0.5, 0.42], [Math.PI - 0.42, Math.PI + 0.5]].map(([a, b], k) => <path key={k} d={`M${tx + Math.cos(a) * r} ${ty + Math.sin(a) * r}A${r} ${r} 0 0 1 ${tx + Math.cos(b) * r} ${ty + Math.sin(b) * r}`} />)}</g>; })}
    <path d="M-20 1100V930H240V880H420V960H560V1100Z" fill={K} /><path d="M1120 1100L1120 900H1460V1100Z" fill={K} />{rf.map(([x, y, w], i) => { const ds = Math.hypot(x - tx, y - 90 - ty), h = md(t * 2 - (ds - 50) / 1050, 0.2) / 0.2, p = Math.exp(-h * 4), rt = Math.atan2(ty - y + 90, tx - x) * 57.3 + wave(t, 1, i * 0.25) * 9; return <g key={i}><path d={`M${x - w / 2} 1100V${y}H${x + w / 2}V1100Z`} fill={i % 2 ? R : K} /><path d={`M${x + w / 2 - 34} 1100V${y}H${x + w / 2}V1100Z`} fill={i % 2 ? K : R} />{ra(3, (r) => ra(2, (c) => <rect key={r + '-' + c} x={x - w / 2 + 22 + c * 42} y={y + 40 + r * 84} width={24} height={48} fill={Cm} opacity={p > 0.5 && (r + c) % 2 ? 1 : 0.75} />))}<path d={`M${x} ${y}V${y - 70}M${x - 30} ${y}L${x} ${y - 46}L${x + 30} ${y}`} stroke={K} strokeWidth={11} fill="none" /><g transform={`translate(${x} ${y - 84}) rotate(${rt})`}><path d="M10 -60A70 70 0 0 0 10 60Q-44 40 -44 0T10 -60Z" fill={Cm} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-10 0H46" stroke={K} strokeWidth={9} /><circle cx={50} r={12 + p * 12} fill={p > 0.35 ? '#ffffff' : R} stroke={K} strokeWidth={6} /></g></g>; })}
    <g stroke={K} fill="none"><path d={`M${tx - 14} ${ty + 30}L${tx - 130} 900M${tx + 14} ${ty + 30}L${tx + 130} 900`} strokeWidth={22} />{ra(8, (i) => { const a = i / 8, b = (i + 1) / 8, y = (q: N) => ty + 30 + q * q * 0.35 * 640 + q * 0.65 * 640, hw = (q: N) => 14 + (y(q) - ty - 30) / (870 - ty) * 116; return <path key={i} d={`M${tx - hw(a)} ${y(a)}L${tx + hw(b)} ${y(b)}M${tx + hw(a)} ${y(a)}L${tx - hw(b)} ${y(b)}M${tx - hw(b)} ${y(b)}H${tx + hw(b)}`} strokeWidth={9} />; })}<path d={`M${tx} ${ty + 40}V${ty - 120}`} strokeWidth={15} /><path d={`M${tx - 46} ${ty - 20}H${tx + 46}M${tx - 32} ${ty - 64}H${tx + 32}`} strokeWidth={10} /></g><circle cx={tx} cy={ty - 124} r={22 + 7 * wave(t, 10)} fill={R} stroke={K} strokeWidth={9} /><path d={pg([[60, 1010], [520, 640], [548, 672], [100, 1040]])} fill={K} opacity={0} />
  </Sv><Gr a={0.2} s={2} n={3} /></>; };
