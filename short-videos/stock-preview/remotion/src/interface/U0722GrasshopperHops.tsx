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

/** belalang melompat dari daun ke daun sebagai lompatan rangkaian. */
export const U0722GrasshopperHops: React.FC = () => { const t = md(useT() + 0.5); const LF: [N, N, N, N][] = [[-160, 700, 1, 8], [330, 640, 1, 6], [820, 500, 1, -5], [1300, 640, 1, 7], [1760, 460, 1, -6], [2140, 380, 1, 0]]; const n = 5, st = t * n, k = Math.min(4, Math.floor(st)), f = st - k, j = cl((f - 0.34) / 0.5), A = LF[k], B = LF[k + 1]; const x = lp(A[0], B[0], j), y = lp(A[1], B[1], j) - Math.sin(Math.PI * j) * 330 - 34, air = Math.sin(Math.PI * j), an = j > 0 && j < 1 ? lp(-34, 30, j) : 0, cr = f < 0.34 ? Math.sin(f / 0.34 * Math.PI) : 0; const K = '#1f3324';
  const bend = (i: N) => { let b = 0; if (i === 0) return 0; if (i === k && j === 0) b = 1; if (i === k + 1 && j === 1) b = 1; if (i === k && j > 0) b = Math.exp(-j * 5) * Math.cos(j * 16); if (i === k + 1 && j === 1) b = 1 + Math.exp(-(f - 0.84) * 20) * 0.6 * Math.sin((f - 0.84) * 60); return b; }; const Lf: React.FC<{x: N; y: N; b: N; a: N; c: string; s?: N}> = ({x, y, b, a, c, s = 1}) => <g transform={`translate(${x} ${y + b * 26}) rotate(${a + b * 4}) scale(${s})`}><path d="M-190 10C-120 -70 90 -80 210 0C90 66 -110 74 -190 10Z" fill={mx(c, '#12301f', 0.35)} transform="translate(4 14)" /><path d="M-190 10C-120 -70 90 -80 210 0C90 66 -110 74 -190 10Z" fill={c} /><path d="M-190 10C-120 -70 90 -80 210 0C90 -8 -100 -4 -190 10Z" fill="#fff" opacity={0.16} /><path d="M-190 10Q20 -12 210 0" stroke={mx(c, '#f4f0c0', 0.5)} strokeWidth={7} fill="none" />{ra(6, (q) => <path key={q} d={`M${-130 + q * 50} 3q22 -28 52 -36M${-130 + q * 50} 5q24 24 54 30`} stroke={mx(c, '#f4f0c0', 0.35)} strokeWidth={4} fill="none" />)}</g>;
  return <><Sv><defs><LG id="s" c={['#dfeecb', '#a9d0a0', '#4f8f6a']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1420} cy={210} r={130} fill="#f7ecb0" />{ra(13, (i) => <g key={i} transform={`translate(${i * 160 - 20} 1100) rotate(${-20 + i * 37 % 40 + wave(t, 1, i * 0.13) * 2})`}><path d={`M0 0C-50 ${-300 - i * 41 % 200} 20 ${-500 - i * 41 % 200} 70 ${-620 - i * 41 % 200}C70 ${-420} 50 -200 30 0Z`} fill={['#7fb58a', '#8fc295', '#6fa87f'][i % 3]} opacity={0.6} /></g>)}
    {LF.slice(0, 5).map(([a, b, , r], i) => <g key={i}><path d={`M${a - 150} ${b + 14 + bend(i) * 20}C${a - 230} ${b + 160} ${a - 170} ${b + 380} ${a - 210} 1100`} stroke="#3f7a4a" strokeWidth={17} fill="none" strokeLinecap="round" /><Lf x={a} y={b} b={bend(i)} a={r} c={['#5fa84f', '#6fb85a', '#4f9a55', '#79bd5a', '#5aa35f'][i]} /></g>)}
    <g transform={`translate(${x} ${y + bend(j < 1 ? k : k + 1) * (j === 0 || j === 1 ? 26 : 0) + cr * 12}) rotate(${an})`}>{air > 0.1 && <g opacity={air}>{[0, 1].map((q) => <path key={q} d={`M-20 -14C-60 ${-90 - wave(t, 30, q * 0.3) * 40} -150 ${-100 - wave(t, 30, q * 0.3) * 50} -190 ${-50 - wave(t, 30, q * 0.3) * 40}C-140 -20 -70 -6 -20 -10Z`} fill="#f4f0c0" opacity={0.7} stroke={K} strokeWidth={3} />)}</g>}
      <path d={air > 0.05 ? 'M-30 6L-130 20L-210 64' : `M-30 6L-96 ${-70 + cr * 18}L-130 32`} stroke={K} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={air > 0.05 ? 'M-30 6L-130 20L-210 64' : `M-30 6L-96 ${-70 + cr * 18}L-130 32`} stroke="#9ed04f" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={air > 0.05 ? 'M30 14L56 44M50 10L84 34' : 'M20 14L8 36M50 12L66 36'} stroke={K} strokeWidth={9} strokeLinecap="round" />
      <path d="M-140 4C-100 -30 0 -38 60 -30C74 -46 104 -48 114 -28C122 -6 108 14 84 18C10 30 -90 26 -140 4Z" fill="#8cc63f" stroke={K} strokeWidth={7} /><path d="M-130 4C-60 -20 20 -24 56 -18C10 6 -80 14 -130 4Z" fill="#5f9f2f" /><path d="M62 -28L60 18" stroke={K} strokeWidth={5} /><circle cx={94} cy={-24} r={11} fill={K} /><circle cx={97} cy={-28} r={4} fill="#fff" /><path d={`M104 -42Q150 -90 190 ${-96 + wave(t, 4) * 9}M98 -44Q130 -110 156 ${-130 + wave(t, 4, 0.2) * 9}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
    {air > 0.1 && ra(7, (q) => { const u = (q + 0.5) / 7 * j; return <circle key={q} cx={lp(A[0], B[0], u)} cy={lp(A[1], B[1], u) - Math.sin(Math.PI * u) * 330 - 34} r={5} fill="#f7ecb0" opacity={0.9} />; })}
    {ra(9, (i) => <g key={i} transform={`translate(${i * 240 - 20} 1110) rotate(${-26 + i * 53 % 52 + wave(t, 1, i * 0.17) * 3})`}><path d="M0 0C-70 -120 -30 -260 20 -330C60 -240 70 -110 40 0Z" fill={i % 2 ? '#1f5a3f' : '#2b6b45'} /><path d="M14 -10Q0 -160 20 -310" stroke="#6fae6a" strokeWidth={5} fill="none" opacity={0.6} /></g>)}
  </Sv><Gr a={0.13} s={2.3} n={38000} /></>; };
