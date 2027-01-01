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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** baris jadual bertukar tempat hingga tersusun. */
const PM = (() => { const o: N[][] = [[4, 1, 6, 2, 0, 5, 3]]; const a = o[0].slice(); for (let p = 0; p < 7; p++) for (let i = 0; i < 6 - p; i++) if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; o.push(a.slice()); } return o; })();
export const U0753SortingTableRows: React.FC = () => { const t = useT(); const S = PM.length - 1, v = cl((t - 0.05) / 0.6) * S, k = Math.min(S - 1, Math.floor(v)), f = es((v - k) * 1.25 - 0.1); const bk = seg(t, 0.84, 0.97); const ps = (id: N) => { const a = PM[k].indexOf(id), b = PM[k + 1].indexOf(id); return lp(lp(a, b, f), PM[0].indexOf(id), bk); }; const C = ['#5b6cff', '#7a5cff', '#2fb8a8', '#3f9bff', '#ff8f5a', '#ff6f9a', '#f2b33a']; const done = cl((t - 0.66) * 14) * (1 - bk);
  return <><Sv><defs><LG id="s" c={['#eef0fb', '#dfe4f7']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={300} cy={250} r={230} fill="#d5dbf7" /><circle cx={330} cy={860} r={120} fill="#e9e0fb" /><g transform="translate(560 90)"><rect x={6} y={20} width={1240} height={900} rx={34} fill="#8f9ac9" opacity={0.3} /><rect width={1240} height={900} rx={34} fill="#fff" /><path d="M0 34A34 34 0 0 1 34 0H1206A34 34 0 0 1 1240 34V96H0Z" fill="#4a55c9" />{ra(5, (i) => <rect key={i} x={[56, 190, 520, 830, 1080][i]} y={42} width={[60, 150, 130, 130, 70][i]} height={14} rx={7} fill="#fff" opacity={0.85} />)}<path d={`M690 ${44 + (1 - done) * 0}l12 14l12 -14Z`} fill={mx('#aab2f0', '#6fffc9', done)} />
    {ra(7, (i) => i % 2 === 0 && <rect key={i} x={0} y={96 + i * 112} width={1240} height={112} fill="#f6f7fd" />)}
    {ra(7, (id) => ({id, p: ps(id)})).sort((a, b) => a.id - b.id).map(({id, p}) => { const mv = Math.abs(p - Math.round(p)), act = mv > 0.02 && bk < 0.01, lx = act ? Math.sin(Math.PI * mv) * (PM[k].indexOf(id) < PM[k + 1].indexOf(id) ? 26 : -14) : 0; return <g key={id} transform={`translate(${lx} ${96 + p * 112})`}>{act && <rect x={12} y={6} width={1216} height={100} rx={18} fill="#fff" stroke={C[id]} strokeWidth={4} />}<rect x={44} y={28} width={56} height={56} rx={17} fill={C[id]} /><path d={GL[(id * 3 + 1) % 10]} transform="translate(72 56) scale(.62)" fill="#fff" fillRule="evenodd" /><rect x={190} y={38} width={[170, 130, 190, 150, 110, 180, 140][id]} height={15} rx={7} fill="#3a4170" /><rect x={190} y={64} width={[90, 120, 70, 110, 80, 60, 100][id]} height={11} rx={5} fill="#c3c8e0" /><rect x={520} y={44} width={250} height={24} rx={12} fill="#e9ebf7" /><rect x={520} y={44} width={250 * (0.14 + id * 0.14)} height={24} rx={12} fill={C[id]} /><rect x={830} y={38} width={110} height={36} rx={18} fill={mx(C[id], '#ffffff', 0.82)} /><circle cx={852} cy={56} r={7} fill={C[id]} /><rect x={868} y={50} width={54} height={11} rx={5} fill={C[id]} />{ra(3, (q) => <circle key={q} cx={1090 + q * 20} cy={56} r={5} fill="#aab0cf" />)}</g>; })}{ra(6, (i) => <path key={i} d={`M30 ${208 + i * 112}H1210`} stroke="#e6e9f5" strokeWidth={3} />)}</g>
    <g transform={`translate(300 540) scale(${0.9 + done * 0.1})`}><circle r={96} fill={mx('#c3caee', '#2fb8a8', done)} /><path d="M-38 2L-10 30L42 -28" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={done} /><g opacity={1 - done} transform={`rotate(${t * 360 * 3})`}><path d="M0 -44A44 44 0 1 1 -42 -12" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" /></g></g>
  </Sv><Gr a={0.02} /></>; };
