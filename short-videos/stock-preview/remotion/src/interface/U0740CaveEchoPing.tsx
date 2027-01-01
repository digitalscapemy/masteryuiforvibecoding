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

/** gua dengan pemancar memantul gelombang di antara dua dinding. */
export const U0740CaveEchoPing: React.FC = () => { const t = md(useT() + 0.12); const v = md(t * 2), K = '#1f2f4a'; const go = cl(v / 0.46), rt = cl((v - 0.48) / 0.46); const S = [360, 640], T = [1560, 640]; const ring = (x: N, y: N, q: N, d: N, c: string, k: string) => q > 0 && q < 1 && ra(3, (i) => { const r = q * 1190 - i * 46; return r > 10 && <path key={k + i} d={`M${x + d * Math.cos(0.5) * r} ${y - Math.sin(0.5) * r}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${x + d * Math.cos(0.5) * r} ${y + Math.sin(0.5) * r}`} stroke={c} strokeWidth={15 - i * 3} fill="none" strokeLinecap="round" opacity={(1 - i * 0.28) * (1 - q * 0.35)} />; });
  return <><Sv bg="#2f8f86"><path d="M-20 -20H1940V1100H-20Z" fill="#245f6b" /><path d="M120 560C80 340 200 200 420 210C560 120 760 160 900 190C1100 110 1300 150 1440 210C1680 180 1840 340 1800 560C1850 760 1720 900 1480 890C1240 960 980 900 820 920C600 960 420 930 300 880C140 860 100 720 120 560Z" fill="#3fb5a0" /><path d="M210 570C190 400 280 290 460 300C600 230 760 250 900 270C1080 210 1280 240 1420 300C1620 290 1740 420 1710 570C1740 740 1640 820 1460 810C1240 860 980 820 820 836C620 860 450 840 340 800C220 780 190 690 210 570Z" fill="#6fd0b5" />
    {ra(60, (i) => { const x = md(i * 0.7548) * W, y = md(i * 0.5698) * H, e = Math.hypot((x - 960) / 860, (y - 560) / 390); return e > 1.12 && <path key={i} d={`M${x} ${y}l26 -12l20 16l-14 20l-26 -4Z`} fill={i % 2 ? '#1d5260' : '#2f7582'} />; })}
    {ra(11, (i) => { const x = 440 + i * 108, h = 70 + (i * 53 % 110), w = 30 + i % 3 * 9, y = 262 - Math.sin(i * 1.2) * 20; return <g key={i}><path d={`M${x - w} ${y}L${x + 3} ${y + h}L${x + w} ${y}Z`} fill="#245f6b" /><path d={`M${x + 4} ${y}L${x + 3} ${y + h}L${x + w} ${y}Z`} fill="#1d5260" />{(() => { const p = md(t * 2 + i * 0.37); return p < 0.5 && i % 2 === 0 && <circle cx={x + 3} cy={y + h + p * p * 4 * (840 - y - h)} r={6} fill="#d9fff2" />; })()}</g>; })}{ra(8, (i) => { const x = 500 + i * 140, h = 36 + (i * 41 % 60); return <path key={i} d={`M${x - 30} 846L${x} ${846 - h}L${x + 30} 846Z`} fill="#245f6b" />; })}
    {ring(S[0] + 40, S[1], go, 1, '#ff5f4a', 'a')}{ring(T[0], T[1], rt, -1, '#fff6d0', 'b')}
    <g transform={`translate(${S[0]} ${S[1]})`}><path d="M-60 180L-20 30H20L60 180Z" fill={K} /><path d="M-44 120H44M-34 80H34" stroke="#6fd0b5" strokeWidth={9} /><g transform={`scale(${1 + pulse(v, 0.02, 0.05) * 0.16 + pulse(v, 0.96, 0.03) * 0.16})`}><path d="M-10 -78A78 78 0 0 1 -10 78L30 44V-44Z" fill="#ff5f4a" stroke={K} strokeWidth={10} strokeLinejoin="round" /><circle cx={44} r={19} fill="#fff6d0" stroke={K} strokeWidth={9} /><path d="M10 0H30" stroke={K} strokeWidth={10} /></g><g transform="translate(0 -170)"><rect x={-90} y={-46} width={180} height={72} rx={20} fill="#fff" stroke={K} strokeWidth={9} /><rect x={-66} y={-22} width={Math.max(14, 132 * (v < 0.95 ? v / 0.95 : 1))} height={24} rx={12} fill={v > 0.94 ? '#35c27a' : '#ff5f4a'} /><path d="M-16 26L0 50L16 26Z" fill="#fff" stroke={K} strokeWidth={8} /></g></g>
    <g transform={`translate(${T[0] + pulse(v, 0.47, 0.03) * 16} ${T[1]})`}><path d="M0 -170L90 -130L130 0L90 130L0 170L-40 90L-20 0L-50 -90Z" fill="#245f6b" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -170L-50 -90L-20 0L30 -60Z" fill="#3a8492" /><path d="M-20 0L-40 90L0 170L40 70Z" fill="#2f7582" />{v > 0.45 && v < 0.6 && ra(6, (i) => { const q = (v - 0.45) / 0.15, a = Math.PI * (0.65 + i * 0.14); return <path key={i} d={`M${-50 + Math.cos(a) * (30 + q * 60)} ${Math.sin(a) * (30 + q * 90)}l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke="#fff6d0" strokeWidth={9} strokeLinecap="round" opacity={1 - q} />; })}</g>
    {[[900, 520], [1180, 480], [700, 500]].map(([x, y], i) => { const fl2 = wave(t, 7, i * 0.3) * 14, xx = x + wave(t, 1, i * 0.3) * 90, yy = y + wave(t, 2, i * 0.2) * 26; return <g key={i} transform={`translate(${xx} ${yy})`}><path d={`M0 0Q-20 ${-24 - fl2} -52 ${-10 - fl2}Q-40 2 -34 14Q-20 4 -10 14L0 20L10 14Q20 4 34 14Q40 2 52 ${-10 - fl2}Q20 ${-24 - fl2} 0 0Z`} fill={K} /><path d="M-8 -2L-10 -16L-2 -8L2 -8L10 -16L8 -2Z" fill={K} /></g>; })}
  </Sv><Gr a={0.05} /></>; };
