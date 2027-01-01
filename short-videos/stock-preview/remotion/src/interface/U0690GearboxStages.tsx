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

const gr = (n: N, r: N, k = 0.16) => { const p: N[][] = []; for (let i = 0; i < n; i++) for (const [o, q] of [[-0.27, 1 - k / 2], [-0.15, 1 + k / 2], [0.15, 1 + k / 2], [0.27, 1 - k / 2]]) { const a = TAU * (i + o) / n; p.push([Math.cos(a) * r * q, Math.sin(a) * r * q]); } return pg(p); };

/** kotak gear dengan tiga peringkat bersambung. */
export const U0690GearboxStages: React.FC = () => { const t = useT(); const G: React.FC<{x: N; y: N; n: N; r: N; a: N; m: string; c: [string, string]; h?: N; s?: N}> = ({x, y, n, r, a, m, c, h = 6, s = 0.16}) => <g transform={`translate(${x} ${y})`}><path d={gr(n, r, s)} fill="#07090d" opacity={0.55} transform={`translate(14 26) rotate(${a})`} /><g transform={`rotate(${a})`}><path d={gr(n, r, s)} fill={c[1]} /><path d={gr(n, r, s)} fill={c[0]} transform={`scale(.985) translate(-2 -3)`} opacity={0.9} /></g><circle r={r * (0.99 - s / 2)} fill={`url(#${m})`} /><circle r={r * 0.84} fill="none" stroke={c[1]} strokeWidth={r * 0.02} /><g transform={`rotate(${a})`}>{ra(h, (i) => <g key={i} transform={`rotate(${i * 360 / h})`}><circle cy={-r * 0.56} r={r * 0.15} fill="#0d1016" /><circle cy={-r * 0.56} r={r * 0.15} fill="none" stroke={c[0]} strokeWidth={r * 0.016} /></g>)}<circle r={r * 0.25} fill={c[1]} />{[0, 120, 240].map((k) => <rect key={k} x={-r * 0.05} y={-r * 0.29} width={r * 0.1} height={r * 0.12} fill="#0d1016" transform={`rotate(${k})`} />)}</g><circle r={r * 0.19} fill="url(#ax)" /><circle r={r * 0.06} fill="#0d1016" /></g>;
  const St = ['#eef3f9', '#77839a'] as [string, string], Cu = ['#ffc79a', '#8a4526'] as [string, string]; const sweep = (id: string, c: string[]) => <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>; const w = t * 720;
  return <><Sv><defs><radialGradient id="b" cx=".45" cy=".4"><stop offset="0" stopColor="#2b3340" /><stop offset="1" stopColor="#0c0f15" /></radialGradient>{sweep('st', ['#f4f8fc', '#9aa7bb', '#dfe7f0', '#6b778c', '#b9c5d6'])}{sweep('cu', ['#ffd9b5', '#b8643a', '#f2a673', '#8a4526', '#d98a58'])}{sweep('dk', ['#8b97ab', '#3b4557', '#7a8699', '#2b3340', '#5a667a'])}<radialGradient id="ax" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#5a667a" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" />{ra(14, (i) => <g key={i}><circle cx={60 + i * 138} cy={50} r={17} fill="url(#dk)" /><path d={`M${50 + i * 138} 50h20`} stroke="#0c0f15" strokeWidth={5} /><circle cx={60 + i * 138} cy={1030} r={17} fill="url(#dk)" /><path d={`M${50 + i * 138} 1030h20`} stroke="#0c0f15" strokeWidth={5} /></g>)}<rect x={20} y={90} width={1880} height={900} rx={60} fill="none" stroke="#3b4557" strokeWidth={14} />
    <G x={400} y={600} n={30} r={300} a={w} m="st" c={St} h={8} s={0.09} /><G x={820} y={600} n={12} r={120} a={-w * 2.5 + 15} m="dk" c={['#aab6c9', '#3b4557']} h={0} s={0.22} /><G x={820} y={600} n={24} r={210} a={-w * 2.5} m="cu" c={Cu} h={6} s={0.12} /><G x={820 + 210 + 105} y={600} n={12} r={105} a={w * 5 + 15} m="st" c={St} h={0} s={0.24} /><G x={1135} y={600} n={20} r={170} a={w * 5} m="dk" c={['#aab6c9', '#3b4557']} h={5} s={0.14} /><G x={1135 + 170 + 255} y={600} n={30} r={255} a={-w * 10 / 3 * 3 / 3 + 6} m="cu" c={Cu} h={6} s={0.095} />
    {ra(5, (i) => { const q = md(i / 5 + t); return <circle key={i} cx={[690, 1030, 1305, 760, 1240][i]} cy={600 + q * 380} r={9 * Math.sin(Math.PI * Math.min(1, q * 1.1))} fill="#d9a24a" opacity={0.8} />; })}
  </Sv><Gr a={0.07} /></>; };
