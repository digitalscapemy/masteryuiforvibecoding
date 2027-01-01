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

/** peta metro dengan kereta di stesen bina uji lancar. */
export const U0676ReleaseMetroMap: React.FC = () => { const t = useT(); const LN: [string, N[][]][] = [['#e6423c', [[-40, 300], [420, 300], [640, 520], [1180, 520], [1400, 300], [1960, 300]]], ['#2f7de0', [[-40, 700], [520, 700], [700, 520], [1000, 520], [1240, 760], [1960, 760]]], ['#21a86b', [[300, -40], [300, 820], [460, 980], [1500, 980], [1700, 780], [1700, -40]]]]; const at = (p: N[][], q: N) => { const L = p.slice(1).map((z, i) => Math.hypot(z[0] - p[i][0], z[1] - p[i][1])); let d = q * L.reduce((a, b) => a + b), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const k = d / L[i]; return [lp(p[i][0], p[i + 1][0], k), lp(p[i][1], p[i + 1][1], k), Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]) * 180 / Math.PI]; };
  const off = [0, 15, 0]; const tr = LN.flatMap(([c, p], l) => ra(3, (i) => ({c, l, P: at(p, md(i / 3 + t + l * 0.11))}))); const st: [N, N, N][] = [[120, 300, 0], [300, 300, 9], [540, 420, 0], [820, 522, 9], [1000, 522, 9], [1180, 520, 0], [1550, 300, 0], [1700, 300, 9], [140, 700, 1], [300, 700, 9], [1120, 640, 1], [1420, 760, 1], [1700, 760, 9], [300, 130, 2], [640, 980, 2], [940, 980, 2], [1260, 980, 2], [1700, 520, 2]];
  return <><Sv bg="#fbfaf6"><path d="M-40 420Q300 480 420 620T900 760T1400 660T1960 560V660Q1600 740 1400 780T900 860T360 720T-40 520Z" fill="#d6ecf7" />{ra(4, (i) => <path key={i} d={`M${md(i / 4 + t) * 2100 - 100} ${[520, 740, 790, 690][i]}q20 -10 40 0t40 0`} stroke="#fff" strokeWidth={6} fill="none" />)}
    {LN.map(([c, p], l) => <path key={l} d={pg(p.map((z) => [z[0], z[1] + off[l]]), false)} stroke={c} strokeWidth={22} fill="none" strokeLinejoin="round" />)}
    {st.map(([x, y, l], i) => { const near = Math.max(...tr.map((q) => Math.exp(-((Math.hypot(q.P[0] - x, q.P[1] + off[q.l] - y) / 70) ** 2)))); const big = l === 9; return <g key={i} transform={`translate(${x} ${y + (big && y === 522 ? 6 : l === 1 ? 15 : 0)})`}><circle r={lp(20, 74, near)} fill="#ffc93a" opacity={near * 0.35} />{big && y === 522 ? <rect x={-22} y={-30} width={44} height={60} rx={22} fill="#fff" stroke="#1d2233" strokeWidth={9} /> : <circle r={(big ? 25 : 17) * (1 + near * 0.25)} fill="#fff" stroke="#1d2233" strokeWidth={9} />}{near > 0.5 && <path d="M-9 0L-2 7L10 -7" stroke="#21a86b" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}<g transform={`translate(${y > 900 ? 0 : 34} ${y > 900 ? -48 : -44})`}><rect width={96 + i * 17 % 50} height={11} rx={5} fill="#1d2233" /><rect y={18} width={56 + i * 11 % 30} height={8} rx={4} fill="#a9b0c0" /></g></g>; })}
    {tr.map((q, i) => <g key={i} transform={`translate(${q.P[0]} ${q.P[1] + off[q.l]}) rotate(${q.P[2]})`}><rect x={-62} y={-21} width={124} height={42} rx={18} fill="#1d2233" opacity={0.2} transform="translate(3 8)" /><rect x={-62} y={-21} width={124} height={42} rx={18} fill="#fff" stroke={q.c} strokeWidth={8} />{[-36, -10, 16].map((x) => <rect key={x} x={x} y={-8} width={18} height={16} rx={4} fill={q.c} />)}<path d="M48 -6a10 10 0 0 1 0 12Z" fill="#ffc93a" /></g>)}
  </Sv><Gr a={0.03} /></>; };
