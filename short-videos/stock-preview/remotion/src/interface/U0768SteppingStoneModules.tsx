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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** batu pijak naik dari sungai menyambung dua tebing platform. */
export const U0768SteppingStoneModules: React.FC = () => { const t = md(useT() + 0.5); const n = 7, pt = ra(n, (i) => [470 + i * 164, 700 + Math.sin(i * 1.1) * 74 - i * 6]); const up = (i: N) => hold(t, 0.04 + i * 0.075, 0.11 + i * 0.075, 0.74 + i * 0.022, 0.81 + i * 0.022); const Sh: React.FC<{d: string; c: string; o?: N}> = ({d, c, o = 14}) => <><path d={d} fill="#2b1f4a" opacity={0.25} transform={`translate(${o * 0.4} ${o})`} /><path d={d} fill={c} /></>; const wl = (y: N, a: N, s: N, o: N) => `M-120 1100V${y}` + ra(15, () => `q40 ${-a} 80 0t80 0`).join('') + 'V1100Z'; const C = ['#ffb38a', '#ffd08a', '#9fdcc0', '#8fc4f0', '#c9b0f0', '#ffb0c4', '#ffcf9a'];
  return <><Sv><defs><LG id="s" c={['#d9ccf5', '#f6dfe6', '#ffe9d2']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={270} r={120} fill="#fff6dc" />{ra(3, (i) => <g key={i} transform={`translate(${md(i * 0.36 + t) * 2500 - 300} ${150 + i * 80})`}><Sh d={cd(300, 84, 6, i + 2)} c="#fff" o={9} /></g>)}<Sh d="M-20 1100V560Q160 420 330 540T640 470T960 560T1280 450T1600 540T1940 470V1100Z" c="#b9a3e0" /><Sh d="M-20 1100V650Q240 540 480 630T960 600T1440 640T1940 590V1100Z" c="#9a86cf" />
    <g transform={`translate(${t * 160} 0)`}><Sh d={wl(690, 20, 0, 0)} c="#7fb5d9" /></g><Sh d="M-20 1100V600H150Q210 600 230 640L300 690Q380 700 370 770L340 860L420 960V1100Z" c="#6fa88a" /><Sh d="M-20 1100V660H120L190 720L270 780L250 880L320 980V1100Z" c="#4f8a72" /><Sh d="M1940 1100V520H1800Q1740 520 1720 570L1620 610Q1580 640 1600 720L1560 820L1600 930L1520 1100Z" c="#6fa88a" /><Sh d="M1940 1100V590H1820L1760 660L1700 720L1720 840L1660 960V1100Z" c="#4f8a72" />
    <g transform={`translate(${-t * 160} 0)`}><Sh d={wl(770, 22, 0, 0.3)} c="#5f9ccb" /></g>
    {pt.map(([x, y], i) => { const u = up(i), ry = lp(150, 0, u) - pulse(t, 0.11 + i * 0.075, 0.016) * 16; return <g key={i}><clipPath id={'c' + i}><rect x={x - 120} y={y - 260} width={240} height={330} /></clipPath><g clipPath={`url(#c${i})`}><g transform={`translate(${x} ${y + ry})`}><path d="M-76 -6L-64 90H64L76 -6Z" fill={mx(C[i], '#3a2a5f', 0.42)} /><path d="M-76 -6L-64 90H-10L-16 -6Z" fill={mx(C[i], '#3a2a5f', 0.28)} /><path d="M-80 -8C-80 -34 -40 -42 0 -42S80 -34 80 -8S40 18 0 18S-80 12 -80 -8Z" fill={C[i]} /><path d={['M-14 -18L0 -8L22 -28', 'M0 -26V-2M-18 -14H18', 'M-16 -22H16M-16 -8H16', 'M-16 -4L0 -28L16 -4Z', 'M-18 -12Q0 -34 18 -12', 'M0 -28L16 -14L0 0L-16 -14Z', 'M-14 -18L0 -8L22 -28'][i]} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>{u > 0.05 && ra(2, (k) => { const q = md(t * 2 + k / 2 + i * 0.2); return <ellipse key={k} cx={x} cy={y + 62} rx={80 + q * 50} ry={15 + q * 10} fill="none" stroke="#fff" strokeWidth={6} opacity={Math.min(1, q * 8) * (1 - q) * u * 0.9} />; })}</g>; })}
    <g transform={`translate(${t * 160} 0)`}><Sh d={wl(880, 26, 0, 0.5)} c="#4a86ba" /></g><g transform={`translate(${-t * 160} 0)`}><Sh d={wl(970, 26, 0, 0.1)} c="#3a6fa3" /></g>
    {[[90, 600], [200, 640], [1830, 530], [1740, 600]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.2) * 2})`}><path d="M-7 8V-50H7V8Z" fill="#7a5a6a" /><Sh d="M0 -170C44 -130 50 -70 30 -36H-30C-50 -70 -44 -130 0 -170Z" c={i % 2 ? '#8fc9a0' : '#3f7a62'} o={7} /></g>)}<g transform="translate(1850 440)"><path d="M0 90V-60" stroke="#5a3f6a" strokeWidth={10} /><path d={`M4 -60Q50 ${-76 + wave(t, 4) * 10} 96 -50V4Q50 ${-22 + wave(t, 4) * 10} 4 -4Z`} fill="#ff8f7a" /></g>
  </Sv><Gr a={0.07} /></>; };
