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

/** akar pokok kertas bercabang ke nod nama. */
export const U0710RootHierarchyTree: React.FC = () => { const t = useT(); const cx = 1060, gy = 430; const C = ['#f2b84a', '#e0704f', '#4fa88f', '#6f8fd0']; const seg3: {a: N[]; b: N[]; l: N; w: N; k: string}[] = [], lf: N[][] = []; const L1 = [[-430, 640], [-150, 690], [150, 690], [440, 640]]; L1.forEach(([dx, y], i) => { const p = [cx + dx, y]; seg3.push({a: [cx + dx * 0.06, gy + 20], b: p, l: 0, w: 34, k: 'a' + i}); [-1, 0, 1].forEach((s, j) => { const q = [p[0] + s * 96, 850 + (j % 2 ? 40 : 0)]; seg3.push({a: p, b: q, l: 1, w: 17, k: 'b' + i + j}); lf.push([q[0], q[1], i, j]); }); }); const cv = (a: N[], b: N[]) => `M${a.join(' ')}C${a[0]} ${lp(a[1], b[1], 0.6)} ${b[0]} ${lp(a[1], b[1], 0.35)} ${b.join(' ')}`; const pt = (a: N[], b: N[], q: N) => { const c1 = [a[0], lp(a[1], b[1], 0.6)], c2 = [b[0], lp(a[1], b[1], 0.35)], m = 1 - q; return [0, 1].map((i) => m * m * m * a[i] + 3 * m * m * q * c1[i] + 3 * m * q * q * c2[i] + q * q * q * b[i]); };
  const Sh: React.FC<{d: string; c: string; o?: N}> = ({d, c, o = 10}) => <><path d={d} fill="#2b170c" opacity={0.28} transform={`translate(${o * 0.5} ${o})`} /><path d={d} fill={c} /></>;
  return <><Sv bg="#dff0e6"><circle cx={360} cy={220} r={110} fill="#f7cf6a" /><Sh d={cd(300, 90, 5, 8)} c="#fff" /><g transform={`translate(${430 + wave(t, 1) * 30} 300)`}><Sh d={cd(320, 90, 5, 4)} c="#fff" /></g><g transform={`translate(${1700 - wave(t, 1) * 30} 200)`}><Sh d={cd(280, 80, 5, 14)} c="#fff" /></g>
    {ra(4, (k) => <Sh key={k} d={`M-20 1100V${gy + k * 150}` + ra(13, (i) => `Q${i * 165 + 60} ${gy + k * 150 - 20 + ((i + k) % 3) * 18} ${i * 165 + 145} ${gy + k * 150}`).join('') + 'V1100Z'} c={['#8a5a38', '#744a2e', '#5f3b25', '#4b2e1d'][k]} o={-12} />)}<Sh d={`M-20 ${gy + 26}V${gy}` + ra(25, (i) => `q40 ${i % 2 ? -18 : -8} 80 0`).join('') + `V${gy + 26}Z`} c="#5fa35a" />
    {seg3.map((s) => <g key={s.k}><path d={cv(s.a, s.b)} stroke="#1c0e06" strokeOpacity={0.3} strokeWidth={s.w} fill="none" strokeLinecap="round" transform="translate(6 11)" /><path d={cv(s.a, s.b)} stroke={s.l ? '#e0b98a' : '#edcfa0'} strokeWidth={s.w} fill="none" strokeLinecap="round" /></g>)}
    {seg3.map((s, i) => ra(s.l ? 1 : 2, (j) => { const q = s.l ? md(t * 3 - 0.0 + j) * 2 - 1 : md(t * 3) * 2 - j * 0.22; if (q < 0 || q > 1) return null; const p = pt(s.a, s.b, q); return <circle key={i + '-' + j} cx={p[0]} cy={p[1]} r={s.l ? 12 : 17} fill="#fff6c9" stroke="#f2b84a" strokeWidth={5} />; }))}
    {L1.map(([dx, y], i) => { const b = pulse(md(t * 3), 0.5, 0.08); return <g key={i} transform={`translate(${cx + dx} ${y}) scale(${1 + b * 0.14})`}><circle r={46} cx={6} cy={11} fill="#1c0e06" opacity={0.3} /><circle r={46} fill={C[i]} /><circle r={30} fill={mx(C[i], '#ffffff', 0.3 + b * 0.6)} /></g>; })}{lf.map(([x, y, i, j], k) => { const b = pulse(md(t * 3), 0.99, 0.07); return <g key={k} transform={`translate(${x} ${y}) scale(${1 + b * 0.16})`}><rect x={-38} y={-20} width={76} height={50} rx={12} fill="#1c0e06" opacity={0.3} transform="translate(5 9)" /><rect x={-38} y={-22} width={76} height={50} rx={12} fill={mx('#f7ead2', '#fff6c9', b)} /><rect x={-24} y={-8} width={[48, 34, 42][j]} height={8} rx={4} fill={C[i]} /><rect x={-24} y={6} width={[30, 44, 26][j]} height={8} rx={4} fill={C[i]} opacity={0.5} /></g>; })}
    <Sh d={`M${cx - 54} ${gy + 30}C${cx - 30} ${gy - 60} ${cx - 34} ${gy - 130} ${cx - 90} ${gy - 200}L${cx - 60} ${gy - 214}C${cx - 24} ${gy - 170} ${cx - 10} ${gy - 160} ${cx} ${gy - 230}H${cx + 26}C${cx + 24} ${gy - 160} ${cx + 40} ${gy - 170} ${cx + 84} ${gy - 206}L${cx + 106} ${gy - 186}C${cx + 40} ${gy - 130} ${cx + 34} ${gy - 60} ${cx + 60} ${gy + 30}Z`} c="#8a5a38" />
    {ra(17, (i) => { const a = i / 17 * TAU, rr = i % 3 === 0 ? 80 : 190, x = cx + Math.cos(a) * rr * 1.25, y = gy - 268 + Math.sin(a) * rr * 0.52, b = pulse(md(t * 3), 0.05, 0.1); return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + wave(t, 2, i * 0.11) * 7})`}><Sh d="M-66 0Q-20 -56 66 0Q-20 56 -66 0Z" c={mx(['#5fa35a', '#7fbf6a', '#4b8f55'][i % 3], '#fff6c9', b * 0.3)} o={8} /><path d="M-50 0H50" stroke="#2f6b3a" strokeWidth={4} opacity={0.6} /></g>; })}
  </Sv><Gr a={0.07} /></>; };
