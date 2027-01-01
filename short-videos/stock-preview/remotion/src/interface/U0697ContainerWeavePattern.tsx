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

/** corak anyaman kontena berlapis bergerak berselang. */
export const U0697ContainerWeavePattern: React.FC = () => { const t = useT(); const C = ['#e2452f', '#2456c9', '#ffc22e', '#f6f2e8', '#15204a']; const Ct: React.FC<{x: N; y: N; v: boolean; c: string; k: N}> = ({x, y, v, c, k}) => <g transform={`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x={-166} y={-64} width={346} height={146} rx={8} fill="#060b20" opacity={0.4} /><rect x={-176} y={-76} width={352} height={152} rx={8} fill={c} />{ra(15, (i) => <rect key={i} x={-160 + i * 21.8} y={-66} width={10} height={132} rx={3} fill="#060b20" opacity={0.14} />)}<path d="M-172 -70H172" stroke="#fff" strokeWidth={7} opacity={0.3} />{k % 3 === 0 && <g><circle r={44} fill={c === '#f6f2e8' ? '#15204a' : '#f6f2e8'} /><path d={['M-15 -17L21 0L-15 17Z', 'M-20 0L-5 15L22 -15', 'M0 -22V22M-22 0H22'][k % 9 / 3]} fill={k % 9 ? 'none' : c === '#f6f2e8' ? '#fff' : c} stroke={c === '#f6f2e8' ? '#fff' : c} strokeWidth={k % 9 ? 11 : 0} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>;
  const P = 1980; return <><Sv bg="#0e1738">{ra(6, (j) => { const d = j % 2 ? 1 : -1; return ra(7, (i) => { const x = md(i * 396 + j * 198 + d * t * 396 * 7, 396 * 7) - 396; const k = i * 3 + j * 5; return <Ct key={j + '-' + i} x={x} y={90 + j * 180} v={false} c={C[md(i * 2 + j, 5) === 4 ? 1 : md(i * 2 + j, 5)]} k={k} />; }); })}
    {ra(5, (j) => { const d = j % 2 ? -1 : 1, X = 198 + j * 396 - 20; return <g key={'v' + j}><rect x={X - 96} width={192} height={H} fill="#060b20" opacity={0.35} /><rect x={X - 88} width={176} height={H} fill="#0e1738" />{ra(5, (i) => { const y = md(i * 396 + j * 132 + d * t * 396 * 5, 396 * 5) - 396; const row = Math.round((y - 90) / 180); return <Ct key={i} x={X} y={y} v c={C[md(i + j * 2 + 2, 5)]} k={i + j * 2 + 1} />; })}</g>; })}
  </Sv><Gr a={0.06} /></>; };
