import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** gulungan kertas pembalut bercorak | terbuka merentas meja lalu bergulung semula | meja kraf | tepat atas | corak cetak | hijau, merah, krim | corak penuh */
export const X0274WrapPaperRoll: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), rx = lp(170, 1760, k), rr = lp(128, 74, k), Mt = (x: number, y: number, i: number) => <g key={`${x}${y}`} transform={tr(x, y)}>{[<path key="a" d="M0 -62L34 -20H18L46 26H10V48H-10V26H-46L-18 -20H-34Z" fill="#2f7a55" />, <path key="b" d={P(star(0, 0, 44, 19, 5))} fill="#e8b23c" />, <g key="c"><circle cy={6} r={34} fill="#d8383f" /><path d="M-32 0Q0 -14 32 0M-32 14Q0 0 32 14" stroke="#fff6e6" strokeWidth={6} fill="none" /><rect x={-9} y={-40} width={18} height={14} fill="#e8b23c" /></g>, <g key="d"><rect x={-36} y={-24} width={72} height={58} fill="#3f7f9a" /><path d="M0 -24V34M-36 2H36M0 -24Q-34 -52 -22 -22M0 -24Q34 -52 22 -22" stroke="#fff6e6" strokeWidth={7} fill="none" /></g>][i]}</g>;
  const Pat = React.useMemo(() => <g>{N(13).map((c) => N(7).map((r) => Mt(c * 160 + 40, r * 170 + (c % 2) * 85 - 20, (c + r * 2 + Math.floor(c / 2)) % 4)))}{N(13).map((c) => N(7).map((r) => <circle key={`${c}${r}`} cx={c * 160 + 40} cy={r * 170 + (c % 2) * 85 + 65} r={7} fill="#d8383f" />))}</g>, []);
  return <Sv bg="#8a5a3a"><defs><G id="w" v s="0 #a8704a, 1 #85532f" /><G id="sh" s="0 #2b140a .0, .6 #2b140a .18, 1 #2b140a .55" /><G id="ro" s="0 #1b0d06 .55, .2 #fff .05, .42 #fff .55, .6 #fff 0, 1 #1b0d06 .6" /><clipPath id="c"><rect x={-10} y={70} width={Math.max(1, rx + 10)} height={940} /></clipPath><clipPath id="r"><rect x={rx - rr} y={52} width={2 * rr} height={976} rx={10} /></clipPath></defs><rect width={W} height={H} fill="url(#w)" />
    {N(7).map((i) => <g key={i}><path d={`M0 ${i * 160 + 30}H1920`} stroke="#5f3a1e" strokeWidth={6} /><path d={S(N(6).map((q) => [q * 390 - 20, i * 160 + 100 + 14 * Math.sin(q * 2 + i)]), false)} stroke="#c48d62" strokeWidth={4} fill="none" opacity={0.4} /></g>)}
    {[[1500, 170, 30], [1720, 860, -20], [1180, 900, 12]].map(([x, y, a], i) => <g key={i} transform={tr(x, y, 1, a)}>{i === 0 ? <g><circle r={70} fill="#d8383f" /><circle r={48} fill="#b32830" /><circle r={28} fill="#8a5a3a" /><path d="M66 20Q160 60 130 140" stroke="#d8383f" strokeWidth={18} fill="none" /></g> : i === 1 ? <g stroke="#4f5b66" strokeWidth={15} fill="none"><circle cx={-40} cy={70} r={32} /><circle cx={40} cy={70} r={32} /><path d="M-26 40L40 -130M26 40L-40 -130" stroke="#cfd6dc" strokeWidth={17} strokeLinecap="round" /></g> : <g><path d="M-90 0L90 0M0 -12Q-60 -60 -44 0Q-60 60 0 12Q60 60 44 0Q60 -60 0 -12Z" stroke="#2f7a55" strokeWidth={11} fill="#3f9a6c" /></g>}</g>)}
    <rect x={-10} y={84} width={rx + 24} height={946} fill="#2b140a" opacity={0.3} /><g clipPath="url(#c)"><rect x={-10} y={70} width={1940} height={940} fill="#fff6e6" />{Pat}</g><rect x={Math.max(-10, rx - 260)} y={70} width={260} height={940} fill="url(#sh)" />
    <rect x={rx - rr + 26} y={64} width={2 * rr} height={978} rx={10} fill="#2b140a" opacity={0.4} /><g clipPath="url(#r)"><rect x={rx - rr} y={52} width={2 * rr} height={976} fill="#fff6e6" /><g transform={`translate(${2 * rx} 0) scale(-1 1)`}>{Pat}</g><rect x={rx - rr} y={52} width={2 * rr} height={976} fill="url(#ro)" /></g>{[48, 1032].map((y) => <ellipse key={y} cx={rx} cy={y === 48 ? 52 : 1028} rx={rr} ry={12} fill={y === 48 ? '#e9dcc4' : '#b9a585'} />)}<ellipse cx={rx} cy={52} rx={rr * 0.45} ry={5} fill="#8a6a48" />
  </Sv>;
};
