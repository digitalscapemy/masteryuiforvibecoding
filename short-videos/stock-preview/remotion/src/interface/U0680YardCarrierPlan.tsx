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

/** kenderaan pengangkut automatik menyusun kontena di yard. */
export const U0680YardCarrierPlan: React.FC = () => { const t = useT(); const C = ['#d8503f', '#2f76c9', '#e9a93a', '#3c9a78', '#e6e0d2', '#7a5aa8']; const r = mulberry32(14); const Bk = (x: N, y: N, c: string, k: N) => <g key={k}><rect x={x + 7} y={y + 10} width={186} height={70} fill="#14161b" opacity={0.4} /><rect x={x} y={y} width={186} height={70} rx={3} fill={c} />{ra(11, (i) => <path key={i} d={`M${x + 10 + i * 16.6} ${y + 5}v60`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}<path d={`M${x + 4} ${y + 4}h178`} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} /></g>; const st = ra(3, (b) => ra(4, (j) => ra(3, (i) => ({x: 150 + i * 196 + b * 0, b, i, j, c: C[Math.floor(r() * 6)], s: r()}))).flat()).flat();
  const RT = [[90, 90, 1830, 400], [90, 400, 1830, 710], [90, 710, 1830, 990]]; const at = (R: N[], q: N) => { const [x0, y0, x1, y1] = R, w = x1 - x0, h = y1 - y0, P = 2 * (w + h), rr = 46; let d = md(q) * P; let p: N[]; if (d < w) p = [x0 + d, y0, 0]; else if (d < w + h) p = [x1, y0 + d - w, 90]; else if (d < 2 * w + h) p = [x1 - (d - w - h), y1, 180]; else p = [x0, y1 - (d - 2 * w - h), 270]; const cs = [[0, 0], [w, 90], [w + h, 180], [2 * w + h, 270], [P, 360]]; for (const [s, a] of cs) { const e = d - s; if (Math.abs(e) < rr) p[2] = a - 90 * (1 - es((e + rr) / (2 * rr))); } return p; };
  return <><Sv bg="#4a4e57">{ra(40, (i) => <ellipse key={i} cx={i * 263 % 1920} cy={i * 157 % 1080} rx={60 + i % 5 * 30} ry={26 + i % 4 * 12} fill={i % 2 ? '#434750' : '#52565f'} opacity={0.6} />)}{RT.map((R, i) => <rect key={i} x={R[0]} y={R[1]} width={R[2] - R[0]} height={R[3] - R[1]} rx={46} fill="none" stroke="#f4d35e" strokeWidth={6} strokeDasharray="34 26" />)}
    {ra(3, (b) => <g key={b}><rect x={210} y={RT[b][1] + 62} width={1500} height={RT[b][3] - RT[b][1] - 124} fill="#3c4049" stroke="#e8e8e4" strokeWidth={4} />{ra(7, (i) => ra(2, (j) => { const k = b * 20 + i * 2 + j, h = (k * 7) % 11; return h > 8 ? <rect key={k} x={236 + i * 208} y={RT[b][1] + 76 + j * 82} width={186} height={70} fill="none" stroke="#8f949e" strokeWidth={4} strokeDasharray="12 9" /> : Bk(236 + i * 208, RT[b][1] + 76 + j * 82 - (b === 2 ? 4 : 0), C[(k * 5 + h) % 6], k); }))}</g>)}
    {RT.map((R, b) => ra(3, (i) => { const p = at(R, (b % 2 ? -1 : 1) * t + i / 3 + b * 0.12), a = p[2] + (b % 2 ? 180 : 0), ld = (i + b) % 3 !== 2; return <g key={b + '-' + i} transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}><rect x={-112} y={-40} width={236} height={92} rx={10} fill="#0d0f13" opacity={0.45} /><path d="M118 -30L300 -84V84L118 30Z" fill="#fff6cf" opacity={0.13} /><rect x={-118} y={-46} width={236} height={92} rx={12} fill="#f2f4f6" /><rect x={-118} y={-46} width={22} height={92} rx={8} fill="#ff7a2f" /><rect x={96} y={-46} width={22} height={92} rx={8} fill="#ff7a2f" />{[-80, 80].map((x) => [-50, 50].map((y) => <rect key={x + '-' + y} x={x - 20} y={y - 7} width={40} height={14} rx={5} fill="#17191f" />))}{ld ? <g transform="translate(-93 -35)">{Bk(0, 0, C[(i * 2 + b) % 6], 0)}</g> : <path d="M-50 0H40M14 -20L42 0L14 20" stroke="#c3c8d0" strokeWidth={10} fill="none" />}<circle cx={107} cy={0} r={7} fill={wave(t, 10, i * 0.3) > 0 ? '#ffe14d' : '#8a4a14'} /></g>; }))}
  </Sv><Gr a={0.12} s={2.2} n={36000} /></>; };
