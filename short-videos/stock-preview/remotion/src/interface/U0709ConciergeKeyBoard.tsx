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

/** papan kunci hotel, kunci yang betul berayun dan menyala. */
export const U0709ConciergeKeyBoard: React.FC = () => { const t = md(useT() + 0.085); const K = '#2f2618', nx = 7, ny = 3; const sel = [9, 4, 16, 12, 1, 18]; const act = (k: N) => Math.max(0, ...sel.map((s, i) => s === k ? pulse(t, (i + 0.5) / 6, 0.06) : 0));
  return <><Sv bg="#ece0c2"><defs><RG id="g" c="#ffc94a" a={0.95} m="#fff6cf" /><pattern id="hh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V9" stroke={K} strokeWidth="2.1" opacity=".55" /></pattern><pattern id="h2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 0V7" stroke={K} strokeWidth="1.8" opacity=".5" /></pattern></defs>{ra(40, (i) => <path key={i} d={`M${i * 50} 0V1080`} stroke={K} strokeWidth={1.6} opacity={i % 2 ? 0.14 : 0.24} />)}
    <rect x={120} y={80} width={1230} height={780} fill={K} opacity={0.3} transform="translate(20 22)" /><rect x={120} y={80} width={1230} height={780} fill="#3f6a55" stroke={K} strokeWidth={10} /><rect x={120} y={80} width={1230} height={780} fill="url(#h2)" /><rect x={152} y={112} width={1166} height={716} fill="#ece0c2" stroke={K} strokeWidth={6} /><path d="M120 80L735 20L1350 80Z" fill="#3f6a55" stroke={K} strokeWidth={10} strokeLinejoin="round" /><circle cx={735} cy={58} r={13} fill="#d9a845" stroke={K} strokeWidth={4} />
    {ra(ny, (j) => ra(nx, (i) => { const k = i + j * nx, x = 234 + i * 167, y = 160 + j * 232, a = act(k), sw = a * Math.sin(TAU * t * 14) * 15 + wave(t, 1, k * 0.13) * 1.5; return <g key={k}><rect x={x - 76} y={y - 30} width={152} height={218} fill={mx('#dccba0', '#fff3c4', a)} stroke={K} strokeWidth={4} /><path d={`M${x - 76} ${y - 30}h152v26h-152Z`} fill="url(#hh)" />{a > 0.02 && <circle cx={x} cy={y + 84} r={150} fill="url(#g)" opacity={a * 0.8} />}<g transform={`translate(${x} ${y}) rotate(${sw})`}><path d="M0 0V26" stroke={K} strokeWidth={4} /><circle cy={44} r={22} fill="none" stroke={K} strokeWidth={14} /><circle cy={44} r={22} fill="none" stroke={mx('#d9a845', '#ffe28a', a)} strokeWidth={7} /><path d="M0 66V146M0 118h22M0 138h28" stroke={K} strokeWidth={15} /><path d="M0 66V144M0 118h20M0 138h26" stroke={mx('#d9a845', '#ffe28a', a)} strokeWidth={8} /><g transform="rotate(18)"><path d="M14 60L-4 118Q20 132 44 118L30 60Z" fill={['#a8402f', '#3f6a55', '#2f4f6b'][k % 3]} stroke={K} strokeWidth={4} transform="translate(18 -6)" /></g></g><path d={`M${x - 9} ${y - 2}a9 9 0 1 0 18 0`} stroke={K} strokeWidth={6} fill="#d9a845" /></g>; }))}
    <path d="M0 940H1920V1080H0Z" fill="#8a5a2f" stroke={K} strokeWidth={9} /><path d="M0 940H1920V1080H0Z" fill="url(#h2)" /><path d="M0 916H1920V946H0Z" fill="#b5803f" stroke={K} strokeWidth={7} />
    <g transform="translate(1620 916)"><ellipse rx={150} ry={14} fill={K} opacity={0.35} /><path d="M-110 -14A110 110 0 0 1 110 -14Z" fill="#d9a845" stroke={K} strokeWidth={8} /><path d="M20 -122A110 110 0 0 1 110 -14H30Z" fill="url(#hh)" /><path d="M-76 -40A84 84 0 0 1 -30 -96" stroke="#fff3c4" strokeWidth={10} fill="none" strokeLinecap="round" /><rect x={-130} y={-20} width={260} height={22} rx={6} fill="#b5803f" stroke={K} strokeWidth={7} />{(() => { const b = pulse(md(t * 6), 0.18, 0.06); return <g><path d={`M0 -124V${-146 + b * 14}`} stroke={K} strokeWidth={10} /><circle cy={-150 + b * 14} r={14} fill="#ece0c2" stroke={K} strokeWidth={6} />{[1, 2, 3].map((q) => <path key={q} d={`M${-90 - q * 26} ${-130 - q * 10}A${150 + q * 26} ${150 + q * 26} 0 0 1 ${90 + q * 26} ${-130 - q * 10}`} stroke={K} strokeWidth={5} fill="none" opacity={pulse(md(t * 6), 0.2 + q * 0.07, 0.07)} />)}</g>; })()}</g>
  </Sv><Gr a={0.13} c={['#7a5a30', '#fff']} s={2} n={32000} /></>; };
