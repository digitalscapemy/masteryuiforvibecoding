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

/** Putar titik 3D (paksi y lalu x) dan unjur: [x, y, kedalaman, skala]. */
const p3 = (x: N, y: N, z: N, ry: N, rx: N, cx: N, cy: N, f = 1400): N[] => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry), c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx), k = f / (f + d); return [cx + a * k, cy + c * k, d, k]; };

/** struktur rod terapung disambung dawai sebagai graf. */
export const U0760TensegrityGraph: React.FC = () => { const t = useT(); const f = 1.618, q0 = [[0, 1, f], [0, -1, f], [0, 1, -f], [0, -1, -f], [1, f, 0], [-1, f, 0], [1, -f, 0], [-1, -f, 0], [f, 0, 1], [f, 0, -1], [-f, 0, 1], [-f, 0, -1]], s = 205 * (1 + 0.03 * wave(t, 2)); const V = q0.map((v) => p3(v[0] * s, v[1] * s, v[2] * s, TAU * t, -0.35 + 0.0, 1160, 520, 2200)); const E: [N, N][] = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(q0[i][0] - q0[j][0], q0[i][1] - q0[j][1], q0[i][2] - q0[j][2]) < 2.1) E.push([i, j]); const RD: [N, N][] = [[0, 2], [1, 3], [4, 6], [5, 7], [8, 10], [9, 11]].map(([a, b]) => [a, b] as [N, N]); const C = ['#ffb35a', '#7fe6c0', '#8fc4ff', '#ff8f8a', '#ffe08a', '#c9a6ff'];
  const it: {z: N; g: React.ReactNode}[] = []; E.forEach(([a, b], i) => { const A = V[a], B = V[b], z = (A[2] + B[2]) / 2, o = cl(0.62 - z / 800, 0.18, 1); const q = md(t * 2 + i * 0.137); it.push({z, g: <g key={'e' + i}><path d={pg([A, B], false)} stroke="#dfeee8" strokeWidth={2.4 + o * 2} opacity={o} /><circle cx={lp(A[0], B[0], q)} cy={lp(A[1], B[1], q)} r={8 * o + 2} fill="#fff6cf" opacity={Math.sin(Math.PI * q) * o} /></g>}); }); RD.forEach(([a, b], i) => { const A = V[a], B = V[b], z = (A[2] + B[2]) / 2, o = cl(0.7 - z / 900, 0.35, 1); ra(5, (k) => { const u0 = k / 5, u1 = (k + 1) / 5, zz = lp(A[2], B[2], (u0 + u1) / 2), oo = cl(0.7 - zz / 800, 0.3, 1); it.push({z: zz - 4, g: <g key={'r' + i + k}><path d={`M${lp(A[0], B[0], u0)} ${lp(A[1], B[1], u0)}L${lp(A[0], B[0], u1)} ${lp(A[1], B[1], u1)}`} stroke={mx('#0d2b24', C[i], oo)} strokeWidth={26} strokeLinecap="round" /><path d={`M${lp(A[0], B[0], u0)} ${lp(A[1], B[1], u0) - 6}L${lp(A[0], B[0], u1)} ${lp(A[1], B[1], u1) - 6}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={oo * 0.55} /></g>}); }); }); V.forEach((v, i) => { const o = cl(0.75 - v[2] / 800, 0.4, 1), b = pulse(md(t * 2), i / 12, 0.06); it.push({z: v[2] - 12, g: <g key={'v' + i} transform={`translate(${v[0]} ${v[1]}) scale(${v[3]})`}><circle r={70} fill="url(#g)" opacity={b * 0.9} /><circle r={25} fill={mx('#0d2b24', '#dfeee8', o)} /><circle r={25} fill="url(#n)" opacity={o} /><circle cx={-7} cy={-8} r={7} fill="#fff" opacity={o} /></g>}); });
  return <><Sv><defs><radialGradient id="b" cx=".6" cy=".48"><stop offset="0" stopColor="#23685a" /><stop offset=".65" stopColor="#103b33" /><stop offset="1" stopColor="#081f1a" /></radialGradient><radialGradient id="n" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8fb0a6" /></radialGradient><RG id="g" c="#ffe7a0" m="#fff" a={0.9} /><RG id="s" c="#03100d" a={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(7, (i) => <circle key={i} cx={1160} cy={520} r={200 + i * 120} fill="none" stroke="#7fe6c0" strokeWidth={2} opacity={0.12} strokeDasharray="4 14" strokeDashoffset={(i % 2 ? 18 : -18) * 4 * t} />)}<ellipse cx={1160} cy={980} rx={430} ry={40} fill="url(#s)" />{it.sort((a, b) => b.z - a.z).map((q) => q.g)}</Sv><Gr a={0.05} /></>; };
