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

/** imej x-ray awan dengan cakera dan cip di dalam. */
export const U0641RadiographCloud: React.FC = () => { const t = useT(); const d = cd(1060, 520, 7, 21), sy = lp(190, 900, 0.5 - 0.5 * Math.cos(TAU * t)); const In = <g fill="none" stroke="#eaf6ff">{[[-300, -120], [-60, -250], [220, -210]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-92} y={-82} width={184} height={172} rx={14} fill="#dff1ff" fillOpacity={0.16} strokeWidth={4} /><circle r={66} fill="#dff1ff" fillOpacity={0.22} strokeWidth={3} /><g transform={`rotate(${t * 360 * (i + 2)})`}><path d="M-60 0A60 60 0 0 1 -20 -56M60 0A60 60 0 0 1 20 56" strokeWidth={5} opacity={0.7} />{[0, 120, 240].map((a) => <circle key={a} cx={30} r={9} transform={`rotate(${a})`} strokeWidth={3} />)}</g><circle r={11} fill="#fff" /><path d="M74 76L20 20" strokeWidth={8} strokeLinecap="round" transform={`rotate(${wave(t, 5, i * 0.3) * 7} 74 76)`} /></g>)}
      {[[-120, -60], [60, -60], [240, -70], [390, -80]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-44} y={-34} width={88} height={68} fill="#fff" fillOpacity={0.3 + 0.25 * Math.max(0, wave(t, 3, i * 0.25))} strokeWidth={4} />{ra(5, (k) => <path key={k} d={`M${-36 + k * 18} -34v-14M${-36 + k * 18} 34v14`} strokeWidth={5} />)}<rect x={-20} y={-14} width={40} height={28} fill="#fff" opacity={0.5} /></g>)}<path d="M-208 -110H-164M-32 -60H16M104 -60H196M284 -70H346M30 -170V-108M220 -120V-118M390 -130V-190H312" strokeWidth={6} opacity={0.7} /></g>;
  return <><Sv bg="#05090f"><defs><radialGradient id="b" cx=".5" cy=".5"><stop offset="0" stopColor="#16324c" /><stop offset=".8" stopColor="#060c15" /></radialGradient><radialGradient id="c" cx=".5" cy=".6"><stop offset="0" stopColor="#bfe2ff" stopOpacity=".5" /><stop offset=".8" stopColor="#8fc6f5" stopOpacity=".24" /><stop offset="1" stopColor="#dff1ff" stopOpacity=".5" /></radialGradient><LG id="l" c={['#8fd8ff00', '#8fd8ff', '#ffffff']} /></defs><rect width={W} height={H} fill="url(#b)" /><rect x={50} y={50} width={1820} height={980} rx={26} fill="none" stroke="#2c5878" strokeWidth={5} />{[[90, 90], [1830, 90], [90, 990], [1830, 990]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#2c5878" />)}
    <g transform="translate(760 850)"><path d={d} fill="url(#c)" stroke="#dff1ff" strokeOpacity={0.7} strokeWidth={5} /><path d={d} fill="none" stroke="#dff1ff" strokeOpacity={0.16} strokeWidth={34} transform="scale(.965 .95) translate(0 -12)" />{In}</g>
    <rect x={150} y={sy - 150} width={1220} height={150} fill="url(#l)" opacity={0.16} /><rect x={150} y={sy - 3} width={1220} height={6} fill="#dff6ff" opacity={0.9} /><path d={`M130 ${sy}l-34 -18v36ZM1390 ${sy}l34 -18v36Z`} fill="#8fd8ff" />
    {ra(16, (i) => <path key={i} d={`M1480 ${220 + i * 42}h${i % 4 ? 22 : 44}`} stroke="#5f97bd" strokeWidth={4} />)}
  </Sv><Gr a={0.12} c={['#dff1ff', '#000']} s={2.4} n={40000} /></>; };
