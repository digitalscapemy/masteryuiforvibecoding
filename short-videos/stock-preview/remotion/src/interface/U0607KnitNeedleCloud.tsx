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
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** dua jarum mengait awan daripada bebola benang. */
export const U0607KnitNeedleCloud: React.FC = () => { const t = useT(); const M = 46, N0 = 38; const inC = (x: N, y: N) => { const u = (x - 800) / 480, v = (y - 560) / 250; const b = [[-0.62, 0.3, 0.44], [-0.22, -0.12, 0.56], [0.3, -0.3, 0.6], [0.72, 0.25, 0.42], [0.05, 0.35, 0.62]]; return v < 0.86 && b.some((q) => Math.hypot(u - q[0], (v - q[1]) * 0.62) < q[2]); };
  const go = md(t * 1); const rows = ra(26, (j) => ra(44, (i) => { const x = 250 + i * 26, y = 260 + j * 23; if (!inC(x, y)) return null; const nw = pulse(go, j / 26, 0.03) ; return <path key={i} d={`M${x} ${y}c-3 -12 -14 -18 -13 -28c8 0 13 8 13 16c0 -8 5 -16 13 -16c1 10 -10 16 -13 28Z`} fill={mx(mx('#fbf3e2', '#c9b794', cl((j - 6) / 26)), '#9db9e6', nw * 0.85 + ((i + j) % 7 === 0 ? 0.35 : 0))} stroke="#a8946d" strokeWidth={1.6} transform={`translate(0 ${-nw * 5})`} />; }));
  const a = wave(t, 8) * 7;
  return <><Sv><defs><LG id="w" c={['#a9714a', '#8a5636']} h /><RG id="s" c="#2b1408" a={0.75} /><radialGradient id="y" cx=".35" cy=".3"><stop offset="0" stopColor="#8fb1e8" /><stop offset="1" stopColor="#3e5fa3" /></radialGradient></defs><rect width={W} height={H} fill="url(#w)" />
    {ra(6, (i) => <g key={i}><rect y={i * 182} width={W} height={5} fill="#5e3820" />{ra(5, (k) => <path key={k} d={`M0 ${i * 182 + 30 + k * 30}C500 ${i * 182 + 10 + k * 34} 1200 ${i * 182 + 56 + k * 24} 1920 ${i * 182 + 30 + k * 30}`} stroke="#6f4427" strokeWidth={2.5} fill="none" opacity={0.5} />)}</g>)}
    <ellipse cx={820} cy={760} rx={620} ry={170} fill="url(#s)" />{rows}
    <path d={`M1180 330C1300 ${260 + a * 3} 1400 ${480 - a * 3} 1480 560S1560 700 1600 740`} stroke="#3e5fa3" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M1180 330C1300 ${260 + a * 3} 1400 ${480 - a * 3} 1480 560S1560 700 1600 740`} stroke="#9dbcf0" strokeWidth={6} fill="none" strokeDasharray="9 9" strokeDashoffset={18 * 20 * t} />
    {[1, -1].map((s) => <g key={s} transform={`translate(${790 + s * 20} 318) rotate(${s * (-24 + a * s)})`}><rect x={s > 0 ? -60 : -560} y={4} width={620} height={18} rx={9} fill="#3b2112" opacity={0.4} /><rect x={s > 0 ? -60 : -560} y={-9} width={620} height={18} rx={9} fill={s > 0 ? '#e9c98f' : '#d9b476'} /><circle cx={s * 560} cy={0} r={24} fill="#d9534a" /><circle cx={s * 560 - 7} cy={-7} r={7} fill="#fff" opacity={0.6} /></g>)}
    <ellipse cx={1650} cy={930} rx={210} ry={60} fill="url(#s)" /><g transform={`translate(${1640 + wave(t, 2) * 14} 800)`}><circle r={150} fill="url(#y)" /><g transform={`rotate(${wave(t, 2) * 12})`} fill="none" strokeWidth={5}>{ra(13, (i) => <g key={i}><ellipse rx={148} ry={Math.abs(140 - i * 22)} transform={`rotate(${30 + i * 4})`} stroke={i % 2 ? '#6e93d6' : '#2f4c8a'} opacity={0.75} /><ellipse rx={Math.abs(138 - i * 21)} ry={148} transform={`rotate(${-20 + i * 5})`} stroke={i % 2 ? '#a5c2f3' : '#4a6cb5'} opacity={0.5} /></g>)}</g></g>
  </Sv><Gr a={0.06} /></>; };
