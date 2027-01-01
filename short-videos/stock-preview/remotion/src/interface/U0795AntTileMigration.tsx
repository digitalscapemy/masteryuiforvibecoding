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

/** semut membawa jubin data dari satu sarang ke sarang lain. */
export const U0795AntTileMigration: React.FC = () => { const t = useT(); const K = '#2a1c14', R = '#d9432f'; const gy = (x: N) => 470 + Math.sin(x / 210) * 16 + Math.sin(x / 90) * 5; const n = 11, sp = 1260 / 10; const C = [R, '#f5e3bd', '#e8962e']; const Tl = ({c, s = 1}: {c: string; s?: N}) => <g transform={`scale(${s})`}><rect x={-26} y={-26} width={52} height={52} rx={7} fill={c} stroke={K} strokeWidth={5} /><path d="M-13 -9H13M-13 2H13M-13 13H3" stroke={K} strokeWidth={4} strokeLinecap="round" /></g>; const Ant = ({p, tile}: {p: N; tile?: string}) => { const L = (x: N, k: N, d: N) => { const s = Math.sin(TAU * (p + k)) * 9; return <path key={x + '-' + d} d={`M${x} 0L${x + d * 13 + s * 0.4} -12L${x + d * 20 + s} 22`} stroke={K} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />; }; return <g>{L(-8, 0, -1)}{L(0, 0.5, 0.2)}{L(8, 0, 1)}{L(-4, 0.5, -1)}{L(4, 0, -0.3)}{L(12, 0.5, 1)}<ellipse cx={-36} cy={-6} rx={25} ry={16} fill={K} /><path d="M-46 -14q10 -6 20 0" stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} /><ellipse cx={2} cy={-3} rx={15} ry={9} fill={K} /><circle cx={28} cy={-9} r={14} fill={K} /><circle cx={33} cy={-12} r={3.4} fill="#f5e3bd" /><path d="M36 -20Q46 -36 58 -30M30 -23Q36 -42 48 -42" stroke={K} strokeWidth={3.6} fill="none" strokeLinecap="round" />{tile && <g transform="translate(6 -48)"><Tl c={tile} /></g>}</g>; };
  const x0 = 330, x1 = 1590; const pathP = (u: N) => { if (u < 0.2) { const q = u / 0.2; return [x0 + Math.sin(q * Math.PI * 1.5) * 26, lp(760, gy(x0) - 20, q), -90]; } if (u > 0.8) { const q = (u - 0.8) / 0.2; return [x1 + Math.sin(q * Math.PI * 1.5) * 26, lp(gy(x1) - 20, 760, q), 90]; } const q = (u - 0.2) / 0.6, x = lp(x0, x1, q); return [x, gy(x) - 22, Math.atan2(gy(x + 8) - gy(x - 8), 16) * 57.3]; }; const an = (u: N) => { const r = pathP(u)[2]; if (u > 0.17 && u < 0.23) return lp(-90, 0, es((u - 0.17) / 0.06)); if (u > 0.77 && u < 0.83) return lp(0, 90, es((u - 0.77) / 0.06)); return r; }; const N1 = 16;
  const Ch = ({x, y, w, h}: {x: N; y: N; w: N; h: N}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="#8a5426" stroke={K} strokeWidth={6} />;
  return <><Sv bg="#f8ecd0"><circle cx={1480} cy={190} r={86} fill={R} opacity={0.9} />{ra(3, (i) => <path key={i} d={cd(240, 60, 5, i + 7)} transform={`translate(${md(i * 0.37 + t) * 2400 - 260} ${120 + i * 60})`} fill="none" stroke={K} strokeWidth={4} opacity={0.55} />)}<path d={'M-20 1100V' + gy(-20) + ra(50, (i) => `L${i * 40} ${gy(i * 40)}`).join('') + 'V1100Z'} fill="#d99a3a" stroke={K} strokeWidth={7} /><path d="M-20 1100V850Q300 800 700 850T1400 840T1940 860V1100Z" fill="#bd7a2a" /><path d="M-20 1100V990Q400 950 900 990T1940 980V1100Z" fill="#9c5f22" />{ra(60, (i) => <circle key={i} cx={md(i * 0.7548) * 1920} cy={560 + md(i * 0.5698) * 500} r={4 + i % 4 * 3} fill={i % 3 ? '#8a5426' : '#f0c477'} opacity={0.5} />)}{ra(24, (i) => { const x = 40 + i * 80, s = wave(t, 1, i * 0.11) * 5; return <path key={i} d={`M${x} ${gy(x)}q${-6 + s} -24 ${-10 + s} -38M${x + 6} ${gy(x + 6)}q${s} -30 ${4 + s} -52M${x + 12} ${gy(x + 12)}q${8 + s} -18 ${14 + s} -32`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    {[[x0, 1], [x1, -1]].map(([x, s], k) => <g key={k}><path d={`M${x - 42} ${gy(x) - 4}C${x - 60} 600 ${x + 20} 660 ${x - 34} 760H${x + 40}C${x + 90} 660 ${x + 20} 600 ${x + 42} ${gy(x) - 4}Z`} fill="#8a5426" /><path d={`M${x} 790Q${x + s * 200} 830 ${x + s * 300} 800M${x} 800Q${x + s * 60} 920 ${x + s * 150} 950`} stroke="#8a5426" strokeWidth={48} fill="none" strokeLinecap="round" /><Ch x={x} y={810} w={190} h={76} /><Ch x={x + s * 340} y={780} w={130} h={62} /><Ch x={x + s * 190} y={965} w={150} h={58} />{ra(3, (r) => ra(5 - r, (c) => <g key={r + '-' + c} transform={`translate(${x - 84 + c * 42 + r * 21} ${862 - r * 38})`}><Tl c={C[(r + c + k) % 3]} s={0.66} /></g>))}{ra(2, (r) => ra(4 - r, (c) => <g key={'b' + r + '-' + c} transform={`translate(${x + s * 340 - 62 + c * 40 + r * 20} ${818 - r * 36})`}><Tl c={C[(r * 2 + c) % 3]} s={0.62} /></g>))}<g transform={`translate(${x + s * 190 + wave(t, 1, k * 0.3) * 30} 1000) scale(${k ? -0.9 : 0.9} .9)`}><Ant p={t * 8} /></g></g>)}
    {ra(N1, (i) => { const u = md((i + t * 4) / N1), [x, y] = pathP(u), o = Math.min(1, u * 14, (1 - u) * 14), id = md(i - 0, 3); return <g key={i} transform={`translate(${x} ${y}) rotate(${an(u)}) scale(${o})`}><Ant p={t * 16 + i * 0.3} tile={C[0]} /></g>; })}
  </Sv><Gr a={0.13} s={2} /></>; };
