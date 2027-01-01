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

/** dram penapis berputar memisahkan kiub rosak. */
export const U0669QualityTrommel: React.FC = () => { const t = useT(); const r = mulberry32(8); const K = '#25335f'; const pa = ra(26, (i) => ({o: r(), bad: i % 4 === 1, l: r(), c: ['#3f7fe8', '#ffc53a', '#39c0a8'][i % 3], k: r()}));
  const Cb: React.FC<{x: N; y: N; a: N; c: string; bad: boolean}> = ({x, y, a, c, bad}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-25} y={-25} width={50} height={50} rx={9} fill={bad ? '#ff5f86' : c} stroke={K} strokeWidth={6} />{bad ? <path d="M-24 -6L-6 4L4 -12L24 2M-8 24L-2 4" stroke={K} strokeWidth={5} fill="none" /> : <path d="M-10 0L-2 9L12 -8" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>;
  const pos = (p: (typeof pa)[0], q: N): N[] => { const bx = 0.25 + p.l * 0.3; if (q < 0.1) return [330, 130 + Math.pow(q / 0.1, 2) * 310, q * 900]; const x = 340 + (q - 0.1) / 0.7 * 1020, ph = TAU * (q * 9 + p.k); if (p.bad && q > bx) { const u = Math.min(1, (q - bx) / 0.12), x0 = 340 + (bx - 0.1) / 0.7 * 1020; return [x0 + u * 60, 560 + u * u * 330, u * 260]; } if (q < 0.8) return [x + Math.sin(ph) * 16, 548 - Math.abs(Math.cos(ph)) * 96, q * 2400]; const u = (q - 0.8) / 0.2; return u < 0.35 ? [1360 + u / 0.35 * 110, 548 + Math.pow(u / 0.35, 2) * 226, 1920 + u * 400] : [1470 + (u - 0.35) / 0.65 * 560, 774, 2160]; };
  return <><Sv bg="#cfe8ff"><rect y={930} width={W} height={150} fill="#8fbdf0" />{ra(7, (i) => <g key={i}><rect x={i * 290 + 30} y={60} width={190} height={130} rx={12} fill="#fff" opacity={0.55} /><path d={`M${i * 290 + 125} 60v130M${i * 290 + 30} 125h190`} stroke="#cfe8ff" strokeWidth={8} /></g>)}
    <path d="M230 90H430L390 250V330H270V250Z" fill="#ffc53a" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M360 340H1330V640H360Z" fill="#f4f9ff" /><g>{pa.map((p, i) => { const q = md(p.o + i / 26 + t), P = pos(p, q); return (!p.bad || q < 0.25 + p.l * 0.3 + 0.12) && <Cb key={i} x={P[0]} y={P[1]} a={P[2]} c={p.c} bad={p.bad} />; })}</g>
    <path d="M230 90H430L390 250V330H270V250Z" fill="none" stroke={K} strokeWidth={9} strokeLinejoin="round" />
    <path d="M360 340H1330V640H360Z" fill="none" stroke={K} strokeWidth={10} />{ra(28, (i) => { const a = TAU * (i / 28 + t), c = Math.cos(a); return c > 0 && <path key={i} d={`M360 ${490 - Math.sin(a) * 148}H1330`} stroke={K} strokeWidth={3 + c * 3} opacity={0.5} />; })}{ra(16, (i) => <path key={i} d={`M${420 + i * 58} 340V640`} stroke={K} strokeWidth={4} opacity={0.28} />)}
    {[360, 680, 1010, 1330].map((x) => <rect key={x} x={x - 20} y={324} width={40} height={332} rx={16} fill="#ff5f86" stroke={K} strokeWidth={8} />)}{[680, 1010].map((x) => <g key={x}><circle cx={x} cy={700} r={42} fill="#39c0a8" stroke={K} strokeWidth={8} /><path d="M-24 0H24M0 -24V24" stroke={K} strokeWidth={6} transform={`translate(${x} 700) rotate(${-t * 360 * 4})`} /></g>)}<path d="M560 742H1130L1180 930H510Z" fill="#3f7fe8" stroke={K} strokeWidth={9} opacity={0} />
    <path d="M470 850H1190L1150 960H510Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" />{ra(9, (i) => <Cb key={i} x={560 + i * 66} y={852 - (i % 2) * 16} a={i * 37} c="#fff" bad />)}<path d="M470 866H1190L1150 960H510Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M810 890l44 44m0 -44l-44 44" stroke="#ff5f86" strokeWidth={13} strokeLinecap="round" />
    <rect x={1400} y={806} width={560} height={40} rx={20} fill="#fff" stroke={K} strokeWidth={8} />{ra(8, (i) => <g key={i} transform={`translate(${1430 + i * 74} 826)`}><circle r={11} fill={K} /></g>)}<path d="M1480 846V930M1780 846V930" stroke={K} strokeWidth={14} /><path d="M600 700V742M1090 742V700" stroke={K} strokeWidth={0} />
  </Sv><Gr a={0.04} /></>; };
