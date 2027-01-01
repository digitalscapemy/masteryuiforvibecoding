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

/** kabel kusut menjadi tersusun lurus. */
export const U0772TangleToTidy: React.FC = () => { const t = useT(); const C = ['#e8432f', '#2456d6', '#f5b921', '#e8432f', '#2456d6', '#f5b921', '#22262f']; const r = mulberry32(21); const P = ra(7, (i) => { const y0 = 250 + i * 97; const a1 = r() * TAU, a2 = a1 + (i % 2 ? 1.57 : -1.57), a3 = r() * TAU, f1 = 2 + i % 2, f2 = f1, ty = 540 + (i - 3) * 72; let d = ''; for (let k = 0; k <= 150; k++) { const u = k / 150, e = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.0)), 1.3) * (1 - Math.pow(u, 5)), x = -60 + u * 1290 + e * (150 * Math.sin(TAU * f1 * u + a1 + wave(t, 1, i * 0.14) * 0.22)), y = lp(y0, ty, es(u)) + e * (230 * Math.sin(TAU * f2 * u + a2 + wave(t, 1, i * 0.21) * 0.25) + 36 * Math.sin(TAU * 4 * u + a3)); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d + 'H1990'; });
  return <><Sv bg="#f6ecd9">{[0, 1, 2].map((i) => <circle key={i} cx={560} cy={540} r={340 + i * 90} fill="none" stroke="#e9dabd" strokeWidth={13} pathLength={360} strokeDasharray="0.2 4.8" strokeLinecap="round" transform={`rotate(${t * 20 * (i % 2 ? -1 : 1)} 560 540)`} />)}{P.map((d, i) => <g key={i}><path d={d} stroke="#f6ecd9" strokeWidth={46} fill="none" strokeLinejoin="round" /><path d={d} stroke={C[i]} strokeWidth={30} fill="none" strokeLinejoin="round" /><path d={d} pathLength={2400} stroke="#fff8ea" strokeWidth={11} fill="none" strokeDasharray="44 556" strokeDashoffset={-600 * 2 * t - i * 171} strokeLinecap="round" /></g>)}<rect x={1216} y={270} width={60} height={540} rx={30} fill="#22262f" />{ra(7, (i) => <circle key={i} cx={1246} cy={540 + (i - 3) * 72} r={15 + 7 * pulse(md(t * 4 + i * 0.285), 0.5, 0.14)} fill="#fff8ea" />)}<rect x={1640} y={270} width={34} height={540} rx={17} fill="#22262f" /></Sv><Gr a={0.05} /></>; };
