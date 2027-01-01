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

/** kapsul bergerak dalam tiub kaca antara pejabat. */
export const U0655VacuumCapsules: React.FC = () => { const t = useT(); const K = '#33331f'; const RT: N[][][] = [[[150, 860], [150, 190], [760, 190], [760, 470], [1320, 470], [1320, 250], [1780, 250]], [[300, 900], [300, 620], [960, 620], [960, 860], [1560, 860], [1560, 560], [1800, 560]]]; const ln = (p: N[][]) => p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); const at = (p: N[][], q: N) => { const L = ln(p); let d = q * L.reduce((a, b) => a + b), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const k = d / L[i]; return [lp(p[i][0], p[i + 1][0], k), lp(p[i][1], p[i + 1][1], k), p[i][0] === p[i + 1][0] ? 90 : 0]; }; const rd = (p: N[][]) => { let s = `M${p[0].join(' ')}`; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], u = [Math.sign(a[0] - b[0]), Math.sign(a[1] - b[1])], v = [Math.sign(c[0] - b[0]), Math.sign(c[1] - b[1])]; s += `L${b[0] + u[0] * 50} ${b[1] + u[1] * 50}Q${b[0]} ${b[1]} ${b[0] + v[0] * 50} ${b[1] + v[1] * 50}`; } return s + `L${p[p.length - 1].join(' ')}`; };
  const rooms = [[60, 90, 560, 420], [660, 90, 560, 300], [1260, 90, 600, 420], [60, 550, 760, 430], [860, 430, 360, 550], [1260, 550, 600, 430]];
  return <><Sv bg="#7d7a3f">{rooms.map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={['#f3e7c3', '#e7c98b', '#d9dcb0', '#e9d3a2', '#cfd3a0', '#f3e7c3'][i]} stroke={K} strokeWidth={12} />{i % 2 === 0 ? ra(Math.floor(w / 60), (k) => <rect key={k} x={x + 8 + k * 60} y={y + 6} width={26} height={h - 12} fill="#fff" opacity={0.2} />) : <rect x={x + 6} y={y + h * 0.6} width={w - 12} height={h * 0.4 - 6} fill="#a9683a" opacity={0.3} />}<rect x={x + 6} y={y + h - 22} width={w - 12} height={16} fill="#8a5a34" /></g>)}
    {[[330, 488, '#c8452f'], [1620, 488, '#4f7a5a'], [620, 958, '#4f7a5a'], [1420, 958, '#c8452f']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-110} y={-90} width={220} height={14} rx={4} fill="#8a5a34" /><path d="M-94 -76V0M94 -76V0" stroke="#8a5a34" strokeWidth={12} /><rect x={-60} y={-176} width={120} height={82} rx={12} fill={c as string} stroke={K} strokeWidth={6} /><rect x={-48} y={-164} width={96} height={56} rx={6} fill="#26301f" />{ra(4, (k) => <rect key={k} x={-40 + k * 21} y={-116 - 34 * Math.abs(wave(t, 2, k * 0.15 + i * 0.2))} width={14} height={8 + 34 * Math.abs(wave(t, 2, k * 0.15 + i * 0.2))} fill="#b8e07a" />)}<path d="M-8 -94h16v6h-16Z" fill={K} /></g>)}
    {[[940, 370], [1040, 958]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{ra(3, (k) => <g key={k}><rect x={-60} y={-64 - k * 62} width={120} height={58} rx={4} fill="#8f9a5c" stroke={K} strokeWidth={5} /><rect x={-20} y={-44 - k * 62} width={40} height={10} rx={4} fill="#f3e7c3" /></g>)}</g>)}
    {RT.map((p, r) => <g key={r}><path d={rd(p)} stroke={K} strokeWidth={62} fill="none" strokeLinecap="round" /><path d={rd(p)} stroke="#dff0e2" strokeWidth={50} fill="none" strokeLinecap="round" />{ra(5, (i) => { const q = md(i / 5 + t * 2 + r * 0.1), a = at(p, q); return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${a[2]}) scale(${Math.min(1, q * 20, (1 - q) * 20)})`}>{ra(3, (k) => <path key={k} d={`M${-54 - k * 20} ${(k - 1) * 11}h-34`} stroke="#9db8a4" strokeWidth={4} strokeLinecap="round" />)}<rect x={-38} y={-20} width={76} height={40} rx={18} fill={['#c8452f', '#e9a83a', '#3f6f8a'][(i + r) % 3]} stroke={K} strokeWidth={4} /><rect x={-16} y={-20} width={32} height={40} fill="#f7f0d8" stroke={K} strokeWidth={4} /><path d="M-34 -8h10" stroke="#fff" strokeWidth={5} /></g>; })}<path d={rd(p)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} transform="translate(-10 -13)" />{p.slice(1, -1).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={0} />)}{[p[0], p[p.length - 1]].map((q, i) => <g key={i} transform={`translate(${q.join(' ')}) rotate(${i ? 0 : 90})`}><rect x={-26} y={-44} width={52} height={88} rx={10} fill="#c9973f" stroke={K} strokeWidth={6} /><circle r={9} fill={wave(t, 5, i * 0.4 + r * 0.2) > 0 ? '#ff6b4a' : '#6b4a1f'} /></g>)}</g>)}
  </Sv><Gr a={0.13} s={2} n={32000} /></>; };
