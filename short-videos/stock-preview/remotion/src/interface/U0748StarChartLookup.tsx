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

/** carta bintang disambung menjadi anak panah kursor. */
export const U0748StarChartLookup: React.FC = () => { const t = md(useT() + 0.4); const cx = 740, cy = 540, R = 450, G = '#d9b25a'; const AR: N[][] = [[-120, -230], [-120, 130], [-38, 54], [22, 190], [84, 162], [24, 30], [134, 24]]; const Ls = [...AR, AR[0]].slice(1).map((p, i) => Math.hypot(p[0] - AR[i][0], p[1] - AR[i][1])), S = Ls.reduce((a, b) => a + b); const q = hold(t, 0.06, 0.48, 0.78, 0.95); const lit = (i: N) => cl((q * S - Ls.slice(0, i).reduce((a, b) => a + b, 0)) / 60 + (i === 0 ? 1 : 0)); const r = mulberry32(19); const SS = ra(190, () => [Math.sqrt(r()) * (R - 50), r() * TAU, 1.5 + r() * 4, r()]); const CN = [[0.62, 0.5, [[0, 0], [60, -26], [110, 10], [90, 70], [30, 64]]], [0.7, 2.4, [[0, 0], [50, 30], [110, 20], [150, -30]]], [0.6, 4.2, [[0, 0], [40, -50], [90, -40], [70, 30], [0, 0]]], [0.72, 5.5, [[0, 0], [56, 10], [70, 64], [120, 80]]]] as [N, N, N[][]][];
  return <><Sv bg="#efe0bb"><defs><radialGradient id="b"><stop offset="0" stopColor="#23407a" /><stop offset=".75" stopColor="#16295a" /><stop offset="1" stopColor="#0f1c42" /></radialGradient><RG id="g" c="#ffe7a0" m="#fff" a={0.9} /><RG id="v" c="#8a6a2f" a={0.5} /></defs>{ra(16, (i) => <ellipse key={i} cx={md(i * 0.7548) * W} cy={md(i * 0.5698) * H} rx={190} ry={100} fill="url(#v)" opacity={0.22} />)}<path d="M36 36H1884V1044H36ZM56 56H1864V1024H56Z" fill="none" stroke="#8a6a2f" strokeWidth={4} /><path d="M1240 80V1000" stroke="#8a6a2f" strokeWidth={2} opacity={0.0} />
    <g transform={`translate(${cx} ${cy})`}><circle r={R + 40} fill="#dcc48a" stroke="#6b4f1f" strokeWidth={6} />{ra(72, (i) => <path key={i} d={`M0 ${-R - 36}V${-R - (i % 6 ? 20 : 6)}`} stroke="#6b4f1f" strokeWidth={i % 6 ? 3 : 7} transform={`rotate(${i * 5 - t * 60})`} />)}<circle r={R} fill="url(#b)" stroke="#6b4f1f" strokeWidth={5} />
      <g transform={`rotate(${t * 360})`}>{[130, 250, 360].map((z) => <circle key={z} r={z} fill="none" stroke={G} strokeWidth={2} opacity={0.5} strokeDasharray={z === 250 ? '8 8' : undefined} />)}{ra(12, (i) => <path key={i} d={`M0 -40V${-R + 4}`} stroke={G} strokeWidth={1.6} opacity={0.4} transform={`rotate(${i * 30})`} />)}<ellipse rx={330} ry={290} cx={34} fill="none" stroke="#e0826a" strokeWidth={3} opacity={0.6} />{SS.map(([a, b, s, z], i) => <circle key={i} cx={Math.cos(b) * a} cy={Math.sin(b) * a} r={s * (0.8 + 0.25 * wave(t, 2 + i % 3, z))} fill={z > 0.85 ? '#ffcf9a' : '#f4ecd0'} />)}{CN.map(([rr, a, p], i) => <g key={i} transform={`translate(${Math.cos(a) * rr * R} ${Math.sin(a) * rr * R}) rotate(${a * 57})`}><path d={pg(p.map((z) => [z[0] - 60, z[1]]), false)} stroke={G} strokeWidth={3} fill="none" opacity={0.75} />{p.map((z, j) => <circle key={j} cx={z[0] - 60} cy={z[1]} r={6} fill="#fff6d6" />)}</g>)}</g>
      <path d={pg(AR)} fill="#ffe7a0" opacity={cl((q - 0.96) * 25) * 0.24} /><path d={pg(AR)} pathLength={100} stroke="#ffe7a0" strokeWidth={9} fill="none" strokeDasharray={`${q * 100} 200`} strokeLinecap="round" strokeLinejoin="round" />{AR.map((p, i) => { const o = lit(i); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><circle r={56} fill="url(#g)" opacity={o * 0.8} /><path d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" fill="#fff" transform={`scale(${0.6 + o * 0.7 + 0.1 * wave(t, 4, i * 0.2)})`} /></g>; })}</g>
    <g transform="translate(1540 300)"><circle r={130} fill="none" stroke="#6b4f1f" strokeWidth={4} /><circle r={112} fill="none" stroke="#6b4f1f" strokeWidth={2} />{ra(16, (i) => <path key={i} d={`M0 0L10 -40L0 ${i % 2 ? -76 : i % 4 ? -96 : -122}L-10 -40Z`} fill={i % 2 ? '#dcc48a' : i % 4 ? '#b5553f' : '#16295a'} stroke="#6b4f1f" strokeWidth={2} transform={`rotate(${i * 22.5})`} />)}<circle r={15} fill="#d9b25a" stroke="#6b4f1f" strokeWidth={4} /></g>
    <g transform="translate(1540 780)">{[0, 1].map((i) => <g key={i} transform={`translate(${-96 + i * 192} 0)`}><circle r={84} fill={i ? '#16295a' : '#e9a24a'} stroke="#6b4f1f" strokeWidth={4} />{i ? <path d="M14 -52a56 56 0 1 0 38 66a46 46 0 0 1 -38 -66Z" fill="#f4ecd0" /> : <><circle r={34} fill="#f6d98a" stroke="#6b4f1f" strokeWidth={4} />{ra(12, (k) => <path key={k} d="M-7 -44L0 -70L7 -44Z" fill="#f6d98a" stroke="#6b4f1f" strokeWidth={2.5} transform={`rotate(${k * 30 + t * 30})`} />)}</>}</g>)}</g>
  </Sv><Gr a={0.15} c={['#6b4f1f', '#fff']} s={2.2} n={36000} /></>; };
