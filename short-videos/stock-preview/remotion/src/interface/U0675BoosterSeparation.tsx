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

/** roket berperingkat berpisah di tepi angkasa. */
export const U0675BoosterSeparation: React.FC = () => { const t = useT(); const s = seg(t, 0.2, 0.3) , fa = cl((t - 0.24) / 0.5), re = seg(t, 0.84, 1), fire2 = cl((t - 0.3) * 9) * (1 - seg(t, 0.8, 0.86)), fire1 = (1 - seg(t, 0.18, 0.22)) + seg(t, 0.92, 1); const show1 = t < 0.76 || t > 0.84; const dy = t < 0.8 ? fa * fa * 560 + s * 30 : (1 - re) * 420, rx = t < 0.8 ? -fa * 150 : 0, ra1 = t < 0.8 ? fa * -46 : 0;
  const plume = (k: N, l: N, c: string) => <g opacity={k}><path d={`M-40 0C${-120 - wave(t, 9) * 8} ${l * 0.4} -70 ${l * 0.8} 0 ${l}C70 ${l * 0.8} ${120 + wave(t, 9) * 8} ${l * 0.4} 40 0Z`} fill={`url(#${c})`} opacity={0.55} /><path d={`M-26 0C-50 ${l * 0.25} -26 ${l * 0.5} 0 ${l * (0.6 + 0.05 * wave(t, 23))}C26 ${l * 0.5} 50 ${l * 0.25} 26 0Z`} fill="#fff" opacity={0.85} /></g>;
  return <><Sv><defs><LG id="s" c={['#02040c', '#071233', '#123a78']} /><LG id="b" c={['#6f7fa8', '#eef3ff', '#ffffff', '#8e9cc4', '#3b466b']} h o={[0, 0.25, 0.45, 0.75, 1]} /><LG id="p1" c={['#ffe9a8', '#ff8a3a', '#ff5a2a00']} /><LG id="p2" c={['#dff4ff', '#4fb0ff', '#3a6cff00']} /><radialGradient id="e" cx=".5" cy=".5"><stop offset=".86" stopColor="#0d3a7a" /><stop offset=".965" stopColor="#2f86d8" /><stop offset=".98" stopColor="#aee6ff" /><stop offset="1" stopColor="#4fb0ff" stopOpacity="0" /></radialGradient><RG id="su" c="#ffd9a0" m="#fff" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(130, (i) => <circle key={i} cx={i * 173.3 % 1920} cy={md(i * 0.377 + t * (1 + i % 2)) * 1100} r={0.9 + i % 4 * 0.6} fill="#fff" opacity={0.35 + i % 5 * 0.13} />)}
    <circle cx={1060} cy={2900} r={2180} fill="url(#e)" />{ra(16, (i) => <ellipse key={i} cx={md(i * 0.137 - t) * 2400 - 240} cy={900 + (i * 53 % 150)} rx={110 + i % 4 * 60} ry={9 + i % 3 * 5} fill="#dff1ff" opacity={0.3} />)}<circle cx={1650} cy={760} r={260} fill="url(#su)" />
    <g transform="translate(700 420) rotate(14)">{show1 && <g transform={`translate(${rx} ${270 + dy}) rotate(${ra1})`} opacity={t < 0.8 ? 1 - seg(t, 0.68, 0.76) : re}>{fire1 > 0 && <g transform="translate(0 300)">{plume(fire1, 420, 'p1')}</g>}<path d="M-58 0H58V250L66 290H-66L-58 250Z" fill="url(#b)" /><rect x={-58} y={30} width={116} height={26} fill="#ff7a3c" /><rect x={-58} y={190} width={116} height={10} fill="#2b3558" /><path d="M-58 200L-116 300H-58ZM58 200L116 300H58Z" fill="#3b466b" /><path d="M-40 290L-52 322H-12L-22 290ZM22 290L12 322H52L40 290Z" fill="#1b2340" /></g>}
      {s > 0 && t < 0.5 && ra(14, (i) => { const q = cl((t - 0.2 - (i % 4) * 0.008) / 0.16), a = i / 14 * TAU; return q > 0 && q < 1 && <circle key={i} cx={Math.cos(a) * (50 + q * 150)} cy={276 + Math.sin(a) * (14 + q * 50)} r={8 + q * 26} fill="#fff" opacity={(1 - q) * 0.5} />; })}
      <g transform={`translate(0 ${-s * 26 * (1 - re)})`}>{fire2 > 0 && <g transform="translate(0 290)">{plume(fire2, 330, 'p2')}</g>}<path d="M-22 262L-36 296H36L22 262Z" fill="#1b2340" /><path d="M-58 60H58V266H-58Z" fill="url(#b)" /><rect x={-58} y={226} width={116} height={12} fill="#2b3558" /><path d="M0 -130C40 -84 58 -20 58 60H-58C-58 -20 -40 -84 0 -130Z" fill="url(#b)" /><path d="M0 -130C14 -114 26 -96 35 -74H-35C-26 -96 -14 -114 0 -130Z" fill="#ff7a3c" /><circle cy={6} r={21} fill="#12204a" stroke="#ff7a3c" strokeWidth={7} /><path d="M-8 0a12 12 0 0 1 10 -7" stroke="#bfe6ff" strokeWidth={4} fill="none" /><rect x={-34} y={96} width={68} height={46} rx={5} fill="#12204a" /><path d="M-34 108H34" stroke="#4fb0ff" strokeWidth={5} /><rect x={-26} y={116} width={22} height={18} fill="#ff7a3c" /><path d="M6 120H26M6 130H20" stroke="#fff" strokeWidth={4} /></g></g>
  </Sv><Gr a={0.06} /></>; };
