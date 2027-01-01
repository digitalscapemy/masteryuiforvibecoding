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

/** baldi ditarik dari perigi mengandungi kiub data. */
export const U0759DataWellBucket: React.FC = () => { const t = md(useT() + 0.3); const u = hold(t, 0.06, 0.4, 0.6, 0.94), K = '#1d1a17', P = '#f2e6cb', B = '#2f6fa8', by = lp(760, 440, u), full = t > 0.03 && t < 0.76, tip = hold(t, 0.44, 0.5, 0.54, 0.6), rt = u * 5 * 360;
  return <><Sv bg={P}>{ra(18, (i) => <path key={i} d={`M0 ${40 + i * 34}` + ra(13, (k) => `q40 ${(i + k) % 2 ? 7 : -7} 80 0t80 0`).join('')} stroke={B} strokeWidth={2 + i * 0.42} fill="none" opacity={0.5} />)}<circle cx={1520} cy={270} r={130} fill={P} /><circle cx={1520} cy={270} r={112} fill="#e0892f" />{ra(8, (i) => { const y = -90 + i * 26, w = Math.sqrt(112 * 112 - y * y); return <path key={i} d={`M${1520 - w} ${270 + y}h${w * 2}`} stroke={P} strokeWidth={2 + i} />; })}
    <path d="M0 720Q400 600 820 680T1500 640T1920 700V1080H0Z" fill={K} />{ra(44, (i) => <path key={i} d={`M${md(i * 0.7548) * W} ${760 + md(i * 0.5698) * 290}q30 -12 64 0`} stroke={P} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />)}{[[1420, 650, 1], [1700, 670, 1.3], [180, 660, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 1.5})`}><path d="M-8 10V-90H8V10Z" fill={K} /><path d="M0 -220C60 -180 70 -100 40 -66H-40C-70 -100 -60 -180 0 -220Z" fill={K} stroke={P} strokeWidth={6} />{ra(6, (k) => <path key={k} d={`M${-34 + k * 4} ${-90 - k * 20}q${30 - k * 3} 14 ${66 - k * 8} 0`} stroke={P} strokeWidth={4.5} fill="none" />)}</g>)}
    <g transform="translate(900 0)"><path d="M-240 760V330M240 760V330" stroke={K} strokeWidth={46} /><path d="M-240 760V330M240 760V330" stroke={P} strokeWidth={6} strokeDasharray="44 14" /><path d="M-330 350L0 150L330 350L296 384L0 206L-296 384Z" fill={B} stroke={K} strokeWidth={13} strokeLinejoin="round" />{ra(7, (i) => <path key={i} d={`M${-270 + i * 42} ${346 - i * 25}l24 30M${270 - i * 42} ${346 - i * 25}l-24 30`} stroke={P} strokeWidth={6} />)}
      <rect x={-250} y={366} width={500} height={56} rx={26} fill="#b5733a" stroke={K} strokeWidth={11} />{ra(9, (i) => <path key={i} d={`M${-90 + i * 22} ${370 + 0}l${12} 48`} stroke={K} strokeWidth={7} />)}{ra(4, (i) => { const a = (rt / 360 + i / 4) * TAU; return Math.cos(a) > 0 && <path key={i} d={`M-230 ${394 + Math.sin(a) * 24}H-110M110 ${394 + Math.sin(a) * 24}H230`} stroke={K} strokeWidth={4} opacity={0.6} />; })}{(() => { const a = rt / 180 * Math.PI, hy = 394 + Math.sin(a) * 90; return <g><path d={`M250 394H300L320 ${hy}H400`} stroke={K} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M250 394H300L320 ${hy}`} stroke="#b5733a" strokeWidth={12} fill="none" strokeLinejoin="round" /><path d={`M344 ${hy}H396`} stroke={B} strokeWidth={17} strokeLinecap="round" /></g>; })()}
      <path d={`M0 420V${by - 76}`} stroke={K} strokeWidth={13} /><path d={`M0 420V${by - 76}`} stroke="#e0b46a" strokeWidth={6} strokeDasharray="12 8" />
      <g transform={`translate(0 ${by}) rotate(${wave(t, 3) * 3 + tip * 0}) `}><path d="M-84 -10Q0 -140 84 -10" stroke={K} strokeWidth={11} fill="none" />{full && ra(5, (i) => <g key={i} transform={`translate(${-54 + i * 27} ${-24 - (i % 2) * 24 - (i === 2 ? 20 : 0)}) rotate(${i * 23})`}><rect x={-21} y={-21} width={42} height={42} rx={4} fill={i % 2 ? '#e0892f' : P} stroke={K} strokeWidth={6} /><path d="M-10 -4H10M-10 7H4" stroke={K} strokeWidth={4} /></g>)}{full && ra(6, (i) => <path key={i} d={`M${Math.cos(Math.PI * (1.15 + i * 0.14)) * 110} ${-20 + Math.sin(Math.PI * (1.15 + i * 0.14)) * 100}l${Math.cos(Math.PI * (1.15 + i * 0.14)) * 34} ${Math.sin(Math.PI * (1.15 + i * 0.14)) * 34}`} stroke={K} strokeWidth={9} strokeLinecap="round" opacity={u > 0.5 ? 0.5 + 0.5 * wave(t, 6, i * 0.2) : 0} />)}<path d="M-92 -14H92L70 110H-70Z" fill="#b5733a" stroke={K} strokeWidth={11} strokeLinejoin="round" />{ra(6, (i) => <path key={i} d={`M${-62 + i * 25} -8L${-48 + i * 19} 104`} stroke={K} strokeWidth={5} />)}<path d="M-88 14H88M-76 80H76" stroke={K} strokeWidth={11} /></g>
      <path d="M-300 720H300L280 1000H-280Z" fill={P} stroke={K} strokeWidth={13} strokeLinejoin="round" />{ra(4, (r) => ra(6, (c) => <rect key={r + '-' + c} x={-284 + c * 96 + (r % 2) * -44 + 6} y={738 + r * 64} width={86} height={54} rx={13} fill={(r * 3 + c) % 4 === 0 ? B : P} stroke={K} strokeWidth={7} />))}<path d="M-330 700H330V738H-330Z" fill={P} stroke={K} strokeWidth={12} strokeLinejoin="round" />{ra(8, (i) => <path key={i} d={`M${-290 + i * 82} 704v30`} stroke={K} strokeWidth={6} />)}<path d="M-318 720V1010H-400V720ZM318 720V1010H400V720Z" fill={K} opacity={0.0} /></g>
  </Sv><Gr a={0.28} n={30000} c={['#f2e6cb', '#1d1a17']} s={1.9} /></>; };
